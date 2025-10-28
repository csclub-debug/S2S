import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface IntroSceneProps {
  onComplete: () => void;
}

export default function IntroScene({ onComplete }: IntroSceneProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 1000),
      setTimeout(() => setPhase(2), 2500),
      setTimeout(() => setPhase(3), 4000),
      setTimeout(() => setPhase(4), 5500),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950 overflow-hidden">
      {/* Stars background */}
      <div className="absolute inset-0">
        {phase >= 2 && Array.from({ length: 100 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-amber-200 rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Crescent Moon */}
      <div
        className={`relative transition-all duration-1000 ${
          phase >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        } ${phase >= 2 ? 'animate-spin-slow' : ''}`}
      >
        <div className="relative w-32 h-32">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 blur-xl opacity-70" />
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 shadow-2xl shadow-amber-500/50" />
          <div className="absolute inset-0 left-8 rounded-full bg-slate-950" />
        </div>

        {/* Golden dust particles */}
        {phase >= 2 && (
          <div className="absolute inset-0">
            {Array.from({ length: 20 }).map((_, i) => (
              <Sparkles
                key={i}
                className="absolute text-amber-300 animate-float-away"
                size={12}
                style={{
                  left: '50%',
                  top: '50%',
                  animationDelay: `${i * 0.1}s`,
                  transform: `rotate(${i * 18}deg) translateY(-${50 + i * 10}px)`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Title text */}
      {phase >= 3 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-5xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-100 to-amber-300 animate-shimmer text-center px-4">
            The Wedding of
          </h1>
          <h2 className="text-6xl md:text-8xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-amber-200 to-rose-300 animate-shimmer mt-4 text-center px-4">
            Shalini 💞 Sharath
          </h2>
        </div>
      )}

      {/* Scroll hint */}
      {phase >= 4 && (
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce cursor-pointer" onClick={onComplete}>
          <p className="text-amber-200 text-lg font-light tracking-widest mb-2"></p>
          <div className="w-0.5 h-12 bg-gradient-to-b from-amber-200 to-transparent" />
        </div>
      )}
    </div>
  );
}
