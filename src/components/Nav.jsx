import { useState, useEffect, useRef } from "react";
import { PAGES } from "../data.js";

export default function Nav({ page, go }) {
  const [pops, setPops] = useState([]);
  const ref = useRef(null);
  useEffect(() => {
    const b = ref.current && ref.current.querySelector(".on");
    if (b && b.scrollIntoView) b.scrollIntoView({ inline: "center", block: "nearest" });
  }, [page]);
  const tap = (e, k) => {
    const r = e.currentTarget.getBoundingClientRect(), id = Math.random();
    const hs = Array.from({ length: 6 }, (_, j) => ({ id: id + j, x: r.left + r.width / 2, y: r.bottom - 6, dx: (j - 2.5) * 20 }));
    setPops((p) => [...p, ...hs]);
    setTimeout(() => setPops((p) => p.filter((q) => !hs.includes(q))), 1000);
    go(k);
  };
  return (
    <><nav className="nav" aria-label="Halaman" ref={ref}>
      {PAGES.map(([k, l], n) => (
        <button key={k} style={{ "--i": n }} className={page === k ? "on" : ""} aria-current={page === k ? "page" : undefined} onClick={(e) => tap(e, k)}>{l}</button>
      ))}
    </nav>
      {pops.map((p) => <span key={p.id} className="npop" aria-hidden="true" style={{ left: p.x, top: p.y, "--dx": p.dx + "px" }}>♥</span>)}
    </>
  );
}
