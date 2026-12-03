import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Portal from "@/components/Portal";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import PlanetOverview from "@/sections/PlanetOverview";
import OceanRegions from "@/sections/OceanRegions";
import NaturalResources from "@/sections/NaturalResources";
import PlanetSpecialties from "@/sections/PlanetSpecialties";
import MarineLife from "@/sections/MarineLife";
import Civilization from "@/sections/Civilization";
import Technology from "@/sections/Technology";
import Ecosystem from "@/sections/Ecosystem";
import Mysteries from "@/sections/Mysteries";

export default function App() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);
  useEffect(() => { document.body.style.overflow = loading ? "hidden" : ""; }, [loading]);
  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen key="l" onComplete={done} />}</AnimatePresence>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b3550_0%,#061827_45%,#04101b_100%)]" />
        <div className="light-rays absolute inset-0" />
      </div>
      <Navbar />
      <main>
        <Hero ready={!loading} /><Portal /><PlanetOverview /><Portal /><OceanRegions /><Portal /><NaturalResources /><Portal /><PlanetSpecialties />
        <Portal /><MarineLife /><Portal /><Civilization /><Portal /><Technology /><Portal /><Ecosystem /><Portal /><Mysteries />
      </main>
      <Footer />
    </>
  );
}
