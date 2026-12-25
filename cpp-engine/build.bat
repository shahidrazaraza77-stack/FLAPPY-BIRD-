@echo off
echo Compiling C++ game engine to WebAssembly...
emcc game.cpp physics.cpp collision.cpp -o game.js -s WASM=1 -s EXPORTED_FUNCTIONS="['_initGame','_updatePhysics','_checkCollision','_jump','_resetGame','_getBirdY','_getBirdRotation','_getScore','_getIsGameOver','_getPipeCount','_getPipeX','_getPipeGapY','_getPipeWidth','_getGapSize']" -s EXPORTED_RUNTIME_METHODS="['ccall','cwrap']"
echo Compilation finished! Move game.js and game.wasm to your public folder.
