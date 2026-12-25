#include "game.h"

extern GameState state;

extern "C" {
    void checkCollision() {
        if (state.isGameOver || !state.isStarted) return;

        float birdX = 100.0f; // Fixed X position for bird
        float birdRadius = state.birdSize / 2.0f; // Simplified hit box

        // Check ground/ceiling collision (assuming canvas height is 800)
        if (state.birdY + birdRadius >= 800.0f || state.birdY - birdRadius <= 0.0f) {
            state.isGameOver = true;
            return;
        }

        // Check pipe collision
        for (int i = 0; i < state.activePipes; i++) {
            float pX = state.pipeX[i];
            float pY = state.pipeGapY[i];

            // AABB Collision check
            // Check if bird is within pipe's horizontal space
            if (birdX + birdRadius > pX && birdX - birdRadius < pX + state.pipeWidth) {
                // Check if bird is NOT within the gap
                float topPipeBottom = pY - (state.gapSize / 2.0f);
                float bottomPipeTop = pY + (state.gapSize / 2.0f);

                if (state.birdY - birdRadius < topPipeBottom || state.birdY + birdRadius > bottomPipeTop) {
                    state.isGameOver = true;
                    return;
                }
            }
        }
    }
}