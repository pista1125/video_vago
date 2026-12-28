// Érettségi · 16. Valószínűség · 16.2 Események, „legalább egy”, függetlenség · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH): 2020. okt. 16. d), 2023. okt. 18. c), 2024. máj. 17. c); a többi saját gyakorló feladat.
// Párja: ../tananyag, a példáit nem ismétli. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, pontok, V, telj, S, KARTYA, GY, TR, M, SZIN, OSSZ, KEDV, MODELL, P, ELL, OTLET, MIT, KEZD } = require('../../kozos16');
const { venn2 } = require('../abrak162');

const F1 = V.fa({ dx: 190, gyerek: [
  { nev: 'van', p: '0,6', szin: 'green', gyerek: [{ nev: 'van', p: '0,5', szin: 'green', vege: '0,3' }, { nev: 'nincs', p: '0,5', szin: 'red', vege: '0,3' }] },
  { nev: 'nincs', p: '0,4', szin: 'red', gyerek: [{ nev: 'van', p: '0,5', szin: 'green', vege: '0,2' }, { nev: 'nincs', p: '0,5', szin: 'red', vege: '0,2' }] }], r: ['l'] });
const F5 = V.fa({ dx: 190, gyerek: [
  { nev: 'Föld', p: '1/8', szin: 'green' },
  { nev: 'más', p: '7/8', szin: 'red', gyerek: [{ nev: 'Föld', p: '1/7', szin: 'green', vege: '1/8' }, { nev: 'más', p: '6/7', szin: 'red' }] }], r: ['l'] });
const F6 = V.fa({ dx: 190, gyerek: [
  { nev: 'FK', p: '5/8', szin: 'szurke', gyerek: [{ nev: 'FK', p: '4/7', szin: 'szurke' }, { nev: 'FH', p: '3/7', szin: 'amber', vege: '15/56' }] },
  { nev: 'FH', p: '3/8', szin: 'amber', gyerek: [{ nev: 'FK', p: '5/7', szin: 'szurke', vege: '15/56' }, { nev: 'FH', p: '2/7', szin: 'amber' }] }], r: ['l'] });
const NEGY = V.tabla([['', 'vasárnap esik', 'nem esik'], ['szombaton esik', '0,25', '0,25'], ['nem esik', '0,25', '0,25']], { fej: 'mind', szel: [240, 210, 160] });

