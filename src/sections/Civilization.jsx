import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SectionHeading from "@/components/SectionHeading";
import { cities } from "@/data/world";
const rows = [["population", "Population"], ["architecture", "Architecture"], ["transportation", "Transportation"], ["healthcare", "Healthcare"], ["education", "Education"], ["communication", "Communication"]];
export default function Civilization() {
  const [i, setI] = useState(0);
  const c = cities[i];
  return (
    <section id="civilization" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="07" eyebrow="Underwater Civilization" title="The Aquarians" subtitle="Three great cities carry a civilization of ten million minds." />
      <div className="mt-12 flex flex-wrap justify-center gap-2">{cities.map((x, n) => <button key={x.name} onClick={() => setI(n)} className={`rounded-full px-5 py-2.5 font-display text-xs tracking-[0.2em] uppercase transition-all ${n === i ? "bg-glow text-abyss shadow-[0_0_24px_#20d9d2aa]" : "glass text-pearl/70"}`}>{x.name}</button>)}</div>
      <AnimatePresence mode="wait">
        <motion.div key={c.name} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="glass neon-border mt-8 grid gap-6 rounded-3xl p-6 md:grid-cols-[1fr_2fr] md:p-10">
          <div><h3 className="text-gradient text-4xl font-black">{c.name}</h3><p className="mt-2 text-glow">{c.role}</p><div className="relative mt-6 h-40 overflow-hidden rounded-2xl bg-gradient-to-b from-ocean to-abyss md:h-52">{c.img ? <img src={c.img} alt={`${c.name}, ${c.role}`} className="h-full w-full object-cover" /> : [12, 28, 46, 64, 80].map((l, n) => <span key={l} className="absolute bottom-0 w-[8%] rounded-t-full" style={{ left: `${l}%`, height: `${40 + ((n * 23) % 50)}%`, background: "linear-gradient(#20d9d2,#8267e8)", boxShadow: "0 0 20px #20d9d288" }} />)}</div></div>
          <dl className="grid gap-3 sm:grid-cols-2">{rows.map(([k, l]) => <div key={k} className="rounded-xl border border-glow/15 p-4"><dt className="text-[10px] tracking-[0.25em] text-glow uppercase">{l}</dt><dd className="mt-1 text-pearl/85">{c[k]}</dd></div>)}</dl>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
