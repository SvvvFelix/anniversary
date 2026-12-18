import { ANNIV } from "../data.js";
import { breakdown, useNow } from "../utils.js";

export default function Counter() {
  const now = useNow();
  const t = breakdown(now);
  const left = Math.ceil((ANNIV - now) / 864e5);
  const items = [["Tahun", t.y], ["Bulan", t.m], ["Hari", t.d], ["Jam", t.h]];
  const pad = (n) => String(n).padStart(2, "0");
  return (
    <section id="waktu">
      <div className="wrap">
        <h2>Waktu yang kita lewati</h2>
        <p className="lead">Setiap detik sejak 14 Januari 2025 adalah detik yang aku syukuri.</p>
        <div className="counter">
          {items.map(([l, v]) => <div className="unit" key={l}><b>{pad(v)}</b><span>{l}</span></div>)}
        </div>
        <p className="total">
          {t.days.toLocaleString("id-ID")} hari, {pad(t.h)}:{pad(t.mi)}:{pad(t.s)} bersama kamu.
        </p>
        <div className="countdown">
          {left > 0
            ? <p>Menuju anniversary ke-2<strong>{left} hari lagi</strong>Sampai 14 Januari 2027</p>
            : <p><strong>Selamat anniversary ke-2, sayang 💗</strong></p>}
        </div>
      </div>
    </section>
  );
}
