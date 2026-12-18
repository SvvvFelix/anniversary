import { useMemo } from "react";

export default function Hero() {
  const hearts = useMemo(() => Array.from({ length: 14 }, (_, i) => ({
    left: (i * 73) % 100, size: 14 + (i * 7) % 22, delay: (i * 1.3) % 9, dur: 7 + (i % 5) * 1.5
  })), []);
  return (
    <header className="hero">
      {hearts.map((h, i) => (
        <span key={i} className="heart" aria-hidden="true"
          style={{ left: h.left + "%", fontSize: h.size, animationDelay: h.delay + "s", animationDuration: h.dur + "s" }}>♥</span>
      ))}
      <div className="wrap">
        <p className="sub">Untuk kamu, dengan seluruh cintaku</p>
        <h1>Savior<span className="amp">&</span>Valeria</h1>
        <div className="two" aria-label="2 tahun">2</div>
        <p className="sub">tahun bersama · 14 Januari 2025 – 14 Januari 2027</p>
        <a className="btn" href="#waktu">Lihat perjalanan kami</a>
      </div>
    </header>
  );
}
