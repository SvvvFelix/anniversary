import { useState, useEffect } from "react";
import { bgm } from "../audio.js";

export default function MusicBtn() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const a = bgm(); if (!a) return;
    const p = () => setOn(true), q = () => setOn(false);
    a.addEventListener("play", p); a.addEventListener("pause", q);
    setOn(!a.paused);
    return () => { a.removeEventListener("play", p); a.removeEventListener("pause", q); };
  }, []);
  const toggle = () => {
    const a = bgm(); if (!a) return;
    if (a.paused) { a.volume = 0.7; const p = a.play(); if (p && p.catch) p.catch(() => {}); } else a.pause();
  };
  return (
    <button className={"mus" + (on ? " on" : "")} onClick={toggle} aria-label={on ? "Jeda musik" : "Putar musik"} aria-pressed={on}>
      <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
    </button>
  );
}
