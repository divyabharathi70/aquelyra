import { motion } from "motion/react";
export default function Portal() {
  return (
    <div aria-hidden className="pointer-events-none relative flex h-40 items-center justify-center overflow-hidden">
      {[0, 1, 2].map((i) => <motion.span key={i} className="absolute rounded-full border border-glow/40" style={{ boxShadow: "0 0 30px rgb(130 103 232/.35)" }} initial={{ width: 20, height: 20, opacity: 0 }} whileInView={{ width: 160 + i * 220, height: 40 + i * 40, opacity: [0, 0.9, 0.25] }} viewport={{ once: true }} transition={{ duration: 1.6, delay: i * 0.2 }} />)}
      <motion.span className="h-px bg-gradient-to-r from-transparent via-glow to-transparent" initial={{ width: 0 }} whileInView={{ width: "70%" }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
    </div>
  );
}
