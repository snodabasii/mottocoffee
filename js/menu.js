// menu.js: menü sayfasında kategori filtresi, arama ve sıralama
const liste = document.getElementById('urunListesi');
const arama = document.getElementById('aramaKutusu');
const siralama = document.getElementById('siralama');
const filtreBtnleri = document.querySelectorAll('.filtre-btn');
const sonucYok = document.getElementById('sonucYok');
let aktifFiltre = location.hash === '#favoriler' ? 'favoriler' : 'tumu';

// Filtre, arama ve sıralamayı uygulayıp kartları yeniden çizer
function listele() {
  const kelime = arama.value.trim().toLocaleLowerCase('tr-TR');
  const sonuc = urunler.filter(function (u) {
    const kategoriUyar = aktifFiltre === 'tumu' ||
      (aktifFiltre === 'favoriler' ? favoriler.includes(u.id) : u.kategori === aktifFiltre);
    const aramaUyar = (u.ad + ' ' + u.aciklama).toLocaleLowerCase('tr-TR').includes(kelime);
    return kategoriUyar && aramaUyar;
  });
  if (siralama.value === 'artan') { sonuc.sort(function (a, b) { return a.fiyat - b.fiyat; }); }
  if (siralama.value === 'azalan') { sonuc.sort(function (a, b) { return b.fiyat - a.fiyat; }); }
  kartlariCiz(sonuc, liste);
  sonucYok.hidden = sonuc.length > 0;
}

// Seçili filtre butonunu işaretler ve listeyi yeniler
function filtreSec(ad) {
  aktifFiltre = ad;
  filtreBtnleri.forEach(function (b) {
    const secili = b.dataset.filtre === ad;
    b.classList.toggle('aktif', secili);
    b.setAttribute('aria-pressed', secili);
  });
  listele();
}

filtreBtnleri.forEach(function (b) {
  b.addEventListener('click', function () { filtreSec(b.dataset.filtre); });
});
arama.addEventListener('input', listele);
siralama.addEventListener('change', listele);
document.addEventListener('favoriDegisti', function () { if (aktifFiltre === 'favoriler') { listele(); } });
window.addEventListener('hashchange', function () { if (location.hash === '#favoriler') { filtreSec('favoriler'); } });

kartOlaylari(liste);
filtreSec(aktifFiltre);
