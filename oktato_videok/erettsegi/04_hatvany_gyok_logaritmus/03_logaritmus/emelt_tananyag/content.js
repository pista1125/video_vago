// Érettségi · 4. Hatvány, gyök, logaritmus · 4.3 A logaritmus · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/04-hatvany-gyok-logaritmus/03-logaritmus (theory.tsx, emelt rész)
// Csak elmélet és kidolgozott minták. A két hivatalos érettségi feladat (2020. május emelt 2. c), LOG-abc rendszám, és 2021. május emelt 1. b))
// 2026-12-22-én átkerült a párjába: ../emelt_feladatmegoldas. Az új fejtörő: log₂ 3 irracionális (indirekt bizonyítás, a 9. dián).
// Szóbeli tétel: a logaritmus-azonosságok és az alapváltás bizonyítása. Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 11.
const { sor, kiemelt, jegyzet, eredmeny, valasz, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

// Alap – kitevő – eredmény ábra (a témakör visszatérő ábrája; később egységesítve lesz):
//   aker('2', '?', '32', 'kitevo') -> bal oldalt nagy alap, jobb felső sarokban a kitevő, „= eredmény”, a hiányzó helyen piros „?”, kék keretes doboz.
//   hianyzik: 'alap' | 'kitevo' | 'eredmeny';  o: { id, sz (megjelenített szélesség) }
const aker = (alap, kitevo, eredmeny, hianyzik, o = {}) => A.abra(o.id || 'ak', A.aker(alap, kitevo, eredmeny, hianyzik, { cimke: true, sz: o.sz }), `${alap} a(z) ${kitevo}. hatványon = ${eredmeny}`);  // engine/abrak.js

const LOG = (a, x) => `log<sub>${a}</sub> ${x}`;

module.exports = {
  id: 'erettsegi_4_3_emelt_logaritmus',
  course: 'Érettségi · Emelt szint · 4. Hatvány, gyök, logaritmus',
  lesson: 'A logaritmus emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a logaritmus emelt szintű kiegészítője: bizonyítások a szóbelire, és átalakítások az írásbelire.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Kettes alapú logaritmus 8 az 3, kettes alapú logaritmus 4 az 2. De mennyi a kettes alapú logaritmus 3? A számológép 1,58496-ot ír ki. Felírható ez két egész szám hányadosaként?',
      show: [{ t: 'cimke', html: 'log<sub>2</sub> 3 ≈ 1,58496…', at: 0.3 }, { t: 'iras', text: 'tört lehet?', at: 0.75 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Gondold végig! A videóban be is bizonyítjuk, nem csak megsejtjük.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: hogyan bizonyítjuk az azonosságokat, hogyan váltunk alapot, hogyan fejezünk ki egy logaritmust betűkkel, és egy indirekt bizonyítás a fejtörőhöz.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Bizonyítások', szo: 'bizonyítjuk' },
        { html: 'Alapváltás', szo: 'alapot' },
        { html: 'Paraméteres kifejezés', szo: 'betűkkel' },
        { html: 'Indirekt bizonyítás', szo: 'indirekt' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 4.3', title: 'A logaritmus emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emlékszel? A logaritmus egy hiányzó kitevő. 2 a hányadikon 32? Az ötödiken, tehát kettes alapú logaritmus 32 egyenlő 5.',
        show: { ...aker('2', '5', '32', 'kitevo', { sz: 420 }), w: 440, bal: true } },
      { say: 'Emelt szinten három dolgot kérnek. A szóbelin tétel: az azonosságok bizonyítása a definícióból.',
        show: sor('purple', '1', 'szóbeli: az azonosságok <b>bizonyítása</b>') },
      { say: 'Az írásbelin: alapváltás és átalakítás, például egy logaritmus kifejezése betűkkel.',
        show: sor('blue', '2', 'írásbeli: <b>alapváltás</b>, átalakítás, paraméteres kifejezés') },
      { say: 'És gyakran logaritmusos egyenlet. Ezekkel a 6.7-es videó foglalkozik részletesen.',
        show: sor('green', '3', 'egyenletek: a 6.7 videóban') },
      { say: 'Ebben a videóban az elmélet és a kidolgozott minták jönnek. Az érettségi feladatokat a feladatmegoldó videóban oldjuk meg.',
        show: jegyzet('Érettségi feladatok (2020. május 2. c), 2021. május 1. b) és mások): a feladatmegoldó videóban.') },
    ] },
    // 3
    { kicker: 'Szóbeli tétel', title: 'A szorzat logaritmusa – bizonyítás', steps: [
      { say: 'A definíció: a alapú logaritmus x az a kitevő, amelyre a-t emelve x-et kapunk. Feltételek: a pozitív, nem 1, és x pozitív.',
        show: [{ ...aker('a', 'u', 'x', 'kitevo', { sz: 380 }), w: 400, bal: true },
          kiemelt('purple', 'Definíció', `${LOG('a', 'x')} = u   ⟺   a<sup>u</sup> = x      (a &gt; 0,  a ≠ 1,  x &gt; 0)`)] },
      { say: 'Állítás: a szorzat logaritmusa a logaritmusok összege. Az ötlet: a logaritmusokat nevezzük el, és írjuk át hatványra!',
        show: sor('blue', '?', `${LOG('a', '(xy)')} = ${LOG('a', 'x')} + ${LOG('a', 'y')}      (x, y &gt; 0)`) },
      { say: 'Legyen u az a alapú logaritmus x, és v az a alapú logaritmus y. A definíció szerint a az u-adikon x, a a v-ediken y.',
        show: sor('blue', '1', `u = ${LOG('a', 'x')},   v = ${LOG('a', 'y')}   ⟹   a<sup>u</sup> = x,   a<sup>v</sup> = y`) },
      { say: 'Szorozzuk össze! A hatványozás azonossága szerint x-szer y egyenlő a az u plusz v-ediken.',
        show: sor('purple', '2', 'xy = a<sup>u</sup> · a<sup>v</sup> = a<sup>u+v</sup>') },
      { say: 'Ez pont azt jelenti, hogy x-szer y logaritmusa u plusz v. Visszaírva: a logaritmusok összege. Kész!',
        show: valasz(`${LOG('a', '(xy)')} = u + v = ${LOG('a', 'x')} + ${LOG('a', 'y')}   ∎`) },
    ] },
    // 4
    { kicker: 'Szóbeli tétel', title: 'Hányados és hatvány logaritmusa', steps: [
      { say: 'Ugyanezzel a módszerrel megy a hányados is: x per y egyenlő a az u-adikon per a a v-ediken, vagyis a az u mínusz v-ediken.',
        show: sor('blue', '1', `${tort('x', 'y')} = ${tort('a<sup>u</sup>', 'a<sup>v</sup>')} = a<sup>u−v</sup>   ⟹   ${LOG('a', tort('x', 'y'))} = ${LOG('a', 'x')} − ${LOG('a', 'y')}`) },
      { say: 'És a hatvány: x a k-adikon egyenlő a az u-adikon, az egész a k-adikon, vagyis a a k-szor u-adikon. Ezért a logaritmusa k-szor u.',
        show: sor('purple', '2', `x<sup>k</sup> = (a<sup>u</sup>)<sup>k</sup> = a<sup>ku</sup>   ⟹   ${LOG('a', 'x<sup>k</sup>')} = k · ${LOG('a', 'x')}`) },
      { say: 'A recept mindhárom bizonyításnál ugyanaz: logaritmusból hatvány, hatványazonosság, aztán vissza logaritmusra.',
        show: eredmeny('Recept: log ⟶ hatvány ⟶ hatványazonosság ⟶ vissza log') },
      { say: 'A szóbelin két mondatot ne felejts el! Az elején mondd ki a feltételeket. A végén pedig azt, hogy az a az x-ediken függvény szigorúan monoton, ezért egy hatványnak csak egy kitevője lehet.',
        show: sor('red', '!', 'szóbelin: <b>feltételek</b> az elején,   <b>szigorú monotonitás</b>: a<sup>p</sup> = a<sup>q</sup> ⟹ p = q') },
    ] },
    // 5
    { kicker: 'Alapváltás', title: 'Áttérés más alapra', steps: [
      { say: 'A számológép csak tízes és e alapú logaritmust tud. Mi van, ha kettes alapú kell? Erre való az alapváltás.',
        show: kiemelt('purple', 'Alapváltás', `${LOG('a', 'b')} = ${tort(LOG('c', 'b'), LOG('c', 'a'))}      (a, b, c &gt; 0,   a ≠ 1,  c ≠ 1)`) },
      { say: 'Bizonyítás: legyen x az a alapú logaritmus b. Ekkor a definíció szerint a az x-ediken b.',
        show: [lev('x', LOG('a', 'b'), 'a logaritmus definíciója'), lev('a<sup>x</sup>', 'b', `mindkét oldal log<sub>c</sub>-je`)] },
      { say: 'Mindkét oldal pozitív, vegyük a c alapú logaritmusukat! A hatvány logaritmusa miatt a kitevő kijön szorzónak.',
        show: [lev(LOG('c', 'a<sup>x</sup>'), LOG('c', 'b'), 'hatvány logaritmusa'), lev(`x · ${LOG('c', 'a')}`, LOG('c', 'b'), `: ${LOG('c', 'a')}`)] },
      { say: 'Mivel a nem 1, a c alapú logaritmusa nem 0, ezért oszthatunk vele. Kész!',
        show: lev('x', `${tort(LOG('c', 'b'), LOG('c', 'a'))}   ∎`, `${LOG('c', 'a')} ≠ 0, mert a ≠ 1`) },
      { say: 'Számológépen: kettes alapú logaritmus 10 egyenlő lg 10 per lg 2, ez körülbelül 3,32.',
        show: sor('green', '•', `${LOG('2', '10')} = ${tort('lg 10', 'lg 2')} ≈ 3,32`) },
    ] },
    // 6
    { kicker: 'Alapváltás', title: 'Három hasznos következmény', steps: [
      { say: 'Az alapváltásból három gyors szabály jön. Az első: ha c helyére b-t írunk, akkor a alapú logaritmus b szor b alapú logaritmus a egyenlő 1.',
        show: sor('blue', '1', `${LOG('a', 'b')} = ${tort('1', LOG('b', 'a'))}   ⟺   ${LOG('a', 'b')} · ${LOG('b', 'a')} = 1`) },
      { say: 'Például kettes alapú logaritmus 8 az 3, nyolcas alapú logaritmus 2 az egyharmad. A szorzatuk 1.',
        show: sor('blue', '→', `${LOG('2', '8')} · ${LOG('8', '2')} = 3 · ${tort('1', '3')} = 1`) },
      { say: 'A második: ha az alap egy hatvány, a kitevője a logaritmus elé kerül, reciprokként.',
        show: sor('purple', '2', `${LOG('a<sup>k</sup>', 'b')} = ${tort('1', 'k')} · ${LOG('a', 'b')}:      ${LOG('4', '8')} = ${tort('1', '2')} · ${LOG('2', '8')} = ${tort('3', '2')}`) },
      { say: 'A harmadik a láncszabály: kettes alapú logaritmus 5 szor ötös alapú logaritmus 8 egyenlő kettes alapú logaritmus 8, vagyis 3.',
        show: sor('green', '3', `${LOG('a', 'b')} · ${LOG('b', 'c')} = ${LOG('a', 'c')}:      ${LOG('2', '5')} · ${LOG('5', '8')} = ${LOG('2', '8')} = 3`) },
      { say: 'A tipp: ha a feladatban 2, 4 és 8 alapú logaritmusok vannak, írd át mindet kettes alapra! Ez kell majd a feladatmegoldó videóban is.',
        show: jegyzet('Tipp: 2, 4, 8 alap ⟶ minden kettes alapra; 3, 9, 27 ⟶ hármas alapra.') },
    ] },
    // 7
    { kicker: 'Csapda', title: 'Páros kitevő: abszolútérték!', steps: [
      { say: 'Most egy csapda. Lg x négyzet egyenlő 2 lg x? Csak akkor, ha x pozitív! Az x négyzet negatív x-re is pozitív.',
        show: kiemelt('red', 'Páros kitevő', `lg x<sup>2</sup> = 2 · lg |x|      (x ≠ 0),   és nem 2 · lg x`) },
      { say: 'Nézd x egyenlő mínusz 3-mal! Lg 9 létezik, de 2-szer lg mínusz 3 nem.',
        show: sor('red', '•', 'x = −3:   lg (−3)<sup>2</sup> = lg 9 létezik,   de 2 · lg (−3) nincs értelmezve') },
      { say: 'Egyenletben ez megoldást veszít. Lg x négyzet egyenlő 2: a definíció szerint x négyzet 100. Gyököt vonunk: x abszolútértéke 10, tehát x plusz vagy mínusz 10.',
        show: [lev('lg x<sup>2</sup>', '2', 'a logaritmus definíciója'), lev('x<sup>2</sup>', '100', '√'), lev('|x|', '10', 'x<sub>1</sub> = 10,   x<sub>2</sub> = −10')] },
      { say: 'Ha viszont rögtön 2 lg x-et írsz, akkor 2-vel osztva lg x egyenlő 1, és csak a 10 jön ki. A mínusz 10 elveszett!',
        show: [lev('2 · lg x', '2', ': 2', { uj: true, tone: 'red' }), lev('lg x', '1', 'a logaritmus definíciója', { tone: 'red' }), lev('x', '10', '<span class="c-red">a −10 elveszett!</span>', { tone: 'red' })] },
      { say: 'Ha viszont az értelmezési tartományból úgyis x pozitív, mert például log x a köbön is szerepel, akkor nyugodtan írhatsz 2 log x-et. Ilyen lesz a feladatmegoldó videó egyik érettségi feladata.',
        show: jegyzet('Ha az értelmezési tartomány miatt úgyis x &gt; 0, akkor szabad: log x<sup>2</sup> = 2 · log x.') },
    ] },
    // 8
    { kicker: 'Paraméteres kifejezés', title: 'Fejezd ki betűkkel!', steps: [
      { say: 'Gyakori emelt feladat: legyen lg 2 egyenlő a, lg 3 egyenlő b. Fejezzük ki más logaritmusokat a-val és b-vel!',
        show: kiemelt('purple', 'Adott', 'lg 2 = a,      lg 3 = b') },
      { say: 'Lg 12: bontsuk prímtényezőkre! 12 egyenlő 2 a négyzeten szor 3, tehát lg 12 egyenlő 2a plusz b.',
        show: sor('blue', '1', 'lg 12 = lg (2<sup>2</sup> · 3) = 2 · lg 2 + lg 3 = <b>2a + b</b>') },
      { say: 'Lg 5? Az 5 nem 2-ből és 3-ból áll. A trükk: 5 egyenlő 10 per 2, és lg 10 egyenlő 1. Tehát lg 5 egyenlő 1 mínusz a.',
        show: sor('green', '2', `lg 5 = lg ${tort('10', '2')} = 1 − lg 2 = <b>1 − a</b>`) },
      { say: 'És ha más az alap? Hatos alapú logaritmus 15: először tízes alapra váltunk, utána prímtényezők és az 5-ös trükk.',
        show: sor('purple', '3', `${LOG('6', '15')} = ${tort('lg 15', 'lg 6')} = ${tort('lg 3 + lg 5', 'lg 2 + lg 3')} = <b>${tort('b + 1 − a', 'a + b')}</b>`) },
      { say: 'A recept: alapváltás a megadott alapra, prímtényezős felbontás, és az lg 5 egyenlő 1 mínusz lg 2.',
        show: eredmeny('Recept: alapváltás ⟶ prímtényezők ⟶ lg 5 = 1 − lg 2') },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: lehet-e tört a log₂ 3?', steps: [
      { say: 'És itt a videó eleji kérdés! Kettes alapú logaritmus 3: felírható két egész szám hányadosaként? Bebizonyítjuk, hogy nem. Indirekt módon: feltesszük az ellenkezőjét, és ellentmondásra jutunk.',
        show: { ...aker('2', '?', '3', 'kitevo', { sz: 380 }), w: 400, bal: true } },
      { say: 'Először: a kettes alapú logaritmus 3 pozitív, mert 3 nagyobb, mint 1. Tegyük fel, hogy egyenlő p per q-val, ahol p és q pozitív egészek.',
        show: [sor('blue', '•', 'tegyük fel, hogy tört   (p, q pozitív egészek):'), lev(LOG('2', '3'), tort('p', 'q'), 'definíció')] },
      { say: 'A definíció szerint ekkor 2 a p per q-adikon 3. Emeljük mindkét oldalt a q-adik hatványra: 2 a p-ediken egyenlő 3 a q-adikon.',
        show: [lev('2<sup>p/q</sup>', '3', 'q-adik hatványra emelés'), lev('(2<sup>p/q</sup>)<sup>q</sup>', '3<sup>q</sup>', '(p/q) · q = p'), lev('2<sup>p</sup>', '3<sup>q</sup>')] },
      { say: 'De a bal oldal páros, hiszen p legalább 1, a jobb oldal pedig páratlan, mert páratlan számok szorzata. Páros szám nem lehet egyenlő páratlannal!',
        show: sor('red', '!', '2<sup>p</sup> páros,   3<sup>q</sup> páratlan   ⟹   <b>ellentmondás</b>') },
      { say: 'Tehát a feltevés hamis: a kettes alapú logaritmus 3 nem írható fel törtként, vagyis irracionális.',
        show: valasz(`${LOG('2', '3')} <b>irracionális</b>   ∎`) },
      { say: 'Ugyanígy látszik, hogy lg 2 vagy lg 3 is irracionális. A szóbelin ez jó saját példa, és jól mutatja: a logaritmus egy kitevő, és a hatványok tulajdonságaival bizonyítunk.',
        show: jegyzet('Ugyanígy: lg 2, lg 3, log<sub>3</sub> 5 … irracionális (lg 2 = p/q esetén 10<sup>p</sup> = 2<sup>q</sup>: a bal oldal osztható 5-tel, a jobb nem).') },
    ] },
    // 10
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Legyen lg 2 egyenlő a, lg 3 egyenlő b. Fejezd ki a-val és b-vel: lg 18, lg 1,5, és a hármas alapú logaritmus 10. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [{ t: 'feladat', n: 0, szint: 2, html: `lg 2 = a,   lg 3 = b.   Fejezd ki a-val és b-vel!\na)   lg 18        b)   lg 1,5        c)   ${LOG('3', '10')}`, teljes: true }, { ...SZUNET().show, teljes: true }] },
      { say: 'Az a) részben 18 az 2-szer 3 a négyzeten, tehát a plusz 2b.', show: sor('blue', 'a', 'lg 18 = lg (2 · 3<sup>2</sup>) = <b>a + 2b</b>') },
      { say: 'A b) részben 1,5 az 3 per 2, tehát b mínusz a.', show: sor('purple', 'b', `lg 1,5 = lg ${tort('3', '2')} = <b>b − a</b>`) },
      { say: 'A c) részben alapváltás tízes alapra: lg 10 per lg 3, vagyis 1 per b.', show: sor('green', 'c', `${LOG('3', '10')} = ${tort('lg 10', 'lg 3')} = <b>${tort('1', 'b')}</b>`) },
      { say: 'Ha mindhárom megvan, ügyes voltál!', show: valasz(`a) a + 2b      b) b − a      c) ${tort('1', 'b')}`) },
    ] },
    // 11
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A bizonyítások receptje: logaritmusból hatvány, hatványazonosság, vissza logaritmusra. A szóbelin a feltételeket és a monotonitást is mondd ki!',
        show: sor('purple', '1', `${LOG('a', '(xy)')} = ${LOG('a', 'x')} + ${LOG('a', 'y')}:   a<sup>u</sup> · a<sup>v</sup> = a<sup>u+v</sup>`) },
      { say: 'Az alapváltás: a alapú logaritmus b egyenlő c alapú logaritmus b per c alapú logaritmus a. Ebből jön a reciprok-szabály és a láncszabály.',
        show: sor('blue', '2', `${LOG('a', 'b')} = ${tort(LOG('c', 'b'), LOG('c', 'a'))},      ${LOG('a', 'b')} · ${LOG('b', 'a')} = 1`) },
      { say: 'Páros kitevőnél abszolútérték kell, különben megoldást veszíthetsz.',
        show: sor('red', '3', 'lg x<sup>2</sup> = 2 · lg |x|') },
      { say: 'Paraméteres kifejezésnél prímtényezők, és az lg 5 egyenlő 1 mínusz lg 2.',
        show: sor('green', '4', 'lg 2 = a:   lg 5 = 1 − a') },
      { say: 'És a fejtörő: a kettes alapú logaritmus 3 irracionális, mert 2 a p-ediken sosem lehet 3 a q-adikon. A feladatmegoldó videóban érettségi feladatok várnak, köztük egy rendszámos. Ügyes voltál, szia!',
        show: [sor('amber', '5', `${LOG('2', '3')} irracionális:   2<sup>p</sup> ≠ 3<sup>q</sup>`), eredmeny('Kész a logaritmus emelt szinten! 💪')] },
    ] },
  ],
};
