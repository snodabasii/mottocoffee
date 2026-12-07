// kayit.js: kayıt formu doğrulaması
const form = document.getElementById('kayitFormu');
const alanlar = {
  ad: document.getElementById('ad'), soyad: document.getElementById('soyad'),
  eposta: document.getElementById('eposta'), telefon: document.getElementById('telefon'),
  sifre: document.getElementById('sifre'), sifre2: document.getElementById('sifre2'),
  kosul: document.getElementById('kosul')
};
const mesaj = document.getElementById('formMesaj');

// Her kontrol fonksiyonu true/false döner ve hata mesajını kendisi gösterir
function isimKontrol(alan, etiket) {
  if (alan.value.trim() === '') { hataGoster(alan, etiket + ' boş bırakılamaz.'); return false; }
  if (!DESEN.isim.test(alan.value.trim())) { hataGoster(alan, etiket + ' yalnızca harf içermeli (en az 2 harf).'); return false; }
  hataTemizle(alan); return true;
}
function epostaKontrol() {
  if (alanlar.eposta.value.trim() === '') { hataGoster(alanlar.eposta, 'E-posta adresi boş bırakılamaz.'); return false; }
  if (!DESEN.eposta.test(alanlar.eposta.value.trim())) { hataGoster(alanlar.eposta, 'Geçerli bir e-posta girin (ornek@mail.com).'); return false; }
  hataTemizle(alanlar.eposta); return true;
}
function telefonKontrol() {
  if (alanlar.telefon.value.trim() === '') { hataGoster(alanlar.telefon, 'Telefon numarası boş bırakılamaz.'); return false; }
  if (!DESEN.telefon.test(telefonTemizle(alanlar.telefon.value))) { hataGoster(alanlar.telefon, 'Telefonu 05xx xxx xx xx biçiminde yazın.'); return false; }
  hataTemizle(alanlar.telefon); return true;
}
function sifreKontrol() {
  if (alanlar.sifre.value.length < 6) { hataGoster(alanlar.sifre, 'Şifre en az 6 karakter olmalıdır.'); return false; }
  hataTemizle(alanlar.sifre); return true;
}
function sifre2Kontrol() {
  if (alanlar.sifre2.value === '' || alanlar.sifre2.value !== alanlar.sifre.value) { hataGoster(alanlar.sifre2, 'Şifreler birbiriyle aynı olmalıdır.'); return false; }
  hataTemizle(alanlar.sifre2); return true;
}
function kosulKontrol() {
  if (!alanlar.kosul.checked) { hataGoster(alanlar.kosul, 'Devam etmek için üyelik koşullarını kabul etmelisiniz.'); return false; }
  hataTemizle(alanlar.kosul); return true;
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  mesaj.hidden = true;
  // Tüm kontroller çalışsın diye sonuçları önce diziye alıyoruz
  const sonuclar = [isimKontrol(alanlar.ad, 'Ad'), isimKontrol(alanlar.soyad, 'Soyad'), epostaKontrol(),
    telefonKontrol(), sifreKontrol(), sifre2Kontrol(), kosulKontrol()];
  if (sonuclar.every(function (s) { return s; })) {
    depoyaYaz('motto_uye', true);
    bildirimYaz(mesaj, 'success', 'Kayıt başarılı, Motto ailesine hoş geldin! (Demo: bilgiler kaydedilmez.)');
    form.reset();
  } else {
    bildirimYaz(mesaj, 'danger', 'Formda hatalar var, lütfen işaretli alanları düzeltin.');
  }
});

canliDogrula(alanlar.ad, function () { isimKontrol(alanlar.ad, 'Ad'); });
canliDogrula(alanlar.soyad, function () { isimKontrol(alanlar.soyad, 'Soyad'); });
canliDogrula(alanlar.eposta, epostaKontrol);
canliDogrula(alanlar.telefon, telefonKontrol);
canliDogrula(alanlar.sifre, sifreKontrol);
canliDogrula(alanlar.sifre2, sifre2Kontrol);
alanlar.kosul.addEventListener('change', function () { if (alanlar.kosul.checked) { hataTemizle(alanlar.kosul); } });
sifreGosterBagla(document.getElementById('sifreGoster'), [alanlar.sifre, alanlar.sifre2]);
