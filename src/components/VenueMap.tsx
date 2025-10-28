import { MapPin, Navigation } from 'lucide-react';
import { useState } from 'react';

export default function VenueMap() {
  const [glowing, setGlowing] = useState(false);

  const openInMaps = () => {
    setGlowing(true);
    setTimeout(() => setGlowing(false), 1000);
    window.open('https://www.google.com/maps/place/Kanaka+bhavana/@13.8833695,75.6585152,17z/data=!3m1!4b1!4m6!3m5!1s0x3bbbab1fc4cea4ad:0x3b7a66ddcec20a6b!8m2!3d13.8833695!4d75.6610901!16s%2Fg%2F11j8z67nvk', '_blank');
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden py-20 px-4 bg-gradient-to-b from-slate-900 to-indigo-950/50">
      {/* Diya glows around the section */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-amber-500/30 rounded-full blur-2xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-16 h-16 bg-amber-500/30 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Temple frame decoration */}
        <div className="relative border-8 border-amber-700/40 rounded-3xl p-8 md:p-12 bg-gradient-to-br from-slate-900/80 to-indigo-950/80 backdrop-blur-sm shadow-2xl">
          {/* Carved corner decorations */}
          <div className="absolute -top-4 -left-4 w-16 h-16">
            <div className="w-full h-full border-l-4 border-t-4 border-amber-500 rounded-tl-3xl" />
            <div className="absolute top-2 left-2 w-3 h-3 bg-amber-500 rounded-full" />
          </div>
          <div className="absolute -top-4 -right-4 w-16 h-16">
            <div className="w-full h-full border-r-4 border-t-4 border-amber-500 rounded-tr-3xl" />
            <div className="absolute top-2 right-2 w-3 h-3 bg-amber-500 rounded-full" />
          </div>
          <div className="absolute -bottom-4 -left-4 w-16 h-16">
            <div className="w-full h-full border-l-4 border-b-4 border-amber-500 rounded-bl-3xl" />
            <div className="absolute bottom-2 left-2 w-3 h-3 bg-amber-500 rounded-full" />
          </div>
          <div className="absolute -bottom-4 -right-4 w-16 h-16">
            <div className="w-full h-full border-r-4 border-b-4 border-amber-500 rounded-br-3xl" />
            <div className="absolute bottom-2 right-2 w-3 h-3 bg-amber-500 rounded-full" />
          </div>

          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-300 to-amber-500 rounded-full animate-pulse" />
              <h2 className="text-5xl md:text-7xl font-serif text-amber-100">
                Join Us Under the Stars
              </h2>
              <div className="w-12 h-12 bg-gradient-to-br from-amber-300 to-amber-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
            </div>

            <div className="flex items-center justify-center gap-3 text-xl text-amber-200">
              <MapPin className="animate-bounce" size={24} />
              <p>Kanaka Bhavana, Bhadravathi</p>
            </div>
          </div>

          {/* Map container with glow effect */}
          <div className="relative group">
            <div className={`absolute -inset-4 bg-gradient-to-r from-amber-500/30 via-rose-500/30 to-amber-500/30 rounded-3xl blur-2xl transition-opacity duration-500 ${glowing ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />

            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-amber-600/50">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1737.4908161109756!2d75.65851519118402!3d13.883369458308684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbbab1fc4cea4ad%3A0x3b7a66ddcec20a6b!2sKanaka%20bhavana!5e1!3m2!1sen!2sin!4v1761621015453!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>
          </div>

          {/* Navigate button */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={openInMaps}
              className="group relative px-8 py-4 bg-gradient-to-r from-amber-600 to-rose-600 rounded-full text-white font-semibold text-lg shadow-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span className="flex items-center gap-3">
                <Navigation className="group-hover:rotate-45 transition-transform duration-300" size={24} />
                Tap the moonlight to navigate to the venue
                <Navigation className="group-hover:rotate-45 transition-transform duration-300" size={24} />
              </span>

              {/* Ripple effect on click */}
              {glowing && (
                <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
