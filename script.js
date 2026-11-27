// WhatsApp numarası (ülke koduyla, boşluksuz) — index.html'deki numaralarla birlikte güncelleyin
const WHATSAPP = "905074551483";

const nav = document.getElementById("nav");
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 20));

burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  menu.classList.toggle("open");
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  burger.classList.remove("open");
  menu.classList.remove("open");
}));

const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text =
    `Merhaba, randevu almak istiyorum.%0A` +
    `Ad Soyad: ${encodeURIComponent(f.get("ad"))}%0A` +
    `Telefon: ${encodeURIComponent(f.get("tel"))}%0A` +
    `Hizmet: ${encodeURIComponent(f.get("hizmet"))}%0A` +
    `Tercih: ${encodeURIComponent(f.get("tercih"))}%0A` +
    `Mesaj: ${encodeURIComponent(f.get("mesaj") || "-")}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${text}`, "_blank");
});
