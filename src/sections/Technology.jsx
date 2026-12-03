import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import Gallery from "@/components/Gallery";
import { technologies } from "@/data/technologies";
export default function Technology() {
  const [i, setI] = useState(0);
  const t = technologies[i];
  return (
    <section id="technology" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="08" eyebrow="Advanced Technology" title="The Hydro Laboratory" subtitle="Select a hologram to run diagnostics." />
      <Gallery className="mt-14" items={[{ src: "/images/img14.jpg", alt: "A swirling portal inside sunken stone arches" }, { src: "/images/img15.jpg", alt: "Ancient domed ruins lit by turquoise light" }]} />
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid gap-3 sm:grid-cols-2">{technologies.map((x, n) => <button key={x.name} onClick={() => setI(n)} className={`glass relative overflow-hidden rounded-2xl p-5 text-left transition-all ${n === i ? "neon-border" : "hover:border-mystic/50"}`}><div className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent 0 3px,#20d9d2 3px 4px)" }} /><div className="relative font-display font-bold">{x.name}</div><div className="relative text-sm text-pearl/65">{x.tag}</div></button>)}</div>
        <div className="glass neon-border rounded-3xl p-7">
          <div className="text-[10px] tracking-[0.3em] text-glow uppercase">Diagnostics · online</div>
          <h3 className="text-gradient mt-2 text-3xl font-black">{t.name}</h3><p className="mt-1 text-mystic">{t.tag}</p><p className="mt-4 text-pearl/80">{t.desc}</p>
          <div className="mt-6 flex justify-between text-xs tracking-widest uppercase"><span>Output</span><span>{t.power}%</span></div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-pearl/10"><div className="h-full rounded-full bg-gradient-to-r from-sea via-glow to-mystic transition-all duration-700" style={{ width: `${t.power}%` }} /></div>
        </div>
      </div>
    </section>
  );
}
