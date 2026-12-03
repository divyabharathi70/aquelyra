const glows = { cyan: "hover:border-glow/60 hover:shadow-[0_0_44px_-8px_rgb(32_217_210/0.5)]", violet: "hover:border-mystic/60 hover:shadow-[0_0_44px_-8px_rgb(130_103_232/0.55)]" };
export default function GlassCard({ children, className = "", glow = "cyan", interactive = false, ...p }) {
  return <div className={`glass relative rounded-2xl transition-all duration-500 ${interactive ? `${glows[glow]} hover:-translate-y-1` : ""} ${className}`} {...p}>{children}</div>;
}