module.exports = {
  id: 'erettsegi_16_2_esemenyek_feladatmegoldas',
  course: 'Érettségi · 16. Valószínűség',
  lesson: '„Legalább egy”, függetlenség – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most nyolc feladatot oldunk meg, köztük három igazi érettségi feladatot.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Az időjós szerint szombaton 50 százalék az eső esélye, és vasárnap is 50 százalék.', show: [{ t: 'emojik', e: ['🌧️', '🌧️'], at: 0.1 }, { t: 'iras', text: '50% + 50% = 100%?', at: 0.6 }] },
    { say: 'Akkor a hétvégén 100 százalék, hogy esni fog? Gondolkodj rajta, a válasz a videó közepén jön!', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Lesz két könyvesbolt, csokimáz, ami megreped, bolygók egy kalapban, sapkák a sötétben és selejtes párnák.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [{ html: 'Könyvesboltok', szo: 'könyvesbolt' }, { html: 'Repedt csokimáz', szo: 'csokimáz' }, { html: 'Bolygók a kalapban', szo: 'bolygók' }, { html: 'Selejtes párnák', szo: 'párnák' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · 16. Valószínűség · 16.2', title: '„Legalább egy”, függetlenség – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Két könyvesbolt', steps: [
      KARTYA('Az első feladat bemelegítés. Anna egy könyvet keres két könyvesboltban. Az elsőben 0,6, a másodikban 0,5 valószínűséggel kapható, egymástól függetlenül. Mekkora eséllyel kapható mindkettőben, egyikben sem, illetve legalább az egyikben?',
        1, 1, GY, null, 'Anna egy könyvet keres. Az első könyvesboltban 0,6, a másodikban 0,5 valószínűséggel kapható a könyv, egymástól függetlenül. Mekkora a valószínűsége, hogy a könyv\na) mindkét boltban kapható;\nb) egyik boltban sem kapható;\nc) legalább az egyik boltban kapható?'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: fa-diagram', steps: [
      S('Rajzoljunk fát! Az első boltban 0,6 eséllyel van, 0,4 eséllyel nincs. A másodikban fele-fele.', TR('f', F1, 'két bolt fája', 560), MODELL('független lépések   ⟶   szorzás')),
      S('a) Mindkettőben van: 0,6-szor 0,5, az 0,3.', M('f', 'l0_0'), sor('green', 'a', '0,6 · 0,5 = 0,3')),
      S('b) Egyikben sincs: 0,4-szer 0,5, az 0,2.', M('f', 'l1_1'), sor('red', 'b', '0,4 · 0,5 = 0,2')),
      S('c) Legalább az egyikben: egy mínusz 0,2, vagyis 0,8.', sor('purple', 'c', '1 − 0,2 = 0,8')),
      S('Ellenőrzés: a másik három út összege is 0,8. Tipikus hiba: 0,6 meg 0,5, az 1,1. Egynél nagyobb valószínűség nincs!', M('f', 'l0_1+l1_0'), telj(valasz('a) <b>0,3</b>      b) <b>0,2</b>      c) <b>0,8</b>')), telj(jegyzet('0,6 + 0,5 = 1,1? P > 1 nem lehet!'))),
    ] },
    // 4
    { kicker: '2. feladat', title: 'A szorzat páros', steps: [
      KARTYA('A második. Három szabályos dobókockával dobunk, és összeszorozzuk a három számot. Mekkora a valószínűsége, hogy a szorzat páros?',
        2, 1, GY, null, 'Három szabályos dobókockával dobunk egyszerre, és a dobott számokat összeszorozzuk.\nMekkora a valószínűsége, hogy a szorzat páros?', { ...V.TR('k', V.kockasor([3, 6, 5]), 'három kocka: 3, 6, 5'), bal: undefined }),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: rejtett „legalább egy”', steps: [
      S('Mikor páros egy szorzat? Ha van benne legalább egy páros tényező. Ott van a legalább egy, csak elrejtették!', OTLET('páros szorzat   ⟷   legalább egy páros szám')),
      S('Az ellentett: a szorzat páratlan, tehát mindhárom szám páratlan.', MODELL('„legalább egy”   ⟶   1 − P(egyik sem)')),
      S('Egy kockán három páratlan lap van, az esély egy ketted. A három kocka független, ezért egy ketted a harmadikon, egy nyolcad.', sor('red', '1', `mindhárom páratlan:   (${P(1, 2)})<sup>3</sup> = ${P(1, 8)}`)),
      S('A páros szorzat esélye egy mínusz egy nyolcad: hét nyolcad.', valasz(`1 − ${P(1, 8)} = ${P(7, 8)} = <b>0,875</b>`)),
      S('Megszámolva is kijön: 216 esetből 27 a páratlan, 189 a páros. Tipikus hiba: páros vagy páratlan, tehát egy ketted. A két eset nem egyenlő esélyű!', ELL('216 − 27 = 189,   189 : 216 = 0,875'), jegyzet('Két lehetőség nem jelent 50–50%-ot!')),
    ] },
    // 6
    { kicker: '3. feladat', title: 'Megreped a csokimáz', steps: [
      KARTYA('A harmadik érettségi feladat, 2024 májusából. Annak a valószínűsége, hogy egy isleren a csokimáz megreped, 0,03. Szerdán 30 islert készítenek. Mekkora a valószínűsége, hogy egyetlen isleren sem reped meg a máz?',
        3, 2, '2024. május · II. rész, 17. c)', 3, 'Az islereket a készítés utolsó fázisában leöntik csokival. Annak a valószínűsége, hogy egy isleren a csokimáz megreped, 0,03. Az egyik cukrászdában szerdán 30 islert készítenek.\nc) Számítsa ki annak a valószínűségét, hogy ezen a napon egyetlen isleren sem reped meg a csokimáz, és így mindet fel lehet szolgálni!'),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: harmincszor egymás után', steps: [
      S('Egyetlen sem reped meg: tehát mind a 30 ép. Az esélyt egy islerre kell átfordítani.', MODELL('30 független lépés   ⟶   szorzás')),
      S('Egy isler egy mínusz 0,03, vagyis 0,97 valószínűséggel marad ép.', sor('blue', '1', 'egy isler ép:   1 − 0,03 = 0,97')),
      S('Harmincszor szorozzuk össze: 0,97 a harmincadikon, körülbelül 0,401.', valasz('0,97<sup>30</sup> ≈ <b>0,401</b>')),
      S('Meglepő, ugye? Csak 3 százalék a hibaesély, mégis inkább lesz repedt isler, mint nem.', MIT('kis hiba sokszor: 0,599 eséllyel lesz repedt')),
      S('A 0,97 egy pontot ér, a hatvány kettőt. Tipikus hiba: 0,03 a harmincadikon. Az azt jelentené, hogy mindegyik megreped!', pontok('0,97: 1 + 0,97<sup>30</sup> ≈ 0,401: 2'), jegyzet('0,03<sup>30</sup> = mind a 30 megreped')),
    ] },
    // 8
    { kicker: '4. feladat', title: 'Harminc bingógolyó', steps: [
      KARTYA('A negyedik. Egy bingógépben 30 golyó van, 1-től 30-ig számozva. Egyet húzunk. Mekkora eséllyel lesz a szám 4-gyel vagy 6-tal osztható?',
        4, 2, GY, null, 'Egy bingógépben 30 golyó van, 1-től 30-ig számozva. Véletlenszerűen kihúzunk egyet.\nMekkora a valószínűsége, hogy a kihúzott szám 4-gyel vagy 6-tal osztható?'),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: lehet egyszerre?', steps: [
      S('Néggyel osztható hét szám van: 4, 8, 12, és így tovább 28-ig. Hattal osztható öt: 6, 12, 18, 24, 30.', TR('v', venn2({ A: '4-gyel', B: '6-tal', t: { a: '5 db', ab: '2 db', b: '3 db', ki: '20 db' }, r: ['ta', 'tab', 'tb', 'tki'] }), 'néggyel osztható 7, hattal 5, mindkettővel 2', 600), sor('blue', '1', '4-gyel: 7 db,      6-tal: 5 db')),
      S('Lehet egyszerre a kettő? Igen: a 12 és a 24 mindkettővel osztható. Ezeket kétszer számoltuk.', M('v', 'tab'), SZIN('v', [['ab', 'sarga']]), sor('amber', '2', 'mindkettővel: 12 és 24')),
      S('7 meg 5 mínusz 2, az 10 kedvező eset.', M('v', 'ta', 'tb', 'tki'), KEDV('7 + 5 − 2 = 10')),
      S('Tíz harmincad, vagyis egy harmad.', telj(valasz(`${P(10, 30)} = ${P(1, 3)} ≈ <b>0,333</b>`))),
      S('Tipikus hiba: 12 harmincad. A másik: 24-gyel oszthatót keresnek közösnek, mert 4-szer 6 az 24. A közös többszörös a 12!', telj(jegyzet('közös rész: [4; 6] = 12 többszörösei, nem a 24-éi'))),
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: esős hétvége', steps: [
      S('És itt a videó eleji kérdés! 50 százalék szombaton, 50 vasárnap. Akkor a hétvégén biztosan esik?', TR('t', NEGY, 'négy egyenlő esélyű eset: esik vagy nem esik szombaton és vasárnap', 620), sor('blue', '?', '50% + 50% = 100%?')),
      S('Ha a két nap független, négy eset van, mindegyik 0,25 eséllyel.', sor('purple', '1', '0,5 · 0,5 = 0,25')),
      S('Három esetben esik legalább az egyik napon, egy esetben egyszer sem.', SZIN('t', [['h1_1+h1_2+h2_1', 'kek'], ['h2_2', 'sarga']]), sor('green', '2', 'egyik nap sem: 0,25')),
      S('Az esély tehát 75 százalék, nem 100!', telj(valasz('1 − 0,5 · 0,5 = 0,75 = <b>75%</b>   ☔'))),
      S('Az összeadás azért hibás, mert mindkét nap is eshet, és azt az esetet kétszer számolná.', telj(jegyzet('Nem zárják ki egymást ⟶ nem adhatod össze csak úgy!'))),
    ] },
    // 11
    { kicker: '5. feladat', title: 'Bolygók egy kalapban', steps: [
      KARTYA('Az ötödik érettségi feladat, 2020 októberéből, 7 pontért. A nyolc bolygó nevét egy-egy cédulára írjuk, és egy kalapból kétszer húzunk. Visszatevéssel vagy visszatevés nélkül nagyobb a valószínűsége annak, hogy legalább az egyik cédulán a Föld áll?',
        5, 3, '2020. október · II. rész, 16. d)', 7, 'A nyolc bolygó nevét egy-egy cédulára felírjuk, és ezeket beletesszük egy kalapba. Kétszer húzunk a kalapból véletlenszerűen egy-egy cédulát.\nd) Visszatevéses vagy visszatevés nélküli húzás esetén nagyobb a valószínűsége annak, hogy legalább az egyik kihúzott cédulán a Föld neve szerepel?'),
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: visszatevés nélkül', steps: [
      S('Kezdjük a visszatevés nélkülivel! Az elsőre egy nyolcad eséllyel húzod a Földet.', TR('f', F5, 'fa: elsőre Föld 1/8, más 7/8; utána Föld 1/7', 560), sor('green', '1', `elsőre Föld:   ${P(1, 8)}`)),
      S('Ha nem az volt, hét cédula maradt, és a Föld még köztük van. Hét nyolcadszor egy heted, az is egy nyolcad.', M('f', 'l1_0'), sor('purple', '2', `másodikra:   ${P(7, 8)} · ${P(1, 7)} = ${P(1, 8)}`)),
      S('A két út kizárja egymást, tehát összeadjuk: két nyolcad, vagyis 0,25.', valasz(`${P(1, 8)} + ${P(1, 8)} = ${P(2, 8)} = <b>0,25</b>`)),
      S('Összeszámlálva is kijön: 8 alatt a 2, vagyis 28 pár van, és ebből 7-ben van benne a Föld.', telj(ELL('7 : 28 = 0,25'))),
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: visszatevéssel', steps: [
      S('Visszatevéssel a két húzás független. A legalább egy miatt az ellentettel számolunk.', MODELL('„legalább egy”   ⟶   1 − P(egyik sem)')),
      S('Egyik sem Föld: hét nyolcadszor hét nyolcad, az 49 hatvannegyed.', sor('red', '1', `egyik sem Föld:   ${P(7, 8)} · ${P(7, 8)} = ${P(49, 64)}`)),
      S('Tehát a legalább egy Föld esélye 15 hatvannegyed, körülbelül 0,234.', sor('green', '2', `1 − ${P(49, 64)} = ${P(15, 64)} ≈ 0,234`)),
      S('0,25 a nagyobb, tehát visszatevés nélkül nagyobb az esély.', valasz('0,25 > 0,234   ⟶   <b>visszatevés nélkül</b> nagyobb')),
      S('Ez logikus is: ha elsőre nem a Föld jött, és nem teszed vissza a cédulát, kevesebb a rossz cédula. A két valószínűség 3-3 pont, a válasz 1.', pontok('visszatevés nélkül: 3 + visszatevéssel: 3 + válasz: 1'), MIT('ha nem teszed vissza a rosszat, könnyebb jót húzni')),
    ] },
    // 14
    { kicker: '6. feladat', title: 'Sapkák a sötétben', steps: [
      KARTYA('A hatodik. Egy dobozban 5 fekete és 3 fehér sapka van. Sötétben kettőt veszünk ki, visszatevés nélkül. Mekkora eséllyel lesznek különböző színűek?',
        6, 2, GY, null, 'Egy dobozban 5 fekete és 3 fehér, tapintásra egyforma sapka van. A sötétben véletlenszerűen kiveszünk kettőt, visszatevés nélkül.\nMekkora a valószínűsége, hogy különböző színűek?'),
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: két út', steps: [
      S('Nyolc sapka van. FK a fekete, FH a fehér. Elsőre öt nyolcad eséllyel fekete.', TR('f', F6, 'fa: 5 fekete és 3 fehér sapka', 580), sor('blue', '1', '5 fekete (FK) + 3 fehér (FH) = 8')),
      S('Fekete, majd fehér: öt nyolcadszor három heted, az 15 ötvenhatod.', M('f', 'l0_1'), sor('purple', '2', `${P(5, 8)} · ${P(3, 7)} = ${P(15, 56)}`)),
      S('Fehér, majd fekete: három nyolcadszor öt heted. Ez is 15 ötvenhatod!', M('f', 'l1_0'), sor('purple', '3', `${P(3, 8)} · ${P(5, 7)} = ${P(15, 56)}`)),
      S('A két út együtt 30 ötvenhatod, körülbelül 0,536.', telj(valasz(`${P(30, 56)} = ${P(15, 28)} ≈ <b>0,536</b>`))),
      S('Tipikus hiba: csak az egyik utat számolják. A kérdésben nincs sorrend, tehát mindkettő jó!', telj(jegyzet('„Különböző színű”: két sorrend, két út!'))),
    ] },
    // 16
    { kicker: '7. feladat', title: 'Selejtes párnák', steps: [
      KARTYA('A hetedik érettségi feladat, 2023 októberéből, 5 pontért. A gyártás során egy párna 0,03 valószínűséggel selejtes. Mekkora a valószínűsége, hogy 30 párnából legfeljebb egy lesz selejtes?',
        7, 3, '2023. október · II. rész, 18. c)', 5, 'A gyártás során egy párna 0,03 valószínűséggel selejtes lesz.\nc) Határozza meg annak a valószínűségét, hogy 30 legyártott párnából legfeljebb egy lesz selejtes!'),
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: nulla vagy egy', steps: [
      S('Legfeljebb egy: ez nulla vagy egy selejtes. Két eset, kizárják egymást, tehát a végén összeadjuk őket.', OTLET('legfeljebb egy   =   0 vagy 1 selejtes')),
      S('Nulla selejtes: mind a 30 jó. 0,97 a harmincadikon, körülbelül 0,401.', sor('blue', '0', '0,97<sup>30</sup> ≈ 0,401')),
      S('Pontosan egy selejtes. Ha például az első az: 0,03-szor 0,97 a huszonkilencediken. De a selejtes a 30 párna bármelyike lehet, tehát 30-szor ennyi: körülbelül 0,372.', sor('purple', '1', '30 · 0,03 · 0,97<sup>29</sup> ≈ 0,372')),
      S('A kettő összege körülbelül 0,773.', valasz('0,401 + 0,372 ≈ <b>0,773</b>')),
      S('Tipikus hiba: lemarad a 30-as szorzó. Az útmutató külön pontot ad a 0,97-re, a nulla esetre és az összegre, a pontosan egyre kettőt.', pontok('0,97: 1 + nulla: 1 + pontosan egy: 2 + összeg: 1'), jegyzet('Melyik a selejtes? 30-féle lehet!')),
    ] },
    // 18
    { kicker: '8. feladat', title: 'Hány sorsjegyet vegyünk?', steps: [
      KARTYA('A nyolcadik a legnehezebb. Egy kaparós sorsjegy 0,05 valószínűséggel nyer, a többitől függetlenül. Legalább hány sorsjegyet kell venni, hogy 50 százaléknál nagyobb eséllyel legyen köztük nyerő?',
        8, 3, GY, null, 'Egy kaparós sorsjegy 0,05 valószínűséggel nyer, a többitől függetlenül.\nLegalább hány sorsjegyet kell vennünk, hogy 0,5-nél nagyobb valószínűséggel legyen köztük legalább egy nyerő?'),
    ] },
    // 19
    { kicker: '8. feladat', title: '8. megoldás: ismeretlen a kitevőben', steps: [
      S('Megint legalább egy! Az ellentett: n sorsjegy közül egyik sem nyer. Ennek az esélye 0,95 az n-ediken, a legalább egy nyerőé tehát 1 mínusz 0,95 az n-ediken.', sor('blue', '1', 'P(legalább egy nyerő) = 1 − 0,95<sup>n</sup>')),
      S('Ennek kell 0,5-nél nagyobbnak lennie. Mindkét oldalból levonunk 1-et.', lev('1 − 0,95<sup>n</sup>', '0,5', '− 1', { jel: '&gt;' })),
      S('Szorzunk mínusz 1-gyel. Negatív számmal szorzunk, ezért a relációjel megfordul: 0,95 az n-ediken kisebb, mint 0,5.', lev('−0,95<sup>n</sup>', '−0,5', '· (−1),   a jel megfordul', { jel: '&gt;' }), lev('0,95<sup>n</sup>', '0,5', 'lg', { jel: '&lt;' })),
      S('Az ismeretlen a kitevőben van, ezért mindkét oldal logaritmusát vesszük. A lg 0,95 negatív, így az osztásnál a jel megint megfordul: n nagyobb, mint körülbelül 13,5.', lev('n · lg 0,95', 'lg 0,5', ': lg 0,95,   a jel megfordul', { jel: '&lt;' }), lev('n', `${P('lg 0,5', 'lg 0,95')} ≈ 13,5`, null, { jel: '&gt;' })),
      S('Próbálgatással is megy: 0,95 a tizenharmadikon 0,513, a tizennegyediken már csak 0,488.', ELL('0,95<sup>13</sup> ≈ 0,513      0,95<sup>14</sup> ≈ 0,488')),
      S('Tehát legalább 14 sorsjegy kell.', valasz('legalább <b>14 sorsjegy</b>')),
      S('Tipikus hiba: 10-szer 0,05 az 0,5, tehát 10 vagy 11 elég. Tíznél valójában csak 0,401 az esély!', jegyzet('10 · 0,05 = 0,5? Nem! 1 − 0,95<sup>10</sup> ≈ 0,401')),
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'További gyakorlásra', steps: [
      S('Ha többet szeretnél gyakorolni, három régebbi érettségi feladatot ajánlok. Az első 2020 májusából való.', sor('blue', '1', '2020. május · II. rész, 18. d)')),
      S('A második 2021 májusából.', sor('green', '2', '2021. május · II. rész, 16. c)')),
      S('A harmadik 2022 októberéből.', sor('purple', '3', '2022. október · II. rész, 17. c)')),
      S('Ezek több lépésből pontosan valamennyi sikert kérdeznek. 2024 óta ez a típus az emelt szint része, úgyhogy inkább ráadásnak tekintsd!', jegyzet('Binomiális feladatok: 2024 óta csak emelten.')),
    ] },
    // 21
    { kicker: 'Házi kihívás', title: 'Házi kihívás 🏠', steps: [
      S('A házi kihívás! Egy öt kérdéses igaz-hamis tesztet végig tippelsz. Mekkora eséllyel lesz mind az öt jó? Mekkora eséllyel legalább egy? És mekkora eséllyel pontosan egy?',
        telj({ t: 'feladat', n: 0, szint: 3, html: 'Egy öt kérdésből álló igaz–hamis tesztet végig tippelve töltesz ki. Mekkora a valószínűsége, hogy\na)  mind az öt válaszod jó;\nb)  legalább egy válaszod jó;\nc)  pontosan egy válaszod jó?' })),
      S('Segítség: mindegyik kérdésnél egy ketted az esély, és a c) résznél gondolj arra, melyik kérdés lehet az az egy! Az eredményt itt látod, de előbb próbáld meg egyedül!', telj(OTLET('egy kérdésnél az esély 1/2; melyik lehet az az egy?')), telj(jegyzet('Eredmény: a) 1/32;   b) 31/32;   c) 5/32'))),
    ] },
    // 22
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! A legalább egy sokszor el van rejtve, például a páros szorzatban.', sor('blue', '1', '„legalább egy”: 1 − P(egyik sem)')),
      S('Az egyetlen sem azt jelenti, hogy mind jó: hatványozás.', sor('green', '2', 'mind jó: (egy darab jó)<sup>n</sup>')),
      S('A pontosan egynél szorozz annyival, ahány helyen lehet!', sor('purple', '3', 'pontosan egy: n · (egy sorrend esélye)')),
      S('Húzásnál az első kérdés: visszateszed vagy nem?', sor('amber', '4', 'húzás: visszatevéssel vagy anélkül?')),
      S('Ügyes voltál! Ha emelt szintre készülsz, várlak a feltételes valószínűségnél. Szia!', eredmeny('Előbb a modell, aztán a számológép 💪')),
    ] },
  ],
};
