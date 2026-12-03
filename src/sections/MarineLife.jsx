import { useState } from "react";
import { ScanLine } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import GlassCard from "@/components/GlassCard";
import Modal from "@/components/Modal";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import { species } from "@/data/species";
import { resources } from "@/data/resources";
const uniq = (k) => ["All", ...new Set(species.map((s) => s[k]))];
const filters = [["type", "Type"], ["habitat", "Habitat"], ["rarity", "Rarity"], ["ability", "Ability"], ["threat", "Threat"]];
export default function MarineLife() {
  const [f, setF] = useState({ type: "All", habitat: "All", rarity: "All", ability: "All", threat: "All" });
  const [pick, setPick] = useState(null);
  const [scan, setScan] = useState({ state: "idle", target: null });
  const list = species.filter((s) => Object.entries(f).every(([k, v]) => v === "All" || s[k] === v));
  const runScan = () => {
    setScan({ state: "scanning", target: null });
    setTimeout(() => { const pool = [...species, ...resources]; setScan({ state: "done", target: pool[Math.floor(Math.random() * pool.length)] }); }, 1800);
  };
  return (
    <section id="marine-life" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="06" eyebrow="Marine Life" title="Species Explorer" subtitle="Filter Aquelyra's living wonders and open any profile." />
      <Gallery className="mt-12" items={[{ src: "/images/img09.jpg", alt: "Sunken ruins glowing beneath a domed cavern" }, { src: "/images/img10.jpg", alt: "A jellyfish held in a glass research chamber" }, { src: "/images/img11.jpg", alt: "An exploration submarine gliding over the seabed" }]} />
      <div className="mt-12 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {filters.map(([k, label]) => <label key={k} className="text-[10px] tracking-[0.25em] text-glow uppercase">{label}<select value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="mt-1 w-full rounded-xl border border-glow/30 bg-abyss px-3 py-2.5 text-sm tracking-normal text-pearl normal-case">{uniq(k).map((o) => <option key={o}>{o}</option>)}</select></label>)}
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => <Reveal key={s.name} delay={i * 0.05}><GlassCard interactive glow="violet" className="p-6"><button onClick={() => setPick(s)} className="w-full text-left"><div className="mb-4 h-24 rounded-xl" style={{ background: `radial-gradient(circle at ${30 + i * 10}% 40%,${i % 2 ? "#8267e8" : "#20d9d2"},#0b3550 80%)` }} /><h3 className="text-xl font-bold">{s.name}</h3><p className="text-sm text-glow">{s.ability}</p><p className="mt-1 text-xs tracking-widest text-pearl/55 uppercase">{s.rarity} · {s.threat}</p></button></GlassCard></Reveal>)}
        {!list.length && <p className="col-span-full py-10 text-center text-pearl/60">No species match these filters.</p>}
      </div>
      <GlassCard className="neon-border mx-auto mt-16 max-w-xl p-6 text-center">
        <h3 className="font-display text-lg font-bold">Discovery Scanner</h3>
        <button onClick={runScan} disabled={scan.state === "scanning"} className="mx-auto mt-4 flex items-center gap-2 rounded-full bg-mystic px-6 py-3 text-xs font-bold tracking-[0.25em] uppercase disabled:opacity-60"><ScanLine className="h-4 w-4" />{scan.state === "scanning" ? "Scanning…" : "Scan the Deep"}</button>
        {scan.state === "scanning" && <div className="mt-5 h-1 overflow-hidden rounded-full bg-pearl/10"><div className="h-full w-1/3 animate-pulse rounded-full bg-glow" /></div>}
        {scan.target && <div className="mt-5 text-left"><div className="text-[10px] tracking-[0.25em] text-glow uppercase">Signature identified</div><div className="text-xl font-bold">{scan.target.name}</div><p className="text-sm text-pearl/70">{scan.target.desc || scan.target.props}</p></div>}
      </GlassCard>
      <Modal open={!!pick} onClose={() => setPick(null)}>
        {pick && <div className="space-y-3 p-7"><h3 className="text-3xl font-bold text-glow">{pick.name}</h3><p>{pick.desc}</p><dl className="grid grid-cols-2 gap-3 text-sm">{[["Type", pick.type], ["Habitat", pick.habitat], ["Rarity", pick.rarity], ["Ability", pick.ability], ["Threat level", pick.threat]].map(([k, v]) => <div key={k} className="rounded-xl border border-glow/20 p-3"><dt className="text-[10px] tracking-[0.25em] text-glow uppercase">{k}</dt><dd>{v}</dd></div>)}</dl></div>}
      </Modal>
    </section>
  );
}
