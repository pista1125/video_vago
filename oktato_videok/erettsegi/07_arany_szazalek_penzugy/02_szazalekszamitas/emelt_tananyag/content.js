// Érettségi · 7. Arány, százalék, pénzügyek · 7.2 Százalékszámítás · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/07-arany-szazalek-penzugy/02-szazalekszamitas (theory.tsx, emelt rész: árrés és haszonkulcs,
// infláció és reálbér, szorzatmennyiségek, súlyozott változás), és a terv: átlagos százalékos változás, keverés és koncentráció.
// Csak elmélet és kidolgozott minták (saját számokkal); a hivatalos érettségi feladatok a párjában vannak: ../emelt_feladatmegoldas.
// Visszatérő elem: a szorzó-doboz (ugyanaz, mint a középszintű videókban). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const T = tort;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);

// ---- Szorzó-doboz (a 7.2 mindhárom videójában ugyanez) ----
//   szorzo(['régi', 'új'], ['1,2'], o): dobozok balról jobbra, köztük nyíl a szorzóval. Kulcsok: b0 (látszik), n1, b1, n2, b2 … (rejtve),
//   vissza (rejtve, csak két doboznál és o.vissza esetén: a visszaút, osztás a szorzóval). o.cim: feliratok a dobozok alatt; o.latszik: minden látszik (a visszaút is).
const szorzo = (ert, qk, o = {}) => {
  const BW = o.bw || 300, NY = 250, n = ert.length, W = n * BW + (n - 1) * NY + 20, h = o.vissza ? 300 : 195;
  const X = (i) => 10 + i * (BW + NY), AMB = A.TON.amber, RED = A.TON.red;
  const cim = o.cim || (n === 2 ? ['régi érték', 'új érték'] : []);
  const szin = (i) => (i === 0 ? [A.TON.blue, '#eaf0ff'] : i === n - 1 ? [A.TON.green, '#e6f7ef'] : [A.TON.purple, '#f1ebff']);
  let b = '';
  ert.forEach((s, i) => {
    const x = X(i), [c, f] = szin(i);
    const doboz = `<rect x="${x}" y="30" width="${BW}" height="110" rx="24" fill="${f}" stroke="${c}" stroke-width="6"/>` + A.tx(x + BW / 2, 87, s, o.m || 50)
      + (cim[i] ? A.tx(x + BW / 2, 174, cim[i], 36, { c: '#5a6788' }) : '');
    if (i === 0) { b += A.resz('b0', doboz); return; }
    const x0 = X(i - 1) + BW + 12, x1 = x - 12, kx = (x0 + x1) / 2;
    b += A.resz('n' + i, A.huz(`M${x0} 85H${x1}`, AMB, 7) + A.huz(`M${x1 - 26} 66L${x1} 85L${x1 - 26} 104`, AMB, 7)
      + `<rect x="${kx - 98}" y="52" width="196" height="66" rx="33" fill="#fff4d9" stroke="${AMB}" stroke-width="5"/>` + A.tx(kx, 85, '× ' + qk[i - 1], 44, { c: AMB }), !o.latszik);
    b += A.resz('b' + i, doboz, !o.latszik);
  });
  if (o.vissza && n === 2) {
    const x0 = X(0) + BW + 12, x1 = X(1) - 12, kx = (x0 + x1) / 2;
    b += A.resz('vissza', A.huz(`M${x1} 245H${x0}`, RED, 7) + A.huz(`M${x0 + 26} 226L${x0} 245L${x0 + 26} 264`, RED, 7)
      + `<rect x="${kx - 98}" y="212" width="196" height="66" rx="33" fill="#fde8eb" stroke="${RED}" stroke-width="5"/>` + A.tx(kx, 245, ': ' + qk[0], 44, { c: RED }), !o.latszik);
  }
  return A.svg(W, h, b, o.sz || Math.min(1000, Math.round(W * 0.76)));
};
const SZD = (id, ert, qk, o = {}) => telj(A.abra(id, szorzo(ert, qk, o), 'szorzó-doboz: ' + ert.join(' → ')));

