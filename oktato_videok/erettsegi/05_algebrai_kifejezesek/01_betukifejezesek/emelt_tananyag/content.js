// Érettségi · 5. Algebrai kifejezések · 5.1 Műveletek betűkifejezésekkel · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/05-algebrai-kifejezesek/01-betukifejezesek (theory.tsx, emelt rész)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladat (2021. máj. emelt 8. a)) a párjában van: ../emelt_feladatmegoldas.
// A 2023. okt. emelt 9. b) az 1.4 E videóban szerepelt, itt csak visszautalás. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 12.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const SZ = { kek: '#2b5ce6', zold: '#0f9d63', lila: '#7c4dff', narancs: '#c77700', piros: '#d6334a' };
const K = (t, c) => `<b style="color:${SZ[c]}">${t}</b>`;
// kifejezés soronkénti átalakítása: rögzített szélességű jobb oldal, hogy a sorok egymás alatt maradjanak; az első sor elé { jel: ' ' } kell
const KI = (j, muv, o) => lev('', `<span style="display:inline-block;min-width:800px;white-space:nowrap">${j}</span>`, muv, o);

const T2 = (a, b) => `<span style="font-size:1.12em">${tort(a, b)}</span>`;   // emeletes törthöz

// kitevő az svg-ben: a betű után, kicsit feljebb
const F = (k, m) => `<tspan dx="3" dy="${-m * 0.2}" font-size="${Math.round(m * 0.62)}">${k}</tspan>`;
// Téglalap-modell (mint a középszintű videóban): kulcsok f0 … (felső oldal), b0 … (bal oldal), c00, c01 … (cellák, rejtve)
const tegla = (fent, bal, cellak, o = {}) => {
  const cw = o.cw || fent.map(() => 230), ch = o.ch || 124, x0 = 160, y0 = 96, m = o.m || 54;
  const xs = [x0]; cw.forEach((w) => xs.push(xs[xs.length - 1] + w));
  const W = xs[xs.length - 1], Hh = y0 + ch * bal.length;
  let s = '';
  fent.forEach((t, j) => { s += A.resz('f' + j, A.tx((xs[j] + xs[j + 1]) / 2, 50, t, m, { c: SZ.kek })); });
  bal.forEach((t, i) => { s += A.resz('b' + i, A.tx(x0 - 74, y0 + ch * i + ch / 2, t, m, { c: SZ.lila })); });
  cellak.forEach((r, i) => r.forEach((t, j) => {
    s += A.resz(`c${i}${j}`, `<rect data-sz="" x="${xs[j] + 7}" y="${y0 + ch * i + 7}" width="${cw[j] - 14}" height="${ch - 14}" rx="12" fill="#fff"/>`
      + A.tx((xs[j] + xs[j + 1]) / 2, y0 + ch * i + ch / 2, t, m), true);
  }));
  s += `<rect x="${x0}" y="${y0}" width="${W - x0}" height="${Hh - y0}" fill="none" stroke="${A.VON}" stroke-width="5"/>`;
  xs.slice(1, -1).forEach((x) => { s += `<line x1="${x}" x2="${x}" y1="${y0}" y2="${Hh}" stroke="${A.VON}" stroke-width="4"/>`; });
  for (let i = 1; i < bal.length; i++) s += `<line x1="${x0}" x2="${W}" y1="${y0 + ch * i}" y2="${y0 + ch * i}" stroke="${A.VON}" stroke-width="4"/>`;
  return A.svg(W + 20, Hh + 14, s, o.sz);
};
// (x + a)(x + b): a cellák betűsen
const AB = tegla(['x', '+b'], ['x', '+a'], [['x' + F(2, 54), 'bx'], ['ax', 'ab']], { cw: [190, 190] });

// abcabc: a szám két háromjegyű blokkra bontva (kulcsok: e = az első blokk, m = a második blokk, n = „· 1000”)
const BLOKK = (x, k, c) => A.resz(k, `<rect data-sz="" x="${x}" y="20" width="300" height="120" rx="18" fill="#fff" stroke="${A.VON}" stroke-width="5"/>` + A.tx(x + 150, 80, '1 2 3', 72, { c }));
const SZAM = A.svg(760, 240, BLOKK(40, 'e', SZ.kek) + BLOKK(400, 'm', SZ.lila)
  + A.resz('n', A.tx(190, 195, '123 · 1000', 44, { c: SZ.kek }) + A.tx(550, 195, '+ 123', 44, { c: SZ.lila }), true), 700);

