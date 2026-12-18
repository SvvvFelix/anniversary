import { useState } from "react";
import Heart from "./Heart.jsx";

export default function Intro({ onEnter }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={"intro" + (open ? " is-open" : "")}>
      <h1 className="script">Happy Anniversary, Love !</h1>
      <div className="env">
        <div className="lt"><p style={{ margin: 0 }}>Untuk Valeria, dua tahun bersamamu adalah hadiah terindah.</p><small>Savior</small></div>
        <div className="fr" />
        <div className="fl" />
        <button className="seal" onClick={() => setOpen(true)} aria-label="Buka amplop"><Heart /></button>
      </div>
      {!open
        ? <p className="hint">ketuk amplop untuk melihat kejutannya…</p>
        : <button className="btn enter" onClick={onEnter}>Masuk ke dalam 💗</button>}
    </div>
  );
}
