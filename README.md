# Motto Coffee

Web Programlama dersi (MBLP213) dönem sonu projesi. Motto Coffee, 2000’den beri hizmet veren **kurgusal** bir kahve zincirinin tanıtım, menü ve sipariş sitesidir.

**Canlı site:** https://snodabasii.github.io/mottocoffee/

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
<img width="1897" height="911" alt="{682F5D16-07E7-4B87-BC34-64C82AB50812}" src="https://github.com/user-attachments/assets/250ca9be-2d9d-48d1-b835-7993453595e1" />
Ana sayfa 
<img width="1894" height="911" alt="{F79F8B46-6D05-4E20-BB39-E0B739E3EE3D}" src="https://github.com/user-attachments/assets/84e9c798-1a7d-42e0-9b84-67c80d233dda" />
Menü sayfası


## Ne yapmak istedim, neyle karşılaştım, nasıl çözdüm?
Başta sadece menü sayfası yapmayı düşünüyordum, çünkü örnek aldığım kahve sitelerinde satış yoktu, sipariş vermek isteyenleri uygulamaya yönlendiriyorlardı. Sonra sepet ve sipariş sayfasını da ekledim. Tasarımı önce Figma'da çizdim, sonra kodladım.

En çok telefon görünümünde zorlandım. Reklam resmi küçük ekranda kesiliyordu, kartlardaki kalp simgesi de küçük kalıyordu. Resmin boyutunu ekrana göre ayarlayıp kalbe sabit boyut verince düzeldi. Siteyi GitHub'a yüklerken de klasörler dağıldığı için sayfa bozuk göründü, GitHub Desktop ile yükleyince düzeldi.

## Not
Marka, ürünler, fiyatlar, şubeler ve iletişim bilgileri tamamen kurgusaldır. Giriş, kayıt ve ödeme sayfaları demodur; hiçbir kişisel veri ya da kart bilgisi kaydedilmez. Tasarım Figma’da hazırlanmıştır. Yapay zekâ desteği alınan bölümler raporda belirtilmiştir.
