// odeme.js: sipariş özeti (sepetten), ödeme yöntemi seçimi ve form doğrulaması
const odemeFormu = document.getElementById('odemeFormu');
const odemeKap = document.getElementById('odemeKap');
const bosSepet = document.getElementById('bosSepet');
const basari = document.getElementById('siparisBasari');
const ozetListe = document.getElementById('ozetListe');
const kartAlanlari = document.getElementById('kartAlanlari');
const mesaj = document.getElementById('formMesaj');
const f = {
  ad: document.getElementById('oAd'), tel: document.getElementById('oTel'), sube: document.getElementById('oSube'),
  kartAd: document.getElementById('kartAd'), kartNo: document.getElementById('kartNo'),
  kartSkt: document.getElementById('kartSkt'), kartCvv: document.getElementById('kartCvv')
};
let siparisTamam = false;

// Sepetteki ürünleri ve toplamları sağ taraftaki özet kutusuna yazar
function ozetiCiz() {
  if (siparisTamam) { return; }
  const t = sepetToplamlari();
  bosSepet.hidden = sepet.length > 0;
  odemeKap.hidden = sepet.length === 0;
  ozetListe.innerHTML = sepet.map(function (s) {
    const u = urunBul(s.id);
    return '<li class="ozet-satir"><img src="' + u.gorsel + '" alt="" width="56" height="59">' +
      '<span class="flex-grow-1"><strong class="d-block">' + u.ad + '</strong>' +
      '<span class="d-flex align-items-center gap-2 mt-1">' +
      '<button type="button" class="adet-btn" data-islem="azalt" data-id="' + s.id + '" aria-label="' + u.ad + ' adedini azalt">−</button>' +
      '<span aria-live="polite">' + s.adet + '</span>' +
      '<button type="button" class="adet-btn" data-islem="artir" data-id="' + s.id + '" aria-label="' + u.ad + ' adedini artır">+</button>' +
      '<button type="button" class="btn btn-sm btn-link text-danger p-0 ms-2" data-islem="sil" data-id="' + s.id + '">Kaldır</button></span></span>' +
      '<span class="fiyat">' + (u.fiyat * s.adet) + ' ₺</span></li>';
  }).join('');
  document.getElementById('araToplam').textContent = t.ara + ' ₺';
  document.getElementById('indirimSatir').hidden = t.indirim === 0;
  document.getElementById('indirim').textContent = '− ' + t.indirim + ' ₺';
  document.getElementById('genelToplam').textContent = t.toplam + ' ₺';
}

// ---------- Alan kontrolleri ----------
function adKontrol() {
  if (f.ad.value.trim() === '') { hataGoster(f.ad, 'Ad soyad boş bırakılamaz.'); return false; }
  if (!DESEN.isim.test(f.ad.value.trim())) { hataGoster(f.ad, 'Ad soyad yalnızca harf içermeli.'); return false; }
  hataTemizle(f.ad); return true;
}
function telKontrol() {
  if (!DESEN.telefon.test(telefonTemizle(f.tel.value))) { hataGoster(f.tel, 'Telefonu 05xx xxx xx xx biçiminde yazın.'); return false; }
  hataTemizle(f.tel); return true;
}
function subeKontrol() {
  if (f.sube.value === '') { hataGoster(f.sube, 'Lütfen teslim alacağınız şubeyi seçin.'); return false; }
  hataTemizle(f.sube); return true;
}
function kartAdKontrol() {
  if (f.kartAd.value.trim().length < 3) { hataGoster(f.kartAd, 'Kart üzerindeki ismi yazın.'); return false; }
  hataTemizle(f.kartAd); return true;
}
function kartNoKontrol() {
  if (f.kartNo.value.replace(/\s/g, '').length !== 16) { hataGoster(f.kartNo, 'Kart numarası 16 haneli olmalıdır.'); return false; }
  hataTemizle(f.kartNo); return true;
}
function sktGecerliMi(deger) {
  const m = /^(\d{2})\/(\d{2})$/.exec(deger);
  if (!m) { return false; }
  const ay = Number(m[1]); const yil = 2000 + Number(m[2]); const simdi = new Date();
  if (ay < 1 || ay > 12) { return false; }
  return yil > simdi.getFullYear() || (yil === simdi.getFullYear() && ay >= simdi.getMonth() + 1);
}
function sktKontrol() {
  if (!sktGecerliMi(f.kartSkt.value)) { hataGoster(f.kartSkt, 'AA/YY biçiminde, geçmemiş bir tarih girin.'); return false; }
  hataTemizle(f.kartSkt); return true;
}
function cvvKontrol() {
  if (!/^\d{3}$/.test(f.kartCvv.value)) { hataGoster(f.kartCvv, 'CVV 3 haneli olmalıdır.'); return false; }
  hataTemizle(f.kartCvv); return true;
}

