// Érettségi · 5. Algebrai kifejezések · 5.2 Nevezetes azonosságok, szorzattá alakítás · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/05-algebrai-kifejezesek/02-nevezetes-azonossagok (theory.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;            // négyzet a szövegben
const K = (x, k) => `${x}<sup>${k}</sup>`;      // tetszőleges kitevő
const fel2 = (m) => A.fel(2, m);                // kitevő svg-szövegben
const VON = A.VON, KEK = A.TON.blue;

// ---- (a + b)² területmodell: a + b oldalú négyzet 4 részre bontva (a², ab, ab, b²) ----
//   kulcsok: keret (körvonal, szaggatott osztóvonalak, a és b feliratok – látszik), aa, ab1, ab2, bb (rejtve, egyenként jönnek)
const NA = 300, NB = 140, NO = 70;
const nt = (x, y, w, h, fill) => `<rect data-sz="" x="${NO + x}" y="${NO + y}" width="${w}" height="${h}" fill="${fill}" stroke="${VON}" stroke-width="4"/>`;
const NEGYZET = A.svg(NO + NA + NB + 20, NO + NA + NB + 20,
  A.resz('aa', nt(0, 0, NA, NA, A.C.kek) + A.tx(NO + NA / 2, NO + NA / 2, 'a' + fel2(64), 64), true)
  + A.resz('ab1', nt(NA, 0, NB, NA, A.C.sarga) + A.tx(NO + NA + NB / 2, NO + NA / 2, 'ab', 52), true)
  + A.resz('ab2', nt(0, NA, NA, NB, A.C.sarga) + A.tx(NO + NA / 2, NO + NA + NB / 2, 'ab', 52), true)
  + A.resz('bb', nt(NA, NA, NB, NB, A.C.zold) + A.tx(NO + NA + NB / 2, NO + NA + NB / 2, 'b' + fel2(52), 52), true)
  + A.resz('keret', `<rect x="${NO}" y="${NO}" width="${NA + NB}" height="${NA + NB}" fill="none" stroke="${VON}" stroke-width="6"/>`
    + `<path d="M${NO + NA} ${NO}V${NO + NA + NB}M${NO} ${NO + NA}H${NO + NA + NB}" stroke="${VON}" stroke-width="3" stroke-dasharray="12 10" fill="none"/>`
    + `<path d="M${NO + NA} ${NO - 26}V${NO - 4}M${NO - 26} ${NO + NA}H${NO - 4}" stroke="${VON}" stroke-width="4"/>`
    + A.tx(NO + NA / 2, NO - 32, 'a', 50, { c: KEK }) + A.tx(NO + NA + NB / 2, NO - 32, 'b', 50, { c: A.TON.green })
    + A.tx(NO - 34, NO + NA / 2, 'a', 50, { c: KEK }) + A.tx(NO - 34, NO + NA + NB / 2, 'b', 50, { c: A.TON.green })), 520);

// ---- (a − b)² területmodell: a oldalú négyzetből két a · b-s sáv le, a kétszer levágott sarok (b²) vissza ----
//   kulcsok: alap (a² négyzet, látszik), a2 (felirat), s1 (jobb sáv, −ab), s2 (alsó sáv, −ab), bb (sarok, +b²), mar (a megmaradt (a − b)² négyzet)
const MA = 420, MB = 130, MO = 70, MD = MA - MB;
const KULONB = A.svg(MO + MA + 70, MO + MA + 70,
  A.resz('alap', `<rect data-sz="" x="${MO}" y="${MO}" width="${MA}" height="${MA}" fill="#ffffff" stroke="${VON}" stroke-width="6"/>`
    + A.tx(MO + MA / 2, MO - 32, 'a', 50, { c: KEK }) + A.tx(MO - 34, MO + MA / 2, 'a', 50, { c: KEK }))
  + A.resz('mar', `<rect data-sz="" x="${MO}" y="${MO}" width="${MD}" height="${MD}" fill="${A.C.kek}" stroke="${KEK}" stroke-width="6"/>`
    + A.tx(MO + MD / 2, MO + MD / 2, '(a − b)' + fel2(54), 54), true)
  + A.resz('s1', `<rect data-sz="" x="${MO + MD}" y="${MO}" width="${MB}" height="${MA}" fill="${A.C.piros}" fill-opacity="0.75" stroke="${A.TON.red}" stroke-width="4"/>`
    + A.tx(MO + MD + MB / 2, MO + MD / 2, '− ab', 42) + A.tx(MO + MD + MB / 2, MO + MA + 34, 'b', 46, { c: A.TON.green }), true)
  + A.resz('s2', `<rect data-sz="" x="${MO}" y="${MO + MD}" width="${MA}" height="${MB}" fill="${A.C.piros}" fill-opacity="0.75" stroke="${A.TON.red}" stroke-width="4"/>`
    + A.tx(MO + MD / 2, MO + MD + MB / 2, '− ab', 42) + A.tx(MO + MA + 34, MO + MD + MB / 2, 'b', 46, { c: A.TON.green }), true)
  + A.resz('bb', `<rect data-sz="" x="${MO + MD}" y="${MO + MD}" width="${MB}" height="${MB}" fill="${A.C.zold}" stroke="${A.TON.green}" stroke-width="5"/>`
    + A.tx(MO + MD + MB / 2, MO + MD + MB / 2, '+ b' + fel2(42), 42), true)
  + A.resz('a2', A.tx(MO + MD / 2, MO + MD / 2, 'a' + fel2(60), 60)), 520);

