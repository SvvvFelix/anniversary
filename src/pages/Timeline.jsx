import { TIMELINE } from "../data.js";

export default function Timeline() {
  return (
    <section>
      <div className="wrap">
        <h2>Cerita kita</h2>
        <p className="lead">Beberapa momen penting. Ganti teks dan tanggalnya dengan kenangan kalian.</p>
        <div className="tl">
          {TIMELINE.map((e) => (
            <article key={e.t} className="rv"><time>{e.d}</time><h3>{e.t}</h3><p>{e.p}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}
