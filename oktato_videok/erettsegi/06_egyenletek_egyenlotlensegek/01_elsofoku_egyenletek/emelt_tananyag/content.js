// Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.1 Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/01-elsofoku-egyenletek (theory.tsx: EMELT szakaszok)
// A középszintű tananyagot nem ismétli. Párja: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, fej, tabla, tort, SZUNET } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KIK = (html) => sor('blue', '≠', '<b>Kikötés:</b>  ' + html);
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 300, axisY: 210, padL: 230, koz: 80, big, ...o });
const O5 = '1.5fr 1fr 0.7fr 1fr 0.7fr 1fr';
const O4 = '1.2fr 1fr 1.4fr 1.4fr';

module.exports = {
  id: 'erettsegi_6_1_emelt_elsofoku_egyenletek',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Elsőfokú egyenletek – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az elsőfokú egyenletek emelt szintű része: paraméter, törtes egyenlőtlenség és összetett szöveges feladatok.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy kerékpáros a hegyre fel 12, onnan le ugyanazon az úton 36 kilométer per órával teker. Mekkora az átlagsebessége? Ha azt mondod, 24, akkor nézd meg a videót!',
      show: [{ t: 'iras', text: '🚴 fel 12 km/h, le 36 km/h', at: 0.25 }, { t: 'iras', text: 'átlag = 24 km/h ?', at: 0.6 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ma ezekről lesz szó: paraméteres egyenlet és egyenlőtlenség, törtes egyenlet és egyenlőtlenség, végül szakaszos munka, mozgás és kerekítés.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Paraméteres egyenlet', szo: 'paraméteres' },
        { html: 'Törtes egyenlőtlenség', szo: 'törtes' },
        { html: 'Szakaszos munka, mozgás', szo: 'szakaszos' },
        { html: 'Kerekítés iránya', szo: 'kerekítés' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.1', title: 'Elsőfokú egyenletek – emelt szint', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten az elsőfokú egyenletet biztosan meg kell tudnod oldani: ez az alap, erre épül minden.', show: kiemelt('purple', 'Emelt szinten', 'Az elsőfokú egyenlet eszköz – a feladat a modellezés és az esetszétválasztás.') },
      { say: 'Az első új dolog a paraméter: egy betű, ami egy számot helyettesít. Meg kell mondani, hogy a paraméter minden értékére mi a megoldás.', show: sor('blue', '1', 'paraméteres egyenlet és egyenlőtlenség: esetszétválasztás') },
      { say: 'A második a törtes egyenlőtlenség, ahol az x a nevezőben van.', show: sor('purple', '2', 'x a nevezőben: kikötés, előjelvizsgálat') },
      { say: 'A harmadik az összetett szöveges feladat: fogyasztás, keverés, átlagsebesség, és sokszor egy egyenlőtlenség a végén, kerekítéssel.', show: sor('green', '3', 'összetett szöveges feladat: szakaszok, rejtett feltételek, kerekítés') },
      { say: 'Az érettségin ezek ritkán önálló feladatok: egy nagyobb feladat egyik lépéseként jönnek. Ezért kell biztosan menniük.', show: jegyzet('Ritkán önálló feladat – de szinte minden II. részes feladatban ott van.') },
    ] },
    // 3
    { kicker: 'Paraméter', title: 'Paraméteres egyenlet: A · x = B', steps: [
      { say: 'Oldjuk meg a p-szer x mínusz 1 egyenlő 2x plusz 3 egyenletet a p paraméter függvényében! Az első lépés mindig: rendezd A-szor x egyenlő B alakra.', show: sor('blue', '?', 'p(x − 1) = 2x + 3') },
      { say: 'Felbontom, és az x-es tagokat balra viszem: px mínusz 2x egyenlő p plusz 3. Kiemelem az x-et.', show: sor('blue', '→', 'px − p = 2x + 3   ⟶   px − 2x = p + 3   ⟶   (p − 2) · x = p + 3') },
      { say: 'Most jön a csapda. Osztanék p mínusz 2-vel, de az lehet nulla! Ezért két esetet kell vizsgálni.', show: kiemelt('amber', 'Soha ne ossz azonnal!', 'Előbb vizsgáld meg: mikor <b>nulla</b> az x együtthatója?') },
      { say: 'Ha p nem egyenlő 2-vel, szabad osztani: x egyenlő p plusz 3 per p mínusz 2. Egyetlen megoldás van.', show: sor('green', '1', `p ≠ 2:      x = ${T('p + 3', 'p − 2')}      (egy megoldás)`) },
      { say: 'Ha p egyenlő 2, visszaírom: 0-szor x egyenlő 5. Ez ellentmondás, nincs megoldás.', show: sor('red', '2', 'p = 2:      0 · x = 5      ⟶      M = ∅') },
      { say: 'Ha a jobb oldal is nulla lett volna, 0-szor x egyenlő 0, akkor végtelen sok megoldás lenne. Ez a három lehetőség: egy megoldás, nincs megoldás, vagy minden szám megoldás.',
        show: telj(kiemelt('purple', 'A · x = B', 'A ≠ 0: egy megoldás, x = B/A      A = 0, B = 0: M = ℝ      A = 0, B ≠ 0: M = ∅')) },
    ] },
    // 4
    { kicker: 'Paraméter', title: 'Mikor egész a megoldás?', steps: [
      { say: 'Gyakori kérdés: a paraméter mely értékeire lesz a megoldás egész szám? Például: mely k egészekre pozitív egész a k mínusz 2-szer x egyenlő 6 megoldása?', show: sor('blue', '?', '(k − 2) · x = 6,      k ∈ ℤ      x pozitív egész?') },
      { say: 'Ha k egyenlő 2, akkor 0 egyenlő 6, nincs megoldás. Különben x egyenlő 6 per k mínusz 2.', show: sor('blue', '1', `k = 2: M = ∅;      k ≠ 2:   x = ${T('6', 'k − 2')}`) },
      { say: 'Ez akkor pozitív egész, ha a nevező a 6 pozitív osztója: 1, 2, 3 vagy 6.', show: sor('purple', '2', 'k − 2 ∈ {1; 2; 3; 6}') },
      { say: 'Ebből k egyenlő 3, 4, 5 vagy 8.', show: valasz('k ∈ {3; 4; 5; 8}') },
      { say: 'Ellenőrzés: k egyenlő 8-nál 6x egyenlő 6, x egyenlő 1. Ez pozitív egész.', show: ELL('k = 8 → 6x = 6 → x = 1 ✓      k = 5 → 3x = 6 → x = 2 ✓') },
      { say: 'Ha a számláló is tartalmazza a paramétert, előbb bontsd szét a törtet: például k plusz 4 per k mínusz 2 egyenlő 1 plusz 6 per k mínusz 2.', show: jegyzet(`${T('k + 4', 'k − 2')} = 1 + ${T('6', 'k − 2')}: így már csak az osztókat kell keresni.`) },
    ] },
    // 5
    { kicker: 'Paraméter', title: 'Paraméteres egyenlőtlenség: három eset', steps: [
      { say: 'Egyenlőtlenségnél még egy dolog számít: az együttható előjele. Negatívval osztva fordul a jel! Ezért itt három eset van.', show: kiemelt('amber', 'Három eset', 'A &gt; 0: a jel marad      A &lt; 0: a jel fordul      A = 0: behelyettesítés') },
      { say: 'Példa: a mínusz 1-szer x kisebb, mint 2-szer a mínusz 1.', show: sor('blue', '?', '(a − 1) · x < 2(a − 1)') },
      { say: 'Ha a nagyobb, mint 1, az együttható pozitív: osztok, és marad a jel. x kisebb, mint 2.', show: sor('green', '1', 'a > 1:      x < 2') },
      { say: 'Ha a kisebb, mint 1, az együttható negatív: osztok, és fordul a jel. x nagyobb, mint 2.', show: sor('purple', '2', 'a < 1:      x > 2      (negatívval osztottam!)') },
      { say: 'Ha a egyenlő 1, akkor 0 kisebb, mint 0. Ez hamis, nincs megoldás.', show: sor('red', '3', 'a = 1:      0 < 0   hamis   ⟶   M = ∅') },
      { say: 'Próba: a egyenlő 0-nál mínusz x kisebb, mint mínusz 2, vagyis x nagyobb, mint 2. Stimmel a második esettel.', show: ELL('a = 0 → −x < −2 → x > 2 ✓') },
    ] },
    // 6
    { kicker: 'Törtes egyenlet', title: 'x a nevezőben: kikötés', steps: [
      { say: 'Ha az x a nevezőben van, az első lépés a kikötés: a nevező nem lehet nulla. Oldjuk meg: x plusz 1 per x mínusz 2 egyenlő 3.', show: [sor('blue', '?', `${T('x + 1', 'x − 2')} = 3`), KIK('x ≠ 2')] },
      { say: 'Szorzok x mínusz 2-vel: x plusz 1 egyenlő 3x mínusz 6. Ebből 7 egyenlő 2x, x egyenlő 3,5. Ez nem 2, tehát megfelel.', show: sor('purple', '1', 'x + 1 = 3(x − 2)   ⟶   7 = 2x   ⟶   x = 3,5') },
      { say: 'Ellenőrzés: 4,5 per 1,5 az 3.', show: ELL(`x = 3,5 → ${T('4,5', '1,5')} = 3`) },
      { say: 'Most egy másik: 2x per x mínusz 3 egyenlő 6 per x mínusz 3, plusz 1. Kikötés: x nem lehet 3.', show: [sor('blue', '?', `${T('2x', 'x − 3')} = ${T('6', 'x − 3')} + 1`), KIK('x ≠ 3')] },
      { say: 'Szorzok x mínusz 3-mal: 2x egyenlő 6 plusz x mínusz 3. Ebből x egyenlő 3. De a 3-at kizártuk! Ez hamis gyök.', show: sor('red', '✗', '2x = 6 + x − 3   ⟶   x = 3   ⟶   hamis gyök, mert x ≠ 3') },
      { say: 'Nincs megoldás, a megoldáshalmaz üres. A kikötés nélkül x egyenlő 3-at írnál, és elveszítenéd a pontokat.', show: valasz('M = ∅') },
    ] },
    // 7
    { kicker: 'Törtes egyenlőtlenség', title: 'Ne szorozz ismeretlen előjelűvel!', steps: [
      { say: 'Törtes egyenlőtlenségnél nem szorozhatsz a nevezővel, mert nem tudod, pozitív-e vagy negatív. Oldjuk meg: 2x plusz 1 per x mínusz 1 nagyobb, mint 1.', show: sor('blue', '?', `${T('2x + 1', 'x − 1')} > 1`) },
      { say: 'Helyette: mindent egy oldalra viszek, és közös nevezőre hozok. Mínusz 1, az mínusz x mínusz 1 per x mínusz 1.', show: sor('blue', '1', `${T('2x + 1', 'x − 1')} − ${T('x − 1', 'x − 1')} > 0   ⟶   ${T('x + 2', 'x − 1')} > 0`) },
      { say: 'Egy tört akkor pozitív, ha a számláló és a nevező azonos előjelű. Előjeltáblázat: a számláló mínusz 2-nél, a nevező 1-nél vált előjelet.', show: fej(['', 'x < −2', '−2', '−2 < x < 1', '1', 'x > 1'], O5) },
      { say: 'Az x plusz 2 mínusz 2 előtt negatív, utána pozitív. Az x mínusz 1 1 előtt negatív, utána pozitív.',
        show: [tabla(['x + 2', '−', '0', '+', '+', '+'], O5), tabla(['x − 1', '−', '−', '−', '0', '+'], O5)] },
      { say: 'A hányados: mínusz per mínusz az plusz, plusz per mínusz az mínusz, plusz per plusz az plusz. Az 1-nél nincs értelmezve.', show: tabla(['tört', '+', '0', '−', 'nincs', '+'], O5) },
      { say: 'Ahol a tört pozitív: x kisebb, mint mínusz 2, vagy x nagyobb, mint 1.', show: valasz('x &lt; −2   vagy   x &gt; 1') },
    ] },
    // 8
    { kicker: 'Törtes egyenlőtlenség', title: 'A megoldás a számegyenesen', steps: [
      { say: 'Nézzük a számegyenesen! Két félegyenes, mindkét végpont üres karika: a mínusz 2-nél a tört nulla, az nem nagyobb, mint 1, az 1-nél pedig nincs értelmezve.',
        show: [VONAL('n', -5, 5, [-2, 1]), { t: 'do', id: 'n', szakasz: [{ a: null, b: -2, zb: false, tone: 'purple', szint: 1, nev: 'M' }, { a: 1, b: null, za: false, tone: 'purple', szint: 1 }], delay: 1.5 }] },
      { say: 'Intervallumokkal: mínusz végtelentől mínusz 2-ig, unió 1-től végtelenig.', show: valasz('M = ]−∞; −2[ ∪ ]1; +∞[') },
      { say: 'Próbaszámok: x egyenlő 2-nél 5 per 1 az 5, ez nagyobb, mint 1. x egyenlő 0-nál 1 per mínusz 1 az mínusz 1, ez nem nagyobb.', show: ELL('x = 2 → 5 > 1 ✓      x = 0 → −1 > 1 ✗ (nincs is benne)') },
      { say: 'Mi történik, ha valaki mégis szoroz x mínusz 1-gyel? 2x plusz 1 nagyobb, mint x mínusz 1, x nagyobb, mint mínusz 2. Ez rossz! Elvesznek a negatív nevezős esetek.', show: sor('red', '✗', 'szorzás (x − 1)-gyel: x > −2 – <b>rossz</b>, az x &lt; 1 eseteknél fordulna a jel!') },
      { say: 'Szabály: törtes egyenlőtlenségnél nullára rendezel, közös nevezőre hozol, és előjelet vizsgálsz.', show: jegyzet('Nullára rendezés ⟶ egy tört ⟶ előjeltáblázat. Szorozni nem szabad!') },
    ] },
    // 9
    { kicker: 'Szöveges feladat', title: 'Szakaszos munka', steps: [
      { say: 'Összetett szöveges feladat: egy medencét az A csap 10 óra, a B csap 15 óra alatt tölt meg. Először csak az A csap megy 2 órát, aztán a B is. Mennyi idő alatt telik meg összesen?', show: fej(['szakasz', 'idő (óra)', 'A csap', 'B csap'], O4) },
      { say: 'Bontsd szakaszokra! Az első szakaszban csak A megy 2 órát: ez a munka 2 tized része. A másodikban mindkettő megy t órát.', show: [tabla(['1. szakasz', '2', T('2', '10'), '0'], O4), tabla(['2. szakasz', 't', T('t', '10'), T('t', '15')], O4)] },
      { say: 'Az elvégzett részek összege az egész medence, vagyis 1.', show: sor('purple', '=', `${T('2', '10')} + ${T('t', '10')} + ${T('t', '15')} = 1      | · 30`) },
      { say: 'Szorzok 30-cal: 6 plusz 3t plusz 2t egyenlő 30. Ebből 5t egyenlő 24, t egyenlő 4,8 óra.', show: sor('purple', '1', '6 + 3t + 2t = 30   ⟶   5t = 24   ⟶   t = 4,8 óra') },
      { say: 'De a kérdés az összes idő! 2 plusz 4,8, az 6,8 óra, vagyis 6 óra 48 perc.', show: valasz('összesen 6,8 óra = <b>6 óra 48 perc</b>') },
      { say: 'Ellenőrzés: A 6,8 óra alatt 0,68 részt, B 4,8 óra alatt 0,32 részt tölt meg. Ez együtt 1.', show: ELL(`A: ${T('6,8', '10')} = 0,68,   B: ${T('4,8', '15')} = 0,32,   összesen 1`) },
    ] },
    // 10
    { kicker: 'Szöveges feladat', title: 'Mozgás: átlagsebesség', steps: [
      { say: 'És itt a videó eleji kérdés! A kerékpáros a hegyre fel 12, le 36 kilométer per órával teker. Legyen az emelkedő s kilométer hosszú. Az átlagsebesség az összes út osztva az összes idővel. Ezt a képletet az 5.1-es emelt videóban már levezettük, itt az egyenlet felírásán van a hangsúly.', show: kiemelt('blue', 'Átlagsebesség', `${T('összes út', 'összes idő')}      – nem a sebességek átlaga!`) },
      { say: 'A felfelé út ideje s per 12, a lefelé útá s per 36. Közös nevezővel 3s plusz s per 36, vagyis s per 9. Az összes út 2s.', show: sor('blue', '1', `t = ${T('s', '12')} + ${T('s', '36')} = ${T('3s + s', '36')} = ${T('s', '9')}`) },
      { say: 'Az átlag: 2s osztva s per 9-cel, az 18. Az s kiesett, tehát bármilyen hosszú az emelkedő, az átlag 18 kilométer per óra.', show: sor('purple', '2', `v<sub>átl</sub> = 2s : ${T('s', '9')} = 18 km/h`) },
      { say: 'Miért nem 24? Mert felfelé háromszor annyi ideig teker, mint lefelé, ezért a lassú szakasz sokkal többet számít.', show: valasz('Az átlagsebesség <b>18 km/h</b>, nem 24.') },
      { say: 'Ellenőrzés egy számmal: ha az emelkedő 36 kilométer, felfelé 3 óra, lefelé 1 óra. 72 kilométer 4 óra alatt, az 18.', show: ELL('s = 36 km → 3 + 1 = 4 óra, 72 : 4 = 18 km/h') },
      { say: 'Ez a két sebesség harmonikus közepe: 2-szer 12-szer 36, osztva 48-cal. Ezzel a 6.8-as videóban még találkozol.', show: jegyzet(`azonos utakon: v<sub>átl</sub> = ${T('2v₁v₂', 'v₁ + v₂')} = ${T('2 · 12 · 36', '48')} = 18 (harmonikus közép)`) },
    ] },
    // 11
    { kicker: 'Szöveges feladat', title: 'Egyenlőtlenség a szövegben', steps: [
      { say: 'Ha a szövegben legfeljebb, legalább, több, kevesebb áll, az egyenlőtlenség. Egy túrázó felfelé 3, lefelé 6 kilométer per órával megy. Legfeljebb milyen hosszú lehet az út, ha oda-vissza legfeljebb 5 óra?',
        show: sor('blue', '?', 'felfelé 3 km/h, lefelé 6 km/h, oda-vissza legfeljebb 5 óra') },
      { say: 'Legyen s az út hossza. A felfelé idő s per 3, a lefelé s per 6, és az összeg legfeljebb 5.', show: sor('blue', '1', `${T('s', '3')} + ${T('s', '6')} ≤ 5      | · 6`) },
      { say: 'Szorzok 6-tal, ami pozitív, marad a jel: 3s kisebb vagy egyenlő, mint 30, s legfeljebb 10.', show: sor('purple', '2', '2s + s ≤ 30   ⟶   s ≤ 10') },
      { say: 'De van egy rejtett feltétel: az út hossza pozitív. A válasz tehát: 0 és 10 kilométer között, legfeljebb 10 kilométer.', show: valasz('0 &lt; s ≤ 10 km      legfeljebb <b>10 km</b>') },
      { say: 'Ellenőrzés: 10 kilométer felfelé 3 és egyharmad óra, lefelé 1 és kétharmad, összesen pont 5 óra.', show: ELL(`${T('10', '3')} + ${T('10', '6')} = 3⅓ + 1⅔ = 5 óra`) },
    ] },
    // 12
    { kicker: 'Szöveges feladat', title: 'Kerekítés: felfelé vagy lefelé?', steps: [
      { say: 'Ha a válasz darabszám, a végén kerekíteni kell, és az irány nem mindegy! Egy kiadó egy könyv kiadásánál 450 ezer forint fix költséggel és darabonként 1200 forinttal számol. Egy könyvet 2500 forintért ad el. Legalább hány könyvet kell eladni, hogy nyereséges legyen?',
        show: sor('blue', '?', 'fix 450 000 Ft + 1200 Ft/db,   eladási ár 2500 Ft/db') },
      { say: 'Legyen n a darabszám. Nyereséges, ha a bevétel nagyobb, mint a költség.', show: sor('blue', '1', '2500n > 450 000 + 1200n   ⟶   1300n > 450 000') },
      { say: 'Ebből n nagyobb, mint 346,15. Az n egész, és nagyobbnak kell lennie: felfelé kerekítek, legalább 347.', show: sor('purple', '2', 'n > 346,15…   ⟶   legalább <b>347</b> darab') },
      { say: 'Ellenőrzés: 346 darabnál a nyereség negatív, mínusz 200 forint. 347-nél pozitív, plusz 1100 forint.', show: ELL('n = 346 → −200 Ft ✗      n = 347 → +1100 Ft ✓') },
      { say: 'A szabály: ha n nagyobb, mint egy tört, felfelé kerekítesz. Ha n kisebb, mint egy tört, lefelé. A „kerekítés szabálya szerint” itt rossz válasz lehet!', show: kiemelt('amber', 'A kerekítés iránya', 'n ≥ 14,2 ⟶ n = 15 (felfelé)      n ≤ 14,8 ⟶ n = 14 (lefelé)') },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Oldd meg a valós számok halmazán a 3 mínusz x per x plusz 4 nagyobb vagy egyenlő, mint 0 egyenlőtlenséget! Állítsd meg a videót, és próbáld meg!',
        show: [telj(feladat(0, 2, null, null, `Oldd meg a valós számok halmazán!\n${T('3 − x', 'x + 4')} ≥ 0`)), telj(SZUNET().show)], pause: 5 },
      { say: 'Kikötés: x nem lehet mínusz 4. A számláló 3-nál, a nevező mínusz 4-nél vált előjelet.', show: [KIK('x ≠ −4'), sor('blue', '1', 'számláló: 3 − x = 0 ⟶ x = 3;      nevező: x + 4 = 0 ⟶ x = −4')] },
      { say: 'Mínusz 4 és 3 között mindkettő pozitív, a tört pozitív. A 3-nál a tört nulla, az még jó, mert nagyobb vagy egyenlő. Mínusz 4-nél nincs értelmezve.', show: sor('purple', '2', '−4 < x < 3: + / + = +;   x = 3: 0 ✓;   x &lt; −4 vagy x &gt; 3: negatív') },
      { say: 'A megoldás: mínusz 4-től 3-ig, a mínusz 4 felől nyitott, a 3 felől zárt intervallum.', show: valasz('M = ]−4; 3]') },
      { say: 'Ellenőrzés: x egyenlő 0-nál 3 per 4, ez pozitív. x egyenlő 5-nél mínusz 2 per 9, negatív, és tényleg nincs benne.', show: ELL(`x = 0 → ${T('3', '4')} ≥ 0 ✓      x = 5 → ${T('−2', '9')} ≥ 0 ✗`) },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák emelt szinten', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: paraméteres egyenletnél kimarad az az eset, amikor az együttható nulla.', show: sor('red', '1', '(p − 2)x = p + 3: kimarad a p = 2 eset') },
      { say: 'A második: paraméteres egyenlőtlenségnél nem nézed meg, hogy negatívval osztasz-e.', show: sor('red', '2', '(a − 1)x &lt; …: a &lt; 1 esetén fordul a jel!') },
      { say: 'A harmadik: törtes egyenlőtlenségnél szorzol a nevezővel.', show: sor('red', '3', 'törtes egyenlőtlenség: nem szorzunk – előjeltáblázat') },
      { say: 'A negyedik: elmarad a kikötés, és bennmarad a hamis gyök.', show: sor('red', '4', 'kikötés nélkül bennmarad a hamis gyök') },
      { say: 'Az ötödik: rossz irányba kerekítesz, vagy elfelejted a rejtett feltételt, például hogy az út hossza pozitív.', show: sor('red', '5', 'kerekítés iránya, rejtett feltételek (pozitív, egész)') },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Paraméteres egyenlet: rendezd A-szor x egyenlő B alakra, és először vizsgáld az A egyenlő 0 esetet.', show: sor('blue', '1', 'A · x = B: előbb A = 0, utána osztás') },
      { say: 'Egyenlőtlenségnél három eset: A pozitív, negatív vagy nulla.', show: sor('purple', '2', 'paraméteres egyenlőtlenség: A &gt; 0, A &lt; 0, A = 0') },
      { say: 'Törtes egyenletnél kikötés, törtes egyenlőtlenségnél nullára rendezés és előjeltáblázat.', show: sor('green', '3', 'kikötés;   nullára rendezés ⟶ előjeltáblázat') },
      { say: 'Szöveges feladatnál szakaszokra bontás, átlagsebesség az összes út per összes idő, és a végén a rejtett feltételek, a kerekítés iránya.', show: sor('amber', '4', 'szakaszok;   összes út / összes idő;   kerekítés iránya') },
      { say: 'A következő videóban emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
