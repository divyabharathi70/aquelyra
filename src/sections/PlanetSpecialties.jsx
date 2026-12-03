import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { specialties } from "@/data/world";
export default function PlanetSpecialties() {
  const [i, setI] = useState(0);
  const s = specialties[i];
  return (
    <section id="specialties" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="05" eyebrow="Planetary Specialties" title="Phenomena Found Nowhere Else" />
      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="grid gap-2">{specialties.map((p, n) => <Reveal key={p.name} delay={n * 0.05}><button onClick={() => setI(n)} className={`glass flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-all ${n === i ? "neon-border translate-x-2" : "hover:translate-x-1"}`}><span className="text-2xl">{p.icon}</span><span><span className="block font-display text-sm font-bold">{p.name}</span><span className="text-sm text-pearl/65">{p.short}</span></span></button></Reveal>)}</div>
        <AnimatePresence mode="wait">
          <motion.div key={s.name} initial={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} className="glass neon-border flex min-h-72 flex-col justify-center rounded-3xl p-8">
            <div className="text-6xl">{s.icon}</div><h3 className="text-gradient mt-5 text-3xl font-bold">{s.name}</h3><p className="mt-4 text-lg text-pearl/80">{s.more}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
