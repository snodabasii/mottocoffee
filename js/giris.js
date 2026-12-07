// giris.js: giriş formu doğrulaması (submit olayı)
const form = document.getElementById('girisFormu');
const kimlik = document.getElementById('kimlik');
const sifre = document.getElementById('sifre');
const mesaj = document.getElementById('formMesaj');

function kimlikGecerliMi(deger) {
  return DESEN.eposta.test(deger.trim()) || DESEN.telefon.test(telefonTemizle(deger));
}
function kimlikKontrol() {
  if (kimlik.value.trim() === '') { hataGoster(kimlik, 'Lütfen e-posta veya telefon numaranızı yazın.'); return false; }
  if (!kimlikGecerliMi(kimlik.value)) { hataGoster(kimlik, 'Geçerli bir e-posta ya da telefon (05xx xxx xx xx) girin.'); return false; }
  hataTemizle(kimlik); return true;
}
function sifreKontrol() {
  if (sifre.value === '') { hataGoster(sifre, 'Lütfen şifrenizi yazın.'); return false; }
  if (sifre.value.length < 6) { hataGoster(sifre, 'Şifre en az 6 karakter olmalıdır.'); return false; }
  hataTemizle(sifre); return true;
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  mesaj.hidden = true;
  const kimlikTamam = kimlikKontrol();
  const sifreTamam = sifreKontrol();
  if (kimlikTamam && sifreTamam) {
    depoyaYaz('motto_uye', true);   // demo: giriş yapan kullanıcıya üye indirimi tanınır
    bildirimYaz(mesaj, 'success', 'Giriş başarılı! (Bu sayfa demo amaçlıdır, gerçek bir hesap oluşturulmaz.)');
    form.reset();
  } else {
    bildirimYaz(mesaj, 'danger', 'Formda hatalar var, lütfen işaretli alanları düzeltin.');
  }
});

canliDogrula(kimlik, kimlikKontrol);
canliDogrula(sifre, sifreKontrol);
sifreGosterBagla(document.getElementById('sifreGoster'), [sifre]);

document.getElementById('sifremiUnuttum').addEventListener('click', function () {
  if (kimlikKontrol()) { bildirimYaz(mesaj, 'info', 'Şifre sıfırlama bağlantısı gönderildi (demo).'); }
});
