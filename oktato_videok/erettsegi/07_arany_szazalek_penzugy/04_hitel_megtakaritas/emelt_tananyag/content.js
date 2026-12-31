// Érettségi · Emelt szint · 7. Arány, százalék, pénzügyek · 7.4 Megtakarítás, hitel, törlesztés · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/07-arany-szazalek-penzugy/04-hitel-megtakaritas (theory.tsx, 8–11. szakasz)
// A középszintű tananyag (év eleji / év végi befizetés, törlesztés táblázattal, egyenlő részletek, két ajánlat) ismert; itt nem ismételjük.
// Csak elmélet és kidolgozott minták, egy rövid „Most te jössz!”; a feladatok a párjában: ../emelt_feladatmegoldas.
// Ábra: ../abrak74.js. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, fej, tabla, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const P = require('../abrak74');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const TORT = (k) => T(`${H('q', k)} − 1`, 'q − 1');
const HK = (b, j, muv, o) => lev(b, `<span style="display:inline-block;min-width:640px;white-space:nowrap">${j}</span>`, muv, o);
// levezetés rögzített szélességű jobb oldallal (hosszú sorokhoz)
const HS = (b, j, muv, o) => lev(b, `<span style="display:inline-block;min-width:900px;white-space:nowrap">${j}</span>`, muv, o);
const O5 = '0.5fr 1.1fr 1fr 1fr 1.1fr';
// egyenlőtlenség egy sora: bal oldal, jobb oldal, reláció, művelet
const EGY = (b, j, jel, muv, o) => lev(`<span style="display:inline-block;min-width:600px;white-space:nowrap">${b}</span>`, j, muv, { jel, ...o });

// a tartozás k év után: H · qᵏ (piros) és a k darab T felkamatozva
const TART = P.befizetesek({ n: 4, x: 'T', q: 'q', eleje: false, hitel: { H: 'H', kit: 'k' }, kit: ['k−1', 'k−2', 1, 0],
  cimkek: ['felvétel', '1. év vége', '2. év vége', '(k−1). év vége', 'k. év vége'], rowH: 58, sz: 1400 });

