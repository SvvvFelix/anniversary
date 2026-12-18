import { useState, useEffect } from "react";
import { breakdown } from "../utils.js";

export default function Finale() {
  const lines = ["Selamat 2 tahun, Valeria.", "Terima kasih sudah bertahan, tertawa, dan tumbuh bersamaku.", "Aku mencintaimu, hari ini dan selamanya"];
  const notes = ["Kamu rumah tempat aku pulang", "Kamu alasan aku tersenyum setiap hari", "Dua tahun, dan aku masih jatuh cinta padamu", "Aku tak sabar menuju tahun ke-3 bersamamu"];
  const [n, setN] = useState(0);
  const [k, setK] = useState(0);
  const total = lines.reduce((a, l) => a + l.length, 0);
  const done = n >= total;
  useEffect(() => { if (n >= total) return; const t = setTimeout(() => setN(n + 1), 42); return () => clearTimeout(t); }, [n]);
  useEffect(() => { const t = setInterval(() => setK((x) => (x + 1) % notes.length), 3200); return () => clearInterval(t); }, []);
  let left = n;
  const parts = lines.map((l) => { const x = Math.max(0, Math.min(l.length, left)); left -= l.length; return [l.slice(0, x), l.slice(x)]; });
  const cur = parts.findIndex((p) => p[1].length > 0);
  const love = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    for (let i = 0; i < 28; i++) {
      const s = document.createElement("span");
      s.className = "tp"; s.textContent = ["♥", "💗", "💖", "💕"][i % 4];
      s.style.left = r.left + r.width / 2 + "px"; s.style.top = r.top + r.height / 2 + "px";
      s.style.setProperty("--tx", (Math.random() - 0.5) * 360 + "px");
      s.style.setProperty("--ty", -(80 + Math.random() * 220) + "px");
      s.style.fontSize = 14 + Math.random() * 22 + "px";
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }
  };
  return (
    <div className="finale">
      <div className="hb" aria-hidden="true"><i /><i /><i /><b>💗</b></div>
      <h2 className="thanks-h">Terima kasih, sayang</h2>
      {parts.map((p, i) => (
        <p key={i} className="q q2 tw">
          <span>{p[0]}</span>{cur === i && <span className="caret" />}<span className="ghost">{p[1]}</span>
          {i === 2 && done && <span className="hrt"> 💗</span>}
        </p>
      ))}
      <p className={"sub sig" + (done ? " on" : "")}>Savior Podung · 14 Januari 2027</p>
      <div className="notes"><span key={k} className="note">{notes[k]}</span></div>
      <p className="days">Sudah {breakdown(new Date()).days.toLocaleString("id-ID")} hari aku jatuh cinta padamu</p>
      <button className="btn" onClick={love}>Ledakkan cinta ♥</button>
    </div>
  );
}
