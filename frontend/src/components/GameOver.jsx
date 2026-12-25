import { motion } from 'framer-motion';

export default function GameOver({ score, onRestart }) {
  const best = parseInt(localStorage.getItem('bestScore') || '0');
  const isNew = score >= best && score > 0;

  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/50">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="glass rounded-2xl p-8 flex flex-col items-center gap-4 min-w-[260px]"
      >
        <div className="text-3xl font-black text-red-400 drop-shadow-lg">
          GAME OVER
        </div>

        <div className="flex gap-8 text-lg">
          <div className="text-center">
            <div className="text-white/60 text-sm">SCORE</div>
            <div className="text-white font-bold text-3xl">{score}</div>
          </div>
          <div className="text-center">
            <div className="text-white/60 text-sm">BEST</div>
            <div className="text-yellow-400 font-bold text-3xl">{best}</div>
          </div>
        </div>

        {isNew && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-yellow-300 font-bold text-sm bg-yellow-400/20 px-4 py-1 rounded-full"
          >
            NEW BEST SCORE!
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => { e.stopPropagation(); onRestart(); }}
          className="px-8 py-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold rounded-full shadow-lg transition-colors cursor-pointer mt-2"
        >
          PLAY AGAIN
        </motion.button>
      </motion.div>
    </div>
  );
}
