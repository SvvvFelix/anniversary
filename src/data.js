// ✏️ Ubah data pasangan, tanggal, cerita, alasan, dan impian di file ini.


export const COUPLE = { me: "Savior Podung", her: "Valeria Margaretha Rambitan" };

export const START = new Date(2025, 0, 14, 0, 0, 0);   // 14 Januari 2025

export const ANNIV = new Date(2027, 0, 14, 0, 0, 0);   // anniversary 2 tahun

export const TIMELINE = [
  { d: "14 Januari 2025", t: "Hari kita resmi jadian", p: "Hari ketika dua cerita menjadi satu. Tulis kenangan hari itu di sini." },
  { d: "Isi tanggalnya", t: "Kencan pertama kita", p: "Tempat, makanan, dan hal kecil yang bikin kita senyum seharian." },
  { d: "Isi tanggalnya", t: "Perjalanan bareng pertama", p: "Ceritakan momen paling seru atau paling lucu dari perjalanan itu." },
  { d: "14 Januari 2026", t: "Satu tahun pertama", p: "Kita sudah melewati satu tahun penuh tawa, rindu, dan belajar bersama." },
  { d: "14 Januari 2027", t: "Dua tahun bersama", p: "Dan cerita kita masih terus kita tulis." },
];

export const PHOTOS = ["Foto pertama kita","Kencan favorit","Senyum kamu","Liburan bersama","Momen random","Hari spesial","Makan bareng","Jalan-jalan sore","Selfie berdua","Hari ulang tahun","Momen lucu","Foto terbaru"];

export const REASONS = [
  ["Tawa kamu", "Tawa kamu bisa mengubah hari yang berat jadi ringan."],
  ["Sabarmu", "Kamu sabar menghadapi aku, bahkan di hari-hari aku sulit dimengerti."],
  ["Rumahku", "Bersama kamu, aku merasa pulang ke tempat yang paling nyaman."],
  ["Dukunganmu", "Kamu percaya padaku, bahkan saat aku sendiri ragu."],
  ["Hal kecil", "Pesan singkat dan perhatian kecilmu berarti banyak buatku."],
  ["Masa depan", "Aku selalu semangat membayangkan masa depan yang ada kamu di dalamnya."],
];

export const WISHES = [
  "Liburan berdua ke tempat impian kita",
  "Foto studio berdua dengan baju kembar",
  "Menabung bersama untuk sesuatu yang kita mau",
  "Masak bareng dan makan malam di rumah",
  "Menonton matahari terbenam bersama",
  "Merayakan anniversary ke-3",
];

export const PAGES = [["beranda", "Beranda"], ["cerita", "Cerita"], ["galeri", "Galeri"], ["alasan", "Alasan"], ["impian", "Impian 2027"], ["surat", "Surat"], ["kejutan", "Kejutan"]];

// 📷 Taruh foto asli di src/assets/photos/ dengan nama 1.jpg, 2.jpg, ... (maksimal 12).
// Foto otomatis dipakai di galeri. Kalau folder kosong, galeri menampilkan kotak dummy.
const photoModules = import.meta.glob("./assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  query: "?url",
  import: "default",
});
export const PHOTO_URLS = Object.keys(photoModules)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((k) => photoModules[k]);
