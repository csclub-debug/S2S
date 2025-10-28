import { useEffect, useState, useRef } from "react";
import { Flower2 } from "lucide-react";
import Galaxy from "./Galaxy"; // ✅ added import

export default function CelestialStory() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 px-4"
    >
      {/* 🌌 Galaxy Background */}
      <div className="absolute inset-0 z-0">
        <Galaxy
          mouseRepulsion={true}
          mouseInteraction={true}
          density={1.5}
          glowIntensity={0.5}
          saturation={0.8}
          hueShift={240}
        />
      </div>

      {/* 🌸 Floating jasmine petals */}
      {Array.from({ length: 20 }).map((_, i) => (
        <Flower2
          key={i}
          className="absolute text-amber-100/20 animate-float-down pointer-events-none z-10"
          size={20 + (i % 3) * 6}
          style={{
            left: `${(i * 7.3) % 100}%`,
            top: `-${i * 6}%`,
            animationDelay: `${i * 0.6}s`,
            animationDuration: `${9 + (i % 4) * 2}s`,
            filter: "blur(0.3px)",
          }}
        />
      ))}

      {/* 🌠 Main content */}
      <div className="max-w-4xl mx-auto text-center relative z-20">
        <div
          className="transition-all duration-700"
          style={{
            opacity: scrollProgress,
            transform: `translateY(${(1 - scrollProgress) * 40}px)`,
          }}
        >
          {/* Rotating divine mandala */}
          <div className="mb-12">
            <svg
              viewBox="0 0 200 200"
              className="w-36 h-36 mx-auto mb-10 opacity-70"
              style={{
                transform: `rotate(${scrollProgress * 360}deg)`,
                transition: "transform 0.5s ease-out",
              }}
            >
              <path
                d="M100,40 Q120,60 120,80 Q120,100 100,120 Q80,100 80,80 Q80,60 100,40 
                   M100,80 Q120,100 120,120 Q120,140 100,160 Q80,140 80,120 Q80,100 100,80"
                fill="none"
                stroke="rgba(50, 36, 251, 0.5)"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* Headline */}
          <h2 className="text-5xl md:text-7xl font-serif text-amber-100 mb-8 tracking-wider drop-shadow-[0_2px_6px_rgba(255,255,255,0.2)]">
            A Celestial Union
          </h2>

          {/* Story text */}
          <div className="space-y-6 text-lg md:text-xl text-amber-50/90 leading-relaxed font-light">
            <p className="hover:text-amber-200 transition-colors duration-300 cursor-default">
              In the vast canvas of the cosmos, two souls were destined to meet
            </p>
            <p className="hover:text-amber-200 transition-colors duration-300 cursor-default">
              Like stars drawn together by an invisible force
            </p>
            <p className="hover:text-amber-200 transition-colors duration-300 cursor-default">
              Their paths converged under the watchful gaze of the divine
            </p>
            <p className="hover:text-amber-200 transition-colors duration-300 cursor-default text-2xl md:text-3xl mt-12 font-normal text-amber-200">
              Now, as tradition and love intertwine,
              <br />
              we invite you to witness their sacred union
            </p>
          </div>
        </div>
      </div>

      {/* Subtle overlay gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none z-10" />
    </section>
  );
}
