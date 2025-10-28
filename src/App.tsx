import { useEffect, useState } from "react";
import IntroScene from "./components/IntroScene";
import CelestialStory from "./components/CelestialStory";
import WeddingDetails from "./components/WeddingDetails";
import FamilyBlessings from "./components/FamilyBlessings";
import VenueMap from "./components/VenueMap";
import PhotoMemories from "./components/PhotoMemories";
import FinalBlessings from "./components/FinalBlessings";
import SplashCursor from "@/components/SplashCursor"; // ✅ add this line

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 min-h-screen overflow-x-hidden">
      {/* ✅ Keep SplashCursor outside intro/sections so it’s always visible */}
      <SplashCursor />

      {showIntro && <IntroScene onComplete={() => setShowIntro(false)} />}

      {!showIntro && (
        <div className="relative z-10">
          <CelestialStory />
          <WeddingDetails />
          <FamilyBlessings />
          <VenueMap />
          <PhotoMemories />
          <FinalBlessings />
        </div>
      )}
    </div>
  );
}

export default App;
