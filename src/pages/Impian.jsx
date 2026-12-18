import { useState } from "react";
import { WISHES } from "../data.js";

export default function Impian() {
  const [done, setDone] = useState({});
  const n = Object.values(done).filter(Boolean).length;
  return (
    <section><div className="wrap">
      <h2>Impian kita di 2027</h2>
      <p className="lead">Daftar hal yang ingin kita lakukan bersama. Ketuk untuk menandai yang sudah terwujud.</p>
      <div className="bar"><div style={{ width: (n / WISHES.length) * 100 + "%" }} /></div>
      {WISHES.map((w, i) => (
        <button key={w} className={"wish rv" + (done[i] ? " done" : "")} aria-pressed={!!done[i]}
          onClick={() => setDone({ ...done, [i]: !done[i] })}>
          <i>{done[i] ? "✓" : ""}</i><span>{w}</span>
        </button>
      ))}
      <p className="total">{n} dari {WISHES.length} impian terwujud</p>
    </div></section>
  );
}
