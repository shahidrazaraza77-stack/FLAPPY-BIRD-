import React, { useEffect, useCallback } from 'react';
import Bird from './components/Bird';
import Pipe from './components/Pipe';
import ScoreBoard from './components/ScoreBoard';
import MainMenu from './components/MainMenu';
import GameOver from './components/GameOver';
import Navbar from './components/Navbar';
import useGameEngine from './hooks/useGameEngine';
import { submitScore } from './services/api';

function App() {
  const { gameState, jump, resetGame } = useGameEngine();
  const { birdY, birdRotation, score, isGameOver, isStarted, pipes } = gameState;

  useEffect(() => {
    if (isGameOver) {
      submitScore('Player', score).catch(() => {});
    }
  }, [isGameOver, score]);

  const handleInteraction = useCallback((e) => {
    if (e) e.preventDefault();
    if (isGameOver) {
      resetGame();
      return;
    }
    jump();
  }, [isGameOver, jump, resetGame]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        handleInteraction();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleInteraction]);

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="relative w-[600px] h-[800px] max-w-full max-h-[calc(100vh-120px)] bg-gradient-to-b from-sky-400 via-sky-300 to-sky-200 border-4 border-white/30 rounded-lg overflow-hidden shadow-2xl cursor-pointer select-none" style={{ aspectRatio: '3/4' }} onClick={handleInteraction}>
          <ScoreBoard score={score} bestScore={parseInt(localStorage.getItem('bestScore') || '0')} />

          {pipes.map((pipe, i) => (
            <Pipe key={i} x={pipe.x} gapY={pipe.gapY} />
          ))}

          <Bird y={birdY} rotation={birdRotation} />

          <div className="absolute bottom-0 w-full h-[80px] bg-gradient-to-b from-green-500 to-green-700 border-t-4 border-green-800" />

          {!isStarted && !isGameOver && (
            <MainMenu onStart={handleInteraction} />
          )}

          {isGameOver && (
            <GameOver score={score} onRestart={handleInteraction} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
