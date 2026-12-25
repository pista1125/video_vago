// Érettségi · 16. Valószínűség · 16.1 Klasszikus valószínűség · EMELT FELADATMEGOLDÁS
// Hivatalos emelt feladatok (39 pont): 2025. máj. 5. b), 2024. máj. 3. b), 2023. okt. 6. b), 2024. okt. 5. c), 2023. máj. 5. c), 2024. okt. 7. a), 2024. máj. 9. b), 2026. okt. 7. d); fejtörő, házi, további gyakorlás.
// Párja: ../emelt_tananyag, a példáit nem ismétli. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak161e.js és ../../valszin.js.
const { sor, jegyzet, eredmeny, valasz, pontok, tort, alatt, V, telj, S, KARTYA, TR, SZ, M, SZIN, OSSZ, KEDV, ELL, OTLET, KEZD } = require('../../kozos16');
const X = require('../abrak161e');

const U1 = V.urna({ golyok: [{ szin: 'blue', db: 13, betu: 'F' }, { szin: 'amber', db: 20, betu: 'L' }], oszlop: 7 });
const K2 = () => V.kockasor([3, 3, 3, 4, 5]);
const T2 = V.kockak({ mezo: null, sor: 'egyik', oszlop: 'másik' });
const F3 = X.teljes({ nevek: ['A', 'B', 'C', 'D', 'E', 'F'] });
const F4 = V.kockak({ mezo: 'szorzat', sor: '1. dobás', oszlop: '2. dobás' });
const PERM = [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]];
const F5 = X.racs({ sorok: 6, oszlopok: 3, cs: 64, bal: 130, oszlopfej: ['1', '2', '3'], sorfej: PERM.map((p) => p.join(' ')), szoveg: (i, j) => j + 1 + PERM[i][j] });
const jo = (i) => { const s = PERM[i].map((x, j) => x + j + 1), m = Math.min(...s); return s.filter((x) => x === m).length === 1; };
const minJ = (i, j) => { const s = PERM[i].map((x, k) => x + k + 1); return s[j] === Math.min(...s); };
const F6 = () => X.racs({ sorok: 3, oszlopok: 12, cs: 50, szoveg: (i, j) => i * 12 + j + 1 });
const F7 = () => X.teljes({ nevek: ['1', '2', '3', '4', '5', '6'] });
const F8 = X.racs({ sorok: 3, oszlopok: 9, cs: 54, bal: 90, sorfej: ['a = 1', 'a = 2', 'a = 3'].map((s) => s.replace('a = ', 'a=')), oszlopfej: [1, 2, 3, 4, 5, 6, 7, 8, 9], m: 28, szoveg: (i, j) => `${i + 1}/${j + 1}` });
const F20 = X.racs({ sorok: 4, oszlopok: 4, cs: 60 });

