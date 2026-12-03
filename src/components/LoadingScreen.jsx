import { useEffect, useState } from "react";
import { motion } from "motion/react";
const MSG = ["Calibrating pressure hull…", "Reading tidal signatures…", "Syncing with Aquarian network…", "Awakening bioluminescence…", "Entering Aquelyra."];
const B = Array.from({ length: 16 }, (_, i) => ({ l: (i * 37 + 11) % 100, s: 4 + ((i * 5) % 10), d: (i * 0.43) % 4, t: 4 + (i % 5) }));
export default function LoadingScreen({ onComplete }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf, to; const st = performance.now();
    const tick = (n) => { const t = Math.min((n - st) / 2900, 1); setP(Math.round((1 - (1 - t) ** 3) * 100)); if (t < 1) raf = requestAnimationFrame(tick); else to = setTimeout(onComplete, 500); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); clearTimeout(to); };
  }, [onComplete]);
  return (
    <motion.div role="status" aria-label="Loading Aquelyra" className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-abyss" exit={{ opacity: 0, scale: 1.25, filter: "blur(14px)" }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#0b3550_0%,#061827_65%)]" />
      {B.map((b, i) => <span key={i} className="animate-rise absolute -bottom-6 rounded-full border border-glow/40 bg-glow/10" style={{ left: `${b.l}%`, width: b.s, height: b.s, animationDelay: `${b.d}s`, animationDuration: `${b.t}s` }} />)}
      <div className="relative flex h-52 w-52 items-center justify-center sm:h-64 sm:w-64">
        {[0, 0.8, 1.6].map((d) => <span key={d} className="animate-pulse-ring absolute inset-6 rounded-full border border-glow/60" style={{ animationDelay: `${d}s` }} />)}
        <div className="h-24 w-24 rounded-full bg-[radial-gradient(circle_at_35%_30%,#d8faff,#20d9d2_45%,#8267e8_100%)] shadow-[0_0_60px_10px_rgb(32_217_210/0.45)]" />
      </div>
      <h1 className="text-glow relative mt-8 font-display text-3xl font-black tracking-[0.5em] sm:text-4xl">AQUELYRA</h1>
      <p className="relative mt-3 h-5 font-display text-[11px] tracking-[0.3em] text-glow/80 uppercase">{MSG[Math.min(Math.floor(p / 21), 4)]}</p>
      <div className="relative mt-8 w-64 sm:w-80"><div className="mb-2 flex justify-between font-display text-[10px] tracking-[0.25em] text-pearl/60 uppercase"><span>Depth {(p * 110).toLocaleString()} m</span><span>{p}%</span></div>
        <div className="h-[3px] overflow-hidden rounded-full bg-pearl/10"><div className="h-full bg-gradient-to-r from-sea via-glow to-mystic" style={{ width: `${p}%` }} /></div></div>
    </motion.div>
  );
}
