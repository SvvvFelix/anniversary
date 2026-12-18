import { useState, useEffect } from "react";
import Ambient from "./components/Ambient.jsx";
import Nav from "./components/Nav.jsx";
import MusicBtn from "./components/MusicBtn.jsx";
import Intro from "./components/Intro.jsx";
import Site from "./pages/Site.jsx";
import { PAGES } from "./data.js";
import { playMusic } from "./audio.js";

export default function App() {
  const [stage, setStage] = useState("intro");
  const [page, setPage] = useState("beranda");
  const go = (p) => { setPage(p); window.scrollTo(0, 0); };
  useEffect(() => {
    const els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.setAttribute("data-in", "")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute("data-in", ""); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [page, stage]);
  useEffect(() => {
    const f = (e) => {
      for (let i = 0; i < 3; i++) {
        const s = document.createElement("span");
        s.className = "tp"; s.textContent = "♥";
        s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
        s.style.setProperty("--tx", (Math.random() - 0.5) * 90 + "px");
        s.style.fontSize = 12 + Math.random() * 14 + "px";
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 900);
      }
    };
    window.addEventListener("pointerdown", f);
    return () => window.removeEventListener("pointerdown", f);
  }, []);
  if (stage === "intro") return <Intro onEnter={() => { playMusic(); setStage("site"); }} />;
  const i = PAGES.findIndex((p) => p[0] === page);
  return (
    <>
      <Ambient />
      <MusicBtn />
      <Nav page={page} go={go} />
      <main key={page} className="page"><Site page={page} /></main>
      {i < PAGES.length - 1 && <div className="next"><button className="btn" onClick={() => go(PAGES[i + 1][0])}>Lanjut: {PAGES[i + 1][1]}</button></div>}
    </>
  );
}