module.exports = {
  id: 'erettsegi_16_1_emelt_klasszikus_valoszinuseg_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 16. Valószínűség',
  lesson: 'Klasszikus valószínűség – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most nyolc hivatalos emelt szintű érettségi feladatot oldunk meg klasszikus valószínűségre.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Három kockával dobsz. A 9-es összeg hatféleképpen áll össze, és a 10-es is hatféleképpen.', show: [{ t: 'emojik', e: ['🎲', '🎲', '🎲'], at: 0.1 }, { t: 'iras', text: '9 vagy 10?', at: 0.6 }] },
    { say: 'A régi játékosok mégis azt tapasztalták, hogy a 10 gyakrabban jön ki. Igazuk volt? Állítólag Galileit is megkérdezték róla. A válasz a videóban lesz.', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.8 }] },
    { say: 'Lesz sorsolás, kockapóker, csapatok, filmválasztás, szekrények, bajnokság, és a végén egy sorozat határértéke is.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [{ html: 'Sorsolás, kockák', szo: 'sorsolás' }, { html: 'Csapatok, filmválasztás', szo: 'csapatok' }, { html: 'Szekrények, bajnokság', szo: 'szekrények' }, { html: 'Sorozat határértéke', szo: 'sorozat' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 16.1', title: 'Klasszikus valószínűség – emelt szintű feladatok', steps: [] },
    // 2–3
    { kicker: '1. feladat', title: 'Kitűnők a táborban', steps: [
      KARTYA('Az első feladat bemelegítés. Egy iskolában 13 fiú és 20 lány kitűnő tanuló van. A 33 kitűnő közül sorsolással kiválasztanak hármat, akik ingyenes nyári táborozást nyernek. Mennyi a valószínűsége, hogy 1 fiú és 2 lány lesz köztük?',
        1, 1, '2025. május · emelt, II. rész, 5. b)', 4, 'Egy iskolában 13 fiú és 20 lány kitűnő tanuló van. A 33 kitűnő (5,0 átlagú) tanuló közül sorsolással kiválasztanak hármat, akik ingyenes nyári táborozást nyernek.\nHatározza meg annak a valószínűségét, hogy a kisorsolt tanulók között 1 fiú és 2 lány lesz!'),
    ] },
    { kicker: '1. feladat', title: '1. megoldás: válassz külön-külön', steps: [
      S('Hármat sorsolnak, a sorrend nem érdekes. Az összes eset 33 alatt a 3, az 5456.', TR('u', U1, '13 fiú és 20 lány'), OSSZ(`${alatt(33, 3)} = 5456`)),
      S('Kedvező: a 13 fiúból egy, és a 20 lányból kettő. 13-szor 190, az 2470.', KEDV(`${alatt(13, 1)} · ${alatt(20, 2)} = 13 · 190 = 2470`)),
      S('A hányados körülbelül 0,453.', valasz(`${tort(2470, 5456)} ≈ <b>0,453</b>`)),
      S('Sorrenddel is kijön, de akkor a fiú lehet első, második vagy harmadik is. Tipikus hiba: ezt a 3-as szorzót lehagyják, és 0,151-et kapnak.', telj(ELL(`3 · ${tort(13, 33)} · ${tort(20, 32)} · ${tort(19, 31)} ≈ 0,453`)), telj(pontok('kedvező esetek: 2 pont · összes eset: 1 pont · eredmény: 1 pont'))),
    ] },
    // 4–5
    { kicker: '2. feladat', title: 'Kockapóker', steps: [
      KARTYA('A második. A kockapókerben a Full House azt jelenti, hogy három kockán azonos szám van, a másik kettőn pedig szintén azonos, de ettől eltérő. A Royal: mind az öt azonos. Egy játékos 3-3-3-4-5-öt dobott. A 3-asokat lent hagyja, a másik két kockával újra dob. Mennyi a valószínűsége, hogy Full House vagy Royal lesz?',
        2, 1, '2024. május · emelt, I. rész, 3. b)', 3, 'Royal: mind az öt kockán ugyanaz a szám szerepel. Full House: három kockán ugyanaz a szám, a maradék két kockán szintén azonos, de az előzőtől eltérő szám szerepel.\nEgy játékos az első dobásával a 3-3-3-4-5 számokat dobta. A 3-asokat lent hagyja, a másik két kockával pedig másodszor is dob.\nSzámítsa ki annak a valószínűségét, hogy a második dobása után kapott számkombináció Full House vagy Royal lesz!'),
    ] },
    { kicker: '2. feladat', title: '2. megoldás: csak két kocka számít', steps: [
      S('A három hármas már lent van, velük nincs dolgunk. Csak a két újradobott kocka számít: 36 egyenlő esélyű kimenetel.', TR('k', T2, 'a két újradobott kocka 36 kimenetele', 580), OSSZ('6 · 6 = 36')),
      S('Mikor lesz Full House? Ha a két kocka egyforma, de nem hármas. Ez 5 eset.', SZIN('k', V.jelol((a, b) => a === b && a !== 3, 'zold', true)), sor('green', '1', 'Full House: 1-1, 2-2, 4-4, 5-5, 6-6')),
      S('Mikor lesz Royal? Ha mindkettő hármas. Ez 1 eset.', SZIN('k', [['m3_3', 'sarga']]), sor('amber', '2', 'Royal: 3-3')),
      S('Együtt minden dupla jó: 6 a 36-ból, vagyis egyhatod.', valasz(`${tort(6, 36)} = <b>${tort(1, 6)}</b> ≈ 0,167`)),
      S('Még rövidebben: a második kocka eltalálja az elsőt, ennek az esélye egyhatod. Tipikus hiba, hogy mind az öt kockával számolnak, 6 az ötödiken esettel.', telj(jegyzet('Ami már lent van, az nem véletlen!')), telj(pontok('összes eset: 1 pont · kedvező: 1 pont · eredmény: 1 pont'))),
    ] },
    // 6–7
    { kicker: '3. feladat', title: 'Három vegyes csapat', steps: [
      KARTYA('A harmadik. Attila, Boróka, Csaba, Dóra, Emil és Fanni három kétfős csapatot alkot. A feladat a) részében igazolni kellett, hogy erre 15 lehetőség van. Ha a csapatokat véletlenszerűen hozzák létre, mennyi a valószínűsége, hogy mindhárom csapatba egy fiú és egy lány kerül?',
        3, 2, '2023. október · emelt, II. rész, 6. b)', 4, 'Egy hatfős baráti társaság, Attila, Boróka, Csaba, Dóra, Emil és Fanni három csapatot alkot. Mindhárom csapat 2 tagú, és mind a hatan pontosan egy csapatnak lesznek a tagjai. (Erre 15 különböző lehetőség van.)\nHa véletlenszerűen (például sorsolással) hozzák létre a három csapatot, akkor mennyi a valószínűsége annak, hogy mindhárom csapatba egy fiú és egy lány kerül?'),
    ] },
    { kicker: '3. feladat', title: '3. megoldás: Attila választ először', steps: [
      S('Miért 15 az összes eset? Attilának 5-féle társa lehet. A maradék négyből a következőnek 3-féle, az utolsó pár már adott.', TR('g', F3, 'hat ember, a lehetséges párok élekkel'), OSSZ('5 · 3 · 1 = 15')),
      S('A kedvezőknél minden fiú lányt kap. Attila 3 lány közül kap társat, Csaba a maradék 2 közül, Emilnek 1 marad.', M('g', 'k0_1', 'k2_3', 'k4_5'), KEDV('3 · 2 · 1 = 6')),
      S('6 a 15-ből, az 0,4.', valasz(`${tort(6, 15)} = <b>0,4</b>`)),
      S('Lépésenként is ellenőrizheted: Attila társa 3 ötöd eséllyel lány, utána Csabáé 2 harmad eséllyel.', ELL(`${tort(3, 5)} · ${tort(2, 3)} · 1 = ${tort(2, 5)}`)),
      S('Tipikus hiba: a 15-höz 90-et írnak, mert sorszámozzák a csapatokat. Az is jó, de akkor fent is sorszámozni kell: 36 a 90-ből.', telj(jegyzet(`sorszámozott csapatokkal: ${tort(36, 90)} = 0,4`)), telj(pontok('a kedvező esetek gondolata: 1 pont · 6 eset: 2 pont · eredmény: 1 pont'))),
    ] },
    // 8–9
    { kicker: '4. feladat', title: 'Kettővel igen, néggyel nem', steps: [
      KARTYA('A negyedik. Egy szabályos dobókockával kétszer dobunk. Mennyi a valószínűsége, hogy a két szám szorzata 2-vel osztható, de 4-gyel nem?',
        4, 2, '2024. október · emelt, II. rész, 5. c)', 5, 'Egy szabályos dobókockával kétszer dobunk.\nHatározza meg annak a valószínűségét, hogy a két dobott szám szorzata 2-vel osztható lesz, de 4-gyel nem!'),
    ] },
    { kicker: '4. feladat', title: '4. megoldás: pontosan egy kettes', steps: [
      S('A szorzat prímtényezői között pontosan egy darab kettes lehet. Tehát az egyik szám páratlan, a másik páros, de nem a 4-es.', TR('k', F4, 'két dobás szorzattáblázata', 580), OTLET('egyik: 1, 3, 5      másik: 2, 6')),
      S('Ha az első páratlan, 3-szor 2, vagyis 6 eset van.', SZIN('k', V.jelol((a, b) => a % 2 === 1 && (b === 2 || b === 6), 'zold')), sor('blue', '1', '1. páratlan, 2. páros:   3 · 2 = 6')),
      S('Ha a második páratlan, az is 6 eset.', SZIN('k', V.jelol((a, b) => b % 2 === 1 && (a === 2 || a === 6), 'sarga')), sor('purple', '2', '1. páros, 2. páratlan:   2 · 3 = 6')),
      S('Összesen 12 a 36-ból, vagyis egyharmad.', valasz(`${tort(12, 36)} = <b>${tort(1, 3)}</b>`)),
      S('Tipikus hiba: csak az egyik sorrendet számolják meg. Két dobásnál a 2 és 3 más eset, mint a 3 és 2!', telj(jegyzet('(2; 3) ≠ (3; 2), mert a nevezőben 36 rendezett pár van')), telj(pontok('összes eset: 1 pont · a kedvezők típusa: 1 pont · 12 eset: 2 pont · eredmény: 1 pont'))),
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 9 vagy 10?', steps: [
      S('Pont a sorrend a kulcsa a videó eleji kérdésnek is! Három kockával a 9 és a 10 is hatféleképpen áll össze.', sor('blue', '9', '126,   135,   144,   225,   234,   333'), sor('purple', '10', '136,   145,   226,   235,   244,   334')),
      S('De ezek nem egyenlő esélyűek! Három különböző szám 6 sorrendben jöhet ki, két egyforma csak 3-ban, három egyforma egyetlen módon.', OTLET('abc: 6 sorrend      aab: 3 sorrend      aaa: 1 sorrend')),
      S('A 9-nél ez 6 meg 6 meg 3 meg 3 meg 6 meg 1, összesen 25.', sor('blue', '9', '6 + 6 + 3 + 3 + 6 + 1 = 25')),
      S('A 10-nél 6 meg 6 meg 3 meg 6 meg 3 meg 3, összesen 27.', sor('purple', '10', '6 + 6 + 3 + 6 + 3 + 3 = 27')),
      S('Tehát igazuk volt: a 10 egy kicsivel gyakoribb. A különbség 1 százaléknál is kisebb, ezt csak nagyon sok játékkal lehet észrevenni!', valasz(`${tort(25, 216)} ≈ 0,116   &lt;   ${tort(27, 216)} = <b>0,125</b>`)),
    ] },
    // 11–12
    { kicker: '5. feladat', title: 'Filmnézés vagy társasjáték?', steps: [
      KARTYA('Az ötödik. Pali és Lilla három film közül választ. Mindketten kiosztanak 1, 2 és 3 pontot a filmekre, egymástól függetlenül. A legkisebb pontösszegű filmet nézik meg. Ha több ilyen is van, akkor társasjátékoznak. Mennyi a valószínűsége, hogy filmnézés lesz, ha mindketten véletlenszerűen pontoznak?',
        5, 3, '2023. május · emelt, II. rész, 5. c)', 6, 'Pali három film közül az egyiknek 1 pontot, egy másiknak 2 pontot, a harmadiknak 3 pontot ad, majd (Palitól függetlenül) ugyanezt teszi Lilla is. A két pontszámot mindegyik filmnél összeadják, majd a legkisebb pontösszegű filmet nézik meg. Ha több ilyen film is van, akkor filmnézés helyett társasjátékoznak.\nHa Pali és Lilla is véletlenszerűen osztja ki a pontszámokat a filmek között, akkor mennyi a valószínűsége annak, hogy filmnézés lesz a pontozás eredménye?'),
    ] },
    { kicker: '5. feladat', title: '5. megoldás: Palit rögzíthetjük', steps: [
      S('Összesen 6-szor 6, vagyis 36 eset van. De mindegy, Pali melyik filmnek mennyit ad: nevezzük a filmeket az ő pontjai szerint 1-esnek, 2-esnek, 3-asnak!', TR('p', F5, 'Lilla hat lehetséges pontozása és a pontösszegek'), OTLET('Pali pontjai legyenek: 1, 2, 3')),
      S('Így csak Lilla 6 pontozását kell végignézni. A sorok elején az ő pontjai, a rácsban az összegek állnak.', OSSZ('Lilla 3! = 6 pontozása')),
      S('Négy sorban egyetlen legkisebb összeg van. Ilyenkor filmet néznek.', SZIN('p', X.RM((i, j) => jo(i) && minJ(i, j), 'zold', 6, 3)), KEDV('4 sor, ahol egyetlen legkisebb van')),
      S('A másik kettőben holtverseny van: 3, 3, 6, illetve 4, 4, 4.', SZIN('p', X.RM((i, j) => !jo(i) && minJ(i, j), 'piros', 6, 3)), sor('red', '✗', 'holtverseny: 3, 3, 6   és   4, 4, 4')),
      S('Az esély 4 a 6-ból, vagyis kétharmad. A rögzítést indokold is: Pali minden pontozásához ugyanennyi jó eset tartozik!', telj(valasz(`${tort(4, 6)} = <b>${tort(2, 3)}</b>      (rögzítés nélkül: ${tort(24, 36)})`)), telj(pontok('rögzítés: 1 pont · az esetek vizsgálata: 4 pont · eredmény: 1 pont'))),
    ] },
    // 13–14
    { kicker: '6. feladat', title: 'Üres szekrények', steps: [
      KARTYA('A hatodik. Egy osztályteremben három sorban 12-12, összesen 36 szekrény van. A 33 diák sorsolással kap egy-egy szekrényt, így három üresen marad. Az A esemény: a három üres szekrény egy sorban van. A B esemény: három különböző sorban. Melyiknek nagyobb a valószínűsége?',
        6, 3, '2024. október · emelt, II. rész, 7. a)', 6, 'Az osztályteremben három sorban 12-12, összesen 36 szekrény található. Az osztályba 33-an járnak. Minden diák – sorsolás útján – egy-egy szekrényt kap, három szekrény így üresen marad.\nLegyen az A esemény az, hogy a három üresen maradó szekrény egy sorban található, a B esemény pedig az, hogy a három üresen maradó szekrény három különböző sorban található. Melyik eseménynek nagyobb a valószínűsége?'),
    ] },
    { kicker: '6. feladat', title: '6. megoldás: az üreseket sorsoljuk', steps: [
      S('A 33 diák helyett nézd a három üres szekrényt! Bármelyik három szekrény ugyanakkora eséllyel marad üresen: 36 alatt a 3, az 7140 eset.', SZ('s', F6(), 'a 36 szekrény három sorban'), OSSZ(`${alatt(36, 3)} = 7140`)),
      S('A: kiválasztjuk a sort, 3-féleképpen, és azon belül három szekrényt. 3-szor 220, az 660.', SZIN('s', [['m0_1+m0_5+m0_9', 'sarga']]), sor('amber', 'A', `3 · ${alatt(12, 3)} = 3 · 220 = 660   ⟶   ${tort(660, 7140)} ≈ 0,092`)),
      S('B: mindhárom sorból egyet választunk. 12-szer 12-szer 12, az 1728.', SZIN('s', [['m0_1+m0_5+m0_9', 'feher'], ['m0_3+m1_7+m2_10', 'zold']]), sor('green', 'B', `12<sup>3</sup> = 1728   ⟶   ${tort(1728, 7140)} ≈ 0,242`)),
      S('Tehát B valószínűsége a nagyobb.', valasz('a <b>B</b> eseménynek nagyobb a valószínűsége')),
      S('Vedd észre: ugyanaz a nevező, így elég a 660-at és az 1728-at összehasonlítani! Tipikus hiba: azt hiszik, B az A ellentettje. A maradék 4752 esetben két szekrény van egy sorban, a harmadik máshol.', jegyzet('7140 − 660 − 1728 = 4752:  2 + 1 elosztás. B nem az A ellentettje!')),
    ] },
    // 15–16
    { kicker: '7. feladat', title: 'Doppingellenőrzés', steps: [
      KARTYA('A hetedik. Egy bajnokságban hat csapat körmérkőzést játszik, mindenki mindenkivel egyszer. A mérkőzések közül kisorsolnak hármat, ezeken doppingellenőrzést tartanak. Mennyi a valószínűsége, hogy lesz olyan csapat, amelyik mindhárom kisorsolt mérkőzésen szerepel?',
        7, 3, '2024. május · emelt, II. rész, 9. b)', 5, 'Egy kispályás labdarúgó-bajnokságban hat csapat körmérkőzést játszik egymással: mindegyik csapat játszik mindegyik másikkal egy-egy mérkőzést. A bajnokság megkezdése előtt a szervezők a mérkőzések közül kisorsolnak hármat, és ezeken a mérkőzéseken doppingellenőrzést tartanak.\nHatározza meg annak a valószínűségét, hogy lesz olyan csapat, amelyik mindhárom kisorsolt mérkőzésen szerepel!'),
    ] },
    { kicker: '7. feladat', title: '7. megoldás: három él egy pontból', steps: [
      S('Rajzolj gráfot! A csapatok a pontok, a mérkőzések az élek: 6 alatt a 2, vagyis 15 él.', TR('g', F7(), 'hatpontú teljes gráf'), sor('blue', '1', `mérkőzések: ${alatt(6, 2)} = 15`)),
      S('Ebből sorsolnak hármat: 15 alatt a 3, az 455 eset.', OSSZ(`${alatt(15, 3)} = 455`)),
      S('Kedvező, ha a három él egy közös pontból indul. A pont 6-féle lehet, és az 5 éléből 3-at 10-féleképpen választhatunk: 60.', M('g', 'k0_1', 'k0_2', 'k0_4'), KEDV(`6 · ${alatt(5, 3)} = 6 · 10 = 60`)),
      S('60 a 455-ből, az körülbelül 0,132.', valasz(`${tort(60, 455)} = ${tort(12, 91)} ≈ <b>0,132</b>`)),
      S('Számoltunk-e valamit kétszer? Nem: két csapatnak csak egyetlen közös mérkőzése van, ezért nem szerepelhet két csapat is mindhárom meccsen. Ezt mindig ellenőrizd, mielőtt 6-tal szorzol!', telj(ELL('két csapat közös mérkőzése csak 1, nincs átfedés')), telj(pontok('15 meccs: 1 pont · 455: 1 pont · 60: 2 pont · eredmény: 1 pont'))),
    ] },
    // 17–18
    { kicker: '8. feladat', title: 'Véletlen sorozat határértéke', steps: [
      KARTYA('A nyolcadik. Az e n sorozat: a n plusz b, osztva c n plusz d-vel. Az a, b, c, d paramétereket az egyjegyű pozitív egészek közül véletlenszerűen választjuk. Mennyi a valószínűsége, hogy a sorozat határértéke kisebb, mint 0,35?',
        8, 3, '2026. október · emelt, II. rész, 7. d)', 6, `Az e<sub>n</sub> = ${tort('an + b', 'cn + d')} sorozatban az a, b, c és d paramétereket az egyjegyű pozitív egész számok közül véletlenszerűen választjuk. (A sorozat határértéke ekkor ${tort('a', 'c')}.)\nHatározza meg annak a valószínűségét, hogy az e<sub>n</sub> sorozat határértéke kisebb, mint 0,35!`),
    ] },
    { kicker: '8. feladat', title: '8. megoldás: csak a és c számít', steps: [
      S('A határérték a per c. A b és a d nem számít, tehát elég az a és a c választását nézni: 9-szer 9, vagyis 81 egyenlő esélyű pár.', TR('r', F8, 'az a/c törtek a = 1, 2, 3 esetén', 640), OSSZ('9 · 9 = 81   (a; c) pár')),
      S('Mikor lesz a per c kisebb, mint 0,35? Ha a egyenlő 1: c legalább 3, mert egyharmad még jó. Ez 7 eset.', SZIN('r', X.RM((i, j) => i === 0 && 1 / (j + 1) < 0.35, 'zold', 3, 9, true)), sor('blue', '1', `a = 1:   c ≥ 3,   7 eset`)),
      S('Ha a egyenlő 2: c legalább 6, ez 4 eset. Ha a egyenlő 3: csak a c egyenlő 9 jó.', SZIN('r', X.RM((i, j) => i > 0 && (i + 1) / (j + 1) < 0.35, 'zold', 3, 9, true)), sor('purple', '2', 'a = 2:   c ≥ 6,   4 eset      a = 3:   c = 9,   1 eset')),
      S('Ha a legalább 4, akkor a hányados legalább 4 kilenced, az már túl nagy. Összesen 12 kedvező pár van.', KEDV(`7 + 4 + 1 = 12      (a ≥ 4:   ${tort(4, 9)} > 0,35)`)),
      S('12 a 81-ből, az 4 huszonheted, körülbelül 0,148. Figyelj: az 1/3 és a 2/6 ugyanaz a szám, de két külön kimenetel!', telj(valasz(`${tort(12, 81)} = ${tort(4, 27)} ≈ <b>0,148</b>`)), telj(pontok('csak a és c számít: 1 pont · 81 eset: 1 pont · kedvezők: 3 pont · eredmény: 1 pont'))),
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'További gyakorlásra', steps: [
      S('Ha még gyakorolnál, itt van négy hivatalos részfeladat, az eredményükkel együtt. Az első lottós, 2020 májusából: ott az ellentett eseményt érdemes nézni.', sor('blue', '🎟️', `2020. máj. 6. b), 6 pont:   ${tort(171, 3741)} ≈ 0,046`)),
      S('2022 májusából egy kockás játék: ki dobja a legnagyobb olyan számot, amit más nem?', sor('purple', '🎲', `2022. máj. 8. c), 6 pont:   ${tort(77, 216)} ≈ 0,356`)),
      S('2025 májusából egy színezett gráf egyszínű háromszögei.', sor('green', '🔺', `2025. máj. 8. b), 5 pont:   ${tort(6, 20)} = 0,3`)),
      S('És 2026 májusából a balkezes tollaslabdázók.', sor('amber', '🏸', `2026. máj. 6. d), 6 pont:   ≈ 0,040 > ${tort(1, 30)}, tehát nem igaz`)),
    ] },
    // 20
    { kicker: 'Házi kihívás', title: 'Házi kihívás 🏠', steps: [
      S('A házi kihívás! Egy 4-szer 4-es tábla 16 mezőjéből véletlenszerűen kiválasztunk négyet. Mekkora a valószínűsége, hogy a) mind a négy egy sorban van, b) minden sorban pontosan egy van, c) minden sorban és minden oszlopban pontosan egy van?',
        TR('r', F20, '4×4-es tábla'), { t: 'feladat', n: 0, szint: 3, html: 'Egy 4 × 4-es tábla 16 mezőjéből véletlenszerűen kiválasztunk négyet. Mekkora a valószínűsége, hogy\na)  mind a négy egy sorban van;\nb)  minden sorban pontosan egy van;\nc)  minden sorban és minden oszlopban pontosan egy van?' }),
      S('Az eredményt itt látod, hogy ellenőrizni tudd magad. A megoldást írd le lépésről lépésre!', telj(jegyzet('Eredmény:   a) 4/1820 ≈ 0,002      b) 256/1820 ≈ 0,141      c) 24/1820 ≈ 0,013'))),
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Először keresd meg, mi az, ami tényleg véletlen! A lent hagyott kocka vagy a b és a d paraméter nem számít.', sor('blue', '1', 'mi számít tényleg? A többit hagyd el!')),
      S('Fordítsd meg a nézőpontot, ha úgy egyszerűbb: diákok helyett üres szekrények.', sor('purple', '2', 'válts nézőpontot: diákok ⟶ üres szekrények')),
      S('Kockáknál a sorrend mindig számít.', sor('green', '3', 'kocka: rendezett kimenetelek')),
      S('Mielőtt szorzol, ellenőrizd, hogy nem számolsz-e valamit kétszer!', sor('amber', '4', 'van átfedés? Akkor szita kell!')),
      S('Nyolc feladat, 39 pont! Ügyes voltál. A következő témában az események függetlensége és a feltételes valószínűség jön. Szia!', eredmeny('Mi egy kimenetel? Ezzel kezdd! 💪')),
    ] },
  ],
};
