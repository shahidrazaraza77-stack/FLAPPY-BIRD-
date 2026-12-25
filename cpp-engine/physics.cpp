#include "game.h"
#include <cstdlib>

extern GameState state;

void generatePipe(int index) {
    state.pipeX[index] = 1000.0f + (index * 300.0f); // Spacing between pipes
    // Random gap position between 200 and 600 (assuming 800 canvas height)
    state.pipeGapY[index] = 200.0f + (rand() % 400); 
    state.pipePassed[index] = false;
}

extern "C" {
    void updatePhysics(float deltaTime) {
        if (state.isGameOver || !state.isStarted) return;

        // Gravity and velocity
        state.birdVelocity += state.gravity * deltaTime;
        state.birdY += state.birdVelocity * deltaTime;

        // Rotation based on velocity
        state.birdRotation = state.birdVelocity * 0.05f;
        if (state.birdRotation > 90.0f) state.birdRotation = 90.0f;
        if (state.birdRotation < -25.0f) state.birdRotation = -25.0f;

        // Update pipes
        for (int i = 0; i < state.activePipes; i++) {
            state.pipeX[i] -= state.gameSpeed * deltaTime;

            // Score check
            if (!state.pipePassed[i] && state.pipeX[i] + state.pipeWidth < 100.0f) { // 100 is bird X
                state.score++;
                state.pipePassed[i] = true;
                if (state.score % 5 == 0) {
                    state.gameSpeed += 20.0f; // Increase speed
                }
            }

            // Reset pipe if it goes off screen
            if (state.pipeX[i] < -state.pipeWidth) {
                // Move to the back
                float maxPipeX = 0;
                for (int j = 0; j < state.activePipes; j++) {
                    if (state.pipeX[j] > maxPipeX) maxPipeX = state.pipeX[j];
                }
                state.pipeX[i] = maxPipeX + 300.0f;
                state.pipeGapY[i] = 200.0f + (rand() % 400);
                state.pipePassed[i] = false;
            }
        }
    }
}