// ---- (a + b)(a − b): a oldalú négyzet, a sarkából b oldalú négyzet ki, a maradék két téglalap; az alsót áthelyezzük ----
//   kulcsok: T (felső téglalap a × (a − b)), U (alsó-bal téglalap (a − b) × b), sarok (b × b), keret, ta / la (az „a” feliratok),
//            bc (a sarok „b” feliratai), Tk / Uk (a két darab körvonala), a2t / kul / ered (feliratok), U2 (az áthelyezett, elforgatott darab), tab / lab (a + b, a − b)
const DA = 400, DB = 160, DL = 130, DT = 80, DD = DA - DB;
const dr = (x, y, w, h, fill, k) => A.resz(k, `<rect data-sz="" x="${DL + x}" y="${DT + y}" width="${w}" height="${h}" fill="${fill}"/>`);
const dk = (x, y, w, h, k) => A.resz(k, `<rect x="${DL + x}" y="${DT + y}" width="${w}" height="${h}" fill="none" stroke="${VON}" stroke-width="5"/>`, true);
const UDX = (DA + DB / 2) - DD / 2, UDY = DD / 2 - (DD + DB / 2);   // az U közepe → az U2 közepe
const LEVAG = A.svg(DL + DA + DB + 40, DT + DA + 80,
  dr(0, 0, DA, DD, A.C.kek, 'T') + dr(0, DD, DD, DB, A.C.kek, 'U') + dr(DD, DD, DB, DB, A.C.kek, 'sarok')
  + A.resz('U2', `<rect data-sz="" x="${DL + DA}" y="${DT}" width="${DB}" height="${DD}" fill="${A.C.sarga}" stroke="${VON}" stroke-width="5"/>`, true)
  + A.resz('keret', `<rect x="${DL}" y="${DT}" width="${DA}" height="${DA}" fill="none" stroke="${VON}" stroke-width="6"/>`)
  + dk(0, 0, DA, DD, 'Tk') + dk(0, DD, DD, DB, 'Uk')
  + A.resz('ta', A.tx(DL + DA / 2, DT - 34, 'a', 50, { c: KEK })) + A.resz('la', A.tx(DL - 30, DT + DA / 2, 'a', 50, { c: KEK }))
  + A.resz('bc', A.tx(DL + DD + DB / 2, DT + DA + 36, 'b', 48, { c: A.TON.red }) + A.tx(DL + DA + 30, DT + DD + DB / 2, 'b', 48, { c: A.TON.red })
    + A.tx(DL + DD + DB / 2, DT + DD + DB / 2, 'b' + fel2(46), 46), true)
  + A.resz('a2t', A.tx(DL + DA / 2, DT + DD / 2, 'a' + fel2(60), 60))
  + A.resz('kul', A.tx(DL + DA / 2, DT + DD / 2, 'a' + fel2(56) + '− b' + fel2(56), 56), true)
  + A.resz('ered', A.tx(DL + DA / 2, DT + DD / 2, '(a + b)(a − b)', 46), true)
  + A.resz('tab', `<path d="M${DL} ${DT - 8}V${DT - 22}H${DL + DA + DB}V${DT - 8}" fill="none" stroke="${A.TON.green}" stroke-width="4"/>`
    + A.tx(DL + (DA + DB) / 2, DT - 48, 'a + b', 50, { c: A.TON.green }), true)
  + A.resz('lab', A.tx(DL - 14, DT + DD / 2, 'a − b', 46, { c: A.TON.green, a: 'end' }), true), 560);

