// dogrulama.js: giriş, kayıt ve ödeme formlarının ortak doğrulama yardımcıları

// Düzenli ifadeler (regex) bir nesnede toplanır
const DESEN = {
  eposta: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  telefon: /^0?5\d{9}$/,                     // 05xx xxx xx xx ya da 5xx xxx xx xx
  isim: /^[A-Za-zÇĞİÖŞÜçğıöşü' ’-]{2,}$/
};

// Boşlukları ve parantezleri temizleyip telefonu sadeleştirir
function telefonTemizle(deger) {
  return deger.replace(/[\s()-]/g, '');
}

// Bir alanı hatalı işaretler ve altındaki kutuya mesaj yazar
function hataGoster(alan, metin) {
  alan.classList.add('is-invalid');
  const kutu = alan.closest('.mb-3').querySelector('.invalid-feedback');
  kutu.textContent = metin;
  kutu.classList.add('d-block');
}

// Hata işaretini ve mesajı kaldırır
function hataTemizle(alan) {
  alan.classList.remove('is-invalid');
  const kutu = alan.closest('.mb-3').querySelector('.invalid-feedback');
  kutu.textContent = '';
  kutu.classList.remove('d-block');
}

// Form altındaki genel bildirim kutusunu gösterir (tur: success, danger, info)
function bildirimYaz(kutu, tur, metin) {
  kutu.className = 'alert alert-' + tur + ' mt-3 mb-0';
  kutu.textContent = metin;
  kutu.hidden = false;
}

// Alan değeri değişince (input olayı) hata düzeltilmişse işareti kaldırır
function canliDogrula(alan, kontrolFonksiyonu) {
  alan.addEventListener('input', function () {
    if (alan.classList.contains('is-invalid')) { kontrolFonksiyonu(); }
  });
}

// Şifre göster/gizle onay kutusunu bir ya da iki şifre alanına bağlar
function sifreGosterBagla(onayKutusu, alanlar) {
  onayKutusu.addEventListener('change', function () {
    alanlar.forEach(function (a) { a.type = onayKutusu.checked ? 'text' : 'password'; });
  });
}
