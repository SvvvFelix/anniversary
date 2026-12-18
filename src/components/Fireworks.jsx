import { useEffect, useRef } from "react";

export default function Fireworks() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d");
    let w, h, raf, parts = [], last = 0;
    const size = () => { w = c.width = window.innerWidth; h = c.height = window.innerHeight; };
    size();
    window.addEventListener("resize", size);
    const cols = ["#ff4d94", "#ffb3d1", "#ffffff", "#ff8fc0", "#ffd9a8"];
    const burst = (px, py) => {
      const col = cols[Math.floor(Math.random() * cols.length)], heart = Math.random() < 0.5;
      for (let i = 0; i < 70; i++) {
        let vx, vy;
        if (heart) {
          const t = (i / 70) * Math.PI * 2;
          vx = 16 * Math.pow(Math.sin(t), 3) * 0.28;
          vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.28;
        } else {
          const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 5;
          vx = Math.cos(a) * s; vy = Math.sin(a) * s;
        }
        parts.push({ x: px, y: py, vx, vy, life: 1, col });
      }
    };
    const loop = (t) => {
      x.globalCompositeOperation = "destination-out";
      x.fillStyle = "rgba(0,0,0,0.18)";
      x.fillRect(0, 0, w, h);
      x.globalCompositeOperation = "lighter";
      if (t - last > 420) { last = t; burst(w * (0.15 + Math.random() * 0.7), h * (0.12 + Math.random() * 0.4)); }
      parts = parts.filter((p) => p.life > 0.02);
      parts.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.045; p.vx *= 0.985; p.life *= 0.975;
        x.globalAlpha = p.life; x.fillStyle = p.col;
        x.beginPath(); x.arc(p.x, p.y, 2.2, 0, 6.283); x.fill();
      });
      x.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    };
    burst(w / 2, h * 0.3);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} className="fw" aria-hidden="true" />;
}
