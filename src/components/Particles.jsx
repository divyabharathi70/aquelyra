import { useEffect, useRef } from "react";
export default function Particles({ count = 70 }) {
  const r = useRef();
  useEffect(() => {
    const c = r.current, x = c.getContext("2d"); let w, h, id;
    const rs = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
    rs(); addEventListener("resize", rs);
    const p = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2 + 0.5, s: Math.random() * 0.5 + 0.15, v: Math.random() < 0.3 }));
    const f = () => {
      x.clearRect(0, 0, w, h);
      p.forEach((q) => {
        q.y -= q.s; q.x += Math.sin(q.y / 40) * 0.3;
        if (q.y < -5) { q.y = h + 5; q.x = Math.random() * w; }
        x.beginPath(); x.arc(q.x, q.y, q.r, 0, 7);
        x.fillStyle = q.v ? "rgba(130,103,232,.7)" : "rgba(32,217,210,.7)";
        x.shadowBlur = 10; x.shadowColor = x.fillStyle; x.fill();
      });
      id = requestAnimationFrame(f);
    };
    f();
    return () => { cancelAnimationFrame(id); removeEventListener("resize", rs); };
  }, [count]);
  return <canvas ref={r} className="pointer-events-none absolute inset-0 h-full w-full" />;
}
