#include "game.h"
#include <cstdlib>
#include <ctime>

GameState state;

extern void generatePipe(int index);

extern "C" {
    void initGame() {
        srand(static_cast<unsigned int>(time(NULL)));
        
        state.birdY = 400.0f;
        state.birdVelocity = 0.0f;
        state.birdRotation = 0.0f;
        state.gravity = 1500.0f;
        state.jumpStrength = -500.0f;
        
        state.score = 0;
        state.isGameOver = false;
        state.isStarted = false;
        
        state.activePipes = 4;
        state.gameSpeed = 200.0f;
        state.gapSize = 180.0f;
        state.pipeWidth = 80.0f;
        state.birdSize = 34.0f; // Approx visual size

        for (int i = 0; i < state.activePipes; i++) {
            generatePipe(i);
        }
    }

    void resetGame() {
        state.birdY = 400.0f;
        state.birdVelocity = 0.0f;
        state.birdRotation = 0.0f;
        state.score = 0;
        state.isGameOver = false;
        state.isStarted = false;
        state.gameSpeed = 200.0f;
        
        for (int i = 0; i < state.activePipes; i++) {
            generatePipe(i);
        }
    }

    void jump() {
        if (!state.isStarted && !state.isGameOver) {
            state.isStarted = true;
        }
        if (!state.isGameOver) {
            state.birdVelocity = state.jumpStrength;
        }
    }

    // Getters
    float getBirdY() { return state.birdY; }
    float getBirdRotation() { return state.birdRotation; }
    int getScore() { return state.score; }
    bool getIsGameOver() { return state.isGameOver; }
    int getPipeCount() { return state.activePipes; }
    float getPipeX(int index) { return state.pipeX[index]; }
    float getPipeGapY(int index) { return state.pipeGapY[index]; }
    float getPipeWidth() { return state.pipeWidth; }
    float getGapSize() { return state.gapSize; }
}