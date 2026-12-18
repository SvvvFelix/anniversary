import songUrl from "./assets/batas-senja.mp3";

export const audio = new Audio(songUrl);
audio.loop = true;
audio.preload = "auto";


export const bgm = () => audio;

export function playMusic() {
  const a = bgm(); if (!a) return;
  a.volume = 0;
  const p = a.play(); if (p && p.catch) p.catch(() => {});
  let v = 0;
  const t = setInterval(() => { v = Math.min(0.7, v + 0.05); a.volume = v; if (v >= 0.7) clearInterval(t); }, 200);
}
