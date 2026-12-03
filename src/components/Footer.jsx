import { navLinks } from "@/data/navigation";
export default function Footer() {
  return (
    <footer className="relative px-6 pt-24 pb-10 text-center">
      <h2 className="text-gradient mx-auto max-w-3xl font-display text-2xl font-bold sm:text-4xl">Some worlds are discovered. Others are waiting to be understood.</h2>
      <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2">
        {navLinks.map((l) => <li key={l.id}><a href={`#${l.id}`} className="font-display text-[10px] tracking-[0.25em] text-pearl/60 uppercase hover:text-glow">{l.label}</a></li>)}
      </ul>
      <p className="mt-8 text-xs text-pearl/40">AQUELYRA is a fictional world. © 2026</p>
    </footer>
  );
}
