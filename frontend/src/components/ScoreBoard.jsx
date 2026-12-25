import { useEffect, useState } from 'react';

export default function ScoreBoard({ score, bestScore }) {
  const [pop, setPop] = useState(false);

  useEffect(() => {
    if (score > 0) {
      setPop(true);
      const t = setTimeout(() => setPop(false), 200);
      return () => clearTimeout(t);
    }
  }, [score]);

  useEffect(() => {
    if (score > bestScore) {
      localStorage.setItem('bestScore', score.toString());
    }
  }, [score, bestScore]);

  return (
    <div className="absolute top-6 w-full z-20 flex flex-col items-center pointer-events-none">
      <div
        className={`text-7xl font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] transition-transform duration-100 ${pop ? 'scale-125' : 'scale-100'
          }`}
      >
        {score}
      </div>
      <div className="text-sm text-white/70 mt-1 font-semibold tracking-wide">
        BEST: {Math.max(score, bestScore)}
      </div>
    </div>
  );
}
