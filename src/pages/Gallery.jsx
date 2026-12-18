import { useState, useEffect } from "react";
import { PHOTOS, PHOTO_URLS } from "../data";
import Heart from "../components/Heart";

export default function Gallery() {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const f = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, []);
  const hasPhotos = PHOTO_URLS.length > 0;
  return (
    <section>
      <div className="wrap">
        <h2>Galeri kita</h2>
        <p className="lead">
          {hasPhotos ? "Ketuk foto untuk memperbesar." : "Foto di bawah masih contoh. Ketuk salah satunya untuk memperbesar."}
        </p>
        <div className="grid">
          {PHOTOS.map((p, i) => (
            <button key={p} className="ph" onClick={() => setOpen(i)} aria-label={"Buka " + p}>
              {PHOTO_URLS[i] ? (
                <>
                  <img src={PHOTO_URLS[i]} alt={p} loading="lazy" />
                  <span className="cap">{p}</span>
                </>
              ) : (
                <>
                  <Heart />
                  {p}
                </>
              )}
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <div className="lb" onClick={() => setOpen(null)} role="dialog" aria-label="Foto diperbesar">
          {PHOTO_URLS[open] ? (
            <img src={PHOTO_URLS[open]} alt={PHOTOS[open]} />
          ) : (
            <div>
              <Heart />
              {PHOTOS[open]}
              <small>Foto dummy · ketuk di mana saja untuk menutup</small>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
