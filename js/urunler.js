// urunler.js: ürün verisi (dizi + nesneler). Menü, ana sayfa, sepet ve ödeme sayfası bu diziyi kullanır.
const urunler = [
  { id: 1,  ad: "Latte",                       kategori: "sicak",   fiyat: 95,  gorsel: "images/latte.png",             onecikan: true,  aciklama: "Çift shot espresso ve buharla ısıtılmış süt." },
  { id: 2,  ad: "Americano",                   kategori: "sicak",   fiyat: 80,  gorsel: "images/americano.png",         onecikan: false, aciklama: "Espresso ve sıcak su, sade ve güçlü." },
  { id: 3,  ad: "Cappuccino",                  kategori: "sicak",   fiyat: 90,  gorsel: "images/cappuccino.png",        onecikan: false, aciklama: "Eşit parça espresso, süt ve yoğun süt köpüğü." },
  { id: 4,  ad: "Türk Kahvesi",                kategori: "sicak",   fiyat: 70,  gorsel: "images/turk-kahvesi.png",      onecikan: false, aciklama: "Közde pişmiş, bol köpüklü geleneksel kahve." },
  { id: 5,  ad: "Cold Brew",                   kategori: "soguk",   fiyat: 110, gorsel: "images/cold-brew.png",         onecikan: true,  aciklama: "Soğuk demlenmiş, yumuşak içimli kahve." },
  { id: 6,  ad: "Buzlu Latte",                 kategori: "soguk",   fiyat: 105, gorsel: "images/buzlu-latte.png",       onecikan: false, aciklama: "Buz üzerinde espresso ve soğuk süt." },
  { id: 7,  ad: "Karamelli Frappe",            kategori: "soguk",   fiyat: 115, gorsel: "images/karamelli-frappe.png",  onecikan: false, aciklama: "Buzla çırpılmış kahve, karamel sosu ile." },
  { id: 8,  ad: "Cheesecake",                  kategori: "tatli",   fiyat: 120, gorsel: "images/cheesecake.png",        onecikan: true,  aciklama: "Orman meyveli ev yapımı dilim cheesecake." },
  { id: 9,  ad: "Fıstıklı Matcha Soğuk Latte", kategori: "yilbasi", fiyat: 125, gorsel: "images/fistikli-matcha.png",   onecikan: false, aciklama: "Matcha, süt ve antep fıstığı." },
  { id: 10, ad: "Tarçınlı Kestane Latte",      kategori: "yilbasi", fiyat: 120, gorsel: "images/kestane-latte.png",     onecikan: true,  aciklama: "Kestane şurubu ve tarçın." },
  { id: 11, ad: "Portakallı Mocha",            kategori: "yilbasi", fiyat: 120, gorsel: "images/portakalli-mocha.png",  onecikan: false, aciklama: "Çikolata, espresso ve portakal." },
  { id: 12, ad: "Zencefilli Kurabiye Frappe",  kategori: "yilbasi", fiyat: 130, gorsel: "images/zencefilli-frappe.png", onecikan: false, aciklama: "Zencefilli kurabiye parçaları." }
];
