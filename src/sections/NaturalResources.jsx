import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import { resources } from "@/data/resources";
function Spot({ r }) {
  return (
    <SpotlightCard spotlightColor="#20d9d2" className="glass h-full rounded-2xl p-6">
      <h3 className="text-xl font-bold text-glow">{r.name}</h3><p className="mt-1 text-pearl">{r.usage}</p><p className="mt-3 text-sm text-pearl/65">{r.props}</p>
      <div className="mt-5 flex gap-1" aria-label={`Rarity ${r.rarity} of 5`}>{[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-2 flex-1 rounded-full ${n <= r.rarity ? "bg-mystic shadow-[0_0_10px_#8267e8]" : "bg-pearl/10"}`} />)}</div>
      <p className="mt-2 text-[11px] tracking-[0.2em] text-pearl/55 uppercase">Rarity {r.rarity}/5 · {r.location}</p>
    </SpotlightCard>
  );
}
export default function NaturalResources() {
  return (
    <section id="resources" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="04" eyebrow="Natural Resources" title="Treasures of the Deep" subtitle="Three substances that power, heal and remember." />
      <Gallery className="mt-14" items={[{ src: "/images/img06.jpg", alt: "A luminous aquatic dragon coiling through a coral reef" }, { src: "/images/img07.jpg", alt: "Giant glowing jellyfish drifting in a violet cavern" }, { src: "/images/img08.jpg", alt: "Glass habitat domes among pearlescent coral" }]} />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{resources.map((r, i) => <Reveal key={r.name} delay={i * 0.06}><Spot r={r} /></Reveal>)}</div>
    </section>
  );
}
