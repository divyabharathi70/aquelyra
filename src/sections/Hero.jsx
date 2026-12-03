import { ChevronDown } from "lucide-react";
import Aurora from "@/components/reactbits/Aurora";
import SplitText from "@/components/reactbits/SplitText";
import BlurText from "@/components/reactbits/BlurText";
import Magnet from "@/components/reactbits/Magnet";
import Particles from "@/components/Particles";
const stats = [["Ocean Coverage", "94%"], ["Discovered Species", "12,840"], ["Habitable Zones", "78%"]];
export default function Hero({ ready }) {
  return (
    <section id="hero" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-16 text-center">
      <img src="/images/banner.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/40 via-transparent to-abyss" />
      <div className="absolute inset-0 opacity-20 mix-blend-screen"><Aurora colorStops={["#087F8C", "#20D9D2", "#8267E8"]} amplitude={1.1} blend={0.6} /></div>
      <Particles />
      {ready && <>
        <SplitText text="AQUELYRA" tag="h1" splitType="chars" delay={70} className="text-glow relative font-display text-[clamp(2.4rem,11vw,8rem)] leading-none font-black tracking-[0.12em] text-pearl" />
        <p className="relative mt-6 font-display text-sm tracking-[0.3em] text-glow uppercase sm:text-lg">A World Where Oceans Never Sleep.</p>
        <BlurText text="Aquelyra is an ocean planet where water remembers, coral speaks, forests glow and an ancient civilization thrives beneath the waves." delay={90} animateBy="words" className="relative mt-5 max-w-2xl justify-center text-pearl/75 sm:text-lg" />
        <Magnet padding={80} magnetStrength={3} wrapperClassName="relative mt-9 inline-block">
          <button onClick={() => document.getElementById("overview")?.scrollIntoView({ behavior: "smooth" })} className="rounded-full bg-glow px-8 py-3.5 font-display text-xs font-bold tracking-[0.25em] text-abyss uppercase shadow-[0_0_36px_rgb(32_217_210/0.6)]">Explore the Planet</button>
        </Magnet>
        <div className="relative mt-14 grid w-full max-w-3xl gap-3 sm:grid-cols-3">{stats.map(([l, v]) => <div key={l} className="glass rounded-2xl px-4 py-4"><div className="font-display text-2xl font-bold text-glow">{v}</div><div className="text-[11px] tracking-[0.2em] text-pearl/60 uppercase">{l}</div></div>)}</div>
      </>}
      <ChevronDown className="absolute bottom-6 animate-bounce text-glow/70" />
    </section>
  );
}
