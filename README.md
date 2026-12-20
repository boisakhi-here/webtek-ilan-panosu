# Staj ve İş İlanı Panosu

**Ad Soyad:** Afrin Anwar Boisakhi
**Yayın adresi (GitHub Pages):** https://boisakhi-here.github.io/webtek-ilan-panosu/
**Depo:** https://github.com/boisakhi-here/webtek-ilan-panosu

ISE-201 Web Teknolojileri dönem ödevi, Sakarya Üniversitesi, 2026-2027 Güz.
Öğrencilerin staj ve iş ilanlarını görebildiği, alana göre süzüp arayabildiği, ilgilendiği ilanları kendi listesine ekleyebildiği ve başvuru bırakabildiği bir sayfa. Sunucu yok; yalnızca HTML, CSS ve JavaScript kullandım.

Sayfayı yerelde denemek için VS Code'da Live Server ile `index.html` dosyasını açın (`file://` ile çalışmaz).

## Adımlar

- **Adım 0 - Depo ve yayın:** GitHub'da herkese açık `webtek-ilan-panosu` deposunu açtım, bilgisayarıma indirdim, ilk `index.html` dosyasını gönderdim ve Settings → Pages bölümünden `main` dalı ve kök dizin ile yayını açtım.
- **Adım 1 - Anlamsal iskelet:** Sayfayı `header`, `nav`, `main`, iki `section` ve `footer` ile kurdum. İlanlar için `#durum` ve `#ilanlar` öğelerini koydum. `lang="tr"`, `charset` ve `viewport` etiketleri var.
- **Adım 2 - Başvuru formu:** `#basvuru` formunda ad soyad, e-posta, telefon (05 ile başlayan 11 rakam, `pattern` ve `title` ile), GitHub/CV bağlantısı, alan seçimi ve onay kutusu var. Hepsi zorunlu ve her alanın `label` ile bağlı bir etiketi var. `form.js` gönderimde sayfanın yenilenmesini engelliyor, "Başvurunuz alındı." yazıyor ve formu temizliyor.
- **Adım 3 - Tema:** `stil.css` dosyasında CSS özel değişkenleri kullandım. Ana renk, bana özel hesaplanan ton değerinden (`--ton: 199`) `--ana: hsl(var(--ton) 60% 35%)` ile üretiliyor.
- **Adım 4 - Duyarlı ızgara:** İlan kartları `repeat(auto-fit, minmax(...))` ile Grid içinde diziliyor. Telefonda tek sütun, geniş ekranda birden fazla sütun oluyor.
- **Adım 5 - Veriden ilan üretmek:** `ilanlar.json` dosyasını `fetch` ile okuyorum. Yanıt başarısızsa durum koduyla hata fırlatıyorum, başarılıysa `response.json()` ile okuyorum. Kendi uydurduğum 9 ve 10 numaralı iki ilanı ekledim. Sayfa `yukleniyor`, `bos`, `hata` ve `veri` durumlarını `data-durum` ile gösteriyor.
- **Adım 6 - Süzgeç ve arama:** `#alan` seçim kutusu ve `#arama` kutusu `filter()` ile birlikte çalışıyor. Arama firma adı ve pozisyonda büyük/küçük harfe bakmadan yapılıyor. Sonuç yoksa `bos` durumu görünüyor.
- **Adım 7 - Başvuracaklarım:** Her kartta `.basvur` düğmesi "Listeme ekle" / "Listemden çıkar" olarak değişiyor. İlan numaraları `basvuracaklarim` anahtarıyla localStorage'da sayı dizisi olarak saklanıyor, sayfa yenilenince korunuyor. `#liste-sayisi` listedeki ilan sayısını gösteriyor. Tek bir dinleyiciyle (olay delegasyonu) tüm düğmeleri yönetiyorum; `dataset` ile gelen metin id'sini `Number()` ile sayıya çeviriyorum.
- **Adım 8 - Modüller:** Veriyi getiren kodu `veri.js` içine taşıdım (`export async function ilanlariGetir`). `app.js` onu `import { ilanlariGetir } from "./veri.js"` ile alıyor ve `index.html` içinde `type="module"` kullanıyorum.

## Yapay zekâ kullanımı

Bu ödevde Claude yapay zekâ asistanını kullandım:

Bu projeyi geliştirirken yapay zekâ araçlarından bazı konularda destek aldım. Özellikle JavaScript kodlarını anlamak, karşılaştığım hataları çözmek ve bazı bölümlerin geliştirilmesi konusunda yardım aldım. Kodları inceleyerek, açıklamaları okuyarak ve projeyi kendim test ederek ilerledim.
