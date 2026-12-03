import SectionHeading from "@/components/SectionHeading";
import GlassCard from "@/components/GlassCard";
import Planet3D from "@/components/Planet3D";
import Reveal from "@/components/Reveal";
const facts = [["Planet Type", "Oceanic Superplanet"], ["Age", "8.7 billion years"], ["Ocean Coverage", "94%"], ["Moons", "3"], ["Gravity", "1.2 Earth gravity"], ["Day Duration", "31 hours"], ["Average Temperature", "18°C"]];
export default function PlanetOverview() {
  return (
    <section id="overview" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="02" eyebrow="Planet Overview" title="An Ocean Superplanet" subtitle="A world older than most stars' light, wrapped in a single living sea." />
      <Reveal className="glass neon-border relative mx-auto mt-14 h-64 max-w-4xl overflow-hidden rounded-3xl sm:h-96">
        <img src="/images/img02.jpg" alt="A glowing crystal formation rising from the Aquelyran seabed" className="h-full w-full object-cover object-center" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-abyss/70 via-transparent to-transparent" />
      </Reveal>
      <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative mx-auto h-80 w-full max-w-md sm:h-[26rem]"><Planet3D /></Reveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {facts.map(([k, v], i) => <Reveal key={k} delay={i * 0.06}><GlassCard interactive className="p-5"><div className="text-[11px] tracking-[0.25em] text-glow uppercase">{k}</div><div className="mt-1 font-display text-lg text-pearl">{v}</div></GlassCard></Reveal>)}
        </div>
      </div>
    </section>
  );
}
