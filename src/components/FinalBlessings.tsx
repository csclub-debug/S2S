import { useEffect, useState, useRef } from 'react';
import { Sparkles } from 'lucide-react';

export default function FinalBlessings() {
  const [phase, setPhase] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timers = [
            setTimeout(() => setPhase(1), 500),
            setTimeout(() => setPhase(2), 1500),
            setTimeout(() => setPhase(3), 2500),
          ];
          return () => timers.forEach(clearTimeout);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden py-20 px-4 bg-gradient-to-b from-slate-900 to-black"
    >
      {/* Swirling stars that merge into moon */}
      <div className="absolute inset-0">
        {phase >= 1 && Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-amber-200 rounded-full transition-all duration-2000 ${
              phase >= 2 ? 'animate-merge-to-center' : 'animate-twinkle'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.05}s`,
            }}
          />
        ))}
      </div>

      {/* Reformed crescent moon */}
      {phase >= 2 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-40 h-40 animate-scale-in">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 blur-2xl opacity-70" />
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 shadow-2xl shadow-amber-500/50" />
            <div className="absolute inset-0 left-10 rounded-full bg-black" />
          </div>
        </div>
      )}

      {/* Fireflies */}
      {phase >= 3 && Array.from({ length: 20 }).map((_, i) => (
        <div
          key={`firefly-${i}`}
          className="absolute w-1 h-1 bg-amber-300 rounded-full animate-firefly"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
            animationDelay: `${i * 0.3}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        />
      ))}

      {/* Final text */}
      {phase >= 3 && (
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 animate-fade-in">
          <div className="space-y-8">
            <div className="flex items-center justify-center gap-6 mb-8">
              <Sparkles className="text-amber-300 animate-pulse" size={40} />
              <div className="w-16 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
              <Sparkles className="text-amber-300 animate-pulse" size={40} style={{ animationDelay: '0.5s' }} />
            </div>

            <h2 className="text-4xl md:text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-100 to-amber-300 leading-relaxed">
              Two hearts, one universe
            </h2>

            <div className="py-8">
              <div className="inline-block bg-gradient-to-r from-rose-600 to-amber-600 p-1 rounded-2xl shadow-2xl">
                <div className="bg-black px-12 py-8 rounded-2xl">
                  <p className="text-5xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-rose-300 to-amber-200">
                    Shalini & Sharath
                  </p>
                  <div className="flex items-center justify-center gap-4 mt-4">
                    <div className="w-20 h-1 bg-gradient-to-r from-transparent to-amber-500" />
                    <p className="text-2xl text-amber-100">💍</p>
                    <div className="w-20 h-1 bg-gradient-to-l from-transparent to-amber-500" />
                  </div>
                  <p className="text-3xl text-amber-200 mt-4 tracking-wide">
                    7th November 2025
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-xl md:text-2xl text-amber-100/80 font-light">
              <p>With the blessings of family and the divine,</p>
              <p>we invite you to be part of our sacred celebration</p>
            </div>

            {/* Temple bell animation */}
            <div className="mt-16 flex justify-center gap-8">
              <div className="w-12 h-16 bg-gradient-to-b from-amber-600 to-amber-800 rounded-b-full animate-swing" />
              <div className="w-12 h-16 bg-gradient-to-b from-amber-600 to-amber-800 rounded-b-full animate-swing" style={{ animationDelay: '0.5s' }} />
            </div>

            <div className="mt-12 text-amber-300/60 text-sm tracking-widest">
              Made By Deeksha 
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
