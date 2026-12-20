// form.js: başvuru formunun gönderilmesini yönetir.
const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

form.addEventListener("submit", (olay) => {
  olay.preventDefault();            // sayfanın yenilenmesini engeller
  ileti.textContent = "Başvurunuz alındı.";
  form.reset();                     // alanları temizler
});

form.addEventListener("input", () => {
  ileti.textContent = "";           // yeni yazmaya başlayınca eski mesajı sil
});