// anasayfa.js: öne çıkan ürünleri diziden filtreleyip listeler
const onecikanKap = document.getElementById('onecikanlar');
const onecikanlar = urunler.filter(function (u) { return u.onecikan; });
kartlariCiz(onecikanlar, onecikanKap);
kartOlaylari(onecikanKap);
