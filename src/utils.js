import { useState, useEffect } from "react";
import { START } from "./data.js";

export function breakdown(now) {
  let y = now.getFullYear() - START.getFullYear();
  let m = now.getMonth() - START.getMonth();
  let d = now.getDate() - START.getDate();
  if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  const ms = now - START;
  return { y, m, d, h: now.getHours(), mi: now.getMinutes(), s: now.getSeconds(), days: Math.floor(ms / 864e5) };
}

export function useNow() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(i); }, []);
  return now;
}