module.exports = {
  id: 'erettsegi_7_2_emelt_szazalekszamitas',
  course: 'Érettségi · Emelt szint · 7. Arány, százalék, pénzügyek',
  lesson: 'Százalékszámítás emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a százalékszámítás emelt szintű videója. A középszintű szorzós gondolkodásra építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! 100 kiló uborkát leszedünk, a tömegének 99 százaléka víz. Pár nap alatt kiszárad egy kicsit, és már csak 98 százaléka víz. Hány kiló most az uborka?',
      show: [{ t: 'emoji', e: '🥒', at: 0.15 }, { t: 'iras', text: '100 kg, 99% víz  →  98% víz:  ? kg', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A legtöbben 99 kilót mondanak. A helyes válasz meglepő, a videóban kiderül.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.45 }] },
    { say: 'Ma ezekről lesz szó: haszonkulcs és árrés, szorzatmennyiségek, infláció és reálbér, átlagos és súlyozott változás, és a koncentráció.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Haszonkulcs és árrés', szo: 'haszonkulcs' }, { html: 'Szorzatmennyiségek', szo: 'szorzatmennyiségek' },
        { html: 'Infláció és reálbér', szo: 'infláció' }, { html: 'Átlagos és súlyozott változás', szo: 'átlagos' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 7.2', title: 'Százalékszámítás emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten a százalékszámítás ritkán önálló feladat. Sokszor egy geometriai vagy valószínűségi feladat egyik lépése: hány százalék a hulladék, hány százalékkal nagyobb a valódi terület.', show: kiemelt('purple', 'Eszköz, nem cél', 'A százalék egy nagyobb feladat <b>lépése</b>: geometria, statisztika, valószínűség, gazdaság.') },
      { say: 'A gazdasági feladatokban több lépcsős árazás jön: beszerzési ár, haszonkulcs, áfa, akció.', show: sor('blue', '1', 'árazás: beszerzés ⟶ haszonkulcs ⟶ áfa ⟶ akció') },
      { say: 'És olyan mennyiségek, amelyek szorzatként vagy hányadosként állnak elő: bevétel, reálbér, egy főre jutó érték.', show: sor('green', '2', 'bevétel = ár · mennyiség      reálbér = bér : árszínvonal') },
      { say: 'A kulcs ugyanaz, mint középszinten: minden változás egy szorzó, és a szorzókkal számolunk.', show: sor('amber', '3', 'minden változás egy szorzó ⟶ szorzólánc, egyenlet') },
    ] },
    // 3
    { kicker: 'Kereskedelem', title: 'Haszonkulcs és árrés', steps: [
      { say: 'Egy kereskedő 6000 forintért szerez be egy terméket, és 9000 forintért adja el, nettóban. A haszna 3000 forint. De hány százalék ez? Attól függ, mihez viszonyítjuk!', show: sor('blue', '❓', 'beszerzés B = 6000 Ft,   eladás E = 9000 Ft,   haszon H = 3000 Ft') },
      { say: 'A haszonkulcs a hasznot a beszerzési árhoz viszonyítja. 3000 osztva 6000-rel: 50 százalék.', show: sor('green', '1', `<b>haszonkulcs</b>:   k = ${T('E − B', 'B')} = ${T('3000', '6000')} = <b>50%</b>      (alap: a beszerzési ár)`) },
      { say: 'Az árrés ugyanezt a hasznot az eladási árhoz viszonyítja. 3000 osztva 9000-rel: csak kb. 33,3 százalék.', show: sor('purple', '2', `<b>árrés</b>:   m = ${T('E − B', 'E')} = ${T('3000', '9000')} ≈ <b>33,3%</b>      (alap: az eladási ár)`) },
      { say: 'Ugyanaz a 3000 forint, két különböző százalék, mert más az alap. A feladat szövege mindig megmondja, melyik kell.', show: eredmeny('ugyanaz a haszon, más alap: haszonkulcs &gt; árrés') },
      { say: 'Szorzóval: az eladási ár a beszerzési ár 1 plusz k-szorosa. Itt 6000-szer 1,5, az 9000.', show: SZD('h', ['6000 Ft', '9000 Ft'], ['1,5'], { cim: ['beszerzési ár', 'eladási ár'], latszik: true }) },
    ] },
    // 4
    { kicker: 'Kereskedelem', title: 'Átváltás és az áfa', steps: [
      { say: 'A kettő átváltható egymásba. Tizedes alakban: az árrés egyenlő k per 1 plusz k, a haszonkulcs egyenlő m per 1 mínusz m.', show: kiemelt('blue', 'Átváltás', `m = ${T('k', '1 + k')}          k = ${T('m', '1 − m')}`) },
      { say: 'Ha a haszonkulcs 25 százalék, az árrés 0,25 per 1,25, vagyis 20 százalék.', show: sor('blue', '1', `k = 25%   ⟶   m = ${T('0,25', '1,25')} = <b>20%</b>`) },
      { say: 'Ha az árrés 40 százalék, a haszonkulcs 0,4 per 0,6, kb. 66,7 százalék.', show: sor('purple', '2', `m = 40%   ⟶   k = ${T('0,4', '0,6')} ≈ <b>66,7%</b>`) },
      { say: 'Az árrés mindig 100 százalék alatt van, a haszonkulcs viszont lehet 100 százalék fölött is: 100 százalékos haszonkulcs 50 százalékos árrés.', show: sor('green', '3', 'k = 100%   ⟷   m = 50%') },
      { say: 'És egy fontos szabály: a hasznot mindig nettó árakból számold! Az áfa az államé, nem a kereskedő haszna.', show: jegyzet('Haszon = nettó eladási ár − nettó beszerzési ár. Az áfa nem haszon!') },
    ] },
    // 5
    { kicker: 'Kereskedelem', title: 'Több lépcsős árazás', steps: [
      { say: 'Nézzünk egy teljes láncot! Egy termék nettó beszerzési ára 20 ezer forint. A kereskedő 40 százalékos haszonkulccsal áraz, rá jön a 27 százalékos áfa, végül 15 százalékos akciót hirdet.',
        show: [SZD('l', ['20 000', '28 000', '35 560', '30 226'], ['1,4', '1,27', '0,85'], { bw: 240, m: 52, cim: ['beszerzés', 'nettó ár', 'bruttó ár', 'akciós ár'], sz: 1300 }), sor('blue', '❓', 'beszerzés 20 000 Ft · haszonkulcs 40% · áfa 27% · akció −15%')] },
      { say: 'A nettó eladási ár 20 ezerszer 1,4, az 28 ezer forint.', show: [cs('l', { mutat: ['n1', 'b1'] }), sor('blue', '1', '20 000 · 1,4 = 28 000 Ft (nettó)')] },
      { say: 'Az áfával a bruttó ár 28 ezerszer 1,27, az 35 560 forint.', show: [cs('l', { mutat: ['n2', 'b2'] }), sor('blue', '2', '28 000 · 1,27 = 35 560 Ft (bruttó)')] },
      { say: 'Az akciós bruttó ár 35 560-szor 0,85, az 30 226 forint.', show: [cs('l', { mutat: ['n3', 'b3'] }), sor('purple', '3', '35 560 · 0,85 = 30 226 Ft (akciós bruttó)')] },
      { say: 'Mekkora a tényleges haszonkulcs az akció alatt? Ehhez a nettó akciós ár kell: 28 ezerszer 0,85, az 23 800 forint. A haszon 3800 forint, ez a 20 ezernek 19 százaléka.', show: sor('green', '4', `nettó akciós ár: 28 000 · 0,85 = 23 800 Ft      k = ${T('3800', '20 000')} = <b>19%</b>`) },
      { say: 'Szorzókkal ellenőrizve: 1,4-szer 0,85, az 1,19. A 40 százalékos haszonkulcsból 19 százalékos lett, nem 25 százalékos!', show: ELL('1,4 · 0,85 = 1,19   ⟶   19% haszonkulcs ✓      (nem 40% − 15% = 25%!)') },
    ] },
    // 6
    { kicker: 'Szorzat és hányados', title: 'Bevétel = ár · mennyiség', steps: [
      { say: 'Sok mennyiség két másik szorzata: a bevétel az ár szorozva az eladott mennyiséggel, a terület a két oldal szorzata. Ilyenkor a szorzók összeszorzódnak.', show: kiemelt('purple', 'Szorzat szorzója', `Z = X · Y   ⟶   q<sub>Z</sub> = q<sub>X</sub> · q<sub>Y</sub>          W = ${T('X', 'Y')}   ⟶   q<sub>W</sub> = ${T('q<sub>X</sub>', 'q<sub>Y</sub>')}`) },
      { say: 'Egy uszoda 25 százalékkal emeli a belépő árát, emiatt a vendégek száma 16 százalékkal csökken. Hogyan változik a bevétel?', show: sor('blue', '❓', 'jegyár: +25%,   vendégszám: −16%   ⟶   bevétel?') },
      { say: 'A bevétel szorzója 1,25-ször 0,84, az 1,05. A bevétel 5 százalékkal nő, és nem 9 százalékkal, ahogy az összeadás mondaná.', show: [SZD('b', ['bevétel', '1,05 · bevétel'], ['1,25 · 0,84'], { cim: ['régi', 'új'], latszik: true }), sor('green', '1', '1,25 · 0,84 = 1,05   ⟶   <b>+5%</b>   (nem +9%)')] },
      { say: 'Hányadosnál osztunk. Egy cég bevétele 8 százalékkal nőtt, a dolgozók száma 20 százalékkal. Az egy dolgozóra jutó bevétel szorzója 1,08 per 1,2, az 0,9: 10 százalékkal csökkent.', show: sor('purple', '2', `egy főre jutó bevétel:   ${T('1,08', '1,2')} = 0,9   ⟶   <b>−10%</b>`) },
    ] },
    // 7
    { kicker: 'Szorzat és hányados', title: 'Mikor marad változatlan?', steps: [
      { say: 'Ha egy szorzat nem változhat, a két szorzó szorzata 1. Tehát az egyik szorzó a másik reciproka.', show: sor('blue', '1', `q<sub>X</sub> · q<sub>Y</sub> = 1   ⟶   q<sub>Y</sub> = ${T('1', 'q<sub>X</sub>')}`) },
      { say: 'Egy alapanyag ára 60 százalékkal nőtt. Ha ugyanannyit akarunk rá költeni, a két szorzó szorzata 1: 1,6-szer q egyenlő 1. Osztunk 1,6-tal: q egyenlő 0,625. 37,5 százalékkal kevesebbet vehetünk.', show: [lev('1,6 · q', '1', ': 1,6'), lev('q', '0,625', '<b>−37,5%</b>')] },
      { say: 'Ugyanez geometriában: ha egy téglalap hosszát 25 százalékkal növeljük, a szélességét 20 százalékkal kell csökkenteni, hogy a terület ne változzon. 1,25-ször 0,8 éppen 1.', show: sor('purple', '2', 'hossz · 1,25,   szélesség · 0,8   ⟶   1,25 · 0,8 = 1   ⟶   a terület nem változik') },
      { say: 'Ez a középszintű „oda és vissza” szabály: plusz p százalékhoz mínusz p per 100 plusz p százalék tartozik.', show: eredmeny(`+p%   ⟷   −${T('p', '100 + p')} · 100%`) },
    ] },
    // 8
    { kicker: 'Infláció', title: 'Nominálbér és reálbér', steps: [
      { say: 'Az infláció az árszínvonal százalékos emelkedése. A nominálbér a kézhez kapott összeg, a reálbér pedig az, hogy mennyit lehet venni belőle.', show: kiemelt('blue', 'Reálbér', `1 + r<sub>reál</sub> = ${T('1 + r<sub>nom</sub>', '1 + i')}          (a reálbér a bér és az árszínvonal hányadosa)`) },
      { say: 'Egy év alatt a bér 15 százalékkal nőtt, az infláció 10 százalék volt. Hány százalékkal nőtt a reálbér? A kényelmes válasz 5 százalék, de nem pontos.', show: sor('blue', '❓', 'bér: +15%,   infláció: 10%   ⟶   reálbér?') },
      { say: 'A reálbér szorzója 1,15 per 1,1, kb. 1,0455. A reálbér kb. 4,5 százalékkal nőtt.', show: sor('green', '1', `${T('1,15', '1,1')} ≈ 1,0455   ⟶   kb. <b>+4,5%</b>   (nem 5%)`) },
      { say: 'Ha a bér csak 6 százalékkal nő, de az infláció 8 százalék, akkor 1,06 per 1,08, kb. 0,981. A reálbér kb. 1,9 százalékkal csökkent, pedig a fizetés nőtt!', show: sor('red', '2', `${T('1,06', '1,08')} ≈ 0,981   ⟶   kb. <b>−1,9%</b>: több pénz, kevesebb vásárlóerő`) },
      { say: 'A kivonás csak kis százalékoknál jó becslés. Az érettségin mindig a hányadossal számolj!', show: jegyzet('reálbér: <b>osztás</b>, nem kivonás (a kivonás csak becslés)') },
    ] },
    // 9
    { kicker: 'Infláció', title: 'A változás változása', steps: [
      { say: 'Egy hír: „az infláció 8 százalékról 5 százalékra csökkent”. Csökkentek az árak?', show: sor('blue', '❓', 'infláció: 8%   ⟶   5%      csökkentek az árak?') },
      { say: 'Nem! Az árak továbbra is nőnek, csak lassabban. Ha az árszínvonal 100 volt, egy év múlva 108, két év múlva 108-szor 1,05, az 113,4.', show: [SZD('i', ['100', '108', '113,4'], ['1,08', '1,05'], { bw: 240, cim: ['kezdetben', '1 év múlva', '2 év múlva'], latszik: true }), sor('green', '1', '100 · 1,08 · 1,05 = 113,4   ⟶   az árak tovább nőttek')] },
      { say: 'Az infláció maga 3 százalékponttal csökkent, ami relatívan 3 per 8, vagyis 37,5 százalékos csökkenés. Itt százalékról százalékra változik valami, ezért különösen figyelj a százalékpontra!', show: sor('purple', '2', `infláció: −3 százalékpont,   relatívan ${T('3', '8')} = 37,5%-kal kisebb`) },
      { say: 'Jegyezd meg: ha egy változás üteme csökken, a mennyiség még nőhet. Csak akkor csökken, ha a szorzó 1 alá megy.', show: eredmeny('lassul a növekedés ≠ csökken a mennyiség      (csökkenés: szorzó &lt; 1)') },
    ] },
    // 10
    { kicker: 'Átlag', title: 'Átlagos százalékos változás', steps: [
      { say: 'Egy részvény árfolyama az első évben 50 százalékkal nőtt, a másodikban 20 százalékkal csökkent. Mennyi az átlagos évi változás? A számtani közép 15 százalékot adna.', show: sor('blue', '❓', '1. év: +50%,   2. év: −20%   ⟶   átlagosan évi ?%') },
      { say: 'Próbáljuk ki: ha két évig 15 százalékkal nőne, 1,15 a négyzeten, az 1,3225 lenne. A valódi szorzó viszont 1,5-ször 0,8, csak 1,2.', show: sor('red', '✗', '1,15² = 1,3225   ≠   1,5 · 0,8 = 1,2   ✗') },
      { say: 'Az átlagos szorzó az a q, amellyel kétszer szorozva ugyanoda jutunk: q a négyzeten egyenlő 1,5-ször 0,8, az 1,2. Gyököt vonunk: q egyenlő gyök 1,2, kb. 1,0954, vagyis átlagosan évi 9,5 százalék. Ez a szorzók mértani közepe.', show: [lev('q²', '1,5 · 0,8', 'összeszorzás'), lev('q²', '1,2', '√   (q > 0)'), lev('q', '√1,2 ≈ 1,0954', 'kb. <b>évi 9,5%</b>')] },
      { say: 'Három évnél köbgyököt vonunk: plusz 10, plusz 20, mínusz 10 százalék esetén q a köbön egyenlő 1,1-szer 1,2-szer 0,9, az 1,188. Ennek a köbgyöke kb. 1,059: átlagosan évi 5,9 százalék.', show: [lev('q³', '1,1 · 1,2 · 0,9', 'összeszorzás', { uj: true }), lev('q³', '1,188', '∛'), lev('q', '∛1,188 ≈ 1,059', 'kb. <b>évi 5,9%</b>')] },
      { say: 'Az átlagos százalékos változás tehát a szorzók mértani közepéből jön, nem a százalékok számtani közepéből.', show: eredmeny('átlagos szorzó = a szorzók <b>mértani</b> közepe') },
    ] },
    // 11
    { kicker: 'Súlyozás', title: 'Súlyozott százalékos változás', steps: [
      { say: 'Egy bolt bevételének 70 százaléka élelmiszerből, 30 százaléka műszaki cikkből származik. Az élelmiszer-bevétel 5 százalékkal nőtt, a műszaki 20 százalékkal csökkent. Hogyan változott az összes bevétel?', show: sor('blue', '❓', 'élelmiszer: 70%, +5%      műszaki: 30%, −20%') },
      { say: 'Legyen a régi bevétel 100. Az élelmiszer 70-ből 70-szer 1,05, az 73,5 lett, a műszaki 30-ból 30-szor 0,8, az 24.', show: sor('purple', '1', '70 · 1,05 = 73,5      30 · 0,8 = 24') },
      { say: 'Az új bevétel 97,5: 2,5 százalékkal csökkent. A teljes szorzó a két szorzó súlyozott átlaga: 0,7-szer 1,05 plusz 0,3-szor 0,8.', show: sor('green', '2', '0,7 · 1,05 + 0,3 · 0,8 = 0,975   ⟶   <b>−2,5%</b>') },
      { say: 'A két százalék számtani közepe, mínusz 7,5 százalék, rossz lenne, mert a két rész nem egyforma nagy.', show: jegyzet('(+5% − 20%) : 2 = −7,5%? Rossz: a részek nem egyforma nagyok!') },
    ] },
    // 12
    { kicker: 'Koncentráció', title: 'Keverés és koncentráció', steps: [
      { say: 'És itt a videó eleji kérdés! 100 kiló uborka, 99 százaléka víz. Mi nem változik száradás közben? A szárazanyag! Az 1 százalék, vagyis 1 kiló.', show: sor('blue', '1', '100 kg uborka:   99 kg víz + <b>1 kg szárazanyag</b>') },
      { say: 'Száradás után 98 százalék a víz, tehát a szárazanyag 2 százalék. És ez a 2 százalék még mindig 1 kiló!', show: sor('purple', '2', 'utána: 2% szárazanyag = 1 kg') },
      { say: 'Legyen a megszáradt uborka x kiló. Ennek a 2 százaléka 1 kiló: x-szer 0,02 egyenlő 1. Osztunk 0,02-dal: x egyenlő 50 kiló. Az uborka a felére fogyott!', show: [lev('x · 0,02', '1', ': 0,02'), lev('x', '<b>50</b>', 'kg'), ELL('50 kg-ból 2% = 1 kg szárazanyag, 49 kg víz = 98% ✓')] },
      { say: 'A koncentrációs feladatok kulcsa mindig az, ami nem változik. Keverésnél az oldott anyag összeadódik: 3 liter 40 százalékos és 2 liter 15 százalékos oldatban 1,2 plusz 0,3, vagyis 1,5 liter anyag van 5 literben. Ez 30 százalék.', show: sor('blue', '3', `${T('3 · 0,4 + 2 · 0,15', '5')} = ${T('1,5', '5')} = <b>30%</b>`) },
      { say: 'A keverék koncentrációja tehát a két koncentráció súlyozott átlaga, a mennyiségekkel súlyozva.', show: valasz('az uborka <b>50 kg</b> lett; keveréknél: súlyozott átlag') },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Egy termék árrése 30 százalék. Mennyi a haszonkulcs? b) A bérek 9 százalékkal nőttek, az infláció 4 százalék volt. Hány százalékkal nőtt a reálbér? c) Egy bolt 20 százalékkal csökkenti az árakat. Hány százalékkal kell nőnie az eladott mennyiségnek, hogy a bevétel ne változzon? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  Egy termék árrése 30%. Mennyi a haszonkulcs?\nb)  A bérek 9%-kal nőttek, az infláció 4% volt. Hány %-kal nőtt a reálbér?\nc)  Az árak 20%-kal csökkennek. Hány %-kal kell nőnie az eladott mennyiségnek, hogy a bevétel ne változzon?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben k egyenlő 0,3 per 0,7, kb. 42,9 százalék.', show: sor('blue', 'a', `k = ${T('0,3', '0,7')} ≈ <b>42,9%</b>`) },
      { say: 'A b) részben 1,09 per 1,04, kb. 1,048: a reálbér kb. 4,8 százalékkal nőtt.', show: sor('green', 'b', `${T('1,09', '1,04')} ≈ 1,048   ⟶   kb. <b>+4,8%</b>`) },
      { say: 'A c) részben az ár szorzója 0,8, a mennyiségé q, és a szorzatuk 1. 0,8-szer q egyenlő 1, osztunk 0,8-del: q egyenlő 1,25. Tehát 25 százalékkal kell nőnie, nem 20-szal. Ellenőrzés: 0,8-szor 1,25 éppen 1.', show: [lev('0,8 · q', '1', ': 0,8'), lev('q', '1,25', '<b>+25%</b>'), ELL('0,8 · 1,25 = 1 ✓')] },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák emelt szinten', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a haszonkulcs és az árrés összekeverése. Más az alap!', show: sor('red', '1', 'haszonkulcs: a beszerzési árhoz      árrés: az eladási árhoz') },
      { say: 'A második: a haszonba beleszámolod az áfát.', show: sor('red', '2', 'haszon: <b>nettó</b> árakból') },
      { say: 'A harmadik: a reálbért kivonással számolod.', show: sor('red', '3', `reálbér: ${T('1 + r', '1 + i')},   nem r − i`) },
      { say: 'A negyedik: az átlagos változásnál a százalékok számtani közepe.', show: sor('red', '4', 'átlagos változás: a szorzók mértani közepe') },
      { say: 'Az ötödik: súlyozott változásnál elfelejted a súlyokat.', show: sor('red', '5', 'két különböző méretű rész: súlyozott átlag') },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Haszonkulcs: a haszon a beszerzési árhoz, árrés: az eladási árhoz viszonyítva.', show: sor('blue', '1', `k = ${T('H', 'B')}      m = ${T('H', 'E')}      m = ${T('k', '1 + k')}`) },
      { say: 'Szorzatnál a szorzók szorzódnak, hányadosnál osztódnak. A reálbér is egy hányados.', show: sor('purple', '2', `q<sub>X·Y</sub> = q<sub>X</sub> · q<sub>Y</sub>      reálbér: ${T('1 + r', '1 + i')}`) },
      { say: 'Az átlagos változás a szorzók mértani közepe, a vegyes csoportoké a súlyozott átlag.', show: sor('green', '3', 'átlagos: mértani közép      vegyes csoport: súlyozott átlag') },
      { say: 'És a koncentrációnál keresd azt, ami nem változik.', show: sor('amber', '4', 'koncentráció: ami nem változik, az a kulcs') },
      { say: 'A következő videóban emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Szorzók mindenhol! Jöhetnek az emelt feladatok! 💪') },
    ] },
  ],
};
