import { useEffect, useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import { ecoTopics, ecoStats } from "@/data/world";
export default function Ecosystem() {
  const [vals, setVals] = useState(ecoStats.map((s) => s.base));
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setVals(ecoStats.map((s) => Math.round(Math.min(100, Math.max(20, s.base + (Math.random() * 6 - 3))) * 10) / 10)), 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <section id="ecosystem" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="09" eyebrow="Climate and Ecosystem" title="Planetary Monitor" subtitle="Live telemetry from the Aquarian sensor net." />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ecoStats.map((s, n) => <div key={s.label} className="glass rounded-2xl p-5"><div className="flex items-center justify-between text-[11px] tracking-[0.2em] text-glow uppercase"><span>{s.label}</span><span className="h-2 w-2 animate-pulse rounded-full bg-glow" /></div><div className="mt-2 font-display text-3xl font-bold">{vals[n]}{s.unit}</div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-pearl/10"><div className="h-full rounded-full bg-gradient-to-r from-sea to-mystic transition-all duration-1000" style={{ width: `${Math.min(vals[n], 100)}%` }} /></div></div>)}
      </div>
      <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-wrap gap-2 lg:flex-col">{ecoTopics.map(([n], i) => <button key={n} onClick={() => setT(i)} className={`rounded-xl px-4 py-2.5 text-left text-sm transition-all ${i === t ? "bg-glow font-bold text-abyss" : "glass text-pearl/75 hover:text-glow"}`}>{n}</button>)}</div>
        <div className="glass neon-border rounded-3xl p-8"><h3 className="text-2xl font-bold text-glow">{ecoTopics[t][0]}</h3><p className="mt-3 text-lg text-pearl/80">{ecoTopics[t][1]}</p></div>
      </div>
    </section>
  );
}
