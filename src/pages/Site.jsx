import Hero from "./Hero.jsx";
import Counter from "./Counter.jsx";
import Timeline from "./Timeline.jsx";
import Gallery from "./Gallery.jsx";
import Reasons from "./Reasons.jsx";
import Impian from "./Impian.jsx";
import Letter from "./Letter.jsx";
import Kejutan from "./Kejutan.jsx";
import { COUPLE } from "../data.js";

export default function Site({ page }) {
  return (
    <>
      {page === "beranda" && <><Hero /><Counter /></>}
      {page === "cerita" && <Timeline />}
      {page === "galeri" && <Gallery />}
      {page === "alasan" && <Reasons />}
      {page === "impian" && <Impian />}
      {page === "surat" && <Letter />}
      {page === "kejutan" && <Kejutan />}
      <footer>Dibuat dengan cinta oleh {COUPLE.me}, untuk {COUPLE.her} 💗</footer>
    </>
  );
}
