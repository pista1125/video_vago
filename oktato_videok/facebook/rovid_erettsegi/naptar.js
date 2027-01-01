// „100 nap, 100 érettségi feladat”: a napi naptár a kész leckék hivatalos, középszintű feladatkártyáiból.
//   node facebook/rovid_erettsegi/naptar.js   -> naptar.md
// Sor: [horog, lecke az erettsegi/ mappában, a kártya forras mezője]. A sorrend szabadon cserélhető, a sorszám és a nap magától igazodik.
const fs = require('fs'), path = require('path');
const E = path.join(__dirname, '..', '..', 'erettsegi'), KEZD = Date.UTC(2027, 0, 24);
const V = [
  ['Egy cipő 30% kedvezménnyel. Ez volt az 1. feladat az érettségin!', '07_arany_szazalek_penzugy/02_szazalekszamitas/feladatmegoldas', '2026. október · I. rész, 1. feladat'],
  ['Számológép nélkül: a 2 hányadik hatványa az 512?', '04_hatvany_gyok_logaritmus/01_hatvanyozas/feladatmegoldas', '2021. május · I. rész, 2. feladat'],
  ['Mennyi a 2¹⁰⁰ kétszerese? Nem 2²⁰⁰!', '04_hatvany_gyok_logaritmus/01_hatvanyozas/tananyag', '2020. október · I. rész, 4. feladat'],
  ['Hatvány hatványa, aztán osztás: két lépés, két pont', '04_hatvany_gyok_logaritmus/01_hatvanyozas/feladatmegoldas', '2026. május · I. rész, 7. feladat'],
  ['Mit jelent az, hogy „a az egyketted-edik hatványon”?', '04_hatvany_gyok_logaritmus/01_hatvanyozas/feladatmegoldas', '2024. május · I. rész, 5. feladat'],
  ['Ha a számot megduplázod, mi lesz a logaritmusával?', '04_hatvany_gyok_logaritmus/03_logaritmus/tananyag', '2024. május · I. rész, 8. feladat'],
  ['Havonta 1%-ot veszít az autód. Mikor ér feleannyit?', '04_hatvany_gyok_logaritmus/03_logaritmus/feladatmegoldas', '2022. május · II. rész, 16. c)'],
  ['40 sportoló, 24 zenész, 67 diák. Ki marad ki?', '01_halmazok_logika/01_halmazmuveletek/feladatmegoldas', '2026. október · I. rész, 5.'],
  ['(3b)² nem 3b²! Ezen megy el a pont', '05_algebrai_kifejezesek/02_nevezetes_azonossagok/feladatmegoldas', '2026. október · I. rész, 6. feladat'],
  ['Két azonosság, három pont', '05_algebrai_kifejezesek/02_nevezetes_azonossagok/feladatmegoldas', '2023. október · I. rész, 8. feladat'],
  ['Két zárójel, egy másodfokú egyenlet, hat pont', '05_algebrai_kifejezesek/02_nevezetes_azonossagok/feladatmegoldas', '2021. május · II. rész, 13. a)'],
  ['Ijesztő tört, pedig egy szorzattá alakítás megoldja', '05_algebrai_kifejezesek/03_algebrai_tortek/feladatmegoldas', '2020. május · II. A rész, 13. a)'],
  ['A 12 és a 20 legkisebb közös többszöröse, gyorsan', '03_szamok_szamelmelet/01_oszthatosag/feladatmegoldas', '2025. május · I. rész, 2. feladat'],
  ['Miért végződik a 24! legalább négy nullára?', '03_szamok_szamelmelet/01_oszthatosag/feladatmegoldas', '2021. október · II. rész, 18. d)'],
  ['30 vevő, 22 fehér és 17 rozskenyér. Ki vett mindkettőt?', '01_halmazok_logika/01_halmazmuveletek/tananyag', '2024. október · I. rész, 3.'],
  ['Nagy számok, egyszerű egyenlet: 4 pont', '06_egyenletek_egyenlotlensegek/01_elsofoku_egyenletek/feladatmegoldas', '2024. május · II. rész, 13. a)'],
  ['Mielőtt megoldóképlet: bontsd ki és rendezd!', '06_egyenletek_egyenlotlensegek/03_masodfoku_egyenlet/feladatmegoldas', '2022. május · II. rész, 13. a)'],
  ['|x − 4| = 1: egy megoldás vagy kettő?', '06_egyenletek_egyenlotlensegek/05_gyokos_abszolut_egyenletek/feladatmegoldas', '2021. május · I. rész, 10. feladat'],
  ['Tizedestörtek az egyenletrendszerben? Tüntesd el őket!', '06_egyenletek_egyenlotlensegek/02_egyenletrendszerek/feladatmegoldas', '2022. május · II. rész, 13. b)'],
  ['Egyenlőtlenség, de csak az egész számok kellenek', '06_egyenletek_egyenlotlensegek/04_masodfoku_egyenlotlenseg/feladatmegoldas', '2023. október · II. rész, 13. d)'],
  ['A terület 2025, a kerület a kérdés', '06_egyenletek_egyenlotlensegek/03_masodfoku_egyenlet/feladatmegoldas', '2025. május · II. rész, 13. b)'],
  ['Minden út Rómába vezet. Hogyan tagadod?', '01_halmazok_logika/03_logika/feladatmegoldas', '2023. május · I. rész, 9.'],
  ['Négyszer annyi pont, együtt 6500. Ne 4-gyel ossz!', '07_arany_szazalek_penzugy/01_aranyossag/feladatmegoldas', '2024. október · I. rész, 9. feladat'],
  ['Befizetsz 150 000 forintot. Mennyi marad belőle?', '07_arany_szazalek_penzugy/02_szazalekszamitas/feladatmegoldas', '2021. május · I. rész, 7. feladat'],
  ['15%-os akció után 10 200 Ft. Mennyi volt eredetileg?', '07_arany_szazalek_penzugy/02_szazalekszamitas/feladatmegoldas', '2021. október · I. rész, 4. feladat'],
  ['25%-kal fel. Hány százalékkal kell lejjebb vinni?', '07_arany_szazalek_penzugy/02_szazalekszamitas/feladatmegoldas', '2020. október · I. rész, 7. feladat'],
  ['A szögek aránya 1 : 2 : 3 : 4. Mekkora a legnagyobb?', '07_arany_szazalek_penzugy/01_aranyossag/feladatmegoldas', '2021. május · I. rész, 4. feladat'],
  ['8 milliárdról 10,35 milliárdra: hány százalék évente?', '07_arany_szazalek_penzugy/03_kamatos_kamat/feladatmegoldas', '2023. május · II. rész, 15. c)'],
  ['Egy hiányzó számjegy, hogy 12-vel osztható legyen', '03_szamok_szamelmelet/01_oszthatosag/tananyag', '2020. október · I. rész, 3. feladat'],
  ['Melyik függvény nem lehet soha negatív?', '08_fuggvenyek/02_alapfuggvenyek/feladatmegoldas', '2023. október · I. rész, 4. feladat'],
  ['Olvasd le a minimumot számolás nélkül!', '08_fuggvenyek/03_fuggvenytranszformaciok/feladatmegoldas', '2021. október · I. rész, 5. feladat'],
  ['√x − 3: hol metszi az x tengelyt?', '08_fuggvenyek/04_fuggvenyjellemzes/feladatmegoldas', '2023. október · I. rész, 11. feladat'],
  ['Egy egyenes darabja: zérushely és értékkészlet', '08_fuggvenyek/04_fuggvenyjellemzes/feladatmegoldas', '2022. május · I. rész, 10. feladat'],
  ['Két pontból a függvény képlete', '08_fuggvenyek/02_alapfuggvenyek/feladatmegoldas', '2024. május · II. rész, 16. b)'],
  ['Hat pont egyetlen másodfokú függvényből', '08_fuggvenyek/04_fuggvenyjellemzes/feladatmegoldas', '2024. október · II. rész, 14. a), b)'],
  ['10 piros golyó, és a piros esélye 2/3. Hány zöld van?', '06_egyenletek_egyenlotlensegek/01_elsofoku_egyenletek/feladatmegoldas', '2023. október · I. rész, 7. feladat'],
  ['Az 1. tag 6, a 7. tag 36. Mennyi a 4.? Fejben is megy!', '09_sorozatok/02_szamtani_sorozat/feladatmegoldas', '2024. október · I. rész, 4. feladat'],
  ['Mértani sorozat: ½, 3, és utána?', '09_sorozatok/03_mertani_sorozat/feladatmegoldas', '2020. május · I. rész, 11. feladat'],
  ['Szorozd −2-vel, adj hozzá 1-et: vigyázz az előjelre!', '09_sorozatok/01_sorozat_fogalma/feladatmegoldas', '2021. október · I. rész, 10. feladat'],
  ['Két tag különbségéből az egész összeg', '09_sorozatok/02_szamtani_sorozat/feladatmegoldas', '2024. május · I. rész, 6. feladat'],
  ['6, aztán 9. Mennyi az első hat tag összege?', '09_sorozatok/03_mertani_sorozat/feladatmegoldas', '2023. május · I. rész, 7. feladat'],
  ['Hány szék van a színházban?', '09_sorozatok/02_szamtani_sorozat/feladatmegoldas', '2022. október · II. rész, 16. c)'],
  ['10 593 szavazat az 55%. Hányan szavaztak?', '07_arany_szazalek_penzugy/02_szazalekszamitas/feladatmegoldas', '2024. május · I. rész, 9. feladat'],
  ['24 és 25: mennyi a harmadik oldal?', '11_sikgeometria/02_haromszogek/feladatmegoldas', '2024. május · I. rész, 2. feladat'],
  ['Hány átlója van egy 13 szögnek?', '11_sikgeometria/03_negyszogek_sokszogek/feladatmegoldas', '2026. október · I. rész, 2. feladat'],
  ['Háromszög, négyszög, ötszög: melyik sokszöget vágtuk szét?', '11_sikgeometria/03_negyszogek_sokszogek/feladatmegoldas', '2021. május · I. rész, 9. feladat'],
  ['Súlyvonal a derékszögű háromszögben: csak Pitagorasz', '11_sikgeometria/02_haromszogek/feladatmegoldas', '2024. október · I. rész, 7. feladat'],
  ['Miért 144 fokos a szabályos tízszög minden szöge?', '11_sikgeometria/03_negyszogek_sokszogek/feladatmegoldas', '2024. május · II. rész, 14. a)'],
  ['Rombusz a téglalapban: egyetlen ismeretlen elég', '11_sikgeometria/02_haromszogek/feladatmegoldas', '2023. május · II. rész, 14. a)'],
  ['π-nap: egy kör a derékszögű háromszög köré', '11_sikgeometria/04_kor/feladatmegoldas', '2020. október · II. rész, 14. c)'],
  ['Szinusz, koszinusz vagy tangens? Így döntsd el!', '12_trigonometria/01_derekszogu_haromszog/feladatmegoldas', '2022. május · I. rész, 5. feladat'],
  ['Milyen magas a torony, ha csak az árnyékát ismered?', '12_trigonometria/01_derekszogu_haromszog/feladatmegoldas', '2026. május · II. rész, 16. c)'],
  ['Két oldal és a közbezárt szög: melyik tétel kell?', '12_trigonometria/03_szinusz_koszinusztetel/feladatmegoldas', '2026. október · I. rész, 7. feladat'],
  ['Egy oldal és két szög: melyik tétel kell?', '12_trigonometria/03_szinusz_koszinusztetel/feladatmegoldas', '2026. május · I. rész, 9. feladat'],
  ['Szög szinusztétellel, és miért számít a „hegyesszögű” szó', '12_trigonometria/03_szinusz_koszinusztetel/feladatmegoldas', '2025. május · I. rész, 5. feladat'],
  ['Rombusz szögei: egyetlen tangens elég', '12_trigonometria/01_derekszogu_haromszog/feladatmegoldas', '2023. május · II. rész, 14. b)'],
  ['10ˣ = 30: melyik gombot nyomd meg?', '04_hatvany_gyok_logaritmus/03_logaritmus/tananyag', '2022. október · I. rész, 7. feladat'],
  ['Két pont távolsága: a mínusz a csapda', '13_koordinatageometria/02_pontok_tavolsag/feladatmegoldas', '2022. május · I. rész, 8. feladat'],
  ['Olvasd le a kör középpontját és sugarát!', '13_koordinatageometria/04_kor_egyenlete/feladatmegoldas', '2023. október · I. rész, 10. feladat'],
  ['Párhuzamos egyenes 20 másodperc alatt', '13_koordinatageometria/03_egyenes_egyenlete/feladatmegoldas', '2025. május · I. rész, 10. feladat'],
  ['Hol metszi egymást a két egyenes?', '13_koordinatageometria/03_egyenes_egyenlete/feladatmegoldas', '2023. május · I. rész, 10. feladat'],
  ['Kör egyenlete a középpontból és egy pontból', '13_koordinatageometria/04_kor_egyenlete/feladatmegoldas', '2021. október · I. rész, 11. feladat'],
  ['Derékszög bizonyítása vektorokkal', '13_koordinatageometria/01_vektorok/feladatmegoldas', '2020. május · II. rész, 16. c)'],
  ['A különbségük 6, az abszolútértékük egyenlő. Melyik két szám?', '03_szamok_szamelmelet/03_valos_szamok/feladatmegoldas', '2026. május · I. rész, 10. feladat'],
  ['Egy doboz felszíne: hat lap, három szorzás', '14_tergeometria/02_hasab_henger/feladatmegoldas', '2020. május · I. rész, 1. feladat'],
  ['Hány csúcsa, lapja és éle van? Ne fejben rajzold!', '14_tergeometria/03_gula_kup/feladatmegoldas', '2024. május · I. rész, 7. feladat'],
  ['Félgömb térfogata: ne felejtsd el a felezést!', '14_tergeometria/04_gomb_osszetett_testek/feladatmegoldas', '2025. május · I. rész, 7. feladat'],
  ['Visszafelé: a térfogatból a sugár', '14_tergeometria/04_gomb_osszetett_testek/feladatmegoldas', '2023. május · I. rész, 11. feladat'],
  ['Kétszer akkora él. Kétszer akkora felszín? Nem!', '14_tergeometria/04_gomb_osszetett_testek/feladatmegoldas', '2020. október · I. rész, 8. feladat'],
  ['3-as és 5-ös focilabda: hány százalék a különbség?', '14_tergeometria/04_gomb_osszetett_testek/feladatmegoldas', '2024. október · II. rész, 17. a)'],
  ['Gondoltam egy számra, és visszakaptam', '06_egyenletek_egyenlotlensegek/01_elsofoku_egyenletek/feladatmegoldas', '2020. október · II. rész, 13. a)'],
  ['Háromjegyű számok különböző páratlan jegyekből', '02_kombinatorika_grafok/02_permutacio_variacio/feladatmegoldas', '2023. május · I. rész, 8. feladat'],
  ['5 kérdés, 4 válasz: 4⁵ vagy 5⁴?', '02_kombinatorika_grafok/02_permutacio_variacio/feladatmegoldas', '2022. május · I. rész, 6. feladat'],
  ['Két 2-es, négy 4-es: hány hatjegyű szám?', '02_kombinatorika_grafok/02_permutacio_variacio/feladatmegoldas', '2020. október · I. rész, 9. feladat'],
  ['5 ember, mindenkinek 3 ismerőse. Lehetséges?', '02_kombinatorika_grafok/04_grafok/tananyag', '2026. október · I. rész, 11. feladat'],
  ['Csak az utolsó két számjegyet nézd!', '02_kombinatorika_grafok/01_osszeszamlalas/feladatmegoldas', '2024. október · I. rész, 8. feladat'],
  ['Ágnes és László egymás után: kösd össze őket!', '02_kombinatorika_grafok/02_permutacio_variacio/feladatmegoldas', '2025. május · II. rész, 18. d)'],
  ['2015 átlója van. Hány oldalú?', '06_egyenletek_egyenlotlensegek/03_masodfoku_egyenlet/feladatmegoldas', '2024. május · II. rész, 14. c)'],
  ['Szórás lépésről lépésre, négy számból', '15_statisztika/02_kozepertekek_szoras/feladatmegoldas', '2020. október · I. rész, 11. feladat'],
  ['Terjedelem, módusz, medián, átlag: négy fogalom, négy pont', '15_statisztika/02_kozepertekek_szoras/feladatmegoldas', '2021. május · I. rész, 6. feladat'],
  ['Dobozdiagram: öt vonal, és mindent tudsz', '15_statisztika/02_kozepertekek_szoras/feladatmegoldas', '2026. május · I. rész, 6.'],
  ['Medián kördiagramból? Igen!', '15_statisztika/02_kozepertekek_szoras/feladatmegoldas', '2020. május · I. rész, 7.'],
  ['Hány százaléka a lányok száma a fiúkénak? Lehet több 100-nál!', '15_statisztika/01_adatok_diagramok/feladatmegoldas', '2022. május · II. rész, 14. a)'],
  ['Mit NEM lehet leolvasni a dobozdiagramról?', '15_statisztika/02_kozepertekek_szoras/feladatmegoldas', '2024. május · II. 15. c)'],
  ['Kevesebb teherautó, több forduló', '07_arany_szazalek_penzugy/01_aranyossag/feladatmegoldas', '2023. október · I. rész, 2. feladat'],
  ['Három érme, mind egyforma: 1/8 vagy 1/4?', '16_valoszinuseg/01_klasszikus_valoszinuseg/feladatmegoldas', '2022. május · I. rész, 12. feladat'],
  ['Két dobás, a szorzat 6. Hány jó eset van?', '16_valoszinuseg/01_klasszikus_valoszinuseg/feladatmegoldas', '2022. október · I. rész, 12. feladat'],
  ['Kék a piros ellen: nem 50%!', '16_valoszinuseg/01_klasszikus_valoszinuseg/feladatmegoldas', '2023. május · I. rész, 12. feladat'],
  ['Két kocka, legalább 4 különbség', '16_valoszinuseg/01_klasszikus_valoszinuseg/feladatmegoldas', '2026. május · I. rész, 12. feladat'],
  ['Két fej, két írás. Ez a fele? Nem!', '16_valoszinuseg/01_klasszikus_valoszinuseg/feladatmegoldas', '2026. október · I. rész, 12. feladat'],
  ['30 sütemény, egyik sem reped meg. Mekkora az esély?', '16_valoszinuseg/02_esemenyek/feladatmegoldas', '2024. május · II. rész, 17. c)'],
  ['Az összegből vissza az első tagig', '09_sorozatok/03_mertani_sorozat/feladatmegoldas', '2023. október · II. rész, 16. c)'],
  ['A metszet és az unió megvan. Mi a B halmaz?', '01_halmazok_logika/01_halmazmuveletek/feladatmegoldas', '2022. május · I. rész, 1.'],
  ['20 óra és 30 óra külön. Együtt mennyi?', '06_egyenletek_egyenlotlensegek/01_elsofoku_egyenletek/feladatmegoldas', '2020. május · II. rész, 18. c)'],
  ['Háromjegyű szám, csupa különböző jegy: mekkora az esély?', '16_valoszinuseg/01_klasszikus_valoszinuseg/feladatmegoldas', '2021. május · I. rész, 12. feladat'],
  ['Kör egyenlete, ha a középpont az x tengelyen van', '13_koordinatageometria/04_kor_egyenlete/feladatmegoldas', '2026. május · I. rész, 8. feladat'],
  ['A függvény értéke 1,25. Mennyi az x?', '06_egyenletek_egyenlotlensegek/06_exponencialis_egyenletek/feladatmegoldas', '2025. május · II. rész, 15. b)'],
  ['„Legfeljebb egy selejtes”: mit kell összeadni?', '16_valoszinuseg/02_esemenyek/feladatmegoldas', '2023. október · II. rész, 18. c)'],
  ['Tonna, liter, kilogramm: a mértékegység a feladat', '03_szamok_szamelmelet/04_normalalak_kerekites/feladatmegoldas', '2023. október · I. rész, 9. feladat'],
  ['Holnap érettségi! Három könnyű pont bemelegítésnek', '01_halmazok_logika/01_halmazmuveletek/feladatmegoldas', '2024. október · I. rész, 1.'],
];
const HETEK = ['Hatvány, gyök, logaritmus', 'Algebrai kifejezések', 'Egyenletek, egyenlőtlenségek', 'Arány, százalék, pénzügyek', 'Függvények', 'Sorozatok', 'Síkgeometria', 'Trigonometria', 'Koordinátageometria', 'Térgeometria', 'Kombinatorika és gráfok', 'Statisztika', 'Valószínűség', 'Hajrá: vegyes ismétlés'];
const HO = ['jan.', 'febr.', 'márc.', 'ápr.', 'máj.'], NAP = ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'];
const ki = console.log; console.log = console.warn = () => {};      // a leckék ábrafájljai írnak a képernyőre
const kartyak = [];      // minden hivatalos középszintű feladatkártya
(function jar(d) { fs.readdirSync(d, { withFileTypes: true }).forEach((e) => { const f = path.join(d, e.name);
  if (e.isDirectory()) { if (!['.build', 'hang', 'feltoltes'].includes(e.name) && !e.name.startsWith('emelt')) jar(f); return; }
  if (e.name !== 'content.js') return;
  const rel = path.relative(E, d).split(path.sep).join('/'), c = require(f);
  const diak = Object.values(c).find((x) => Array.isArray(x) && x.length && x[x.length - 1] && Array.isArray(x[x.length - 1].steps));
  diak.forEach((s, i) => { const volt = new Set(); (function be(o) { if (!o || typeof o !== 'object' || volt.has(o)) return; volt.add(o);
    if (o.t === 'feladat' && /20\d\d/.test(o.forras || '')) kartyak.push({ rel, dia: i + 1, cim: s.title, forras: o.forras, pont: o.pont }); Object.values(o).forEach(be); })(s); });
}); })(E);
const hiv = (k) => `[${k.rel.split('/').slice(0, 2).map((x) => +x.slice(0, 2)).join('.')} ${/feladat/.test(k.rel) ? 'feladatmegoldás' : 'tananyag'}, ${k.dia}. dia](../../erettsegi/${k.rel}/content.js)`;
const rovid = (f) => f.replace(' feladat', '').replace(/ rész,/, '');
const volt = new Set(), L = ['# 100 nap, 100 érettségi feladat: naptár', '', '*Ezt a fájlt a `naptar.js` készíti; kézzel ne írd át.*', '',
  'Mind hivatalos, középszintű feladat; a teljes szöveg és a megoldás a hivatkozott leckében van. A sorszám és a hátralévő napok összege mindig 101. A terv: [07_erettsegi_100.md](../terv/07_erettsegi_100.md).', ''];
