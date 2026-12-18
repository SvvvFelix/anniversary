import { useMemo } from "react";

export default function Ambient() {
  const dots = useMemo(() => Array.from({ length: 28 }, (_, i) => ({ l: (i * 37) % 100, t: (i * 53) % 100, d: (i % 7) * 0.6, s: 2 + (i % 3) * 2 })), []);
  const hs = useMemo(() => Array.from({ length: 9 }, (_, i) => ({ l: 5 + i * 11, s: 12 + (i % 4) * 6, d: i * 1.8, t: 11 + (i % 3) * 3 })), []);
  return (
    <div className="amb" aria-hidden="true">
      <span className="orb o1" /><span className="orb o2" />
      {dots.map((d, i) => <span key={i} className="sp" style={{ left: d.l + "%", top: d.t + "%", width: d.s, height: d.s, animationDelay: d.d + "s" }} />)}
      {hs.map((h, i) => <span key={i} className="rh" style={{ left: h.l + "%", fontSize: h.s, animationDelay: h.d + "s", animationDuration: h.t + "s" }}>♥</span>)}
    </div>
  );
}
