// Érettségi · 3. Számok és számelmélet · 3.4 Normálalak, kerekítés, becslés · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű érettségi feladatok (az emelt tananyagból áthelyezve): 2024. okt. 8. a), 2026. okt. 2. b), 2023. máj. 2. a), 2024. máj. 7. a) – 15 pont,
// a pontozás a javítási-értékelési útmutatókból; mellettük saját, emelt szintű gyakorló feladatok. Párja: ../emelt_tananyag.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const T = (k) => `10<sup>${k}</sup>`;
const GY = 'Gyakorló feladat';
const BECSLES = (html) => sor('cyan', '≈', '<b>Becslés:</b> ' + html);
// egy feladat két dián: az elsőn a kártya és a megállás, a másodikon a megoldás
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
const KARTYA = (say, n, szint, html, eltunik) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, GY, null, html)), telj({ ...SZUNET().show, eltunik })] });

module.exports = {
  id: 'erettsegi_3_4_emelt_normalalak_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 3. Számok és számelmélet',
  lesson: 'Közelítő értékek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Ez a közelítő értékek emelt szintű feladatmegoldó videója: négy igazi emelt érettségi feladat, 15 pontért, és három gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Töltsünk meg egy 2 decis poharat finom homokkal. Mit gondolsz, hány homokszem van benne? Ezer? Egymillió? Egymilliárd?',
      show: [{ t: 'emojik', e: ['🥛', '⏳'], at: 0.2 }, { t: 'iras', text: '2 dl homok = ? szem', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Tippelj most! Ez egy emelt szintű érettségi feladat volt, a videó végén kiszámoljuk.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Lesz normálalak és kerekítés, kerekítési intervallum, összetett mértékegységek, és nagyságrendi becslés.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Normálalak, kerekítés', szo: 'normálalak' }, { html: 'Kerekítési intervallum', szo: 'intervallum' },
        { html: 'Összetett mértékegységek', szo: 'mértékegységek' }, { html: 'Nagyságrendi becslés', szo: 'becslés' }] } },
    { say: 'Számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['🧮', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 3.4', title: 'Közelítő értékek – emelt szintű feladatok', steps: [] },
    // 2–3
    ...ket({ kicker: '1. feladat', title: 'Egy tonna zabmag', steps: [
      { say: 'Ezer darab mag tömege grammban az ezermagtömeg. Egy zabfajtáé 35 gramm. Kb. hány magot tartalmaz egy tonna zabmag? Normálalakban add meg! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(1, 1, '2024. október · emelt, 8. a)', 3, 'Egy növényfaj ezer darab magjának tömegét grammban megadva kapjuk az úgynevezett <b>ezermagtömeget</b>. Egy bizonyos fajta zab ezermagtömege <b>35 gramm</b>. Kb. hány darab magot tartalmaz <b>egy tonna</b> zabmag ebből a fajtából? Válaszát <b>normálalakban</b> adja meg!')), telj(SZUNET().show)] },
      { say: 'Egy tonna ezer kilogramm, az egymillió gramm.', show: sor('indigo', '1', `1 t = 1000 kg = 1 000 000 g = ${T(6)} g`) },
      { say: 'Becslés: 35 gramm kb. ezer mag, egymillió gramm kb. 30 ezerszer ennyi, az 30 millió mag körül lesz.', show: BECSLES(`${T(6)} : 35 ≈ 30 000 csomag · 1000 mag ≈ 3 · ${T(7)}`) },
      { say: 'Pontosan: egymillió osztva 35-tel, szorozva ezerrel, kb. 28,57 millió.', show: sor('indigo', '2', `${tort('1 000 000', '35')} · 1000 ≈ 28,57 millió`) },
      { say: 'Normálalakban: 2,857-szer 10 a hetediken mag.', show: valasz(`≈ <b>2,857 · ${T(7)}</b> mag`) },
      { say: 'Egy pont az átváltásért, egy a számolásért, egy a normálalakért.', show: pontok(`10<sup>6</sup> g: 1 + 28,57 millió: 1 + normálalak: 1`) },
    ] }),
    // 4–5
    ...ket({ kicker: '2. feladat', title: 'A pontozólapok, millióra kerekítve', steps: [
      { say: 'Egy falmászó versenyen 20 utat lehet megmászni. Minden útnál a pontozólap egy sorába egy X kerül: 0, 10 vagy 12 pont. Hányféleképpen tölthető ki egy üres pontozólap, millióra kerekítve? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(2, 1, '2026. október · emelt, 2. b)', 3, 'Egy falmászó versenyen <b>20</b> kiépített utat lehet megmászni. A versenybírók az egyéni pontozólapon minden út sorszáma mellett egy X jellel rögzítik, hogy az adott úton hány pontot szerzett a versenyző: <b>0, 10 vagy 12</b>. (A verseny végére minden sorba egy darab X jel kerül.) Hányféleképpen tölthető ki egy üres pontozólap? Válaszát <b>millióra kerekítve</b> adja meg!')), telj(SZUNET().show)] },
      { say: 'Minden sorban 3 helyre kerülhet az X, és 20 sor van. Ez 3 a huszadikon.', show: sor('indigo', '1', '3 · 3 · … · 3 = 3<sup>20</sup>') },
      { say: 'Becslés: 3 a huszadikon az 9 a tizediken, ez kicsit kevesebb, mint 10 a tizediken. Milliárdos nagyságrend.', show: BECSLES(`3<sup>20</sup> = 9<sup>10</sup> &lt; ${T(10)}   ⟶   néhány milliárd`) },
      { say: 'Pontosan 3 486 784 401. Millióra kerekítve: 3 milliárd 487 millió, vagyis 3487 millió.', show: valasz('3 486 784 401 ≈ <b>3487 millió</b>') },
      { say: 'Figyelj: millióra kerekítve, és nem millióban! A 3,5 milliárd vagy a 3486 millió már nem jó.', show: pontok('3 hely soronként: 1 + 3<sup>20</sup>: 1 + 3487 millió: 1') },
    ] }),
    // 6
    { kicker: '3. feladat', title: 'Egy négyzet kerekített oldallal', steps: [
      KARTYA('Egy négyzet oldalát centiméterre kerekítve 8 centiméternek mérték. Milyen határok között lehet a területe? Ha 64 négyzetcentiméterrel számolunk, legfeljebb mekkora az abszolút és a relatív hiba?', 3, 2,
        'Egy négyzet oldalának hossza <b>centiméterre kerekítve 8 cm</b>.\na) Milyen határok között lehet a négyzet területe?\nb) Ha a területet 64 cm²-nek vesszük, legfeljebb mekkora az abszolút, illetve a relatív hiba?'),
      { say: 'Az oldal kerekítési intervalluma: 7,5-től 8,5-ig, a 7,5 benne van, a 8,5 nincs.',
        show: sor('blue', '1', '7,5 ≤ a &lt; 8,5   (cm)') },
      { say: 'A terület az oldal négyzete, ezért ugyanígy: 7,5 négyzete 56,25, a 8,5 négyzete 72,25.',
        show: valasz('a)   56,25 ≤ T &lt; 72,25   (cm²)') },
      { say: 'Az abszolút hiba: felfelé 72,25 mínusz 64, az 8,25; lefelé 64 mínusz 56,25, az 7,75. A nagyobbik számít: kevesebb, mint 8,25.',
        show: sor('purple', '2', '72,25 − 64 = 8,25      64 − 56,25 = 7,75   ⟶   Δ &lt; 8,25 cm²') },
      { say: 'A relatív hiba: 8,25 osztva 64-gyel, kb. 12,9 százalék. Az oldal relatív hibája csak 6,25 százalék volt: négyzetre emeléskor a relatív hiba kb. megduplázódik!',
        show: valasz(`b)   Δ &lt; 8,25 cm²,   ${tort('8,25', '64')} ≈ <b>12,9%</b>   (az oldalé: 0,5 : 8 = 6,25%)`) },
    ] },
    // 7–8
    ...ket({ kicker: '4. feladat', title: 'Mérföld per gallon', steps: [
      { say: 'Az Egyesült Államokban a fogyasztást mérföld per gallonban adják meg: egy gallonnal hány mérföldet tesz meg az autó. A 2020-as autók átlaga 25,4 mérföld per gallon volt. Mennyi ez liter per 100 kilométerben, egy tizedesjegyre kerekítve? Egy gallon kb. 3,79 liter, egy mérföld kb. 1,61 kilométer. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(4, 2, '2023. május · emelt, 2. a)', 4, 'Az Egyesült Államokban a 2020-ban gyártott autók átlagfogyasztása <b>25,4 mérföld/gallon</b> volt (azaz 1 gallon üzemanyaggal átlagosan 25,4 mérföldet tudunk megtenni). Fejezze ki ezt a fogyasztást <b>liter/100 km</b>-ben! Válaszát <b>1 tizedesjegyre</b> kerekítve adja meg! (1 gallon ≈ 3,79 liter, és 1 mérföld ≈ 1,61 km.)')), telj(SZUNET().show)] },
      { say: 'Figyeld, hogy itt fordított a mennyiség: a mérföld per gallon azt mondja, mennyi utat teszel meg, a liter per 100 kilométer azt, hogy mennyi üzemanyag fogy. Ezért nem elég átváltani, meg is kell fordítani.', show: kiemelt('purple', 'Vigyázz!', 'mérföld/gallon: út egy egységnyi üzemanyaggal   ⟷   liter/100 km: üzemanyag egységnyi útra') },
      { say: 'Egy gallonnal 25,4 mérföldet, vagyis 25,4-szer 1,61, kb. 40,89 kilométert tesz meg.', show: sor('indigo', '1', '25,4 · 1,61 ≈ 40,89 km / gallon') },
      { say: '100 kilométerhez 100 osztva 40,89, kb. 2,45 gallon kell.', show: sor('indigo', '2', '100 : 40,89 ≈ 2,45 gallon') },
      { say: 'Ez 2,45-ször 3,79, kb. 9,29 liter.', show: sor('indigo', '3', '2,45 · 3,79 ≈ 9,29 liter') },
      { say: 'Egy tizedesjegyre: 9,3 liter per 100 kilométer. Reális, egy átlagos autó ennyit fogyaszt.', show: valasz('≈ <b>9,3 liter / 100 km</b>') },
      { say: 'Mind a négy lépés egy-egy pont.', show: pontok('40,89 km: 1 + 2,45 gallon: 1 + 9,29 liter: 1 + 9,3 l/100 km: 1') },
    ] }),
    // 9
    { kicker: '5. feladat', title: 'Hány csepp víz van a Balatonban?', steps: [
      KARTYA('Egy vízcsepp térfogata kb. 0,05 milliliter. A Balaton víztérfogata kb. 1,9 köbkilométer. Kb. hány csepp víz van a Balatonban? Normálalakban add meg!', 5, 2,
        'Egy vízcsepp térfogata kb. <b>0,05 ml</b>. A Balaton víztérfogata kb. <b>1,9 km³</b>. Körülbelül hány csepp víz van a Balatonban? Válaszát <b>normálalakban</b> adja meg!', true),
      { say: 'Egy köbkilométer egy kocka, amelynek az éle 1000 méter. Tehát 1000 a köbön, vagyis 10 a kilencediken köbméter.',
        show: sor('indigo', '1', `1 km³ = (${T(3)} m)³ = ${T(9)} m³   ⟶   1,9 km³ = 1,9 · ${T(9)} m³`) },
      { say: 'Egy köbméter 1000 liter, egy liter 1000 milliliter. Tehát egy köbméter 10 a hatodikon milliliter.',
        show: sor('indigo', '2', `1 m³ = ${T(3)} l = ${T(6)} ml   ⟶   1,9 · ${T(15)} ml`) },
      { say: 'Osztunk 0,05-tel, ez ugyanaz, mint 20-szal szorozni: 38-szor 10 a tizenötödiken.',
        show: [lev(`1,9 · ${T(15)} : 0,05`, `1,9 · ${T(15)} · 20`), lev('', `38 · ${T(15)}`, '38 = 3,8 · 10')] },
      { say: 'Normálalakban 3,8-szer 10 a tizenhatodikon csepp.', show: valasz(`≈ <b>3,8 · ${T(16)}</b> csepp`) },
      { say: 'A tipikus hiba: a köbkilométert úgy váltani, mintha hosszúság lenne, ezerrel szorozva. A köbös egységnél a váltószám is köbre emelkedik!',
        show: jegyzet(`km → m: ${T(3)},   km² → m²: ${T(6)},   km³ → m³: ${T(9)}`) },
    ] },
    // 10–11
    ...ket({ kicker: '6. feladat', title: 'Mennyire pontos a sűrűség?', steps: [
      KARTYA('Egy alumíniumkocka élét tized centiméterre kerekítve 4,0 centiméternek, a tömegét grammra kerekítve 173 grammnak mérték. Mekkora a sűrűsége kilogramm per köbméterben? És milyen határok között lehet a valódi érték?', 6, 3,
        'Egy alumíniumkocka élének hossza <b>tized centiméterre kerekítve 4,0 cm</b>, a tömege <b>grammra kerekítve 173 g</b>.\na) Mekkora a kocka sűrűsége <b>kg/m³</b>-ben a mért adatokkal számolva?\nb) Milyen határok között lehet a sűrűség valódi értéke? (Egész kg/m³-re kerekítve adja meg!)'),
      { say: 'A térfogat 4 a köbön, 64 köbcentiméter. A sűrűség tömeg per térfogat: 173 per 64, kb. 2,703 gramm per köbcentiméter.',
        show: sor('indigo', '1', `V = 4³ = 64 cm³      ρ = ${tort('173 g', '64 cm³')} ≈ 2,703 g/cm³`) },
      { say: 'Átváltás: gramm per köbcentiméterből kilogramm per köbméterbe ezerrel szorzunk. Ez kb. 2703 kilogramm per köbméter.',
        show: valasz('a)   ρ ≈ <b>2703 kg/m³</b>') },
      { say: 'A kerekítési intervallumok: az él 3,95 és 4,05 között, a tömeg 172,5 és 173,5 között.',
        show: sor('blue', '2', '3,95 ≤ a &lt; 4,05 cm      172,5 ≤ m &lt; 173,5 g') },
      { say: 'Hányadosnál a legkisebb értékhez a legkisebb tömeget a legnagyobb térfogattal osztjuk: kb. 2597. A legnagyobbhoz fordítva: kb. 2815.',
        show: sor('purple', '3', `ρ<sub>min</sub> = ${tort('172,5', '4,05³')} ≈ 2,597      ρ<sub>max</sub> = ${tort('173,5', '3,95³')} ≈ 2,815   (g/cm³)`) },
      { say: 'Tehát a valódi sűrűség kb. 2597 és 2815 kilogramm per köbméter között van. A kis élhiba a köbre emelés miatt nagy bizonytalanságot okoz!',
        show: valasz('b)   kb. <b>2597 kg/m³ &lt; ρ &lt; 2815 kg/m³</b>') },
    ] }),
    // 12–13
    ...ket({ kicker: '7. feladat', title: 'A videó eleji fejtörő: homokszemek', steps: [
      { say: 'És most a videó eleji kérdés, ahogy az érettségin szerepelt! A homokszemek 0,1 milliméter sugarú gömbök. A 2 decis pohárban a homok a térfogat 60 százalékát tölti ki. Hány homokszem van a pohárban, millióra kerekítve? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(7, 3, '2024. május · emelt, 7. a)', 5, 'A finom homokban az egyes gömb alakú homokszemek sugarát egységesen <b>0,1 mm</b>-nek tekinthetjük. Egy <b>2 dl</b>-es poharat teletöltünk finom homokkal. A homok (mivel a gömb alakú homokszemek nem töltik ki teljesen a teret) a pohár űrtartalmának <b>60%</b>-át tölti ki. Határozza meg, hány homokszem található a 2 dl-es pohárban! Válaszát <b>millióra kerekítve</b> adja meg!')), telj(SZUNET().show)] },
      { say: 'Egy homokszem térfogata: négyharmad pí r köb, kb. 0,00419 köbmilliméter.', show: sor('indigo', '•', `V<sub>szem</sub> = ${tort('4 · 0,1³ · π', '3')} ≈ 0,00419 mm³`) },
      { say: 'A homok 2 deciliter 60 százaléka, 1,2 deciliter, vagyis 0,12 köbdeciméter.', show: lev('0,6 · 2 dl', '1,2 dl = 0,12 dm³', `1 dm³ = ${T(6)} mm³`) },
      { say: 'Köbmilliméterben? Egy deciméter 100 milliméter, így egy köbdeciméter 10 a hatodikon köbmilliméter. Ez 120 ezer köbmilliméter.', show: [lev('', `0,12 · ${T(6)} mm³`), lev('', '120 000 mm³')] },
      { say: 'Becslés: 120 ezer osztva kb. 0,004-del, az 3-szor 10 a hetediken, vagyis kb. 30 millió.', show: BECSLES(`1,2 · ${T(5)} : (4 · ${T('−3')}) = 3 · ${T(7)}`) },
      { say: '120 ezer osztva 0,00419-cel, kb. 28,64 millió. Millióra kerekítve: kb. 29 millió homokszem! Ha a gépben hagyod a pontos térfogatot, 28,65 millió jön ki, a kerekített válasz ugyanaz.', show: valasz(`${tort('120 000', '0,00419')} ≈ 28 639 618   ⟶   ≈ <b>29 millió</b> homokszem`) },
      { say: 'A térfogatért 1, az átváltásért 2, az osztásért 1, és a jó kerekítésért 1 pont.', show: pontok('V<sub>szem</sub>: 1 + 120 000 mm³: 2 + osztás: 1 + 29 millió: 1 (csak jó kerekítéssel)') },
    ] }),
    // 14
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Számolás előtt becsülj normálalakkal, hogy lásd a nagyságrendet.', show: sor('cyan', '1', 'előtte becsülj normálalakkal') },
      { say: 'Összetett egységnél a számlálót és a nevezőt külön váltsd át. Köbös egységnél a váltószám is köbre emelkedik.', show: sor('blue', '2', 'összetett egység: külön-külön;  km³ → m³: 10<sup>9</sup>') },
      { say: 'Kerekített adatoknál gondolj a kerekítési intervallumra, és szorzásnál, osztásnál az intervallum-módszerre.', show: sor('purple', '3', 'kerekített adat ⟶ intervallum, min és max') },
      { say: 'És a végén pontosan úgy kerekíts, ahogy kérik: millióra, egy tizedesjegyre, normálalakban.', show: sor('green', '4', 'kerekíts <b>úgy, ahogy kérik</b>') },
    ] },
    // 15
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, hét feladat! Jöjjön a házi kihívás: a Nap kb. 1,5-ször 10 a tizenegyediken méterre van a Földtől. A fény sebessége kb. 3-szor 10 a nyolcadikon méter per másodperc. Mennyi idő alatt ér ide a Nap fénye, perc és másodperc alakban?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: `A Nap és a Föld távolsága kb. <b>1,5 · ${T(11)} m</b>, a fény sebessége kb. <b>3 · ${T(8)} m/s</b>. Mennyi idő alatt ér a Nap fénye a Földre? Válaszát percben és másodpercben adja meg!` } },
      { say: 'Segítség: normálalakban oszd el a kettőt, aztán a másodperceket váltsd percre, a hatvanas váltásra figyelve!',
        show: jegyzet(`${tort(`1,5 · ${T(11)}`, `3 · ${T(8)}`)} = ? s   ⟶   ? perc ? s`) },
      { say: 'Ezzel a közelítő értékek emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak a közelítő értékek! 💪') },
    ] },
  ],
};
