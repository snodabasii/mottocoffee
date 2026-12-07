// ortak.js: sepet, favoriler ve ürün kartları (tüm sayfalarda yüklenir)

// ---------- Depo (localStorage) yardımcıları ----------
function depodanOku(anahtar, varsayilan) {
  try {
    const deger = JSON.parse(localStorage.getItem(anahtar));
    return deger === null ? varsayilan : deger;
  } catch (hata) { return varsayilan; }
}
function depoyaYaz(anahtar, deger) {
  try { localStorage.setItem(anahtar, JSON.stringify(deger)); } catch (hata) { /* depo kapalıysa sessizce devam et */ }
}

let sepet = depodanOku('motto_sepet', []);          // [{ id, adet }]
let favoriler = depodanOku('motto_favoriler', []);  // [id, id, ...]

function urunBul(id) {
  return urunler.find(function (u) { return u.id === id; });
}
function uyeMi() {
  return depodanOku('motto_uye', false) === true;
}

// ---------- Sepet hesapları ----------
function sepetToplamlari() {
  const adet = sepet.reduce(function (t, s) { return t + s.adet; }, 0);
  const ara = sepet.reduce(function (t, s) { return t + urunBul(s.id).fiyat * s.adet; }, 0);
  const indirim = uyeMi() ? Math.round(ara * 0.1) : 0;   // üyelere %10 indirim
  return { adet: adet, ara: ara, indirim: indirim, toplam: ara - indirim };
}

function sepeteEkle(id) {
  const kayit = sepet.find(function (s) { return s.id === id; });
  if (kayit) { kayit.adet += 1; } else { sepet.push({ id: id, adet: 1 }); }
  sepetiKaydet();
}
function adetDegistir(id, fark) {
  const kayit = sepet.find(function (s) { return s.id === id; });
  if (!kayit) { return; }
  kayit.adet += fark;
  if (kayit.adet <= 0) { sepettenCikar(id); } else { sepetiKaydet(); }
}
function sepettenCikar(id) {
  sepet = sepet.filter(function (s) { return s.id !== id; });
  sepetiKaydet();
}
function sepetiBosalt() {
  sepet = [];
  sepetiKaydet();
}
function sepetiKaydet() {
  depoyaYaz('motto_sepet', sepet);
  arayuzuGuncelle();
  document.dispatchEvent(new Event('sepetDegisti'));
}

function favoriDegistir(id) {
  favoriler = favoriler.includes(id)
    ? favoriler.filter(function (f) { return f !== id; })
    : favoriler.concat(id);
  depoyaYaz('motto_favoriler', favoriler);
  document.dispatchEvent(new Event('favoriDegisti'));
}

// ---------- Ürün kartları ----------
function kartHtml(u) {
  const favMi = favoriler.includes(u.id);
  const etiket = u.kategori === 'yilbasi' ? '<span class="etiket-yilbasi">Yılbaşı</span>' : '';
  return '<div class="col-6 col-lg-3"><article class="urun-kart">' +
    '<div class="urun-resim">' + etiket +
    '<img src="' + u.gorsel + '" alt="' + u.ad + '" width="300" height="318" loading="lazy">' +
    '<button type="button" class="fav-btn' + (favMi ? ' aktif' : '') + '" data-id="' + u.id + '" aria-pressed="' + favMi + '" aria-label="' + u.ad + ' favorilere ekle veya çıkar">' +
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-8-5.3-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.7-8 11-8 11z"/></svg></button></div>' +
    '<div class="urun-bilgi"><h3>' + u.ad + '</h3><p>' + u.aciklama + '</p>' +
    '<div class="urun-alt"><span class="fiyat">' + u.fiyat + ' ₺</span>' +
    '<button type="button" class="btn btn-motto btn-sm sepet-ekle" data-id="' + u.id + '">Sepete Ekle</button></div></div></article></div>';
}

function kartlariCiz(liste, kap) {
  kap.innerHTML = liste.map(kartHtml).join('');
}

// Kart alanındaki tıklamaları tek yerden yönetir (olay delegasyonu)
function kartOlaylari(kap) {
  kap.addEventListener('click', function (e) {
    const ekle = e.target.closest('.sepet-ekle');
    if (ekle) {
      sepeteEkle(Number(ekle.dataset.id));
      ekle.textContent = 'Eklendi';
      setTimeout(function () { ekle.textContent = 'Sepete Ekle'; }, 900);
      return;
    }
    const fav = e.target.closest('.fav-btn');
    if (fav) {
      favoriDegistir(Number(fav.dataset.id));
      fav.classList.toggle('aktif');
      fav.setAttribute('aria-pressed', fav.classList.contains('aktif'));
    }
  });
}

// ---------- Sepet simgesindeki sayı ----------
// Sepet simgesi odeme.html sayfasına bağlanır; burada sadece ürün sayısı rozeti güncellenir
function arayuzuGuncelle() {
  const t = sepetToplamlari();
  document.querySelectorAll('.sepet-sayi').forEach(function (el) {
    el.textContent = t.adet;
    el.hidden = t.adet === 0;
  });
}

arayuzuGuncelle();
