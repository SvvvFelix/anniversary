import { useState, useMemo } from "react";
import Fireworks from "../components/Fireworks.jsx";
import Finale from "../components/Finale.jsx";

export default function Kejutan() {
  const [yes, setYes] = useState(false);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const dodge = () => setOff({ x: Math.round((Math.random() - 0.5) * 220), y: Math.round((Math.random() - 0.5) * 120) });
  const bits = useMemo(() => Array.from({ length: 170 }, (_, i) => ({ l: Math.random() * 100, s: 14 + Math.random() * 30, d: Math.random() * 3, t: 5 + Math.random() * 5, c: ["♥", "💗", "💖", "💕", "♥"][i % 5] })), []);
  return (
    <section className="fin"><div className="wrap">
      {yes && <Fireworks />}
      <div className={"conf" + (yes ? "" : " soft")} aria-hidden="true">{bits.slice(0, yes ? 40 : 60).map((b, i) => <span key={i} style={{ left: b.l + "%", fontSize: b.s, animationDelay: b.d + "s", animationDuration: b.t + "s" }}>{b.c}</span>)}</div>
      {!yes ? (<>
        <div className="bigheart" aria-hidden="true">💗</div>
        <h2>Satu pertanyaan terakhir</h2>
        <p className="q">Maukah kamu terus bersamaku di tahun-tahun berikutnya?</p>
        <div className="btns">
          <button className="btn" onClick={() => setYes(true)}>Mau 💗</button>
          <button className="btn ghost" style={{ transform: `translate(${off.x}px,${off.y}px)` }}
            onMouseEnter={dodge} onTouchStart={dodge} onClick={dodge}>Tidak</button>
        </div>
      </>) : (<>
        <Finale />
        
        
        
      </>)}
    </div></section>
  );
}
