import Reveal from "@/components/Reveal";
// Responsive image strip: 1 image = wide, 2 = two-up, 3 = three-up
export default function Gallery({ items, className = "" }) {
  const cols = items.length === 1 ? "" : items.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3";
  return (
    <div className={`grid gap-4 ${cols} ${className}`}>
      {items.map((it, i) => (
        <Reveal key={it.src} delay={i * 0.08}>
          <figure className="glass group relative aspect-[4/3] overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1 hover:border-glow/60 hover:shadow-[0_0_44px_-8px_rgb(32_217_210/0.5)]">
            <img src={it.src} alt={it.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-abyss/60 via-transparent to-transparent" />
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
