import { motion } from 'framer-motion';

export default function MainMenu({ onStart }) {
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/40">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="text-5xl font-black text-white drop-shadow-lg tracking-wider">
          FLAPPY BIRD
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => { e.stopPropagation(); onStart(); }}
          className="px-10 py-4 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold text-xl rounded-full shadow-lg transition-colors cursor-pointer"
        >
          START GAME
        </motion.button>
        <p className="text-white/70 text-sm animate-pulse">
          Press Space or Click to start
        </p>
      </motion.div>
    </div>
  );
}
