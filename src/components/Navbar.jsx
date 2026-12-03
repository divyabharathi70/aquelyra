import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X, Waves } from "lucide-react";
import { navLinks } from "@/data/navigation";
export default function Navbar() {
  const [active, setActive] = useState("hero"), [open, setOpen] = useState(false), [scrolled, setScrolled] = useState(false);
  const progress = useSpring(useScroll().scrollYProgress, { stiffness: 120, damping: 28 });
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(({ id }) => { const el = document.getElementById(id); el && o.observe(el); });
    const s = () => setScrolled(scrollY > 40); s(); addEventListener("scroll", s, { passive: true });
    return () => { o.disconnect(); removeEventListener("scroll", s); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    const k = (e) => e.key === "Escape" && setOpen(false); addEventListener("keydown", k);
    return () => { document.body.style.overflow = prev; removeEventListener("keydown", k); };
  }, [open]);
  const go = (id) => { setOpen(false); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 60); };
  return (
    <>
      <motion.div className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-sea via-glow to-mystic" style={{ scaleX: progress }} />
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
        <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.2 }} aria-label="Primary" className={`flex w-full max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 glass neon-border`}>
          <button onClick={() => go("hero")} className="flex items-center gap-2.5" aria-label="Aquelyra – top"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-glow/20 ring-1 ring-glow/50"><Waves className="h-4 w-4 text-glow" /></span><span className="font-display text-sm font-bold tracking-[0.35em]">AQUELYRA</span></button>
          <ul className="hidden items-center gap-1 xl:flex">{navLinks.map(({ id, label }) => <li key={id}><button onClick={() => go(id)} className={`relative rounded-full px-3.5 py-2 font-display text-[10px] tracking-[0.2em] uppercase transition-colors ${active === id ? "text-abyss" : "text-pearl/70 hover:text-glow"}`}>{active === id && <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-glow shadow-[0_0_22px_rgb(32_217_210/0.6)]" />}{label}</button></li>)}</ul>
          <button onClick={() => setOpen(true)} className="flex h-10 w-10 items-center justify-center rounded-full border border-glow/40 text-glow xl:hidden" aria-label="Open navigation"><Menu className="h-5 w-5" /></button>
        </motion.nav>
      </header>
      <AnimatePresence>{open && (
        <motion.div role="dialog" aria-modal="true" className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-abyss/95 px-6 py-6 backdrop-blur-xl" initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }} animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }} exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }} transition={{ duration: 0.7 }}>
          <div className="flex items-center justify-between"><span className="font-display text-sm font-bold tracking-[0.35em]">AQUELYRA</span><button onClick={() => setOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-glow/40 text-glow" aria-label="Close navigation"><X className="h-5 w-5" /></button></div>
          <ul className="my-auto grid gap-1 py-8 sm:grid-cols-2 sm:gap-x-10">{navLinks.map(({ id, label, index }, i) => <motion.li key={id} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.05 }}><button onClick={() => go(id)} className={`flex w-full items-baseline gap-4 border-b border-pearl/10 py-3.5 text-left ${active === id ? "text-glow" : "hover:text-glow"}`}><span className="font-display text-[11px] text-mystic">{index}</span><span className="font-display text-xl tracking-[0.15em] uppercase sm:text-2xl">{label}</span></button></motion.li>)}</ul>
        </motion.div>)}</AnimatePresence>
    </>
  );
}
