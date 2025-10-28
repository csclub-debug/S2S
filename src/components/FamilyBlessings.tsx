import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface Blessing {
  name: string;
  relation: string;
  blessing: string;
}

const blessings: Blessing[] = [
  { name: "Parents of the Bride", relation: "Blessed by", blessing: "May your lives be filled with prosperity and endless joy" },
  { name: "Parents of the Groom", relation: "Blessed by", blessing: "May the divine light guide your journey together" },
  { name: "Family Elders", relation: "Blessed by", blessing: "May your union be as eternal as the stars above" },
  { name: "Brothers & Sisters", relation: "Blessed by", blessing: "May love and laughter fill your days forever" },
  { name: "Grandparents", relation: "Blessed by", blessing: "May you be blessed with health, wealth, and happiness" },
];

export default function FamilyBlessings() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden py-20 px-4 bg-gradient-to-b from-rose-950/30 to-slate-900">
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.1),transparent_50%)]" />

      <div className="max-w-4xl mx-auto w-full relative z-10">
        <h2 className="text-5xl md:text-7xl font-serif text-center text-amber-100 mb-16">
          Family Blessings
        </h2>

        <div className="space-y-6">
          {blessings.map((blessing, index) => (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() => setExpandedIndex(index)}
              onMouseLeave={() => setExpandedIndex(null)}
            >
              {/* Silk ribbon effect */}
              <div className="relative bg-gradient-to-r from-rose-900/40 via-amber-900/50 to-rose-900/40 backdrop-blur-sm border-2 border-amber-600/30 rounded-lg p-6 transition-all duration-500 cursor-pointer hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/20">
                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-lg animate-shimmer" />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-2">
                    <Sparkles className="text-amber-400 animate-pulse" size={24} />
                    <p className="text-amber-300 text-sm tracking-widest uppercase">{blessing.relation}</p>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-serif text-amber-50 mb-3">
                    {blessing.name}
                  </h3>

                  {/* Blessing text - expands on hover */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      expandedIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="border-t border-amber-600/30 pt-4 mt-2">
                      <p className="text-amber-100/90 text-lg italic leading-relaxed">
                        "{blessing.blessing}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Decorative corners */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-500/50" />
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-500/50" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-500/50" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-500/50" />
              </div>

              {/* Subtle sound effect indicator */}
              <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-3 h-3 bg-amber-400 rounded-full animate-ping" />
              </div>
            </div>
          ))}
        </div>

        {/* Decorative conch shell element */}
        <div className="mt-16 flex justify-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 opacity-30 blur-xl animate-pulse" />
        </div>
      </div>
    </section>
  );
}