module.exports = {
  id: 'erettsegi_5_1_emelt_betukifejezesek',
  course: 'Érettségi · Emelt szint · 5. Algebrai kifejezések',
  lesson: 'Betűkifejezések emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a betűkifejezések emelt szintű kiegészítője. A középszintű videóra építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Gondolj egy háromjegyű számra, és írd le kétszer egymás után, például 123123. Ez a hatjegyű szám mindig osztható 7-tel, 11-gyel és 13-mal.',
      show: [{ t: 'iras', text: '123 ⟶ 123123', at: 0.3 }, { t: 'iras', text: ': 7   : 11   : 13', at: 0.75 }] },
    { say: 'Akármilyen számmal kezdted! Vajon miért? A videó elején kiderül.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: polinomok azonossága, fokszám paraméterrel, bizonyítás betűkkel, és olyan képletek, amelyekben a keresett betű többször szerepel.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Polinomok azonossága', szo: 'azonossága' }, { html: 'Fokszám paraméterrel', szo: 'fokszám' },
        { html: 'Bizonyítás betűkkel', szo: 'bizonyítás' }, { html: 'Bonyolultabb képletek', szo: 'képletek' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 5.1', title: 'Betűkifejezések emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelten?', steps: [
      { say: 'Emelten a betűs számolás alapfeltétel: hibátlanul és gyorsan kell mennie. Három helyzetben kérik külön is.', show: kiemelt('purple', 'Az alap ugyanaz', 'Összevonás, zárójel, szorzás – hibátlanul. Erre épül minden.') },
      { say: 'Az első a bizonyítás: igazold, hogy egy kifejezés mindig osztható valamivel, vagy hogy nem függ a változótól.', show: sor('blue', '1', '<b>bizonyítás</b>:   osztható-e? függ-e a változótól?') },
      { say: 'A második a paraméter: milyen a, b értékre igaz egy azonosság, vagy hányadfokú a polinom.', show: sor('green', '2', '<b>paraméter</b>:   ismeretlen együtthatók, fokszám') },
      { say: 'A harmadik a képlet, amelyben a keresett betű többször, akár nevezőben is szerepel.', show: sor('amber', '3', '<b>képlet</b>:   a keresett betű többször, nevezőben is') },
      { say: 'A szöveges feladatokban pedig neked kell felírni a betűs kifejezést. Erre jó példa lesz a feladatmegoldó videóban egy sorsjegyes érettségi feladat.', show: jegyzet('Szöveges feladat: a betűs kifejezést neked kell felírni.') },
    ] },
    // 3
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 123123', steps: [
      { say: 'Kezdjük a videó eleji kérdéssel! Nézzük a 123123-at. Két egyforma háromjegyű blokkból áll.', show: A.abra('s', SZAM, '123123 két blokkra bontva') },
      { say: 'Az első blokk ezerszer annyit ér, mint amit mutat: 123-szor 1000. A második csak 123. Kiemeljük a 123-at: ez 123-szor 1001.', show: [cs('s', { mutat: ['n'], szin: [['e', 'kek'], ['m', 'lila']] }), lev('123123', '123 · 1000 + 123', 'kiemelés'), lev('', '123 · 1001')] },
      { say: 'Ez minden számra így van! Ha a háromjegyű szám x, akkor a kétszer leírt szám ezerszer x plusz x, vagyis 1001-szer x.', show: [lev(K('abcabc', 'lila'), '1000x + x', `x = ${K('abc', 'lila')}`, { uj: true }), lev('', '<b>1001 · x</b>')] },
      { say: 'Az 1001 pedig 7-szer 11-szer 13. Ezért a szám mindig osztható mind a hárommal.', show: valasz('1001 = 7 · 11 · 13   ⟶   abcabc osztható 7-tel, 11-gyel és 13-mal') },
      { say: 'A trükk: a számjegyekből álló számot betűkkel írjuk fel helyiértékek szerint. Ez emelt szinten gyakori bizonyítási eszköz.', show: jegyzet('Számjegyekből szám: 100a + 10b + c. Ez a bizonyítás kulcsa.') },
    ] },
    // 4
    { kicker: 'Polinomok', title: 'Polinomok azonossága', steps: [
      { say: 'Két polinom akkor egyenlő minden x-re, ha az együtthatóik páronként egyenlők. Ez a polinomok azonossága.', show: telj(kiemelt('purple', 'Polinomok azonossága', 'Két polinom minden x-re egyenlő ⟺ az azonos fokú tagok <b>együtthatói egyenlők</b>.')) },
      { say: 'Mennyi a és b, ha x plusz a, szorozva x plusz b, minden x-re egyenlő x négyzet plusz 5x plusz 6? Szorozzunk!',
        show: [{ ...A.abra('t', AB, 'téglalap: felül x és +b, balra x és +a'), bal: true, w: 540 }, cs('t', { mutat: ['c00', 'c01', 'c10', 'c11'] })] },
      { say: 'A szorzat: x négyzet, plusz a plusz b, szorozva x, plusz a-szor b.', show: [cs('t', { szin: [['c01+c10', 'zold'], ['c11', 'sarga']] }), sor('blue', '1', `${H('x', 2)} + ${K('(a + b)', 'zold')}x + ${K('ab', 'narancs')}`)] },
      { say: 'Most párosítunk: az x-es tagok együtthatója a plusz b egyenlő 5, a konstans tagoké a-szor b egyenlő 6.', show: [lev(K('a + b', 'zold'), '5', 'az x-es tagokból'), lev(K('ab', 'narancs'), '6', 'a konstansokból')] },
      { say: 'Két szám, összegük 5, szorzatuk 6: a 2 és a 3.', show: valasz('a = 2, b = 3   (vagy fordítva)') },
    ] },
    // 5
    { kicker: 'Polinomok', title: 'Fokszám paraméterrel', steps: [
      { say: 'Hányadfokú ez a polinom: a mínusz 2, szorozva x a köbön, plusz 4x mínusz 1?', show: kiemelt('blue', 'Kérdés', `(a − 2)${H('x', 3)} + 4x − 1   hányadfokú?`) },
      { say: 'Az első gondolat: harmadfokú, hiszen x a köbön van benne. De vigyázz: az együttható paraméter!', show: sor('purple', '?', `a fokszám a ${H('x', 3)} <b>együtthatóján</b> múlik`) },
      { say: 'Ha a nem egyenlő 2, az együttható nem nulla: a polinom harmadfokú.', show: sor('green', '1', 'a ≠ 2:   harmadfokú') },
      { say: 'Ha viszont a egyenlő 2, az x köbös tag eltűnik, és csak 4x mínusz 1 marad. Ez elsőfokú!', show: sor('red', '2', `a = 2:   0 · ${H('x', 3)} + 4x − 1 = 4x − 1   ⟶   elsőfokú`) },
      { say: 'Paraméteres feladatnál mindig vizsgáld meg külön azt az esetet, amikor a főegyüttható nulla!', show: jegyzet('Paraméter a főegyütthatóban? Külön eset, amikor nulla!') },
    ] },
    // 6
    { kicker: 'Bizonyítás', title: 'Az érték nem függ a változótól', steps: [
      { say: 'Igazoljuk, hogy ennek a kifejezésnek az értéke nem függ a-tól: a plusz 1 a négyzeten, mínusz a mínusz 1 a négyzeten, mínusz 4a.', show: kiemelt('blue', 'Igazold!', `${H('(a + 1)', 2)} − ${H('(a − 1)', 2)} − 4a   értéke nem függ a-tól.`) },
      { say: 'A négyzet szorzat: a plusz 1-szer a plusz 1. Kiszorozva: a négyzet plusz 2a plusz 1. Ugyanígy a másik: a négyzet mínusz 2a plusz 1. Ezt zárójelben vonjuk ki.', show: [KI(`${H('(a + 1)', 2)} − ${H('(a − 1)', 2)} − 4a`, 'szorzás', { jel: ' ' }), KI(`(${H('a', 2)} + 2a + 1) − (${H('a', 2)} − 2a + 1) − 4a`, 'zárójelbontás')] },
      { say: 'Felbontjuk a zárójeleket. A kivonásnál a második zárójel minden előjele fordul!', show: KI(`${H('a', 2)} + 2a + 1 ${K(`− ${H('a', 2)} + 2a − 1`, 'piros')} − 4a`, 'összevonás') },
      { say: 'Összevonva: az a négyzetek kiesnek, 2a plusz 2a mínusz 4a az nulla, 1 mínusz 1 is nulla. Az érték mindig 0.', show: [KI('0'), valasz('az érték <b>0</b> minden a-ra, tehát nem függ a-tól')] },
      { say: 'Bizonyításnál nem elég néhány számot kipróbálni! A próba csak ellenőrzés, a bizonyítás az átalakítás.', show: jegyzet('Pár szám kipróbálása nem bizonyítás, csak ellenőrzés.') },
    ] },
    // 7
    { kicker: 'Képletek', title: 'Lencsetörvény: a keresett betű nevezőben', steps: [
      { say: 'A lencsetörvény: egy per f egyenlő egy per t plusz egy per k. Fejezzük ki a t-t!', show: kiemelt('blue', 'Lencsetörvény', `${tort('1', 'f')} = ${tort('1', 't')} + ${tort('1', 'k')}     ⟶     t = ?`) },
      { say: 'Először az egy per t maradjon egyedül: mindkét oldalból kivonjuk az egy per k-t.', show: [lev(tort('1', 'f'), `${tort('1', 't')} + ${tort('1', 'k')}`, `− ${tort('1', 'k')}`), lev(`${tort('1', 'f')} − ${tort('1', 'k')}`, tort('1', 't'), 'közös nevező: f · k')] },
      { say: 'A bal oldalt közös nevezőre hozzuk: k mínusz f, per f-szer k.', show: lev(tort('k − f', 'f · k'), tort('1', 't'), 'reciprok') },
      { say: 'Most mindkét oldalon egy-egy tört áll: vehetjük a reciprokot. t egyenlő f-szer k, per k mínusz f.', show: valasz(`t = ${tort('f · k', 'k − f')},     ha k ≠ f`) },
      { say: 'Próba: legyen f egyenlő 12, k egyenlő 30. Ekkor t egyenlő 360 per 18, az 20. Visszahelyettesítve: egy huszad plusz egy harmincad az egy tizenketted. Stimmel!', show: sor('green', '✓', `Próba: f = 12, k = 30 → t = 360 : 18 = 20;   ${tort('1', '20')} + ${tort('1', '30')} = ${tort('5', '60')} = ${tort('1', '12')} ✓`) },
    ] },
    // 8
    { kicker: 'Képletek', title: 'Átlagsebesség', steps: [
      { say: 'Az átlagsebesség az összes út osztva az összes idővel. Ha két szakasz van, az idő mindkettőnél út per sebesség.', show: lev('v', T2('s<sub>1</sub> + s<sub>2</sub>', `${tort('s<sub>1</sub>', 'v<sub>1</sub>')} + ${tort('s<sub>2</sub>', 'v<sub>2</sub>')}`), 's<sub>1</sub> = s<sub>2</sub> = s') },
      { say: 'Ha oda és vissza ugyanakkora az út, s1 egyenlő s2 egyenlő s. A számlálóban 2s áll, a nevezőben az s kiemelhető, és kiesik.', show: [lev('v', T2('2s', `s · (${tort('1', 'v<sub>1</sub>')} + ${tort('1', 'v<sub>2</sub>')})`), 'egyszerűsítés s-sel'), lev('v', T2('2', `${tort('1', 'v<sub>1</sub>')} + ${tort('1', 'v<sub>2</sub>')}`), 'bővítés v<sub>1</sub>v<sub>2</sub>-vel')] },
      { say: 'Az emeletes törtet bővítjük v1-szer v2-vel. Ez a két sebesség harmonikus közepe.', show: valasz(`v = ${tort('2 v<sub>1</sub> v<sub>2</sub>', 'v<sub>1</sub> + v<sub>2</sub>')}`) },
      { say: 'Oda 60, vissza 40 kilométer per órával: az átlag nem 50, hanem 2-szer 60-szor 40 per 100, vagyis 48 kilométer per óra!', show: sor('green', '✓', 'v₁ = 60, v₂ = 40:   v = 4800 : 100 = <b>48 km/h</b>, nem 50!') },
    ] },
    // 9
    { kicker: 'Átalakítás', title: 'Rendezés egy változó szerint', steps: [
      { say: 'Alakítsd szorzattá: a x mínusz 2a plusz 3x mínusz 6. Két betű is van benne. A trükk: csoportosítsunk!', show: kiemelt('blue', 'Feladat', 'ax − 2a + 3x − 6   szorzattá alakítva?') },
      { say: 'Az első két tagból a-t emelünk ki, a másik kettőből 3-at.', show: lev('ax − 2a + 3x − 6', `${K('a', 'kek')}(x − 2) + ${K('3', 'kek')}(x − 2)`, '(x − 2) kiemelése') },
      { say: 'Most mindkét tagban ott az x mínusz 2. Ezt is kiemeljük! Az eredmény: a plusz 3, szorozva x mínusz 2-vel.', show: valasz(`ax − 2a + 3x − 6 = ${K('(a + 3)', 'kek')}${K('(x − 2)', 'lila')}`) },
      { say: 'Miért jó ez? Ha például az a x mínusz 2a plusz 3x mínusz 6 egyenlő nulla egyenletet kell megoldani, a szorzat alakból rögtön látszik: x egyenlő 2, vagy a egyenlő mínusz 3.', show: jegyzet('Szorzat = 0 ⟺ valamelyik tényező 0: x = 2 vagy a = −3.') },
    ] },
    // 10
    { kicker: 'Csapdák', title: 'Tipikus hibák emelten', steps: [
      { say: 'Négy hiba, amit kerülj el! Az első: osztás betűs kifejezéssel kikötés nélkül.', show: sor('red', '1', 'betűvel osztasz? írd le, mi <b>nem lehet nulla</b>!') },
      { say: 'A második: a főegyüttható nulla esetét kihagyod a fokszámnál.', show: sor('red', '2', `(a − 2)${H('x', 3)} + …:   az a = 2 esetet is vizsgáld!`) },
      { say: 'A harmadik: tagonként veszed a reciprokot. Egy per t nem egyenlő egy per f mínusz egy per k reciprokával tagonként!', show: sor('red', '3', `t ≠ f − k   –   előbb közös nevező, aztán reciprok`) },
      { say: 'A negyedik: néhány szám kipróbálását bizonyításnak gondolod.', show: sor('red', '4', 'a próba ellenőrzés, nem bizonyítás') },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Igazold, hogy minden n-re n-szer n plusz 1-szer n plusz 2, plusz n plusz 1, egyenlő n plusz 1 a köbön!',
        show: telj({ t: 'feladat', n: 0, szint: 2, html: `Igazold, hogy minden n-re:\nn(n + 1)(n + 2) + (n + 1) = ${H('(n + 1)', 3)}` }) },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Ötlet: mindkét tagban ott az n plusz 1. Emeljük ki!', show: [KI('n(n + 1)(n + 2) + (n + 1)', 'kiemelés', { jel: ' ' }), KI(`${K('(n + 1)', 'lila')} · [n(n + 2) + 1]`, 'zárójelbontás')] },
      { say: 'A szögletes zárójelben n négyzet plusz 2n plusz 1, ez pedig n plusz 1, szorozva n plusz 1.', show: [KI(`${K('(n + 1)', 'lila')} · (${H('n', 2)} + 2n + 1)`, 'szorzattá alakítás'), KI(`${K('(n + 1)', 'lila')} · (n + 1)(n + 1)`)] },
      { say: 'Tehát n plusz 1 háromszor szorozva önmagával, vagyis n plusz 1 a köbön. Ezzel bizonyítottunk!', show: valasz(`n(n + 1)(n + 2) + (n + 1) = ${H('(n + 1)', 3)}   ✓`) },
      { say: 'Próba n egyenlő 2-vel: 2-szer 3-szor 4 az 24, plusz 3 az 27. És 3 a köbön is 27.', show: sor('green', '✓', 'Próba: n = 2 → régi alak: 24 + 3 = 27, új alak: 3³ = 27 ✓') },
    ] },
    // 12
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Számjegyekből álló szám: helyiértékek szerint írd fel betűkkel.', show: sor('blue', '1', 'abc = 100a + 10b + c;   abcabc = 1001 · abc') },
      { say: 'Polinomok azonossága: hasonlítsd össze az együtthatókat.', show: sor('purple', '2', 'azonosság ⟹ az együtthatók páronként egyenlők') },
      { say: 'Paraméternél vizsgáld a főegyüttható nulla esetét, és osztásnál írd le a kikötést.', show: sor('amber', '3', 'paraméter: főegyüttható = 0 külön eset;   osztás: kikötés') },
      { say: 'Ha a keresett betű többször szerepel: gyűjtsd egy oldalra, és emeld ki. Ha nevezőben van: közös nevező, aztán reciprok.', show: sor('green', '4', 'többször szerepel: kiemelés;   nevezőben: közös nevező, reciprok') },
      { say: 'A következő videóban emelt szintű feladatok jönnek, köztük egy igazi érettségi feladat. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt feladatok! 💪') },
    ] },
  ],
};
