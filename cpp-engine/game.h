#ifndef GAME_H
#define GAME_H

#ifdef __EMSCRIPTEN__
#include <emscripten.h>
#else
#define EMSCRIPTEN_KEEPALIVE
#endif

extern "C" {

    struct GameState {
        float birdY;
        float birdVelocity;
        float birdRotation;
        float gravity;
        float jumpStrength;
        
        int score;
        int highScore;
        bool isGameOver;
        bool isStarted;
        
        float pipeX[10];
        float pipeGapY[10];
        bool pipePassed[10];
        int activePipes;
        
        float gameSpeed;
        float gapSize;
        float pipeWidth;
        float birdSize;
    };

    EMSCRIPTEN_KEEPALIVE void initGame();
    EMSCRIPTEN_KEEPALIVE void updatePhysics(float deltaTime);
    EMSCRIPTEN_KEEPALIVE void checkCollision();
    EMSCRIPTEN_KEEPALIVE void jump();
    EMSCRIPTEN_KEEPALIVE void resetGame();
    
    // Getters for React
    EMSCRIPTEN_KEEPALIVE float getBirdY();
    EMSCRIPTEN_KEEPALIVE float getBirdRotation();
    EMSCRIPTEN_KEEPALIVE int getScore();
    EMSCRIPTEN_KEEPALIVE bool getIsGameOver();
    EMSCRIPTEN_KEEPALIVE int getPipeCount();
    EMSCRIPTEN_KEEPALIVE float getPipeX(int index);
    EMSCRIPTEN_KEEPALIVE float getPipeGapY(int index);
    EMSCRIPTEN_KEEPALIVE float getPipeWidth();
    EMSCRIPTEN_KEEPALIVE float getGapSize();
    
}

#endif // GAME_H