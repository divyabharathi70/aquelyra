import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Lock, Unlock } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { mysteries } from "@/data/world";
export default function Mysteries() {
  const [open, setOpen] = useState({});
  const [prog, setProg] = useState({});
  const launch = (code) => {
    setProg((p) => ({ ...p, [code]: 1 }));
    let v = 1; const id = setInterval(() => { v += 9; setProg((p) => ({ ...p, [code]: Math.min(v, 100) })); if (v >= 100) clearInterval(id); }, 220);
  };
  return (
    <section id="mysteries" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="10" eyebrow="Mysteries and Exploration" title="Classified Discoveries" subtitle="Tap a file to declassify it, then launch a mission." />
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {mysteries.map((m, i) => {
          const o = open[m.code], p = prog[m.code] || 0;
          return (
            <Reveal key={m.code} delay={i * 0.06}>
              <div className={`glass relative h-full rounded-2xl p-6 ${o ? "neon-border" : ""}`}>
                <div className="flex items-center justify-between font-display text-[10px] tracking-[0.3em] text-mystic uppercase"><span>{m.code}</span><span className="rounded border border-mystic/50 px-2 py-0.5">{o ? "Declassified" : "Classified"}</span></div>
                <h3 className="mt-3 text-xl font-bold">{m.title}</h3>
                <AnimatePresence mode="wait">
                  {o ? <motion.div key="o" initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} className="mt-3"><p className="text-sm text-pearl/80">{m.secret}</p>
                    <button onClick={() => launch(m.code)} disabled={p > 0} className="mt-4 w-full rounded-full border border-glow/50 px-4 py-2 text-xs tracking-[0.2em] text-glow uppercase hover:bg-glow/10 disabled:opacity-70">{p === 0 ? `Mission: ${m.mission}` : p < 100 ? `In progress ${p}%` : "Mission complete · data archived"}</button>
                    {p > 0 && <div className="mt-2 h-1 rounded-full bg-pearl/10"><div className="h-full rounded-full bg-glow transition-all" style={{ width: `${p}%` }} /></div>}</motion.div>
                    : <motion.button key="c" exit={{ opacity: 0 }} onClick={() => setOpen({ ...open, [m.code]: true })} className="mt-3 flex w-full items-center gap-2 rounded-xl bg-[repeating-linear-gradient(45deg,#8267e822_0_8px,transparent_8px_16px)] p-4 text-sm text-pearl/70"><Lock className="h-4 w-4" />████ ████████ ██ — Tap to reveal</motion.button>}
                </AnimatePresence>
                {o && <Unlock className="absolute right-4 bottom-4 h-4 w-4 text-glow/50" />}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
