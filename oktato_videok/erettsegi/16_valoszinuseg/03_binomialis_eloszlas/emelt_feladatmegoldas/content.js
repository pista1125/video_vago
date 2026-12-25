// Érettségi · 16. Valószínűség · 16.3 Binomiális eloszlás · EMELT FELADATMEGOLDÁS
// Hivatalos feladatok: 2021. máj. közép 16. c) (4 p), 2020. máj. közép 18. d) (5 p), 2021. máj. emelt 9. c) (4 p), 2020. okt. emelt 3. b) (5 p), 2026. okt. emelt 4. c) (5 p),
//   2022. máj. emelt 4. c) (5 p), 2023. máj. emelt 7. a) (3 p), b) (6 p). További gyakorlásra: 2022. okt. emelt 3. b), 2022. okt. közép 17. c).
// Párja: ../emelt_tananyag, a példáit nem ismétli. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak163.js és ../../valszin.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, pontok, alatt, V, telj, S, KARTYA, TR, M, SZIN, P, OSSZ, KEDV, MODELL, ELL, OTLET, MIT, KEZD } = require('../../kozos16');
const { oszlopok } = require('../abrak163');

const F1 = oszlopok(10, 0.3, { ig: 7, max: 0.4, lepes: 0.1, x: 'gólok száma', tiz: 2 });
const F4 = oszlopok(80, 0.03, { ig: 7, max: 0.4, lepes: 0.1, x: 'hibás érmék száma', tiz: 2, kiemel: (k) => k <= 2 });
const F5 = oszlopok(10, 0.3, { ig: 7, max: 0.4, lepes: 0.1, x: 'megrepedt tojások száma', tiz: 2 });
const F6 = V.urna({ golyok: [{ szin: 'red', db: 3, betu: 'P' }, { szin: 'blue', db: 7, betu: 'K' }] });
const F6b = oszlopok(3, 0.3, { max: 0.6, lepes: 0.2, x: 'pirosak száma' });
const FF = (n, max) => oszlopok(n, 0.5, { max, lepes: 0.1, x: 'fejek száma', felirat: false, W: 560, H: 290, kiemel: (k) => k === n / 2 });

