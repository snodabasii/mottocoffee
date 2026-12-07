# Motto Coffee

Web Programlama dersi (MBLP213) dönem sonu projesi. Motto Coffee, 2000’den beri hizmet veren **kurgusal** bir kahve zincirinin tanıtım, menü ve sipariş sitesidir.

**Canlı site:** https://KULLANICIADI.github.io/mottocoffee/
<!-- Yukarıdaki bağlantıda KULLANICIADI yerine kendi GitHub kullanıcı adını yaz -->

## Amaç ve hedef kullanıcı
Kafe müşterilerinin menüyü kategoriye göre gezebildiği, arayıp sıralayabildiği, ürünleri sepete ve favorilere ekleyip sipariş bilgilerini tamamlayabildiği çok sayfalı ve mobil uyumlu bir site.

## Sayfalar
| Sayfa | Dosya | İçerik |
| --- | --- | --- |
| Ana sayfa | `index.html` | Kampanya bannerları, öne çıkan ürünler, şubeler, hakkımızda |
| Menü | `menu.html` | Kategori filtresi, arama, sıralama, sepete ekle, favori |
| Giriş yap | `giris.html` | Doğrulamalı giriş formu (demo) |
| Üye ol | `kayit.html` | Doğrulamalı kayıt formu (demo) |
| Sipariş / ödeme | `odeme.html` | Sepetten gelen sipariş özeti, doğrulamalı sipariş ve ödeme formu (demo) |

## Kullanılan teknolojiler
HTML5 (semantik etiketler), CSS3 (harici `style.css`, Flexbox/Grid, media query), Bootstrap 5 (grid, navbar, form), JavaScript (dizi, nesne, fonksiyon, DOM olayları, `localStorage`).

## Öne çıkan özellikler
- Ürünler `js/urunler.js` içindeki dizi ve nesnelerden listelenir
- Menüde kategori filtresi (click), arama (input) ve sıralama (change) içeriği anında değiştirir
- Sepet ve favoriler `localStorage` ile saklanır; sayfa yenilense de kaybolmaz
- Giriş, kayıt ve ödeme formlarında boş ve hatalı girişe karşı doğrulama mesajları
- Ödeme sayfasında kart numarası ve son kullanma tarihi yazarken otomatik biçimlenir
- Üye girişi yapan kullanıcıya %10 indirim (demo)

## Klasör yapısı
```
mottocoffee/
├── index.html  menu.html  giris.html  kayit.html  odeme.html
├── css/style.css
├── js/   urunler.js  ortak.js  dogrulama.js  anasayfa.js  menu.js  giris.js  kayit.js  odeme.js
└── images/
```

## Ekran görüntüleri
<!-- Buraya 1-2 ekran görüntüsü ekle, örnek: ![Ana sayfa](images/ekran-anasayfa.png) -->

## Ne yapmak istedim, neyle karşılaştım, nasıl çözdüm?
<!-- İsteğe bağlı vaka çalışması: kısa bir paragraf yaz -->

## Not
Marka, ürünler, fiyatlar, şubeler ve iletişim bilgileri tamamen kurgusaldır. Giriş, kayıt ve ödeme sayfaları demodur; hiçbir kişisel veri ya da kart bilgisi kaydedilmez. Tasarım Figma’da hazırlanmıştır. Yapay zekâ desteği alınan bölümler raporda belirtilmiştir.