module.exports = {
  id: 'erettsegi_5_2_nevezetes_azonossagok',
  course: 'Érettségi · 5. Algebrai kifejezések',
  lesson: 'Nevezetes azonosságok, szorzattá alakítás',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a nevezetes azonosságokról lesz szó: három képlet, amivel rengeteg időt spórolsz meg.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Számold ki fejben: 49-szer 51! És mennyi 103 a négyzeten? Tíz másodperced van.',
      show: [{ t: 'iras', text: '49 · 51 = ?', at: 0.2 }, { t: 'iras', text: '103² = ?', at: 0.55 }, { t: 'emoji', e: '⏱️', at: 0.85 }] },
    { say: 'Nem ment ilyen gyorsan? A videó végére menni fog. A megoldást a videóban megkapod.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: mi az azonosság, melyik a három nevezetes azonosság, hogyan számolhatsz velük fejben, és hogyan alakítasz szorzattá egy kifejezést.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Mi az azonosság?', szo: 'mi az azonosság' },
        { html: 'A három nevezetes azonosság', szo: 'három' },
        { html: 'Fejszámolás', szo: 'fejben' },
        { html: 'Szorzattá alakítás', szo: 'szorzattá' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 5. Algebrai kifejezések · 5.2', title: 'Nevezetes azonosságok, szorzattá alakítás', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A nevezetes azonosságok szinte minden algebrai feladatban előjönnek, akkor is, ha a feladat nem róluk szól.', show: kiemelt('blue', 'Minden algebrai feladat alapja', 'Kibontás, szorzattá alakítás, egyszerűsítés.') },
      { say: 'Az első részben gyakran kérik, hogy bontsd fel a zárójeleket, és vonj össze. Ez 2-3 pont.', show: sor('green', '1', 'I. rész: „Bontsa fel a zárójeleket!” – 2–3 pont') },
      { say: 'A második részben egy egyenlet első lépése: kibontod a négyzeteket, és utána már egy másodfokú egyenletet oldasz meg.', show: sor('purple', '2', `II. rész: egyenletek első lépése, pl. ${N('(x + 4)')} + …`) },
      { say: 'Kell a törtek egyszerűsítéséhez és a gyöktelenítéshez is. Ez utóbbit a 4.2-es videóban már láttad.', show: sor('indigo', '3', 'törtek egyszerűsítése, gyöktelenítés') },
      { say: 'A leggyakoribb pontvesztés: lemarad a kétszeres szorzat. Ezt ma kiirtjuk!', show: jegyzet('A leggyakoribb pontvesztés: lemarad a 2ab!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi az azonosság?', steps: [
      { say: 'Mi a különbség egyenlet és azonosság között? Az x plusz 3 egyenlő 7 egy egyenlet. Mindkét oldalból kivonunk 3-at: x egyenlő 4. Csak erre az egyetlen számra igaz.', show: [lev('x + 3', '7', '− 3'), lev('x', '4'), sor('blue', '1', 'egyenlet:   csak x = 4-re igaz')] },
      { say: 'Az azonosság viszont minden számra igaz. Például: 2-szer x plusz 3 egyenlő 2x plusz 6. Bármit írsz x helyére, a két oldal egyenlő.', show: sor('green', '2', 'azonosság:   2(x + 3) = 2x + 6   ⟶   minden x-re igaz') },
      { say: 'Az azonosság tehát két kifejezés egyenlősége, amely a változók minden értékére igaz.', show: kiemelt('blue', 'Azonosság', 'Két kifejezés egyenlősége, amely a változók <b>minden</b> értékére igaz.') },
      { say: 'Ebből jön a legjobb ellenőrzés: helyettesíts be egy számot a régi és az új alakba is! x egyenlő 2-nél mindkettő 10. Ha egyezik, valószínűleg jó.', show: sor('green', '✓', 'Próba: x = 2 → régi alak: 10, új alak: 10 ✓') },
      { say: 'Ha nem egyezik, biztosan hibáztál. Valaki azt írta, hogy x plusz 3 a négyzeten egyenlő x négyzet plusz 9. x egyenlő 2-nél a bal oldal 25, a jobb oldal csak 13. Ez biztosan rossz!',
        show: sor('red', '✗', `Próba: x = 2 → ${N('(x + 3)')}: 25,   ${N('x')} + 9: 13 ✗`) },
      { say: 'Vigyázz: x egyenlő 0-nál itt mindkét oldal 9 lenne! Ezért próbaszámnak ne a 0-t és ne az 1-et válaszd.', show: jegyzet('Próbaszámnak ne a 0-t vagy az 1-et válaszd: ott sok rossz képlet is véletlenül kijön!') },
    ] },
    // 4
    { kicker: '1. azonosság', title: 'Összeg négyzete: (a + b)²', steps: [
      { say: 'Kezdjük a legfontosabbal: a plusz b a négyzeten. A négyzetre emelés azt jelenti, hogy önmagával szorzom. Rajzoljunk egy a plusz b oldalú négyzetet!',
        show: [{ ...A.abra('n', NEGYZET, 'a plusz b oldalú négyzet, az oldalai a-ra és b-re osztva'), bal: true, w: 560 }, sor('blue', '=', `${N('(a + b)')} = (a + b)(a + b)`)] },
      { say: 'A bal felső rész egy a oldalú négyzet. A területe a négyzet.', show: [cs('n', { mutat: ['aa'] }), sor('blue', '1', `a oldalú négyzet:   ${N('a')}`)] },
      { say: 'Mellette és alatta egy-egy téglalap, mindkettő a-szor b. Ez együtt 2ab.', show: [cs('n', { mutat: ['ab1', 'ab2'] }), sor('amber', '2', 'két a · b-s téglalap:   2ab')] },
      { say: 'A jobb alsó sarokban egy b oldalú négyzet: b négyzet.', show: [cs('n', { mutat: ['bb'] }), sor('green', '3', `b oldalú négyzet:   ${N('b')}`)] },
      { say: 'A nagy négyzet területe a négy rész összege: a négyzet plusz 2ab plusz b négyzet.', show: eredmeny(`${N('(a + b)')} = ${N('a')} + 2ab + ${N('b')}`) },
      { say: 'Miért nem csak a négyzet plusz b négyzet? Mert akkor ez a két téglalap eltűnne a négyzetből! Ez a leggyakoribb hiba.',
        show: [cs('n', { szin: [['ab1+ab2', 'piros']] }), jegyzet(`${N('(a + b)')} ≠ ${N('a')} + ${N('b')}: a két téglalap nem tűnhet el!`)] },
      { say: 'Szóban: az első tag négyzete, plusz a két tag szorzatának kétszerese, plusz a második tag négyzete.',
        show: telj(kiemelt('blue', 'Szóban', 'első tag négyzete   +   <b>a két tag szorzatának kétszerese</b>   +   második tag négyzete')) },
    ] },
    // 5
    { kicker: '2. azonosság', title: 'Különbség négyzete: (a − b)²', steps: [
      { say: 'Most a különbség jön: a mínusz b a négyzeten. Ehhez is rajzolok egy négyzetet, most a oldalút. A területe a négyzet.',
        show: [{ ...A.abra('m', KULONB, 'a oldalú négyzet'), bal: true, w: 560 }, sor('blue', '1', `a oldalú négyzet:   ${N('a')}`)] },
      { say: 'Az a mínusz b oldalú négyzetet úgy kapom, hogy levágok belőle egy b széles sávot jobbról. Ez mínusz ab.', show: [cs('m', { mutat: ['s1'] }), sor('red', '2', 'jobbról egy a · b-s sáv:   − ab')] },
      { say: 'És egy ugyanilyen sávot alulról. Ez megint mínusz ab.', show: [cs('m', { mutat: ['s2'] }), sor('red', '3', 'alulról még egy:   − ab')] },
      { say: 'De figyeld a jobb alsó sarkot! Azt kétszer vágtuk le, egyszer a jobb, egyszer az alsó sávval. Egyszer vissza kell adni: plusz b négyzet.', show: [cs('m', { mutat: ['bb'] }), sor('green', '4', `a sarkot kétszer vágtam le:   + ${N('b')}`)] },
      { say: 'Ami megmaradt, az az a mínusz b oldalú négyzet.', show: [cs('m', { rejt: ['a2'], mutat: ['mar'] }), eredmeny(`${N('(a − b)')} = ${N('a')} − 2ab + ${N('b')}`)] },
      { say: 'Figyeld meg: a középső tag mínusz lett, de a b négyzet előtt most is plusz áll!', show: jegyzet(`A ${N('b')} előtt <b>mindig plusz</b> áll!`) },
    ] },
    // 6
    { kicker: 'Gyakorlás', title: 'Ha a tagok összetettek', steps: [
      { say: 'Az a és a b helyére bármi kerülhet: szám, betű, vagy a kettő szorzata. Ilyenkor az egész tagot emeld négyzetre!',
        show: kiemelt('purple', 'a és b helyén bármi állhat', `Az <b>egész tagot</b> emeld négyzetre:   ${N('(3x)')} = 9${N('x')},   nem 3${N('x')}!`) },
      { say: 'Nézzük: 3x mínusz 2 a négyzeten. Itt a egyenlő 3x, b egyenlő 2.', show: sor('blue', '1', `${N('(3x − 2)')}:      a = 3x,   b = 2`) },
      { say: 'Az első tag négyzete 9x négyzet. A kétszeres szorzat 2-szer 3x-szer 2, az 12x, mínusszal. A második tag négyzete 4.',
        show: sor('blue', '2', `${N('(3x)')} − 2 · 3x · 2 + ${N('2')} = 9${N('x')} − 12x + 4`) },
      { say: 'Próba x egyenlő 2-vel: a régi alak 4 a négyzeten, 16. Az új alak 36 mínusz 24 plusz 4, az is 16.', show: sor('green', '✓', 'Próba: x = 2 → régi alak: 16, új alak: 16 ✓') },
      { say: 'Még egy, két betűvel: 2a plusz 5b a négyzeten. 4a négyzet, plusz 2-szer 2a-szor 5b, az 20ab, plusz 25b négyzet.', show: sor('purple', '3', `${N('(2a + 5b)')} = 4${N('a')} + 20ab + 25${N('b')}`) },
      { say: 'Az ilyen tagoknál csúszik el a legtöbb számolás. Írd ki a közbülső lépést!', show: jegyzet(`Írd ki a közbülső lépést:   ${N('(3x)')} − 2 · 3x · 2 + ${N('2')}`) },
    ] },
    // 7
    { kicker: '3. azonosság', title: 'Összeg és különbség szorzata', steps: [
      { say: 'Jön a harmadik azonosság: a plusz b szorozva a mínusz b-vel. Megint egy négyzettel kezdünk: a oldalú, a területe a négyzet.',
        show: [{ ...A.abra('d', LEVAG, 'a oldalú négyzet'), bal: true, w: 580 }, sor('blue', '1', `a oldalú négyzet:   ${N('a')}`)] },
      { say: 'A sarkából levágok egy b oldalú kis négyzetet. Ez mínusz b négyzet.', show: [cs('d', { mutat: ['bc'], szin: [['sarok', 'piros']] }), sor('red', '2', `levágok egy b oldalú négyzetet:   − ${N('b')}`)] },
      { say: 'Ennyi maradt: a négyzet mínusz b négyzet. Ezt a lapot most két téglalapra vágom.',
        show: [cs('d', { rejt: ['sarok', 'bc', 'keret', 'a2t'], mutat: ['Tk+Uk', 'kul'], szin: [['U', 'sarga']] }), sor('blue', '3', `marad:   ${N('a')} − ${N('b')}`)] },
      { say: 'A sárga darabot áthelyezem a másik mellé, és elforgatom.', show: cs('d', { mozgat: { U: [UDX, UDY], Uk: [UDX, UDY] } }) },
      { say: 'Kész egy téglalap! A hosszabbik oldala a plusz b, a rövidebbik a mínusz b. A területe tehát a plusz b szorozva a mínusz b-vel.',
        show: [cs('d', { rejt: ['U', 'Uk', 'ta', 'la', 'kul'], mutat: ['U2', 'tab+lab', 'ered'] }), sor('green', '4', 'téglalap:   (a + b) · (a − b)')] },
      { say: 'Ugyanaz a lap, ugyanaz a terület: a plusz b szorozva a mínusz b-vel egyenlő a négyzet mínusz b négyzet.', show: eredmeny(`(a + b)(a − b) = ${N('a')} − ${N('b')}`) },
    ] },
    // 8
    { kicker: '3. azonosság', title: 'Hová tűnik a középső tag?', steps: [
      { say: 'Nézzük meg számolással is! Minden tagot minden taggal szorzunk: a-szor a, a-szor mínusz b, b-szer a, b-szer mínusz b.', show: sor('blue', '1', `(a + b)(a − b) = ${N('a')} − ab + ab − ${N('b')}`) },
      { say: 'A két középső tag, a mínusz ab és a plusz ab, kiüti egymást. Csak a két négyzet marad.', show: sor('red', '2', `${N('a')} <s>− ab + ab</s> − ${N('b')} = ${N('a')} − ${N('b')}`) },
      { say: 'Példa: 2x plusz 5 szorozva 2x mínusz 5-tel. Ez 2x a négyzeten mínusz 5 a négyzeten, vagyis 4x négyzet mínusz 25.', show: sor('purple', '3', `(2x + 5)(2x − 5) = ${N('(2x)')} − ${N('5')} = 4${N('x')} − 25`) },
      { say: 'Próba x egyenlő 2-vel: a régi alak 9-szer mínusz 1, az mínusz 9. Az új alak 16 mínusz 25, az is mínusz 9.', show: sor('green', '✓', 'Próba: x = 2 → régi alak: −9, új alak: −9 ✓') },
      { say: 'Fontos: ez csak különbségre működik! Két négyzet összege, a négyzet plusz b négyzet, így nem bontható szorzattá.',
        show: kiemelt('amber', 'Csak a mínusz működik!', `${N('a')} − ${N('b')} = (a + b)(a − b),      de   ${N('a')} + ${N('b')}   így nem bontható.`) },
    ] },
    // 9
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Bontsd fel a zárójeleket: x plusz 4 a négyzeten, 5 mínusz a szorozva 5 plusz a-val, és 2a mínusz 3b a négyzeten. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: `Bontsd fel a zárójeleket!\na)  ${N('(x + 4)')}          b)  (5 − a)(5 + a)          c)  ${N('(2a − 3b)')}` }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben: x négyzet, plusz 2-szer x-szer 4, az 8x, plusz 16.', show: sor('blue', 'a', `${N('(x + 4)')} = ${N('x')} + 8x + 16`) },
      { say: 'A b) részben az a szerepét az 5 játssza: 25 mínusz a négyzet.', show: sor('green', 'b', `(5 − a)(5 + a) = 25 − ${N('a')}`) },
      { say: 'A c) részben: 4a négyzet, mínusz 2-szer 2a-szor 3b, az 12ab, plusz 9b négyzet.', show: sor('purple', 'c', `${N('(2a − 3b)')} = 4${N('a')} − 12ab + 9${N('b')}`) },
      { say: 'Ha nálad hiányzik a középső tag, a kétszeres szorzat maradt le.', show: jegyzet('Hiányzik a 8x vagy a 12ab? Lemaradt a kétszeres szorzat!') },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: fejszámolás', steps: [
      { say: 'És itt a videó eleji kérdés! 49-szer 51, és 103 a négyzeten, fejben.', show: sor('blue', '❓', `49 · 51 = ?          ${N('103')} = ?`) },
      { say: 'A 49 és az 51 az 50 két oldalán van: 50 mínusz 1 és 50 plusz 1. Ez pont az összeg és a különbség szorzata! 50 a négyzeten 2500, mínusz 1, az 2499.',
        show: [lev('49 · 51', '(50 − 1)(50 + 1)'), lev('', `${N('50')} − ${N('1')}`), lev('', '2500 − 1 = 2499')] },
      { say: 'A 103 az 100 plusz 3. Az összeg négyzete: 10 ezer, plusz 2-szer 100-szor 3, az 600, plusz 9. Ez 10 609.',
        show: [lev(N('103'), N('(100 + 3)'), null, { uj: true }), lev('', `${N('100')} + 2 · 100 · 3 + ${N('3')}`), lev('', '10 000 + 600 + 9 = 10 609')] },
      { say: 'Két másodperc mindkettő, ha látod az azonosságot.', show: valasz(`49 · 51 = <b>2499</b>          ${N('103')} = <b>10 609</b>`) },
      { say: 'Gyakorold: 31-szer 29, és 52 a négyzeten. Az eredmény: 899 és 2704.', show: jegyzet(`Gyakorold: 31 · 29 = 899,   ${N('52')} = 2704`) },
    ] },
    // 11
    { kicker: 'Szorzattá alakítás', title: 'Szorzattá alakítás: kiemelés', steps: [
      { say: 'Eddig a zárójeleket bontottuk fel. Most visszafelé megyünk: egy összegből szorzatot csinálunk. Ez a szorzattá alakítás.',
        show: kiemelt('blue', 'Szorzattá alakítás', `Az összeget <b>tényezők szorzataként</b> írjuk fel:   ${N('x')} − 9 = (x − 3)(x + 3)`) },
      { say: 'Miért jó ez? Mert egy szorzat akkor nulla, ha valamelyik tényezője nulla. Ezzel oldunk meg egyenleteket, és ezzel egyszerűsítünk törteket.', show: sor('purple', '💡', 'szorzat = 0 ⟶ valamelyik tényező 0;      törtnél: egyszerűsítés') },
      { say: 'Az első lépés mindig a kiemelés. Keresd meg, mi van meg minden tagban!', show: sor('blue', '1', '1. lépés mindig: <b>kiemelés</b>') },
      { say: '6x négyzet mínusz 9x: a 6 és a 9 közös osztója 3, és mindkét tagban van x. Kiemelem a 3x-et: 3x-szer 2x mínusz 3.', show: sor('blue', '2', `6${N('x')} − 9x = 3x(2x − 3)`) },
      { say: 'Próba x egyenlő 2-vel: a régi alak 24 mínusz 18, az 6. Az új alak 6-szor 1, az is 6.', show: sor('green', '✓', 'Próba: x = 2 → régi alak: 6, új alak: 6 ✓') },
      { say: 'Ha betűből több is van, mindegyikből a legkisebb kitevőt emeld ki: itt 6x négyzet y-t.', show: sor('purple', '3', `12${K('x', 3)}y − 18${N('x')}${N('y')} = 6${N('x')}y(2x − 3y)`) },
    ] },
    // 12
    { kicker: 'Szorzattá alakítás', title: 'Azonosság visszafelé', steps: [
      { say: 'Kiemelés után nézd meg, hány tag maradt! Két tag: lehet két négyzet különbsége. Három tag: lehet teljes négyzet.',
        show: kiemelt('purple', 'Hány tag maradt?', `2 tag ⟶ ${N('a')} − ${N('b')}?          3 tag ⟶ teljes négyzet?`) },
      { say: 'x négyzet mínusz 9: az x négyzete mínusz a 3 négyzete. Ez x mínusz 3 szorozva x plusz 3-mal.', show: sor('blue', '1', `${N('x')} − 9 = ${N('x')} − ${N('3')} = (x − 3)(x + 3)`) },
      { say: 'Még egy: 25x négyzet mínusz 49. Ez 5x a négyzeten mínusz 7 a négyzeten.', show: sor('blue', '2', `25${N('x')} − 49 = (5x − 7)(5x + 7)`) },
      { say: 'Három tag: x négyzet mínusz 6x plusz 9. Az első tag az x négyzete, az utolsó a 3 négyzete. A középsőnek 2-szer x-szer 3-nak, vagyis 6x-nek kell lennie. Stimmel!',
        show: sor('green', '3', `${N('x')} − 6x + 9:      a = x,   b = 3,   2ab = 6x  ⟶  teljes négyzet`) },
      { say: 'A középső tag előjele dönti el, hogy plusz vagy mínusz kerül a zárójelbe. Itt mínusz.', show: eredmeny(`${N('x')} − 6x + 9 = ${N('(x − 3)')}`) },
      { say: 'Vigyázz: x négyzet plusz 6x plusz 36 nem teljes négyzet, mert a középső tagnak 12x-nek kellene lennie.', show: jegyzet(`${N('x')} + 6x + 36 nem teljes négyzet: 2 · x · 6 = 12x kellene!`) },
    ] },
    // 13
    { kicker: 'Szorzattá alakítás', title: 'Ne állj meg félúton!', steps: [
      { say: 'Alakítsd szorzattá: 2x négyzet mínusz 18! Sokan azt mondják, ez nem két négyzet különbsége, mert a 2 és a 18 nem négyzetszám.', show: sor('blue', '❓', `2${N('x')} − 18 = ?`) },
      { say: 'Az első lépés a kiemelés! Kiemelem a 2-t.', show: sor('blue', '1', `2${N('x')} − 18 = 2(${N('x')} − 9)`) },
      { say: 'És a zárójelben ott a két négyzet különbsége!', show: sor('green', '2', '= 2(x − 3)(x + 3)') },
      { say: 'Próba x egyenlő 2-vel: a régi alak 8 mínusz 18, az mínusz 10. Az új alak 2-szer mínusz 1-szer 5, az is mínusz 10.', show: sor('green', '✓', 'Próba: x = 2 → régi alak: −10, új alak: −10 ✓') },
      { say: 'Ha 2x mínusz 6-szor x plusz 3 alakban hagynád, az első zárójelből még kiemelhető a 2. Minden zárójelet nézz meg, nem bontható-e tovább!',
        show: jegyzet('(2x − 6)(x + 3)? Az első zárójelből még kiemelhető a 2!') },
      { say: 'Egy nehezebb: x a negyediken mínusz 16. Ez x négyzet a négyzeten mínusz 4 a négyzeten. Az x négyzet mínusz 4 tovább bomlik, az x négyzet plusz 4 már nem.',
        show: sor('purple', '3', `${K('x', 4)} − 16 = (${N('x')} − 4)(${N('x')} + 4) = (x − 2)(x + 2)(${N('x')} + 4)`) },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: lemarad a kétszeres szorzat.', show: sor('red', '1', `${N('(a + b)')} = ${N('a')} + ${N('b')}   –   lemaradt a 2ab!`) },
      { say: 'A második: a b négyzet elé mínusz kerül. x mínusz 3 a négyzeten a végén plusz 9, nem mínusz 9.', show: sor('red', '2', `${N('(x − 3)')} = ${N('x')} − 6x <b>+ 9</b>,   nem − 9`) },
      { say: 'A harmadik: mínusz jel a négyzet előtt. Előbb zárójelben bontsd ki, és csak utána szorozz mínusz eggyel!', show: sor('red', '3', `−${N('(x − 3)')} = −(${N('x')} − 6x + 9) = −${N('x')} + 6x − 9`) },
      { say: 'A negyedik: a szám lemarad a négyzetre emelésből. 3x a négyzeten 9x négyzet.', show: sor('red', '4', `${N('(3x)')} = 9${N('x')},   nem 3${N('x')}`) },
      { say: 'Az ötödik: kimarad a kiemelés, és így a szorzattá alakítás félbemarad.', show: sor('red', '5', 'szorzattá alakításnál <b>először emelj ki</b>!') },
      { say: 'Mindegyiket elkapja egy próba behelyettesítéssel!', show: jegyzet('Mindegyik hibát elkapja a próba behelyettesítéssel!') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Alakítsd szorzattá: 5x négyzet mínusz 20, 4a négyzet plusz 4a plusz 1, és x a köbön mínusz x. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `Alakítsd szorzattá!\na)  5${N('x')} − 20          b)  4${N('a')} + 4a + 1          c)  ${K('x', 3)} − x` }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben kiemelem az 5-öt, és marad x négyzet mínusz 4.', show: sor('blue', 'a', `5${N('x')} − 20 = 5(${N('x')} − 4) = 5(x − 2)(x + 2)`) },
      { say: 'A b) rész három tag: 2a a négyzeten, 1 a négyzeten, és a középső 2-szer 2a-szor 1, vagyis 4a. Teljes négyzet!', show: sor('green', 'b', `4${N('a')} + 4a + 1 = ${N('(2a + 1)')}`) },
      { say: 'A c) részben kiemelem az x-et, és a zárójelben ott a két négyzet különbsége.', show: sor('purple', 'c', `${K('x', 3)} − x = x(${N('x')} − 1) = x(x − 1)(x + 1)`) },
      { say: 'Ha az a) vagy a c) részben megálltál a kiemelés után, nézz bele még egyszer a zárójelbe!', show: jegyzet('Kiemelés után nézz bele a zárójelbe: bomlik még?') },
    ] },
    // 16
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Az összeg négyzete: a négyzet plusz 2ab plusz b négyzet.', show: sor('blue', '1', `${N('(a + b)')} = ${N('a')} + 2ab + ${N('b')}`) },
      { say: 'A különbség négyzete: a négyzet mínusz 2ab plusz b négyzet.', show: sor('purple', '2', `${N('(a − b)')} = ${N('a')} − 2ab + ${N('b')}`) },
      { say: 'Az összeg és a különbség szorzata: a négyzet mínusz b négyzet.', show: sor('green', '3', `(a + b)(a − b) = ${N('a')} − ${N('b')}`) },
      { say: 'Mindhármat két irányban használod: balról jobbra kibontasz, jobbról balra szorzattá alakítasz. A szorzattá alakítás előtt mindig emelj ki!',
        show: kiemelt('amber', 'Két irányban', 'balról jobbra: <b>kibontás</b>          jobbról balra: <b>szorzattá alakítás</b> (előbb kiemelés!)') },
      { say: 'És minden átalakítás után egy gyors próba. A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Próba behelyettesítéssel! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