const fej = (c) => L.push('', '## ' + c, '', '| # | Nap | Még | Horog | Feladat | Pont | Megoldás |', '|---|---|---|---|---|---|---|');
V.forEach(([horog, rel, forras], n) => {
  const k = kartyak.find((x) => x.rel === rel && x.forras === forras); if (!k) throw new Error('Nincs ilyen kártya: ' + rel + ' | ' + forras);
  const kulcs = forras.replace(/ feladat/, ''); if (volt.has(kulcs)) throw new Error('Kétszer szerepel: ' + forras); volt.add(kulcs);
  const d = new Date(KEZD + n * 864e5); if (n === 0) fej('Nyitás'); else if (n === 99) fej('Az utolsó nap'); else if (n % 7 === 1) fej(`${(n - 1) / 7 + 1}. hét: ${HETEK[(n - 1) / 7]}`);
  L.push(`| ${n + 1} | ${HO[d.getUTCMonth()]} ${d.getUTCDate()}. ${NAP[d.getUTCDay()]} | ${100 - n} nap | ${horog.replace(/\|/g, '\\|')} | ${rovid(forras)} | ${k.pont} | ${hiv(k)} |`);
});
const mar = new Set(), tart = kartyak.filter((k) => { const f = k.forras.replace(/ feladat/, ''); if (volt.has(f) || mar.has(f) || !(parseInt(k.pont, 10) > 0 && parseInt(k.pont, 10) <= 4) || /\+/.test(k.pont)) return false; mar.add(f); return true; });
L.push('', '## Tartalék', '', `Még ${tart.length} hivatalos középszintű feladat, legfeljebb 4 pontosak. Ha egy feladat nem fér bele 2 percbe, innen jön helyette másik.`, '', ...tart.map((k) => `- ${(k.cim || '').replace(/^\d+\. feladat: /, '')} (${rovid(k.forras)}, ${k.pont} pont; ${hiv(k)})`), '');
fs.writeFileSync(path.join(__dirname, 'naptar.md'), L.join('\n'), 'utf8');
ki('videók:', V.length, '· tartalék:', tart.length, '· pont összesen:', V.reduce((s, [, r, f]) => s + (+kartyak.find((x) => x.rel === r && x.forras === f).pont), 0));