module.exports = {
  id: 'erettsegi_7_4_emelt_hitel_megtakaritas',
  course: 'Érettségi · Emelt szint · 7. Arány, százalék, pénzügyek',
  lesson: 'Megtakarítás, hitel, törlesztés – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az emelt szintű videó a hitelekről és a megtakarításról: levezetjük a képleteket, és összetett döntéseket hozunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Felveszel egy 20 éves lakáshitelt, egyenlő részletekkel. 10 év után, a futamidő felénél, a tartozásod fele már elfogyott?',
      show: [{ t: 'iras', text: '20 éves hitel, 10 év után', at: 0.2 }, { t: 'iras', text: 'a fele elfogyott?', at: 0.5 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'A válasz a videóban jön, és meg fog lepni.', show: [{ t: 'emoji', e: '🏠', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'A témák: a tartozás képlete, a futamidő, a törlesztési terv, az előtörlesztés, a THM, és a megtakarítás induló tőkével.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A tartozás képlete', szo: 'tartozás' }, { html: 'Törlesztési terv, előtörlesztés', szo: 'törlesztési' },
        { html: 'THM', szo: 'THM' }, { html: 'Induló tőke + befizetés', szo: 'induló' }] } },
    { say: 'Számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['🧮', '📓'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 7.4', title: 'Megtakarítás, hitel, törlesztés – emelt szint', steps: [] },
    // 2
    { kicker: 'Emelt szinten', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'A középszintű videóban megvolt az év eleji és az év végi befizetés, és az egyenlő részletek képlete. Emelt szinten ezeket le kell tudni vezetni és át kell tudni rendezni.',
        show: kiemelt('purple', 'Emelt szinten', 'A képleteket <b>levezetni</b> és <b>átrendezni</b>: tartozás, hitelösszeg, futamidő.') },
      { say: 'Kérhetnek törlesztési tervet, előtörlesztést, és két ajánlat összehasonlítását díjakkal együtt.', show: sor('blue', '1', 'törlesztési terv, előtörlesztés, ajánlatok díjakkal (THM)') },
      { say: 'És gyakori a kombinált feladat: induló tőke és rendszeres befizetés, vagy előbb gyűjtés, aztán kifizetés.', show: sor('purple', '2', 'induló tőke + rendszeres befizetés;   gyűjtés, aztán járadék') },
      { say: 'A futamidőt logaritmussal számolod. Ezt a 4.3-as és a 6.6-os videóban tanultad.', show: sor('amber', '3', 'futamidő: logaritmus (4.3, 6.6)') },
    ] },
    // 3
    { kicker: 'Levezetés', title: 'A tartozás k év után', steps: [
      { say: 'Legyen H a hitel, T az éves részlet, q a kamattényező. Az első év végén a tartozás H szorozva q, mínusz T.',
        show: HK('H<sub>1</sub>', 'Hq − T') },
      { say: 'A második év végén ezt szorzom q-val, és levonom T-t. A H1 helyére beírom, hogy Hq mínusz T, és felbontom a zárójelet: H q négyzet mínusz Tq mínusz T.',
        show: [HK('H<sub>2</sub>', 'H<sub>1</sub> · q − T', 'H<sub>1</sub> = Hq − T', { uj: true }), HK('', '(Hq − T) · q − T', 'zárójelbontás'), HK('', `H${H('q', 2)} − Tq − T`)] },
      { say: 'A harmadik évben ugyanígy: H q a köbön, mínusz T q négyzet, mínusz Tq, mínusz T. Látod a mintát?',
        show: [HK('H<sub>3</sub>', 'H<sub>2</sub> · q − T', `H<sub>2</sub> = H${H('q', 2)} − Tq − T`, { uj: true }), HK('', `(H${H('q', 2)} − Tq − T) · q − T`, 'zárójelbontás'), HK('', `H${H('q', 3)} − T${H('q', 2)} − Tq − T`)] },
    ] },
    // 4
    { kicker: 'Levezetés', title: 'A tartozás képlete', steps: [
      { say: 'Az idővonalon: a hitel k évig kamatozik, a részletek pedig rendre k mínusz 1, k mínusz 2 évig, és így tovább. Az utolsó semennyit.',
        show: telj(A.abra('t', TART, 'a hitel és a részletek felkamatozva a k. év végéig')) },
      { say: 'A felkamatozott hitelből levonjuk a felkamatozott részletek összegét. Ez egy év végi befizetés összege.', show: cs('t', { mutat: ['cel', 'h', 'r1', 'r2', 'r3', 'r4'] }) },
      { say: 'Tehát a tartozás a k-adik részlet után: H szorozva q a k-adikon, mínusz T szorozva q a k-adikon mínusz 1, osztva q mínusz 1-gyel.',
        show: telj(kiemelt('purple', 'A tartozás a k-adik részlet után', `H<sub>k</sub> = H · ${H('q', 'k')} − T · ${TORT('k')}`)) },
    ] },
    // 5
    { kicker: 'Levezetés', title: 'Az egyensúly: részlet és hitelösszeg', steps: [
      { say: 'A futamidő végén, az n-edik részlet után a tartozás nulla. A levont tagot átvisszük a másik oldalra, és megkapjuk a középszintről ismert egyensúlyt.',
        show: [lev(`H · ${H('q', 'n')} − T · ${TORT('n')}`, '0', `+ T · ${TORT('n')}`), lev(`H · ${H('q', 'n')}`, `T · ${TORT('n')}`)] },
      { say: 'Ebből háromféle kérdést lehet feltenni. Ha a részlet kell, a tört reciprokával szorzunk: T egyenlő H szorozva q az n-ediken, szorozva q mínusz 1, osztva q az n-ediken mínusz 1.',
        show: [lev(`H · ${H('q', 'n')}`, `T · ${TORT('n')}`, `· ${T('q − 1', `${H('q', 'n')} − 1`)}`, { uj: true }), lev(`H · ${H('q', 'n')} · ${T('q − 1', `${H('q', 'n')} − 1`)}`, 'T', 'a részlet')] },
      { say: 'Ha azt kérdezik, mekkora hitelt vehetsz fel egy adott részlettel, az egyensúlyt q az n-edikennel osztjuk. A számlálóban 1 mínusz q a mínusz n-ediken marad: H egyenlő T szorozva ezzel, osztva q mínusz 1-gyel.',
        show: [lev(`H · ${H('q', 'n')}`, `T · ${TORT('n')}`, `: ${H('q', 'n')}`, { uj: true }), lev('H', `T · ${T(`1 − ${H('q', '−n')}`, 'q − 1')}`, 'a hitelösszeg')] },
    ] },
    // 6
    { kicker: 'Levezetés', title: 'Az egyensúly: a futamidő', steps: [
      { say: 'Ha a futamidő kell, q az n-ediket fejezzük ki. Az egyensúlyt q mínusz 1-gyel szorozzuk, a jobb oldalon felbontjuk a zárójelet.',
        show: [lev(`H · ${H('q', 'n')}`, `T · ${TORT('n')}`, '· (q − 1)'), lev(`H(q − 1) · ${H('q', 'n')}`, `T · ${H('q', 'n')} − T`, `+ T,   − H(q − 1) · ${H('q', 'n')}`)] },
      { say: 'A q az n-edikes tagokat a jobb oldalra gyűjtjük, a T-t a balra, és kiemeljük a q az n-ediket.',
        show: [lev('T', `T · ${H('q', 'n')} − H(q − 1) · ${H('q', 'n')}`, 'kiemelés'), lev('T', `(T − H(q − 1)) · ${H('q', 'n')}`, ': (T − H(q − 1))')] },
      { say: 'Osztunk a zárójellel: q az n-ediken egyenlő T osztva T mínusz H szorozva q mínusz 1. Logaritmust veszünk, és osztunk lg q-val: megvan az n.',
        show: [lev(T('T', 'T − H(q − 1)'), H('q', 'n'), 'mindkét oldal lg-ja,   : lg q'), lev(T('lg T − lg(T − H(q − 1))', 'lg q'), 'n', 'a futamidő')] },
      { say: 'Figyeld a nevezőt: H szorozva q mínusz 1 az első év kamata. Ha a részlet ennyi vagy kevesebb, a tartozás soha nem fogy el.',
        show: jegyzet('Ha T ≤ H(q − 1), a részlet a kamatot sem fedezi: a tartozás soha nem fogy el!') },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a félidő', steps: [
      { say: 'És itt a videó eleji kérdés! Egy 20 éves hitel felénél elfogyott-e a tartozás fele? Legyen 10 millió forint, évi 6 százalék.',
        show: sor('blue', '❓', '10 000 000 Ft,   20 év,   évi 6%,   egyenlő részletek   ⟶   10 év után mennyi a tartozás?') },
      { say: 'Az éves részlet a képlettel 871 846 forint.', show: sor('blue', '1', `T = 10 000 000 · ${H('1,06', 20)} · ${T('0,06', `${H('1,06', 20)} − 1`)} ≈ 871 846 Ft`) },
      { say: 'A tartozás 10 év után: 10 millió szorozva 1,06 a tizediken, mínusz 871 846 szorozva a törttel. Ez körülbelül 6,42 millió forint.',
        show: sor('purple', '2', `H<sub>10</sub> = 10 000 000 · ${H('1,06', 10)} − 871 846 · ${T(`${H('1,06', 10)} − 1`, '0,06')} ≈ 6 416 854 Ft`) },
      { say: 'A futamidő felénél még a tartozás 64 százaléka megvan! Az első években a részlet nagyobb része kamat.', show: valasz('10 év után még ≈ <b>64%</b> a tartozás:   a fele <b>nem</b> fogyott el') },
      { say: 'Általában is: q az m-ediket kiemelve a félidőben a tartozás aránya q az m-ediken osztva q az m-ediken plusz 1, ahol m a futamidő fele. Ez mindig több mint a fele.',
        show: kiemelt('amber', 'Általában (n = 2m)', `${T('H<sub>m</sub>', 'H')} = ${T(H('q', 'm'), `${H('q', 'm')} + 1`)} > ${T('1', '2')},      most:   ${T('1,7908', '2,7908')} ≈ 0,642`) },
    ] },
    // 8
    { kicker: 'Hitelösszeg', title: 'Mekkora hitelt vehetek fel?', steps: [
      { say: 'A bankok havonta törlesztetnek. Évi 7,2 százalékos névleges kamatnál a havi kamattényező 1 plusz 7,2 osztva 1200, vagyis 1,006. 15 év az 180 hónap.',
        show: sor('blue', '1', `havi kamattényező:   q = 1 + ${T('7,2', '1200')} = 1,006;      n = 15 · 12 = 180 hónap`) },
      { say: 'Havonta legfeljebb 150 ezer forintot tudsz fizetni. Mekkora hitelt vehetsz fel?', show: sor('blue', '❓', 'havi részlet legfeljebb 150 000 Ft   ⟶   H<sub>max</sub> = ?') },
      { say: 'H egyenlő 150 ezer szorozva 1 mínusz 1,006 a mínusz 180-adikon, osztva 0,006-dal. Ez körülbelül 16,48 millió forint.',
        show: sor('purple', '2', `H = 150 000 · ${T(`1 − ${H('1,006', '−180')}`, '0,006')} ≈ 16 482 670 Ft`) },
      { say: 'Itt lefelé kerekítünk: legfeljebb 16 482 669 forint, mert egy forinttal több már nem fér bele a havi keretbe.', show: valasz('legfeljebb <b>16 482 669 Ft</b>   (lefelé kerekítve)') },
      { say: 'Ellenőrzés: ezzel a hitellel a havi részlet a képlet szerint 150 ezer forint, egy tized forint alatti eltéréssel.', show: ELL(`16 482 669 · ${H('1,006', 180)} · ${T('0,006', `${H('1,006', 180)} − 1`)} ≈ 149 999,99 Ft ≤ 150 000 ✓`) },
      { say: 'Havi tőkésítésnél ne kerekítsd a q-t! Ha 1,006 helyett pontatlan számmal emelsz a 180-adik hatványra, több tízezer forintot tévedhetsz.', show: jegyzet('A havi q-t ne kerekítsd: a 180. hatványnál a kis hiba is nagyra nő!') },
    ] },
    // 9
    { kicker: 'Futamidő', title: 'Hány év alatt fizetem vissza?', steps: [
      { say: '5 millió forint hitel, évi 8 százalék, és évente 900 ezer forintot tudsz fizetni. Hány év alatt fizeted vissza?', show: sor('blue', '❓', 'H = 5 000 000 Ft,   q = 1,08,   T = 900 000 Ft   ⟶   n = ?') },
      { say: 'Először nézzük meg, fedezi-e a részlet a kamatot! Az első év kamata 400 ezer, a részlet 900 ezer. Rendben.', show: sor('green', '1', 'első évi kamat: H(q − 1) = 400 000 < 900 000 ✓') },
      { say: 'q az n-ediken egyenlő 900 ezer osztva 900 ezer mínusz 400 ezer, vagyis 1,8. Mindkét oldal logaritmusát vesszük.',
        show: [lev(H('1,08', 'n'), T('900 000', '900 000 − 400 000')), lev(H('1,08', 'n'), '1,8', 'mindkét oldal lg-ja')] },
      { say: 'A kitevő előre kerül: n-szer lg 1,08 egyenlő lg 1,8. Osztunk lg 1,08-dal: n körülbelül 7,64.',
        show: [lev('n · lg 1,08', 'lg 1,8', ': lg 1,08'), lev('n', `${T('lg 1,8', 'lg 1,08')} ≈ 7,64`)] },
      { say: 'Ez 7 teljes részletet és egy kisebb nyolcadikat jelent.', show: sor('green', '3', 'n ≈ 7,64   ⟶   7 teljes részlet + egy kisebb 8. részlet') },
    ] },
    // 10
    { kicker: 'Futamidő', title: 'Mennyi az utolsó részlet?', steps: [
      { say: 'A tartozás képletével számolunk: a 7. részlet után 538 598 forint marad.',
        show: [HS('H<sub>7</sub>', `5 000 000 · ${H('1,08', 7)} − 900 000 · ${T(`${H('1,08', 7)} − 1`, '0,08')}`), HS('H<sub>7</sub>', '538 598', 'Ft', { jel: '≈' })] },
      { say: 'Ennek egyéves kamatos értéke az utolsó részlet: 538 598 szorozva 1,08-dal, az 581 686 forint.', show: sor('purple', '•', 'az utolsó részlet:   538 598 · 1,08 ≈ 581 686 Ft') },
      { say: 'Tehát 8 év alatt fizeted vissza: 7-szer 900 ezer, és a végén 581 686 forint.', show: valasz('<b>8 év</b>:   7 · 900 000 Ft + <b>581 686 Ft</b>') },
      { say: 'És ha csak 400 ezret fizetnél? Akkor a nevező nulla lenne: a részlet épp a kamatot fedezi, a tartozás örökre 5 millió marad.', show: jegyzet('T = 400 000 Ft esetén T − H(q − 1) = 0: a tartozás soha nem csökken.') },
    ] },
    // 11
    { kicker: 'Törlesztési terv', title: 'Törlesztési terv', steps: [
      { say: 'A törlesztési terv minden évre megmutatja: mennyi a tartozás, mennyi a kamat, és a részletből mennyi csökkenti a tőkét. 1,2 millió forint, 4 év, évi 9 százalék: a részlet 370 402 forint.',
        show: [sor('blue', '1', `T = 1 200 000 · ${H('1,09', 4)} · ${T('0,09', `${H('1,09', 4)} − 1`)} ≈ 370 402 Ft`), fej(['év', 'tartozás', 'kamat (9%)', 'tőkerész', 'marad'], O5)] },
      { say: 'Az első évben a kamat 108 ezer. A részletből 262 402 forint jut a tőkére.', show: tabla(['1.', '1 200 000', '108 000', '262 402', '937 598'], O5) },
      { say: 'A második évben már kisebb tartozás után kisebb a kamat, így több jut a tőkére: 286 018.', show: tabla(['2.', '937 598', '84 384', '286 018', '651 580'], O5) },
      { say: 'Aztán 311 760 és 339 818. A végén a kerekítés miatt 2 forint marad, ezt az utolsó részlet rendezi.', show: [tabla(['3.', '651 580', '58 642', '311 760', '339 820'], O5), tabla(['4.', '339 820', '30 584', '339 818', '≈ 0'], O5)] },
      { say: 'Nézd meg a tőkerészeket: 262 402 szorozva 1,09 az 286 018. Mindegyik az előző 1,09-szerese! A tőkerészek mértani sorozatot alkotnak, a hányadosuk q.',
        show: kiemelt('purple', 'Meglepő tulajdonság', `A tőkerészek mértani sorozatot alkotnak:   A<sub>k+1</sub> = A<sub>k</sub> · q      (262 402 · 1,09 ≈ 286 018)`) },
    ] },
    // 12
    { kicker: 'Előtörlesztés', title: 'Előtörlesztés: két út', steps: [
      { say: 'Az előző hitelnél a 2. év végén 651 580 forint a tartozás. Ekkor előtörlesztesz 300 ezer forintot. Marad 351 580.', show: sor('blue', '1', 'a 2. év végén:   651 580 − 300 000 = 351 580 Ft marad') },
      { say: 'Az első út: a futamidő marad, a részlet csökken. A maradék 2 évre az új részlet 199 862 forint.', show: sor('purple', 'I.', `T' = 351 580 · ${H('1,09', 2)} · ${T('0,09', `${H('1,09', 2)} − 1`)} ≈ 199 862 Ft      (2 · 199 862 = 399 724 Ft)`) },
      { say: 'Eredetileg még kétszer 370 402-t fizettél volna. Most 300 ezret előtörlesztettél és 399 724-et fizetsz. A megtakarított kamat 41 080 forint.',
        show: sor('purple', '', '2 · 370 402 − 300 000 − 399 724 = <b>41 080 Ft</b> kamat megtakarítás') },
      { say: 'A második út: a részlet marad 370 402, és a futamidő rövidül. A 3. évben kifizeted a részletet, és csak 12 820 forint marad. A 4. évben ennek kamatos értéke, 13 974 forint az utolsó részlet.',
        show: [sor('green', 'II.', '3. év végén:   351 580 · 1,09 − 370 402 = 12 820 Ft marad'), sor('green', '', '4. év végén:   12 820 · 1,09 ≈ 13 974 Ft      (összesen 384 376 Ft)')] },
      { say: 'A második út még 15 348 forinttal olcsóbb, mert gyorsabban fogy a tőke. Cserébe a 3. évben nagyobb a teher.', show: valasz('futamidő-rövidítés: még <b>15 348 Ft</b>-tal kevesebb kamat') },
      { say: 'Ha a bank előtörlesztési díjat kér, azt le kell vonni a megtakarításból.', show: jegyzet('Előtörlesztési díj? Vond le a megtakarított kamatból!') },
    ] },
    // 13
    { kicker: 'THM', title: 'Két ajánlat díjakkal: a THM', steps: [
      { say: '4 millió forintra van szükséged, 5 évre, év végi részletekkel. Az A bank kamata 6,9 százalék, de a folyósításkor 3 százalék díjat levon. A B bank kamata 7,8 százalék, díj nélkül.',
        show: sor('blue', '❓', 'kell: 4 000 000 Ft kézbe, 5 év:      A: 6,9% + 3% folyósítási díj (levonják)      B: 7,8%, nincs díj') },
      { say: 'Az A banknál a 4 millió csak a felvett összeg 97 százaléka. Ezért nagyobb hitelt kell felvenni: 4 millió osztva 0,97, az 4 123 711 forint.', show: sor('blue', 'A', `H = ${T('4 000 000', '0,97')} ≈ 4 123 711 Ft      T ≈ 1 003 043 Ft      összesen: 5 015 215 Ft`) },
      { say: 'A B banknál a részlet 996 551 forint, összesen 4 982 755 forint.', show: sor('purple', 'B', 'H = 4 000 000 Ft      T ≈ 996 551 Ft      összesen: 4 982 755 Ft') },
      { say: 'Az alacsonyabb kamatú A bank a drágább, 32 460 forinttal! A díj többet ér, mint a kamatkülönbség.', show: valasz('a <b>B</b> olcsóbb, 32 460 Ft-tal,   pedig a kamata nagyobb') },
      { say: 'A THM ezt egy számba sűríti: az a kamatláb, amellyel a kézbe kapott 4 millió és a részletek egyensúlyban vannak. Az A banké körülbelül 8,05 százalék, a B-é 7,8 százalék.',
        show: kiemelt('amber', 'THM (teljes hiteldíj mutató)', 'a kamat <b>és minden kötelező díj</b> együtt, éves százalékban:   A ≈ 8,05%,   B = 7,8%   ⟶   a kisebb THM az olcsóbb') },
    ] },
    // 14
    { kicker: 'Megtakarítás', title: 'Induló tőke és rendszeres befizetés', steps: [
      { say: 'Megtakarítás induló tőkével: 800 ezer forinttal nyitod a számlát, és minden év elején még 360 ezret befizetsz, évi 4 százalékra. A két rész külön kamatozik, és a végén összeadódik.',
        show: [sor('blue', '❓', 'induló tőke: 800 000 Ft,   minden év elején 360 000 Ft,   évi 4%   ⟶   mikor lesz 6 000 000 Ft?'), HS('S<sub>n</sub>', `800 000 · ${H('1,04', 'n')} + 360 000 · 1,04 · ${T(`${H('1,04', 'n')} − 1`, '0,04')}`)] },
      { say: 'Itt két helyen is ott a q az n-ediken. 360 ezerszer 1,04 osztva 0,04 az 9 360 000. Ezzel beszorozzuk a zárójelet.',
        show: [HS('S<sub>n</sub>', `800 000 · ${H('1,04', 'n')} + 9 360 000 · (${H('1,04', 'n')} − 1)`, 'zárójelbontás'), HS('S<sub>n</sub>', `800 000 · ${H('1,04', 'n')} + 9 360 000 · ${H('1,04', 'n')} − 9 360 000`, 'összevonás')] },
      { say: 'Összevonjuk az 1,04 az n-edikes tagokat: 10 160 000 szorozva 1,04 az n-ediken, mínusz 9 360 000.', show: HS('S<sub>n</sub>', `<b>10 160 000 · ${H('1,04', 'n')} − 9 360 000</b>`) },
    ] },
    // 15
    { kicker: 'Megtakarítás', title: 'Mikor éri el a 6 millió forintot?', steps: [
      { say: 'Az egyenlőtlenség: 10 160 000 szorozva 1,04 az n-ediken, mínusz 9 360 000 legalább 6 millió. Hozzáadunk 9 360 000-et.',
        show: [EGY(`10 160 000 · ${H('1,04', 'n')} − 9 360 000`, '6 000 000', '≥', '+ 9 360 000'), EGY(`10 160 000 · ${H('1,04', 'n')}`, '15 360 000', '≥', ': 10 160 000')] },
      { say: 'Osztunk 10 160 000-rel: 1,04 az n-ediken legalább 1,5118. Mindkét oldal logaritmusát vesszük; az lg függvény szigorúan nő, a reláció marad.',
        show: [EGY(H('1,04', 'n'), '1,5118', '≥', 'mindkét oldal lg-ja'), EGY('n · lg 1,04', 'lg 1,5118', '≥', ': lg 1,04 &gt; 0')] },
      { say: 'Az lg 1,04 pozitív, osztunk vele, a reláció most is marad: n legalább 10,54.', show: EGY('n', `${T('lg 1,5118', 'lg 1,04')} ≈ 10,54`, '≥') },
      { say: 'Tehát legalább 11 év kell.', show: valasz('legalább <b>11 év</b>') },
      { say: 'Ellenőrzés: 10 év után 5 679 282 forint, ez kevés. 11 év után 6 280 853 forint, ez már elég.', show: ELL('n = 10 ⟶ 5 679 282 Ft ✗      n = 11 ⟶ 6 280 853 Ft ✓') },
    ] },
    // 16
    { kicker: 'Megtakarítás', title: 'Kamatadó', steps: [
      { say: 'A kamat után adót kell fizetni. Ha a feladat azt mondja, hogy évente a kamat 15 százalékát levonják, akkor a kamatnak csak a 85 százaléka marad.',
        show: sor('blue', '1', 'kamatadó 15%:   a kamatból 85% marad   ⟶   5% helyett 0,85 · 5% = 4,25%') },
      { say: 'Az új kamattényező 1,0425. Ezzel ugyanúgy számolunk, mint eddig.', show: sor('blue', '2', 'nettó kamattényező:   q = 1 + 0,0425 = 1,0425') },
      { say: 'Példa: 10 éven át minden év elején 200 ezer forint, évi 5 százalékra. Adó nélkül 2 641 357 forint gyűlne össze.', show: sor('purple', '3', `adó nélkül:   200 000 · 1,05 · ${T(`${H('1,05', 10)} − 1`, '0,05')} ≈ 2 641 357 Ft`) },
      { say: 'Kamatadóval 2 532 487 forint. A különbség 108 870 forint.', show: sor('purple', '4', `kamatadóval:   200 000 · 1,0425 · ${T(`${H('1,0425', 10)} − 1`, '0,0425')} ≈ 2 532 487 Ft`) },
      { say: 'Kamatadót csak akkor vonj le, ha a feladat kifejezetten kéri!', show: jegyzet('Kamatadó csak akkor, ha a feladat kéri: akkor a q = 1 + 0,85 · p/100.') },
    ] },
    // 17
    { kicker: 'Járadék', title: 'Gyűjtés után: kifizetés', steps: [
      { say: 'Mi van, ha a pénzt nem gyűjtöd, hanem éveken át felveszed? Van 10 millió forintod évi 4 százalékon, és 15 éven át minden év végén ugyanannyit veszel fel. Mennyit?',
        show: sor('blue', '❓', '10 000 000 Ft,   évi 4%,   15 éven át minden év végén x Ft felvétel   ⟶   x = ?') },
      { say: 'Ez pontosan olyan, mint a hitel, csak fordítva: most a bank tartozik neked. A 15. felvétel után a számla nulla.', show: sor('purple', '1', 'olyan, mint a hitel: a bank „tartozik” neked, a végén 0 marad') },
      { say: 'Ugyanaz a képlet: x egyenlő 10 millió szorozva 1,04 a tizenötödiken, szorozva 0,04, osztva 1,04 a tizenötödiken mínusz 1. Ez 899 411 forint.',
        show: sor('purple', '2', `x = 10 000 000 · ${H('1,04', 15)} · ${T('0,04', `${H('1,04', 15)} − 1`)} ≈ 899 411 Ft`) },
      { say: 'Évente 899 411 forintot vehetsz fel. Összesen közel 13,5 millió forintot kapsz a 10 millióért.', show: valasz('évente <b>899 411 Ft</b>   (összesen ≈ 13 491 165 Ft)') },
      { say: 'Ellenőrzés az egyensúllyal: 10 millió szorozva 1,04 a tizenötödiken körülbelül 18 009 435. A felvételek felkamatozott összege 899 411-szer 20,0236, ugyanennyi.', show: ELL(`10 000 000 · ${H('1,04', 15)} ≈ 18 009 435 ≈ 899 411 · 20,0236 ✓`) },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! 3 millió forint hitel 10 évre, évi 8 százalékra, év végi egyenlő részletekkel. Mennyi a részlet, és mennyi a tartozás a 4. részlet után? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: '3 000 000 Ft hitel, 10 év, évi 8%, év végi egyenlő részletek.\na) Mekkora az éves részlet? (Forintra.)\nb) Mennyi a tartozás közvetlenül a 4. részlet után? (A képlettel, forintra.)' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) rész: T egyenlő 3 millió szorozva 1,08 a tizediken, szorozva 0,08, osztva 1,08 a tizediken mínusz 1. Ez 447 088 forint.', show: sor('blue', 'a', `T = 3 000 000 · ${H('1,08', 10)} · ${T('0,08', `${H('1,08', 10)} − 1`)} ≈ <b>447 088</b> Ft`) },
      { say: 'A b) rész a tartozás képletével: 3 millió szorozva 1,08 a negyediken, mínusz 447 088 szorozva a törttel. Ez 2 066 838 forint.', show: sor('purple', 'b', `H<sub>4</sub> = 3 000 000 · ${H('1,08', 4)} − 447 088 · ${T(`${H('1,08', 4)} − 1`, '0,08')} ≈ <b>2 066 838</b> Ft`) },
      { say: 'Négy részlet után a 3 millióból még több mint 2 millió van hátra. Ugye, ez már nem lep meg?', show: jegyzet('4 év után még a tartozás ≈ 69%-a megvan: az elején főleg kamatot fizetsz.') },
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A tartozás a k-adik részlet után: H q a k-adikon mínusz T szorozva a törttel. A végén nulla: ez az egyensúly.', show: sor('blue', '1', `H<sub>k</sub> = H${H('q', 'k')} − T · ${TORT('k')};      H<sub>n</sub> = 0`) },
      { say: 'Az egyensúlyból kifejezhető a részlet, a hitelösszeg és logaritmussal a futamidő. Ha a részlet nem fedezi a kamatot, a hitel soha nem fogy el.', show: sor('purple', '2', `${H('q', 'n')} = ${T('T', 'T − H(q − 1)')};      T ≤ H(q − 1) ⟶ soha nem fogy el`) },
      { say: 'A törlesztési tervben a tőkerészek mértani sorozatot alkotnak. Előtörlesztésnél a futamidő rövidítése spórol többet.', show: sor('green', '3', 'tőkerészek: × q;      előtörlesztés: rövidebb futamidő ⟶ kevesebb kamat') },
      { say: 'Két ajánlatnál a díjakat is számold: a THM a mérvadó. Induló tőkénél emeld ki a q az n-ediket.', show: sor('amber', '4', 'THM: kamat + díjak;      induló tőke + befizetés: emeld ki a ' + H('q', 'n') + '-t') },
      { say: 'A következő videóban emelt szintű feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Levezetve, átrendezve, összehasonlítva! 💪') },
    ] },
  ],
};
