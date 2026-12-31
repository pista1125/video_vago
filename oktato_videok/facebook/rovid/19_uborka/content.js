// Forrás: érettségi 7.2 emelt tananyag (százalékszámítás)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
module.exports = { id: 'rovid_19_uborka', cim: '100 kiló uborka', reszek: [
  T(['100 kiló uborka 99 százaléka víz. Kicsit kiszárad, és már csak 98 százaléka az. Hány kiló maradt?'], [cim('100 kg uborka<br>99% víz 🥒')]),
  A(['Reggel 100 kiló, 99 százalék víz.', ['Estére 98 százalék víz. Hány kiló az uborka?', 3]], [
    e('🥒', 360, 250, { d: 0.2 }), sav('reggel: 99% víz', 130, 530, 780, { d: 1.2, h: 140 }), sarga('este: 98% víz', 130, 700, 780, { s: 1, d: 0.3, h: 140 }),
    k('<span style="color:var(--lila)">Hány kiló?</span>', 270, 890, { s: 1, d: 1.8 }), ora(1090, 1, 3.3)]),
  T(['Nem 99, és nem is 98 kiló. Kapaszkodj meg: 50!'], [cim('50 kiló! 🤯')]),
  A(['Ne a vizet nézd, hanem azt, ami nem víz! Az reggel 1 százalék, vagyis 1 kiló.', 'Ez az 1 kiló nem párolog el, estére is megmarad.', 'De este már ez a 2 százalék, mert a víz 98.', 'Ha 1 kiló a 2 százalék, akkor a 100 százalék 50 kiló.'], [
    fo('Ami nem víz', 250, { kezdet: true }),
    sav('víz: 99 kg', 60, 390, 770, { d: 0.4 }), sarga('1 kg', 840, 390, 160, { d: 3 }),
    fo('estére is 1 kg marad', 560, { s: 1, d: 0.6 }),
    sav('víz: 49 kg', 60, 690, 385, { s: 3, d: 2.6 }), sarga('1 kg', 455, 690, 160, { s: 1, d: 1.4 }),
    sor('2%', '1 kg', 850, { s: 2, d: 0.6, irdur: 1 }), sor('100%', '50 kg', 985, { s: 3, d: 1.2, irdur: 1.2 }), valasz('50 kg uborka maradt', 1165, { x: 80, w: 840, s: 3, d: 3 })]),
  T(['Százaléknál mindig azt keresd, ami nem változik!', 'Te mennyit tippeltél? Írd meg kommentben!'], [cim('Mi nem változik? ☝️', { kf: [{ s: 1, html: 'Te mennyit<br>tippeltél? 💬', pop: true }] }), markas(1)]),
] };
