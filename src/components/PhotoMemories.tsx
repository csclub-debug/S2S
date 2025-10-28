import { useState } from 'react';
import { X, Heart } from 'lucide-react';

interface Photo {
  id: number;
  placeholder: string;
  color: string;
}

const photos: Photo[] = [
  { id: 1, placeholder: "Engagement", color: "from-rose-400 to-pink-600" },
  { id: 2, placeholder: "Haldi", color: "from-yellow-400 to-amber-600" },
  { id: 3, placeholder: "Mehendi", color: "from-green-400 to-emerald-600" },
  { id: 4, placeholder: "Reception", color: "from-purple-400 to-indigo-600" },
  { id: 5, placeholder: "Family", color: "from-blue-400 to-cyan-600" },
  { id: 6, placeholder: "Together", color: "from-orange-400 to-red-600" },
];

export default function PhotoMemories() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const positions = [
    { top: '20%', left: '15%' },
    { top: '15%', left: '50%' },
    { top: '25%', left: '75%' },
    { top: '60%', left: '20%' },
    { top: '65%', left: '60%' },
    { top: '55%', left: '85%' },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden py-20 px-4 bg-gradient-to-b from-indigo-950/50 to-slate-900">
      {/* Central initials */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-9xl md:text-[200px] font-serif text-amber-900/20 select-none">
          S & S
        </div>

        {/* Celestial halo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-96 h-96 md:w-[600px] md:h-[600px] border-2 border-amber-500/30 rounded-full animate-spin-very-slow" />
          <div className="absolute w-80 h-80 md:w-[500px] md:h-[500px] border border-amber-600/20 rounded-full animate-spin-reverse" />
        </div>
      </div>

      {/* Floating photo orbs */}
      <div className="absolute inset-0">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{
              top: positions[index].top,
              left: positions[index].left,
              animation: `float ${5 + index}s ease-in-out infinite`,
              animationDelay: `${index * 0.5}s`,
            }}
            onClick={() => setSelectedPhoto(photo)}
          >
            {/* Glowing orb */}
            <div className="relative">
              <div className={`absolute inset-0 w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br ${photo.color} rounded-full blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className={`relative w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br ${photo.color} rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300 border-4 border-white/30`}>
                <Heart className="text-white animate-pulse" size={40} fill="white" />
              </div>

              {/* Label */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-amber-100 text-sm font-semibold bg-slate-900/80 px-3 py-1 rounded-full">
                  {photo.placeholder}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for expanded photo */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-4xl w-full mx-4">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-12 right-0 text-white hover:text-amber-300 transition-colors"
            >
              <X size={40} />
            </button>

            <div className={`relative w-full aspect-square bg-gradient-to-br ${selectedPhoto.color} rounded-3xl shadow-2xl flex items-center justify-center border-8 border-white/20 animate-scale-in`}>
              <div className="text-center space-y-4">
                <Heart className="text-white mx-auto animate-pulse" size={80} fill="white" />
                <p className="text-white text-4xl font-serif">{selectedPhoto.placeholder}</p>
                <p className="text-white/80 text-lg">Photo placeholder</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Section title */}
      <div className="absolute top-20 left-0 right-0 text-center z-10">
        <h2 className="text-5xl md:text-7xl font-serif text-amber-100">
          Precious Moments
        </h2>
        <p className="text-amber-200 text-lg mt-4 tracking-widest">Click to view memories</p>
      </div>
    </section>
  );
}