// ---------- Giriş sırasında otomatik biçimlendirme (input olayı) ----------
f.kartNo.addEventListener('input', function () {
  f.kartNo.value = f.kartNo.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
});
f.kartSkt.addEventListener('input', function () {
  const rakam = f.kartSkt.value.replace(/\D/g, '').slice(0, 4);
  f.kartSkt.value = rakam.length > 2 ? rakam.slice(0, 2) + '/' + rakam.slice(2) : rakam;
});
f.kartCvv.addEventListener('input', function () {
  f.kartCvv.value = f.kartCvv.value.replace(/\D/g, '').slice(0, 3);
});

// ---------- Ödeme yöntemi seçimi (change olayı) ----------
document.querySelectorAll('input[name="odemeYontemi"]').forEach(function (r) {
  r.addEventListener('change', function () { kartAlanlari.hidden = r.value !== 'kart' || !r.checked; });
});
function kartSecili() { return document.getElementById('yontemKart').checked; }

// ---------- Gönderme (submit olayı) ----------
odemeFormu.addEventListener('submit', function (e) {
  e.preventDefault();
  mesaj.hidden = true;
  const sonuclar = [adKontrol(), telKontrol(), subeKontrol()];
  if (kartSecili()) { sonuclar.push(kartAdKontrol(), kartNoKontrol(), sktKontrol(), cvvKontrol()); }
  if (!sonuclar.every(function (s) { return s; })) {
    bildirimYaz(mesaj, 'danger', 'Formda hatalar var, lütfen işaretli alanları düzeltin.');
    return;
  }
  const t = sepetToplamlari();
  siparisTamam = true;
  document.getElementById('siparisNo').textContent = 'MC-' + String(Date.now()).slice(-6);
  document.getElementById('basariToplam').textContent = t.toplam + ' ₺';
  odemeKap.hidden = true;
  basari.hidden = false;
  sepetiBosalt();      // kart bilgileri hiçbir yerde saklanmaz, sepet temizlenir
});

[[f.ad, adKontrol], [f.tel, telKontrol], [f.kartAd, kartAdKontrol], [f.kartNo, kartNoKontrol], [f.kartSkt, sktKontrol], [f.kartCvv, cvvKontrol]]
  .forEach(function (cift) { canliDogrula(cift[0], cift[1]); });
f.sube.addEventListener('change', subeKontrol);

// Özet kutusundaki adet ve kaldır butonları (olay delegasyonu)
ozetListe.addEventListener('click', function (e) {
  const dugme = e.target.closest('[data-islem]');
  if (!dugme) { return; }
  const id = Number(dugme.dataset.id);
  if (dugme.dataset.islem === 'artir') { adetDegistir(id, 1); }
  if (dugme.dataset.islem === 'azalt') { adetDegistir(id, -1); }
  if (dugme.dataset.islem === 'sil') { sepettenCikar(id); }
});

document.addEventListener('sepetDegisti', ozetiCiz);
ozetiCiz();
