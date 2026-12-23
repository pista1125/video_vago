// Érettségi · Emelt szint · 9. Sorozatok · 9.2 Számtani sorozat · EMELT SZINTŰ FELADATMEGOLDÁS
// Hét hivatalos (OH) emelt szintű feladat (2026. máj. 5. a), 2020. máj. 1. a), 2023. máj. 4. a), 2024. máj. 6. a), 2022. máj. 2. a),
// 2021. okt. 5. c), 2026. okt. 8. b); összesen 39 pont), a pontozás a javítási-értékelési útmutatókból; házi kihívás.
// Már más videóban szerepel, ezért csak visszautalás: 2026. máj. 5. b) (6.5 E FM). A vegyes 2026. okt. 8. a) a 9.4-nek maradt.
// Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const a = (i) => `a<sub>${i}</sub>`;
const c = (i) => `c<sub>${i}</sub>`;
const Sn = (i) => `S<sub>${i}</sub>`;
const N = (x) => `${x}<sup>2</sup>`;
const GY = (x) => `√${x}`;
const KARTYA = (say, n, szint, forras, pont, html) => ({ say, pause: 5, show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

module.exports = {
  id: 'erettsegi_9_2_emelt_szamtani_sorozat_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 9. Sorozatok',
  lesson: 'Számtani sorozat – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban a számtani sorozat emelt szintű eszközeit nézted meg. Most hét emelt szintű érettségi feladaton gyakorolunk, ez 39 pont.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Felírható-e a 2026 néhány, legalább kettő, egymást követő pozitív egész szám összegeként? Ha igen, hogyan?',
      show: [{ t: 'iras', text: '2026 = k + (k + 1) + … ?', at: 0.25 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A végén megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.4 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.6 }] },
    { say: 'Lesz szórás, egyenletrendszer, összegből a tag, másodfokú egyenlet az n-re, és egy szabályos háromszög.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Szórás, egyenletrendszer', szo: 'szórás' }, { html: 'Összegből az adatok', szo: 'összegből' },
        { html: 'Egyenlet az n-re', szo: 'n-re' }, { html: 'Szabályos háromszög', szo: 'háromszög' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 9.2', title: 'Számtani sorozat – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Három szomszédos tag szórása', steps: [
      KARTYA('Az első feladat 2026 májusából. Egy számtani sorozat differenciája 6. Igazold, hogy a sorozat bármely három egymást követő tagjának a szórása 2 gyök 6! Állítsd meg a videót, és próbáld meg!',
        1, 1, '2026. május · emelt, II. rész, 5. a)', 3, `Egy számtani sorozat differenciája 6.\nIgazolja, hogy ekkor a sorozat bármely három egymást követő tagjának a szórása 2${GY(6)}.`),
      { say: 'A trükk: a középső tagot jelöld a-val! Akkor a három tag a mínusz 6, a, a plusz 6. Az átlaguk éppen a.', show: sor('blue', '1', `a − 6,   a,   a + 6:   átlag = ${tort('(a − 6) + a + (a + 6)', '3')} = a`) },
      { say: 'A szórás az átlagtól való eltérések négyzetének átlagából vont gyök. Az eltérések mínusz 6, 0 és 6.', show: sor('purple', '2', `szórás = √${tort(`${N('(−6)')} + ${N('0')} + ${N('6')}`, '3')} = √${tort('72', '3')} = √24 = 2${GY(6)}`) },
      { say: 'Az a kiesett, tehát bármely három szomszédos tagra 2 gyök 6 jön ki.', show: valasz(`szórás = <b>2${GY(6)}</b>, a-tól függetlenül ■`) },
      { say: 'Ez 3 pont. Ha valaki csak egy konkrét sorozatra, például 0, 6, 12-re számolja ki, az csak 1 pont: az nem bizonyítás! Ugyanennek a feladatnak a b) részét a 6.5-ös emelt videóban már megoldottuk.',
        show: [pontok('a − 6, a, a + 6 és az átlag a: 1 + a szórás képlete: 1 + 2√6: 1'), jegyzet('Konkrét példa ≠ bizonyítás: azért csak 1 pont jár!')] },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Két összegből a sorozat', steps: [
      KARTYA('A második feladat 2020 májusából. Egy számtani sorozat első és harmadik tagjának összege 26, a második és negyedik tagjának összege 130. Add meg a sorozat ötödik tagját! Állítsd meg a videót, és próbáld meg!',
        2, 1, '2020. május · emelt, I. rész, 1. a)', 5, `Az {${a('n')}} számtani sorozat első és harmadik tagjának összege 26, a második és negyedik tagjának összege pedig 130.\nAdja meg a sorozat ötödik tagját!`),
      { say: 'A gyors út a számtani közép: a második tag az első és a harmadik átlaga, 26 per 2, az 13. A harmadik tag a második és a negyedik átlaga, 65.', show: sor('blue', '1', `${a(2)} = ${tort(`${a(1)} + ${a(3)}`, '2')} = 13,      ${a(3)} = ${tort(`${a(2)} + ${a(4)}`, '2')} = 65`) },
      { say: 'A differencia 65 mínusz 13, az 52. Az ötödik tag a harmadiktól két lépés: 65 plusz 104, az 169.', show: sor('purple', '2', `d = 65 − 13 = 52,      ${a(5)} = ${a(3)} + 2d = 65 + 104 = 169`) },
    ] },
    // 4
    { kicker: '2. feladat', title: '2. megoldás: ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrzés: az első tag 13 mínusz 52, az mínusz 39. A tagok mínusz 39, 13, 65, 117, 169. Mínusz 39 plusz 65 az 26, 13 plusz 117 az 130.', show: [sor('green', '✓', 'Ellenőrzés: −39, 13, 65, 117, 169:   −39 + 65 = 26 ✓   13 + 117 = 130 ✓'), valasz(`${a(5)} = <b>169</b>`)] },
      { say: 'Ez 5 pont. Az útmutató első megoldása egyenletrendszerrel megy: 2a 1 plusz 2d egyenlő 26, és 2a 1 plusz 4d egyenlő 130. Kivonva 2d egyenlő 104. A feladat b) része ugyanez mértani sorozattal: az a 9.3-as altémához tartozik.',
        show: pontok(`egyenletrendszerrel: tagok ${a(1)}-gyel és d-vel: 1 + két egyenlet: 1 + d = 52: 1 + ${a(1)} = −39: 1 + ${a(5)} = 169: 1`) },
    ] },
    // 5
    { kicker: '3. feladat', title: 'A huszadik tag és az összeg', steps: [
      KARTYA('A harmadik feladat 2023 májusából. Egy számtani sorozat 20. tagja 108, az első 20 tag összege 1115. Számítsd ki a sorozat első tagját és differenciáját! Állítsd meg a videót, és próbáld meg!',
        3, 1, '2023. május · emelt, I. rész, 4. a)', 5, 'Egy számtani sorozat 20. tagja 108. A sorozat első 20 tagjának összege 1115.\nSzámítsa ki a sorozat első tagját és differenciáját!'),
      { say: 'Az utolsó tag megvan, ezért az első összegképlet kell: a 1 plusz 108, osztva 2-vel, szorozva 20-szal, egyenlő 1115.', show: sor('blue', '1', `${tort(`${a(1)} + 108`, '2')} · 20 = 1115   ⟶   ${a(1)} + 108 = 111,5   ⟶   ${a(1)} = 3,5`) },
      { say: 'A differencia: a 20. tagig 19 lépés. 108 mínusz 3,5, az 104,5, osztva 19-cel: 5,5.', show: sor('purple', '2', `d = ${tort('108 − 3,5', '19')} = ${tort('104,5', '19')} = 5,5`) },
      { say: 'Ellenőrzés: 3,5 plusz 19-szer 5,5, az 3,5 plusz 104,5, éppen 108.', show: [sor('green', '✓', `Ellenőrzés: ${a(20)} = 3,5 + 19 · 5,5 = 108 ✓`), valasz(`${a(1)} = <b>3,5</b>,   d = <b>5,5</b>`)] },
      { say: 'Ez 5 pont az összeg egyenletéért, az első tagért és a differenciáért. Emelt szinten is a képletválasztás a kulcs: amelyikben csak egy ismeretlen van.', show: pontok(`5 pont: az összeg egyenlete, ${a(1)} = 3,5, a d képlete és d = 5,5`) },
    ] },
    // 6
    { kicker: '4. feladat', title: 'Felülések két héten át', steps: [
      KARTYA('A negyedik feladat 2024 májusából. Domi két héten át felüléseket végzett, a második naptól minden reggel 5-tel többet, mint előző nap. A két hét alatt összesen 1001 felülést végzett. Hányat végzett az első és hányat az utolsó napon? Állítsd meg a videót, és próbáld meg!',
        4, 2, '2024. május · emelt, II. rész, 6. a)', 5, 'Domi két héten keresztül felüléseket végzett reggeli tornaként. A második naptól kezdve minden reggel 5-tel több felülést végzett, mint az előző napon. A két hét alatt összesen 1001 felülést végzett.\nHány felülést végzett Domi a legelső napon, és hányat a legutolsón?'),
      { say: 'Két hét 14 nap. A napi felülések számtani sorozatot alkotnak: d egyenlő 5, n egyenlő 14, az összeg 1001.', show: sor('blue', '1', `d = 5,   n = 14,   ${Sn(14)} = 1001`) },
      { say: 'A második alakkal: 2a 1 plusz 13-szor 5, osztva 2-vel, szorozva 14-gyel. Ez 7-szer 2a 1 plusz 65, egyenlő 1001. Osztva 7-tel: 2a 1 plusz 65 egyenlő 143.', show: sor('blue', '2', `${tort(`2${a(1)} + 13 · 5`, '2')} · 14 = 1001   ⟶   2${a(1)} + 65 = 143   ⟶   ${a(1)} = 39`) },
      { say: 'Az utolsó nap: 39 plusz 13-szor 5, az 104.', show: sor('purple', '3', `${a(14)} = 39 + 13 · 5 = 104`) },
    ] },
    // 7
    { kicker: '4. feladat', title: '4. megoldás: ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrzés: 39 plusz 104 az 143, a fele 71,5, szorozva 14-gyel: 1001.', show: [sor('green', '✓', `Ellenőrzés: ${tort('39 + 104', '2')} · 14 = 1001 ✓`), valasz('az első napon <b>39</b>, az utolsón <b>104</b> felülés')] },
      { say: 'Ez 5 pont. A tipikus hiba: két hét helyett 15 nappal, vagy 14 lépéssel számolnak. 14 nap, 13 lépés!', show: [pontok('számtani sorozat, d = 5, S₁₄ = 1001: 1 + egyenlet: 1 + átalakítás: 1 + 39: 1 + 104: 1'), jegyzet('14 nap ⟶ 13 lépés: a₁₄ = a₁ + 13d')] },
    ] },
    // 8
    { kicker: '5. feladat', title: 'Hány tag összege 4900?', steps: [
      KARTYA('Az ötödik feladat 2022 májusából. Egy számtani sorozat első tagja 5, differenciája 3, az első n tag összege 4900. Határozd meg n értékét! Állítsd meg a videót, és próbáld meg!',
        5, 2, '2022. május · emelt, I. rész, 2. a)', 5, 'Egy számtani sorozat első tagja 5, differenciája 3, az első n tag összege pedig 4900.\nHatározza meg n értékét!'),
      { say: 'Az n az ismeretlen, ezért a második alak kell: 10 plusz 3-szor n mínusz 1, osztva 2-vel, szorozva n-nel egyenlő 4900.', show: sor('blue', '1', `${tort('2 · 5 + 3(n − 1)', '2')} · n = 4900   ⟶   (3n + 7) · n = 9800`) },
      { say: 'Nullára rendezve: 3n négyzet plusz 7n mínusz 9800 egyenlő nulla.', show: sor('blue', '2', `3${N('n')} + 7n − 9800 = 0`) },
      { say: 'A megoldóképlet: a diszkrimináns 49 plusz 117 600, az 117 649, ennek a gyöke 343. Az egyik gyök mínusz 7 plusz 343, osztva 6-tal: 56. A másik negatív, az nem lehet tagszám.',
        show: sor('purple', '3', `n = ${tort('−7 ± √117 649', '6')} = ${tort('−7 ± 343', '6')}:   n = 56,   n ≈ −58,3 (nem lehet)`) },
    ] },
    // 9
    { kicker: '5. feladat', title: '5. megoldás: ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrzés: az 56. tag 5 plusz 55-ször 3, az 170. 5 plusz 170 az 175, a fele 87,5, szorozva 56-tal: 4900.', show: [sor('green', '✓', `Ellenőrzés: ${a(56)} = 170,   ${Sn(56)} = ${tort('5 + 170', '2')} · 56 = 4900 ✓`), valasz('n = <b>56</b>')] },
      { say: 'Ez 5 pont: a képlet 1, az egyenlet 2, a pozitív gyök 1, és a negatív gyök elvetése 1 pont. Ezt az utolsó mondatot ne hagyd ki!', show: pontok('összegképlet: 1 + egyenlet: 2 + n = 56: 1 + a negatív gyök elvetése: 1') },
    ] },
    // 10
    { kicker: '6. feladat', title: 'Az első n és az első 2n tag', steps: [
      KARTYA('A hatodik feladat 2021 októberéből. A c n számtani sorozat differenciája 0,25. Az első n tag összege 100, az első 2n tag összege 300. Határozd meg n értékét! Állítsd meg a videót, és próbáld meg!',
        6, 3, '2021. október · emelt, II. rész, 5. c)', 8, `A (${c('n')}) számtani sorozat differenciája 0,25. A sorozat első n tagjának összege 100, első 2n tagjának összege 300 (n ∈ ℕ⁺).\nHatározza meg n értékét!`),
      { say: 'Két ismeretlenünk van: az első tag és az n. Írjuk fel mindkét összeget a második alakkal!',
        show: sor('blue', '1', `${tort(`2${c(1)} + (n − 1) · 0,25`, '2')} · n = 100,      ${tort(`2${c(1)} + (2n − 1) · 0,25`, '2')} · 2n = 300`) },
      { say: 'Szorozzunk be, és bontsuk ki! Az első: 2c 1 n plusz 0,25n négyzet mínusz 0,25n egyenlő 200. A második: 2c 1 n plusz 0,5n négyzet mínusz 0,25n egyenlő 300.',
        show: sor('blue', '2', `2${c(1)}n + 0,25${N('n')} − 0,25n = 200<br>2${c(1)}n + 0,5${N('n')} − 0,25n = 300`) },
      { say: 'Most jön a trükk: vonjuk ki az elsőt a másodikból! A 2c 1 n és a 0,25n kiesik, csak 0,25n négyzet egyenlő 100 marad.', show: sor('purple', '3', `0,25${N('n')} = 100   ⟶   ${N('n')} = 400   ⟶   n = 20   (n = −20 nem lehet)`) },
      { say: 'Ellenőrzés: n egyenlő 20-ra az első egyenletből az első tag 2,625. Akkor az első 20 tag összege 100, az első 40-é 300.', show: [sor('green', '✓', `Ellenőrzés: ${c(1)} = 2,625:   ${Sn(20)} = 100 ✓   ${Sn(40)} = 300 ✓`), valasz('n = <b>20</b>')] },
    ] },
    // 11
    { kicker: '6. feladat', title: '6. megoldás: pontozás és tanulság', steps: [
      { say: 'Ez 8 pont: a két egyenlet 2-2 pont, a kibontás és a kivonás 2 pont, az n négyzet egyenlő 400 1 pont, és n egyenlő 20 a negatív gyök elvetésével 1 pont.',
        show: telj(pontok('első egyenlet: 2 + második egyenlet: 2 + kibontás, kivonás: 2 + n² = 400: 1 + n = 20 (−20 nem): 1')) },
      { say: 'Az ellenőrzésben az első tag 2,625 jött ki. Nem egész, de ez nem baj: a feladat semmit nem mondott a tagokról, csak az n-ről.', show: sor('blue', '💡', `${c(1)} = 2,625 nem egész – nem is kell annak lennie`) },
      { say: 'A tanulság: ha két összeg adott, írd fel mindkettőt, és keress olyan műveletet, amitől az egyik ismeretlen kiesik.', show: jegyzet('Két egyenlet, két ismeretlen: kivonással tüntesd el az egyiket!') },
      { say: 'Egy elegánsabb út: a második n tag mindegyike n-szer d-vel nagyobb, mint a neki megfelelő tag az első n-ből. Ezért 300 mínusz kétszer 100, vagyis 100 egyenlő n-szer n-szer 0,25-tel. Ebből megint n négyzet egyenlő 400.',
        show: sor('green', '→', `${Sn('2n')} − 2${Sn('n')} = n · n · d   ⟶   300 − 200 = 0,25${N('n')}   ⟶   n = 20`) },
    ] },
    // 12
    { kicker: '7. feladat', title: 'Szabályos háromszög adatai sorozatban', steps: [
      KARTYA('A hetedik feladat 2026 októberéből. Egy szabályos háromszög centiméterben mért magassága, beírt körének sugara, köréírt körének sugara, és négyzetcentiméterben mért területe valamilyen sorrendben egy számtani sorozat első négy tagja. Hány centiméter a háromszög oldala? Állítsd meg a videót, és próbáld meg!',
        7, 3, '2026. október · emelt, II. rész, 8. b)', 8, 'Egy szabályos háromszög centiméterben mért magassága, beírt körének sugara, köréírt körének sugara, valamint négyzetcentiméterben mért területe valamilyen sorrendben egy számtani sorozat első négy tagja.\nHány centiméter hosszú a szabályos háromszög oldala?'),
      { say: 'Legyen az oldal a. A magasság gyök 3 per 2-szer a. A beírt kör sugara a magasság harmada, a köré írt köré a magasság kétharmada. A terület gyök 3 per 4-szer a négyzet.',
        show: sor('blue', '1', `m = ${tort(GY(3), '2')}a,   r = ${tort('m', '3')} = ${tort(GY(3), '6')}a,   R = ${tort('2m', '3')} = ${tort(GY(3), '3')}a,   T = ${tort(GY(3), '4')}${N('a')}`) },
      { say: 'A kulcs: R egyenlő 2r, és m egyenlő 3r. Tehát r, R, m sorban egy r differenciájú számtani sorozat!', show: sor('purple', '2', 'R = 2r,   m = 3r   ⟶   r,  2r,  3r:   számtani sorozat, d = r') },
      { say: 'A terület csak a sorozat valamelyik végére kerülhet. Ha az elején állna, r mínusz r, vagyis 0 lenne, ez lehetetlen. Tehát a terület a negyedik tag: T egyenlő m plusz r.',
        show: sor('purple', '3', `T az elején: T = r − r = 0 ✗      T a végén: T = m + r = 4r = ${tort(`2${GY(3)}`, '3')}a`) },
      { say: 'Az egyenlet: gyök 3 per 4-szer a négyzet egyenlő 2 gyök 3 per 3-szor a. Osztva gyök 3 per 4-szer a-val: a egyenlő 8 harmad.', show: sor('green', '4', `${tort(GY(3), '4')}${N('a')} = ${tort(`2${GY(3)}`, '3')}a   ⟶   a = ${tort('8', '3')} cm`) },
    ] },
    // 13
    { kicker: '7. feladat', title: '7. megoldás: ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrzés számokkal: a egyenlő 8 harmadnál r körülbelül 0,770, R 1,540, m 2,309, T 3,079. A különbségek mind körülbelül 0,770. Stimmel!', show: sor('green', '✓', 'Ellenőrzés: r ≈ 0,770,  R ≈ 1,540,  m ≈ 2,309,  T ≈ 3,079:  d ≈ 0,770 ✓') },
      { say: 'A háromszög oldala 8 harmad centiméter, körülbelül 2,67 centiméter.', show: valasz(`a = <b>${tort('8', '3')} cm</b> ≈ 2,67 cm`) },
      { say: 'Ez 8 pont: a négy adat a-val kifejezve 4 pont, a felismerés, hogy r, R, m számtani sorozat 1, az, hogy T nem lehet az első tag 1, az egyenlet 1, és a megoldás 1 pont.', show: telj(pontok('m, r, R, T a-val: 4 + r, R, m számtani: 1 + T nem lehet első: 1 + egyenlet: 1 + a = 8/3: 1')) },
      { say: 'Ennek a feladatnak az a) része, ahol számtani és mértani sorozat együtt szerepel, a 9.4-es videóban jön.', show: sor('indigo', '↺', '2026. október, 8. a) (számtani és mértani együtt) – a 9.4-es videóban') },
      { say: 'A tanulság: a „valamilyen sorrendben” azt jelenti, hogy neked kell megtalálni a sorrendet. Keress összefüggést az adatok között!', show: jegyzet('„valamilyen sorrendben” ⟶ keresd meg az adatok közti arányt!') },
    ] },
    // 14
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 2026', steps: [
      { say: 'És itt a videó eleji kérdés! Felírható-e a 2026 egymást követő pozitív egészek összegeként? Legyen k darab tag, az első m.', show: sor('blue', '❓', 'm + (m + 1) + … + (m + k − 1) = 2026,   k ≥ 2') },
      { say: 'Ez egy 1 differenciájú számtani sorozat k tagja. Az összeg képletéből k-szor 2m plusz k mínusz 1 egyenlő 4052.', show: sor('purple', '1', `${tort('2m + (k − 1)', '2')} · k = 2026   ⟶   k · (2m + k − 1) = 4052 = 4 · 1013`) },
      { say: 'Az 1013 prímszám. A két tényező közül az egyik páros, a másik páratlan, és a k a kisebbik. Így k egyenlő 4, és 2m plusz 3 egyenlő 1013, m egyenlő 505.', show: sor('purple', '2', 'k = 4:   2m + 3 = 1013   ⟶   m = 505') },
      { say: 'Tehát igen: 505 plusz 506 plusz 507 plusz 508 az 2026. És ez az egyetlen ilyen felbontás.', show: valasz('2026 = 505 + 506 + 507 + 508   (és csak így)') },
    ] },
    // 15
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hét emelt szintű érettségi feladat, 39 pont! Jöjjön a házi kihívás: egy számtani sorozat első 7 tagjának összege 98, az első 14 tagjáé 392. Add meg a sorozat első tagját és differenciáját!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: 'Gyakorló feladat', html: `Egy számtani sorozat első 7 tagjának összege 98, első 14 tagjának összege 392.\nAdd meg a sorozat első tagját és differenciáját!` } },
      { say: 'Segítség: ugyanaz a trükk, mint a hatodik feladatban. A második 7 tag mindegyike 7d-vel nagyobb a neki megfelelő tagnál.', show: jegyzet(`Tipp: ${Sn(14)} − 2 · ${Sn(7)} = 7 · 7d`) },
      { say: 'Ezzel a számtani sorozat emelt szinten is a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan a számtani sorozat emelt szinten is! 💪') },
    ] },
  ],
};
