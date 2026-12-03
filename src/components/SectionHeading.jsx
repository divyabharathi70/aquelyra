import { motion } from "motion/react";
export default function SectionHeading({ index, eyebrow, title, subtitle }) {
  return (
    <motion.div initial={{ opacity: 0, y: 36, filter: "blur(10px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9 }} className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
      <span className="font-display text-[11px] tracking-[0.35em] text-glow uppercase">{index} · {eyebrow}</span>
      <h2 className="text-glow text-3xl font-bold text-pearl sm:text-4xl md:text-5xl">{title}</h2>
      {subtitle && <p className="max-w-2xl text-base text-pearl/70 sm:text-lg">{subtitle}</p>}
    </motion.div>
  );
}
