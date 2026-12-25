import { useState, useEffect, useRef, useCallback } from 'react';

// This hook tries to use the WASM game engine (if game.js is loaded)
// Otherwise, it falls back to a pure JS implementation.

const BIRD_START_Y = 400;
const BIRD_X = 100;
const CANVAS_HEIGHT = 800;
const CANVAS_WIDTH = 600;

export default function useGameEngine() {
  const [gameState, setGameState] = useState({
    birdY: BIRD_START_Y,
    birdRotation: 0,
    score: 0,
    isGameOver: false,
    isStarted: false,
    pipes: []
  });

  const engineRef = useRef({
    isStarted: false,
    isGameOver: false,
    birdY: BIRD_START_Y,
    birdVelocity: 0,
    birdRotation: 0,
    score: 0,
    pipes: [],
    gameSpeed: 200,
    gravity: 1500,
    jumpStrength: -500,
    pipeWidth: 80,
    gapSize: 180,
    birdSize: 34
  });

  const lastTimeRef = useRef(0);
  const requestRef = useRef(null);

  const initGameJS = useCallback(() => {
    const pipes = [];
    for (let i = 0; i < 4; i++) {
      pipes.push({
        x: 1000 + (i * 300),
        gapY: 200 + Math.random() * 400,
        passed: false
      });
    }
    engineRef.current = {
      ...engineRef.current,
      isStarted: false,
      isGameOver: false,
      birdY: BIRD_START_Y,
      birdVelocity: 0,
      birdRotation: 0,
      score: 0,
      gameSpeed: 200,
      pipes
    };
    updateReactState();
  }, []);

  const updateReactState = () => {
    setGameState({
      birdY: engineRef.current.birdY,
      birdRotation: engineRef.current.birdRotation,
      score: engineRef.current.score,
      isGameOver: engineRef.current.isGameOver,
      isStarted: engineRef.current.isStarted,
      pipes: [...engineRef.current.pipes]
    });
  };

  const jump = useCallback(() => {
    // If WASM exists, we could call Module._jump()
    if (window.Module && window.Module._jump) {
      window.Module._jump();
      return;
    }

    if (!engineRef.current.isStarted && !engineRef.current.isGameOver) {
      engineRef.current.isStarted = true;
    }
    if (!engineRef.current.isGameOver) {
      engineRef.current.birdVelocity = engineRef.current.jumpStrength;
    }
  }, []);

  const resetGame = useCallback(() => {
    if (window.Module && window.Module._resetGame) {
      window.Module._resetGame();
      return;
    }
    initGameJS();
  }, [initGameJS]);

  const updatePhysicsJS = (deltaTime) => {
    const state = engineRef.current;
    if (state.isGameOver || !state.isStarted) return;

    // Gravity
    state.birdVelocity += state.gravity * deltaTime;
    state.birdY += state.birdVelocity * deltaTime;

    // Rotation
    state.birdRotation = state.birdVelocity * 0.05;
    if (state.birdRotation > 90) state.birdRotation = 90;
    if (state.birdRotation < -25) state.birdRotation = -25;

    // Pipes
    for (let i = 0; i < state.pipes.length; i++) {
      let p = state.pipes[i];
      p.x -= state.gameSpeed * deltaTime;

      // Score
      if (!p.passed && p.x + state.pipeWidth < BIRD_X) {
        state.score++;
        p.passed = true;
        if (state.score > 0 && state.score % 5 === 0) {
          state.gameSpeed += 20;
        }
      }

      // Recycle pipe
      if (p.x < -state.pipeWidth) {
        let maxPipeX = 0;
        state.pipes.forEach(pipe => {
          if (pipe.x > maxPipeX) maxPipeX = pipe.x;
        });
        p.x = maxPipeX + 300;
        p.gapY = 200 + Math.random() * 400;
        p.passed = false;
      }
    }
  };

  const checkCollisionJS = () => {
    const state = engineRef.current;
    if (state.isGameOver || !state.isStarted) return;

    const birdRadius = state.birdSize / 2;

    // Ground/Ceiling
    if (state.birdY + birdRadius >= CANVAS_HEIGHT || state.birdY - birdRadius <= 0) {
      state.isGameOver = true;
      return;
    }

    // Pipes
    for (let i = 0; i < state.pipes.length; i++) {
      let p = state.pipes[i];
      if (BIRD_X + birdRadius > p.x && BIRD_X - birdRadius < p.x + state.pipeWidth) {
        const topPipeBottom = p.gapY - (state.gapSize / 2);
        const bottomPipeTop = p.gapY + (state.gapSize / 2);

        if (state.birdY - birdRadius < topPipeBottom || state.birdY + birdRadius > bottomPipeTop) {
          state.isGameOver = true;
          return;
        }
      }
    }
  };

  const gameLoop = useCallback((time) => {
    if (lastTimeRef.current === 0) {
      lastTimeRef.current = time;
    }
    const deltaTime = (time - lastTimeRef.current) / 1000;
    lastTimeRef.current = time;

    // Ensure delta time isn't crazy high if tab is suspended
    if (deltaTime < 0.1) {
      if (window.Module && window.Module._updatePhysics) {
        window.Module._updatePhysics(deltaTime);
        window.Module._checkCollision();
        
        // Sync WASM state to React
        const activePipes = window.Module._getPipeCount();
        const pipes = [];
        for (let i = 0; i < activePipes; i++) {
          pipes.push({
            x: window.Module._getPipeX(i),
            gapY: window.Module._getPipeGapY(i)
          });
        }
        
        setGameState({
          birdY: window.Module._getBirdY(),
          birdRotation: window.Module._getBirdRotation(),
          score: window.Module._getScore(),
          isGameOver: window.Module._getIsGameOver() !== 0,
          isStarted: window.Module._getBirdY() !== BIRD_START_Y || window.Module._getScore() > 0, // Approx started check
          pipes
        });
      } else {
        updatePhysicsJS(deltaTime);
        checkCollisionJS();
        updateReactState();
      }
    }
    
    requestRef.current = requestAnimationFrame(gameLoop);
  }, []);

  useEffect(() => {
    // Try to init WASM if loaded
    if (window.Module && window.Module._initGame) {
      window.Module._initGame();
    } else {
      initGameJS();
    }

    requestRef.current = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(requestRef.current);
  }, [gameLoop, initGameJS]);

  return { gameState, jump, resetGame };
}