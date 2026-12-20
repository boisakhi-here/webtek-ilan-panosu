// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let yuklendi = false;
let basvuracaklarim = listeyiOku();

// localStorage'dan id dizisini okur. Kayıt yoksa ya da bozuksa boş dizi döner.
function listeyiOku() {
  try {
    const kayit = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(kayit) ? kayit.map(Number) : [];
  } catch {
    return [];
  }
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

function listeyiKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(basvuracaklarim));
  sayaciGuncelle();
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Kartın düğme yazısını ve görünümünü listedeki duruma göre ayarlar.
function kartiGuncelle(li, listede) {
  li.classList.toggle("listede", listede);
  const dugme = li.querySelector(".basvur");
  dugme.textContent = listede ? "Listemden çıkar" : "Listeme ekle";
  dugme.setAttribute("aria-pressed", String(listede));
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  kartiGuncelle(li, basvuracaklarim.includes(ilan.id));
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Büyük/küçük harf ve Türkçe aksan farkını yok sayar: "ÇINAR", "çınar" ve "cinar" aynı sayılır.
function duzle(metin) {
  return metin
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Alan süzgeci ve arama kutusunu birlikte uygular.
function suz() {
  if (!yuklendi) return; // veri gelmeden ya da hata varken durumu bozma
  const alan = $("#alan").value;
  const aranan = duzle($("#arama").value.trim());

  const sonuc = ilanlar.filter((ilan) => {
    const alanUyuyor = alan === "" || ilan.alan === alan;
    const aramaUyuyor =
      duzle(ilan.pozisyon).includes(aranan) || duzle(ilan.firma).includes(aranan);
    return alanUyuyor && aramaUyuyor;
  });
  ciz(sonuc);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }

    ilanlar = await yanit.json(); // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.

    yuklendi = true;
    suz();
  } catch (hata) {
    yuklendi = false;
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

// Olaylar
$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

// Olay delegasyonu: tek dinleyici #ilanlar üzerinde, tüm .basvur düğmelerini yakalar.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const kartOgesi = dugme.closest(".kart");
  const id = Number(kartOgesi.dataset.id); // dataset her zaman metindir
  const listede = basvuracaklarim.includes(id);

  basvuracaklarim = listede
    ? basvuracaklarim.filter((numara) => numara !== id)
    : [...basvuracaklarim, id];

  listeyiKaydet();
  kartiGuncelle(kartOgesi, !listede);
});

sayaciGuncelle();
baslat();