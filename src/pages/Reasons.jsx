import { useState } from "react";
import { REASONS } from "../data.js";

export default function Reasons() {
  const [open, setOpen] = useState({});
  return (
    <section>
      <div className="wrap">
        <h2>Kenapa aku sayang kamu</h2>
        <p className="lead">Ketuk kartunya untuk membaca alasannya.</p>
        <div className="cards">
          {REASONS.map(([t, r], i) => (
            <button key={t} className={"card rv" + (open[i] ? " open" : "")} aria-pressed={!!open[i]}
              onClick={() => setOpen({ ...open, [i]: !open[i] })}>
              {open[i] ? r : t}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