module.exports = {
  id: 'erettsegi_16_3_emelt_binomialis_eloszlas_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 16. Valószínűség',
  lesson: 'Binomiális eloszlás – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most nyolc hivatalos érettségi feladatot oldunk meg a binomiális eloszlásról.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Dobj fel egy érmét 4-szer, vagy dobd fel 10-szer. Melyik esetben nagyobb az esélye, hogy a dobásoknak pontosan a fele fej?', show: [{ t: 'emojik', e: ['🪙', '🪙'], at: 0.1 }, { t: 'iras', text: '4-ből 2 vagy 10-ből 5?', at: 0.6 }] },
    { say: 'Vagy talán a kettő egyforma? Tippelj, a választ a harmadik feladat után megmutatom!', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Lesznek büntetők és matricák bemelegítésnek, utána hibás érmék és megrepedt tojások, a végén pedig feltételes valószínűség és minőségellenőrzés.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [{ html: 'Bemelegítés: büntetők', szo: 'büntetők' }, { html: 'Legfeljebb, legalább', szo: 'érmék' }, { html: 'Feltételes valószínűség', szo: 'feltételes' }, { html: 'Minőségellenőrzés', szo: 'minőségellenőrzés' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 16.3', title: 'Binomiális eloszlás – emelt szintű feladatok', steps: [] },
    // 2–3
    { kicker: '1. feladat', title: 'Büntetőlövések', steps: [
      KARTYA('Bemelegítésnek egy középszintű feladat. Egy jégkorongozó 0,3 valószínűséggel szerez gólt egy büntetőlövésből. Mekkora a valószínűsége, hogy 10 büntetőlövésből pontosan 4 gólt szerez?',
        1, 1, '2021. május · II. rész, 16. c)', 4, 'Az egyik játékos 0,3 valószínűséggel szerez gólt egy büntetőlövésből.\nMekkora a valószínűsége, hogy 10 büntetőlövésből pontosan 4 gólt szerez?'),
    ] },
    { kicker: '1. feladat', title: '1. megoldás: pontosan 4 gól', steps: [
      S('Minden lövésnél ugyanaz az esély, 0,3. Ez binomiális modell, n egyenlő 10, k egyenlő 4.', TR('e', F1, 'binomiális eloszlás: n = 10, p = 0,3; 0,03; 0,12; 0,23; 0,27; 0,20; 0,10; 0,04; 0,01'), sor('blue', '1', 'n = 10,   p = 0,3,   k = 4')),
      S('A kihagyott büntető esélye 0,7. Ha 4 gól van, akkor 6 kimarad.', sor('cyan', '2', '1 − 0,3 = 0,7;      10 − 4 = 6 kimarad')),
      S('10 alatt a 4 az 210. Szorozva 0,3 a negyediken és 0,7 a hatodikon.', SZIN('e', [['o4', 'zold']]), sor('green', '3', `${alatt(10, 4)} · 0,3<sup>4</sup> · 0,7<sup>6</sup>`)),
      S('Ez körülbelül 0,200.', valasz('210 · 0,0081 · 0,1176 ≈ <b>0,200</b>')),
      S('A pontozás: 1 pont a 0,7-ért, 2 pont a képletért, 1 pont az eredményért. Aki kifelejti a 210-et, 0,001 körüli számot kap, ez gyanúsan kicsi!', telj(pontok('0,7: 1 p   +   képlet: 2 p   +   eredmény: 1 p'))),
    ] },
    // 4–5
    { kicker: '2. feladat', title: 'Hibás matricák', steps: [
      KARTYA('Még egy középszintű. Kövek dobozain matrica jelzi a színt, de a matrica 0,01 valószínűséggel rossz: szürke helyett sárga, vagy fordítva. Péter kiválaszt 21 szürke jelzésű dobozt. Mennyi a valószínűsége, hogy legalább 20 dobozban valóban szürke kő van?',
        2, 1, '2020. május · II. rész, 18. d)', 5, 'Dobozokon matrica jelzi a bennük lévő kövek színét. 0,01 annak a valószínűsége, hogy rossz matrica került a dobozra (szürke helyett sárga vagy fordítva). Péter kiválaszt 21 szürke jelzésű dobozt, és ellenőrzi a kövek színét.\nMennyi a valószínűsége annak, hogy a 21 kiválasztott doboz közül legalább 20 dobozban valóban szürke kő van?'),
    ] },
    { kicker: '2. feladat', title: '2. megoldás: legalább 20 a 21-ből', steps: [
      S('A jó matrica esélye 0,99. A legalább 20 csak két esetet jelent: 20 vagy 21.', sor('blue', '1', 'p = 1 − 0,01 = 0,99;      k = 20 vagy k = 21')),
      S('Mind a 21 jó: 0,99 a huszonegyediken, 0,8097.', sor('green', '2', 'P(21) = 0,99<sup>21</sup> ≈ 0,8097')),
      S('Pontosan 20 jó: 21-féle helyen lehet az egy rossz. 21-szer 0,99 a huszadikon, szorozva 0,01-gyel: 0,1718.', sor('green', '3', `P(20) = ${alatt(21, 20)} · 0,99<sup>20</sup> · 0,01 ≈ 0,1718`)),
      S('A két esetet összeadjuk.', valasz('0,8097 + 0,1718 ≈ <b>0,9815</b>')),
      S('A pontozás: 1 pont a 0,99, 1 pont az első tag, 2 pont a második, 1 pont az összeg.', pontok('0,99: 1 p   +   P(21): 1 p   +   P(20): 2 p   +   összeg: 1 p')),
      S('Tipikus hiba, hogy a 21-es szorzó lemarad. Pedig a hibás matrica bármelyik dobozon lehet!', jegyzet('A rossz matrica 21 helyen lehet: ne felejtsd a 21-et!')),
    ] },
    // 6–7
    { kicker: '3. feladat', title: 'Szúrágta farönkök', steps: [
      KARTYA('Jöhet az emelt szint! Bármelyik fát kiválasztva 4 százalék annak a valószínűsége, hogy van benne szú. Az egyik vásárló cég 50 fát vett. Mennyi a valószínűsége, hogy legfeljebb egy szúrágta fa kerül a rakományába?',
        3, 2, '2021. május · emelt, II. rész, 9. c)', 4, 'Kiderült, hogy a fák egy részében megtelepedtek a szúbogarak. Bármelyik fát kiválasztva 4% annak a valószínűsége, hogy van benne szú. Az egyik vásárló cég 50 fát vett.\nMennyi a valószínűsége, hogy legfeljebb egy szúrágta fa kerül a rakományába?'),
    ] },
    { kicker: '3. feladat', title: '3. megoldás: 0 vagy 1 szúrágta fa', steps: [
      S('A százalék adott, a darabszám nem: binomiális modell. Most a szúrágta fa a siker, p egyenlő 0,04.', MODELL('„bármelyik fánál 4%” ⟶ binomiális:   n = 50,   p = 0,04')),
      S('Egyetlen szúrágta sincs: 0,96 az ötvenediken, 0,130.', sor('green', '1', 'P(0) = 0,96<sup>50</sup> ≈ 0,130')),
      S('Pontosan egy: 50-szer 0,96 a negyvenkilencediken, szorozva 0,04-gyel. Ez 0,271.', sor('green', '2', 'P(1) = 50 · 0,96<sup>49</sup> · 0,04 ≈ 0,271')),
      S('Az összeg körülbelül 0,401.', valasz('0,130 + 0,271 = <b>0,401</b>')),
      S('A pontozás: 1 pont a nulla, 2 pont az egy, 1 pont az összeg.', pontok('P(0): 1 p   +   P(1): 2 p   +   összeg: 1 p')),
      S('Ne lepődj meg a kis számon! 50 fánál átlagosan 2 szúrágta várható, ezért a legfeljebb 1 nem is olyan gyakori.', jegyzet('Hihető? Átlagosan 50 · 0,04 = 2 szúrágta fa várható.')),
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a dobások fele fej', steps: [
      S('Itt a videó eleji kérdés! 4 dobásból pontosan 2 fej, vagy 10 dobásból pontosan 5?', TR('e', V.egyben([V.elotag(FF(4, 0.4), 'a_'), V.elotag(FF(10, 0.4), 'b_')]), 'fent 4 érmedobás, lent 10 érmedobás eloszlása', 580), sor('blue', '?', '4-ből 2 fej   vagy   10-ből 5 fej?')),
      S('4 dobásnál 6 jó sorrend van a 16-ból: 0,375.', sor('green', '4', `${alatt(4, 2)} · 0,5<sup>4</sup> = ${P(6, 16)} = 0,375`)),
      S('10 dobásnál 252 jó sorrend van az 1024-ből: 0,246.', sor('purple', '10', `${alatt(10, 5)} · 0,5<sup>10</sup> = ${P(252, 1024)} ≈ 0,246`)),
      S('A 4 dobás a jobb! Több dobásnál több lehetséges érték van, és mindegyikre kevesebb jut.', valasz('a <b>4 dobás</b> esélyesebb')),
      S('Az arány egyre közelebb kerül a feléhez, de pontosan a felét eltalálni egyre nehezebb. 100 dobásnál a pontosan 50 fej esélye már csak 0,08.', telj(jegyzet('100 dobásból pontosan 50 fej: csak kb. 0,08!'))),
    ] },
    // 9–10
    { kicker: '4. feladat', title: 'Hibás érmék', steps: [
      KARTYA('A negyedik. Egy dobozban több ezer érme van, 3 százalékuk hibás. Véletlenszerűen kiválasztunk 80-at. A kiválasztás visszatevéses mintavétellel is modellezhető. Mennyi a valószínűsége, hogy legfeljebb 2 hibás érme lesz köztük?',
        4, 2, '2020. október · emelt, I. rész, 3. b)', 5, 'Egy dobozban több ezer érme van, amelyek 3%-a hibás. Az érmék közül véletlenszerűen kiválasztunk 80-at. (Az érmék nagy száma és az alacsony hibaszázalék miatt a kiválasztás visszatevéses mintavétellel is modellezhető.)\nMennyi annak a valószínűsége, hogy legfeljebb 2 hibás érme lesz a kiválasztott érmék között?'),
    ] },
    { kicker: '4. feladat', title: '4. megoldás: 0, 1 vagy 2 hibás', steps: [
      S('A szöveg ki is mondja a modellt: visszatevéses. n egyenlő 80, p egyenlő 0,03, és három tag kell.', TR('e', F4, 'binomiális eloszlás: n = 80, p = 0,03; az első három oszlop: 0,09; 0,22; 0,26'), sor('blue', '1', 'n = 80,   p = 0,03,   k = 0, 1, 2')),
      S('Nulla hibás: 0,97 a nyolcvanadikon, 0,087.', sor('green', '0', '0,97<sup>80</sup> ≈ 0,087')),
      S('Egy hibás: 80-szor 0,03-szor 0,97 a hetvenkilencediken, 0,216.', sor('green', '1', '80 · 0,03 · 0,97<sup>79</sup> ≈ 0,216')),
      S('Kettő: 80 alatt a 2, az 3160. Szorozva 0,03 négyzetével és 0,97 a hetvennyolcadikonnal: 0,264.', sor('green', '2', `${alatt(80, 2)} · 0,03² · 0,97<sup>78</sup> ≈ 0,264`)),
      S('Az összeg 0,567. Ha nem kerekítesz közben, 0,568 jön ki, ez csak a kerekítés miatt tér el.', telj(valasz('0,087 + 0,216 + 0,264 = <b>0,567</b>'))),
      S('A pontozás: modell 1 pont, a három tag 1-1 pont, az összeg 1 pont. Hibaforrás: legfeljebb 2, tehát a 2 is benne van!', telj(pontok('modell: 1 p   +   három tag: 3 p   +   összeg: 1 p'))),
    ] },
    // 11–12
    { kicker: '5. feladat', title: 'Megrepedt tojások', steps: [
      KARTYA('Az ötödik egy friss, 2026-os feladat. 0,3 annak a valószínűsége, hogy egy tojás oldalirányban, 9 milliméter magasról leejtve megreped. Mennyi a valószínűsége, hogy 10 véletlenszerűen választott tojás közül legalább 2 megreped?',
        5, 2, '2026. október · emelt, I. rész, 4. c)', 5, 'Az eredmények alapján tekintsük 0,3-nek annak a valószínűségét, hogy egy véletlenszerűen választott tojás oldalirányban, 9 mm magasságból leejtve megreped.\nHatározza meg annak a valószínűségét, hogy 10 véletlenszerűen választott tojást oldalirányban, 9 mm-es magasságból leejtve, legalább 2 tojás meg fog repedni közülük!'),
    ] },
    { kicker: '5. feladat', title: '5. megoldás: legalább 2 reped meg', steps: [
      S('Legalább 2: ez kilenc tag lenne, 2-től 10-ig. A komplementer csak kettő: 0 vagy 1 megrepedt tojás.', TR('e', F5, 'binomiális eloszlás: n = 10, p = 0,3'), SZIN('e', [['o0', 'piros'], ['o1', 'piros']]), OTLET('komplementer: k = 0 vagy k = 1')),
      S('Egy tojás 0,7 valószínűséggel marad ép. Mind a 10 ép: 0,7 a tizediken, 0,028.', sor('red', '0', '0,7<sup>10</sup> ≈ 0,028')),
      S('Pontosan egy reped meg: 10-szer 0,3-szor 0,7 a kilencediken, 0,121.', sor('red', '1', '10 · 0,3 · 0,7<sup>9</sup> ≈ 0,121')),
      S('1-ből levonjuk mindkettőt: 0,851.', valasz('1 − 0,028 − 0,121 = <b>0,851</b>')),
      S('A pontozás: 1 pont a 0,7, 1 pont a nulla, 2 pont az egy, 1 pont a végeredmény. Tipikus hiba: csak a nullát vonják le. Az a legalább egy lenne!', telj(pontok('0,7: 1 p   +   P(0): 1 p   +   P(1): 2 p   +   eredmény: 1 p')), telj(jegyzet('1 − P(0) a „legalább 1” esélye, nem a „legalább 2”-é!'))),
    ] },
    // 13–14
    { kicker: '6. feladat', title: 'Piros golyók, feltétellel', steps: [
      KARTYA('A hatodikban feltétel is van. Egy dobozban 3 piros és 7 kék golyó van. Visszatevéssel húzunk hármat. Az A esemény: pontosan kettő piros. A B esemény: van köztük piros. Mennyi A valószínűsége, feltéve, hogy B bekövetkezett?',
        6, 3, '2022. május · emelt, I. rész, 4. c)', 5, 'Egy dobozban 3 piros és 7 kék golyó van. Egymás után három golyót húzunk úgy, hogy a kihúzott golyót a következő húzás előtt mindig visszatesszük. Az A esemény: a három golyó közül pontosan kettő piros. A B esemény: a kihúzott golyók között van piros.\nHatározza meg a P(A | B) valószínűséget!', TR('u', F6, 'doboz 3 piros és 7 kék golyóval', 400)),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: feltételes valószínűség', steps: [
      S('A feltételes valószínűség: a közös rész valószínűsége osztva a feltétel valószínűségével.', TR('e', F6b, 'a pirosak számának eloszlása: 0,343; 0,441; 0,189; 0,027'), sor('blue', '1', `P(A | B) = ${P('P(A ∩ B)', 'P(B)')}`)),
      S('Ha pontosan két piros van, akkor biztosan van köztük piros. Tehát A és B metszete maga az A.', OTLET('A ⊂ B,   ezért A ∩ B = A')),
      S('A valószínűsége: 3-szor 0,3 négyzete, szorozva 0,7-tel, az 0,189.', SZIN('e', [['o2', 'zold']]), sor('green', '2', `P(A) = ${alatt(3, 2)} · 0,3² · 0,7 = 0,189`)),
      S('B valószínűsége a komplementerrel: 1 mínusz 0,7 a köbön, az 0,657.', SZIN('e', [['o0', 'piros']]), sor('green', '3', 'P(B) = 1 − 0,7³ = 0,657')),
      S('A hányados körülbelül 0,288.', telj(valasz(`${P('0,189', '0,657')} ≈ <b>0,288</b>`))),
      S('A pontozás: 2 pont a számláló, 2 pont a nevező, 1 pont a hányados. A válasz nagyobb, mint a 0,189, mert a feltétel kizárta a három kéket.', telj(pontok('P(A ∩ B): 2 p   +   P(B): 2 p   +   hányados: 1 p'))),
    ] },
    // 15–16
    { kicker: '7. feladat', title: 'Átveszi-e a gyár?', steps: [
      KARTYA('A hetedik minőségellenőrzés. Egy gyár 600 terméket rendelt. Csak akkor veszi át, ha egy visszatevés nélküli, 15 elemű mintában egyetlen hibás sincs. Ha a 600 termék között 6 hibás van, mennyi a valószínűsége, hogy a gyár átveszi a termékeket?',
        7, 2, '2023. május · emelt, II. rész, 7. a)', 3, 'Egy gyár a beszállítójától 600 darab terméket rendelt. A gyár csak akkor veszi át a 600 darabot, ha egy visszatevés nélküli mintavétellel adódó 15 elemű mintában egyetlen hibás termék sincs.\nHa a 600 termék között 6 hibás van, akkor mennyi annak a valószínűsége, hogy a mintavétel után a gyár átveszi a termékeket?'),
    ] },
    { kicker: '7. feladat', title: '7. megoldás: visszatevés nélkül', steps: [
      S('Figyelj a kulcsszóra: visszatevés nélküli! Ez most nem binomiális.', MODELL('visszatevés nélkül ⟶ kombinációk hányadosa')),
      S('Összesen 600 alatt a 15-féle minta van.', OSSZ(alatt(600, 15))),
      S('Az 594 jó termékből kell mind a 15-öt választani.', KEDV(alatt(594, 15))),
      S('Ezek hatalmas, 30 jegyű számok. Ha a számológéped nem bírja, szorozz törteket: 594 per 600, szorozva 593 per 599-cel, és így tovább, 15 tényezőn át.', sor('purple', '↔', `${P(594, 600)} · ${P(593, 599)} · … · ${P(580, 586)}`)),
      S('Mindkét út eredménye körülbelül 0,859.', valasz('≈ <b>0,859</b>')),
      S('Az összes, a kedvező és a hányados 1-1 pont. Binomiálisan 0,860 jönne ki. Közel van, mégis rossz modell!', pontok('összes: 1 p   +   kedvező: 1 p   +   hányados: 1 p')),
    ] },
    // 17–18
    { kicker: '8. feladat', title: 'Hihető-e a reklám?', steps: [
      KARTYA('A nyolcadik ugyanennek a folytatása. Egy cég szerint a termékeinek legfeljebb fél százaléka hibás. Egy visszatevéses, 15 elemű mintában mégis 2 hibás volt. Tegyük fel, hogy pontosan 0,5 százalék a hibás! Igazold, hogy ekkor 1 százaléknál kisebb a valószínűsége, hogy a mintában legalább 2 hibás van!',
        8, 3, '2023. május · emelt, II. rész, 7. b)', 6, 'Egy cég reklámja szerint a termékeik legfeljebb 0,5%-a lehet hibás. A minőséget visszatevéssel előállított 15 elemű minta alapján ellenőrizték, amelyben 2-szer fordult elő hibás termék.\nTegyük fel, hogy a cég termékeinek pontosan 0,5%-a hibás! Igazolja, hogy ekkor 1%-nál kisebb annak a valószínűsége, hogy a cég termékei közül visszatevéssel előállított 15 elemű mintában legalább 2-szer fordul elő hibás termék!'),
    ] },
    { kicker: '8. feladat', title: '8. megoldás: legalább 2 hibás', steps: [
      S('Itt már visszatevéses a minta, tehát binomiális. n egyenlő 15, p pedig 0,005. Vigyázz: fél százalék, nem 0,05!', sor('blue', '1', 'n = 15,   p = 0,5% = 0,005,   1 − p = 0,995')),
      S('A komplementer: 0 vagy 1 hibás. Nulla hibás: 0,995 a tizenötödiken, 0,9276.', sor('green', '2', 'P(0) = 0,995<sup>15</sup> ≈ 0,9276')),
      S('Egy hibás: 15-ször 0,005-ször 0,995 a tizennegyediken, 0,0699.', sor('green', '3', 'P(1) = 15 · 0,005 · 0,995<sup>14</sup> ≈ 0,0699')),
      S('1-ből levonva körülbelül 0,0025 marad, ez negyed százalék. Valóban kisebb 1 százaléknál!', valasz('1 − 0,9276 − 0,0699 = <b>0,0025</b> < 0,01')),
      S('A pontozás: modell 1 pont, komplementer és P nulla 1 pont, P egy 2 pont, különbség 1 pont, összehasonlítás az 1 százalékkal 1 pont.', pontok('p: 1 p + P(0): 1 p + P(1): 2 p + eredmény: 1 p + összevetés: 1 p')),
      S('Mit jelent ez? Ha a reklám igaz lenne, ilyen minta 400-ból csak egyszer fordulna elő. Jó okunk van kételkedni benne. És ilyen kis eredménynél legalább 4 tizedesjeggyel számolj!', MIT('0,0025: 400 mintából egy. A reklám gyanús!')),
    ] },
    // 19
    { kicker: 'Házi kihívás', title: 'Házi kihívás 🏠', steps: [
      S('A házi kihívás! Egy vetőmag 0,85 valószínűséggel csírázik ki. a) Mennyi az esélye, hogy 12 magból legalább 11 kikel? b) Legalább hány magot kell elvetni, hogy legalább 99 százalék eséllyel kikeljen valamelyik? c) 40 magnál mennyi a kikelő magok számának várható értéke és szórása?',
        telj({ t: 'feladat', n: 0, szint: 3, html: 'Egy vetőmag 0,85 valószínűséggel csírázik ki.\na)  Mennyi a valószínűsége, hogy 12 magból legalább 11 kikel?\nb)  Legalább hány magot kell elvetni, hogy legalább 0,99 valószínűséggel legalább egy kikeljen?\nc)  40 magot vetünk. Mennyi a kikelő magok számának várható értéke és szórása?' })),
      S('Az eredményt itt látod, hogy ellenőrizni tudd magad. A megoldást írd le lépésről lépésre!', telj(jegyzet('Eredmény: a) ≈ 0,443     b) 3 mag     c) 34 és ≈ 2,26'))),
      S('Ha még gyakorolnál, oldd meg a 2022. októberi emelt feladatsorból a 3. feladat b részét, és a középszintűből a 17. feladat c részét!', sor('blue', '📚', 'További gyakorlásra: 2022. október, emelt 3. b) és közép 17. c)')),
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Először keresd a kulcsszót: visszatevéssel vagy visszatevés nélkül.', sor('purple', '1', 'a modell neve sokszor ott van a szövegben')),
      S('Írd ki az n, p és k értékét, mielőtt számolsz!', sor('blue', '2', 'n = ?   p = ?   k = ?')),
      S('Legfeljebb és legalább esetén számold meg a tagokat, és a rövidebb utat válaszd!', sor('green', '3', 'legfeljebb 2: három tag;   legalább 2: 1 − két tag')),
      S('Az eredményt hasonlítsd a várható értékhez, n-szer p-hez. Így a legtöbb elírás kiderül.', sor('amber', '4', 'hihető-e? Hasonlítsd n · p-hez!')),
      S('Nyolc hivatalos feladat megvan! Ügyes voltál, a következő videóban találkozunk!', eredmeny('8 feladat, 37 pont – szép munka! 💪')),
    ] },
  ],
};
