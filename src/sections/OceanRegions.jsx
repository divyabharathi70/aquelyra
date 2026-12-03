import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import GlassCard from "@/components/GlassCard";
import Modal from "@/components/Modal";
import Reveal from "@/components/Reveal";
import { regions } from "@/data/regions";
const art = (r) => ({ background: `radial-gradient(circle at 30% 20%,${r.c1},${r.c2} 75%)` });
const Art = ({ r, className }) => (
  <div className={`relative overflow-hidden ${className}`} style={art(r)}>
    {r.img && <img src={r.img} alt={r.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />}
  </div>
);
const pos = [["18%", "30%"], ["50%", "78%"], ["80%", "25%"], ["62%", "40%"], ["30%", "62%"]];
export default function OceanRegions() {
  const [sel, setSel] = useState(regions[0]);
  const [open, setOpen] = useState(false);
  return (
    <section id="regions" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="03" eyebrow="Ocean Regions" title="Three Living Realms" subtitle="Select a region on the map, then open it to explore." />
      <Reveal className="glass relative mx-auto mt-12 h-56 max-w-3xl overflow-hidden rounded-3xl sm:h-72">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(#20d9d233 1px,transparent 1px),linear-gradient(90deg,#20d9d233 1px,transparent 1px)", backgroundSize: "36px 36px" }} />
        {regions.map((r, i) => <button key={r.id} aria-label={r.name} onClick={() => setSel(r)} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: pos[i][0], top: pos[i][1] }}><span className={`block h-4 w-4 rounded-full ring-4 transition-all ${sel.id === r.id ? "scale-150 ring-glow/60" : "ring-white/10"}`} style={{ background: r.c1, boxShadow: `0 0 20px ${r.c1}` }} /><span className="mt-1 hidden font-display text-[9px] tracking-widest whitespace-nowrap text-pearl sm:block">{r.name}</span></button>)}
      </Reveal>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {regions.map((r, i) => (
          <Reveal key={r.id} delay={i * 0.07}>
            <GlassCard interactive glow={i % 2 ? "violet" : "cyan"} className={`overflow-hidden ${sel.id === r.id ? "neon-border" : ""}`}>
              <button onClick={() => { setSel(r); setOpen(true); }} className="group block w-full text-left">
                <Art r={r} className="h-40" />
                <div className="p-5"><h3 className="text-lg font-bold">{r.name}</h3><p className="mt-1 text-sm text-pearl/70">{r.tag}</p><span className="mt-4 inline-block text-[11px] tracking-[0.25em] text-glow uppercase">Explore →</span></div>
              </button>
            </GlassCard>
          </Reveal>
        ))}
      </div>
      <Modal open={open} onClose={() => setOpen(false)}>
        <Art r={sel} className="h-44" />
        <div className="space-y-4 p-6">
          <h3 className="text-2xl font-bold text-glow">{sel.name}</h3><p className="text-pearl/80">{sel.desc}</p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[["Temperature", sel.temp], ["Depth", sel.depth], ["Resources", sel.resources.join(", ")], ["Species", sel.species.join(", ")]].map(([k, v]) => <div key={k} className="rounded-xl border border-glow/20 p-3"><div className="text-[10px] tracking-[0.25em] text-glow uppercase">{k}</div>{v}</div>)}
          </div>
          <p className="text-sm text-pearl/70"><b className="text-mystic">Discovery:</b> {sel.discovery}</p>
        </div>
      </Modal>
    </section>
  );
}
