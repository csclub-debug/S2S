import { Calendar, Clock, MapPin, Heart } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

export default function WeddingDetails() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden py-20 px-4 bg-gradient-to-b from-amber-900/20 to-rose-900/20"
    >
      {/* Animated temple gopura background */}
      <div className="absolute inset-0 opacity-10">
        <svg viewBox="0 0 800 600" className="w-full h-full">
          <path
            d="M400,100 L450,200 L350,200 Z M375,200 L375,400 L425,400 L425,200"
            fill="currentColor"
            className="text-amber-300"
          />
        </svg>
      </div>

      {/* Flickering diyas */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-amber-400 rounded-full animate-flicker"
          style={{
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 2) * 60}%`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}

      <div
        className={`max-w-5xl mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        {/* Brass thali container */}
        <div className="relative">
          {/* Thali glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-br from-amber-500/30 via-yellow-500/20 to-amber-600/30 rounded-full blur-3xl" />

          <div className="relative bg-gradient-to-br from-amber-100 via-amber-50 to-yellow-100 rounded-full p-12 md:p-16 shadow-2xl border-8 border-amber-600/50">
            {/* Decorative pattern around edge */}
            <div className="absolute inset-0 rounded-full border-4 border-amber-700/30" style={{ margin: '20px' }} />

            <div className="text-center space-y-8">
              <div className="flex items-center justify-center gap-4 mb-8">
                <Heart className="text-rose-600 animate-pulse" size={40} fill="currentColor" />
              </div>

              <h3 className="text-4xl md:text-6xl font-serif text-amber-900 tracking-wide">
                Wedding Ceremony
              </h3>

              <div className="h-1 w-32 bg-gradient-to-r from-transparent via-amber-700 to-transparent mx-auto" />

              <div className="space-y-6 text-lg md:text-xl text-amber-900/90">
                <div className="flex items-center justify-center gap-4 group cursor-default">
                  <Calendar className="text-rose-600 group-hover:scale-110 transition-transform" size={28} />
                  <span className="font-semibold">7th November 2025 (Friday)</span>
                </div>

                <div className="flex items-center justify-center gap-4 group cursor-default">
                  <Clock className="text-rose-600 group-hover:scale-110 transition-transform" size={28} />
                  <div className="text-center">
                    <p className="font-semibold">Muhurat (Auspicious Time)</p>
                    <p className="text-amber-800">9:30 AM to 10:20 AM</p>
                  </div>
                </div>

                <div className="flex items-start justify-center gap-4 group cursor-default">
                  <MapPin className="text-rose-600 group-hover:scale-110 transition-transform mt-1" size={28} />
                  <div className="text-center">
                    <p className="font-semibold text-2xl mb-2">Kanaka Bhavana</p>
                    <p className="text-amber-800">K.S.R.T.C. Complex, Dairy Circle</p>
                    <p className="text-amber-800">Bhadravathi</p>
                  </div>
                </div>

                <div className="pt-8 space-y-3 border-t-2 border-amber-700/30 mt-8">
                  <p className="text-2xl font-serif">
                    <span className="text-rose-700">Bride:</span> Smt. Shalini M.
                  </p>
                  <p className="text-2xl font-serif">
                    <span className="text-rose-700">Groom:</span> Sri Sharath Kumar B.N.
                  </p>
                </div>
              </div>

              {/* Peacock feather decoration */}
              <div className="mt-12 flex justify-center gap-8">
                <div className="w-16 h-24 bg-gradient-to-b from-emerald-500 to-blue-600 rounded-full opacity-60 animate-sway" />
                <div className="w-16 h-24 bg-gradient-to-b from-emerald-500 to-blue-600 rounded-full opacity-60 animate-sway" style={{ animationDelay: '0.5s' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
