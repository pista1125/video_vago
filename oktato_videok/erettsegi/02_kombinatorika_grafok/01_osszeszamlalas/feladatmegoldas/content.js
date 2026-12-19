// Érettségi · 2. Kombinatorika és gráfok · 2.1 Összeszámlálás · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok, a pontozás a javítási-értékelési útmutatókból. Párja: ../tananyag. Hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, rekesz, ir, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

// paralelogramma a két átlójával: f = felső, a = alsó, b = bal, j = jobb tartomány
const PARA = A.tartomanyok(760, 320, [
  { k: 'f', d: 'M170 15L745 15L380 160Z', x: 432, y: 62, nev: 'felső', m: 40 }, { k: 'j', d: 'M745 15L590 305L380 160Z', x: 590, y: 160, nev: 'jobb', m: 40 },
  { k: 'a', d: 'M590 305L15 305L380 160Z', x: 330, y: 262, nev: 'alsó', m: 40 }, { k: 'b', d: 'M15 305L170 15L380 160Z', x: 172, y: 160, nev: 'bal', m: 40 }], 620);
// a Balaton három medencéje
const BALATON = A.tartomanyok(1300, 210, [
  { k: 'ny', d: 'M30 150C60 90 160 70 430 60L450 180C260 200 60 205 30 150Z', x: 240, y: 130, nev: 'nyugati' },
  { k: 'ko', d: 'M430 60C560 50 700 45 860 35L880 165C720 175 580 178 450 180Z', x: 660, y: 110, nev: 'középső' },
  { k: 'ke', d: 'M860 35C1050 10 1240 20 1275 80C1290 140 1080 155 880 165Z', x: 1070, y: 88, nev: 'keleti' }], 1200);
// ötszemélyes autó: elöl s (sofőr) és e, hátul h1, h2, h3
const ules = (k, x, y, w, t, szin) => A.resz(k, `<rect data-sz="" x="${x}" y="${y}" width="${w}" height="96" rx="20" fill="${szin || '#fff'}" stroke="${A.VON}" stroke-width="5"/>${A.tx(x + w / 2, y + 50, t, 44)}`);
const auto = (n) => A.svg(640, 300, `<rect x="6" y="6" width="628" height="288" rx="46" fill="#dfe8ff" stroke="${A.VON}" stroke-width="6"/>`
  + ules('s', 40, 36, 250, n[0], A.C.sarga) + ules('e', 350, 36, 250, n[1]) + ules('h1', 40, 168, 170, n[2]) + ules('h2', 235, 168, 170, n[3]) + ules('h3', 430, 168, 170, n[4]));
// csokigolyók: négy fajta, mindegyikből három biztosan
const FAJTA = ['ét', 'tej', 'fehér', 'mogyorós'], GSZIN = ['#8a5a3c', '#c99566', '#fff3da', '#e0b03c'];
const CSOKI = A.svg(1400, 170, FAJTA.map((f, i) => [0, 1, 2].map((j) => `<circle cx="${80 + i * 350 + j * 92}" cy="52" r="40" fill="${GSZIN[i]}" stroke="${A.VON}" stroke-width="4"/>`).join('') + A.tx(172 + i * 350, 138, f, 46)).join(''));

module.exports = {
  id: 'erettsegi_2_1_osszeszamlalas_feladatmegoldas',
  course: 'Érettségi · 2. Kombinatorika és gráfok',
  lesson: 'Összeszámlálás – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a szorzási szabályt és az összes mínusz rossz trükköt. Most igazi érettségi feladatokon gyakoroljuk őket!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Hét feladat vár rád, összesen 35 pontért. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.5 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.65 }] },
    { say: 'Lesz itt számképzés, színezés, viharjelzés a Balatonon, egy autós ülésrend, és még csokigolyók is!',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Számképzés', szo: 'számképzés' }, { html: 'Színezés', szo: 'színezés' }, { html: 'Viharjelzés', szo: 'viharjelzés' },
        { html: 'Ülésrend', szo: 'ülésrend' }, { html: 'Csokigolyók', szo: 'csokigolyók' }] } },
    { say: 'Papírt, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 2. Kombinatorika és gráfok · 2.1', title: 'Összeszámlálás – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Négyjegyű számok 4-gyel', steps: [
      { say: 'Bemelegítésnek: hány különböző, 4-gyel osztható négyjegyű szám készíthető a 2, 3, 4, 5 számjegyekből, ha mindegyiket egyszer használjuk fel?',
        show: feladat(1, 1, '2024. október · I. rész, 8. feladat', 3, 'Hány különböző <b>4-gyel osztható</b> négyjegyű szám készíthető a 2, 3, 4, 5 számjegyekből, ha egy-egy számhoz mindegyik számjegyet egyszer használjuk fel?') },
      SZUNET(),
      { say: 'Egy szám akkor osztható 4-gyel, ha az utolsó két számjegyéből álló szám osztható 4-gyel. A négy számjegyből ilyen végződés a 24, a 32 és az 52.', show: sor('indigo', '1', 'lehetséges végződések:   24,   32,   52') },
      { say: 'Mindegyiknél két számjegy marad, ezek kétféle sorrendben állhatnak elöl. Például a 24-nél: 3 5 2 4 és 5 3 2 4.', show: sor('indigo', '2', 'végződésenként 2 szám:   35<b>24</b>,   53<b>24</b>') },
      { say: 'Háromszor kettő, az 6.', show: valasz('3 · 2 = <b>6</b> ilyen szám van.') },
      { say: 'Egy pont jár az oszthatósági végződésekért, egy a sorrendekért, egy a végeredményért.', show: pontok('végződések 1 + sorrendek 1 + eredmény 1') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Színezés három színnel', steps: [
      { say: 'Egy paralelogrammát a két átlója négy tartományra oszt. Pirosra, sárgára vagy kékre színezzük őket, mindegyik színt fel kell használni, és oldalszomszédos tartományok nem lehetnek egyforma színűek. Hányféleképpen lehet?',
        show: feladat(2, 2, '2023. október · II. rész, 14. d)', 4, 'Az ABCD paralelogrammát a két átlója négy tartományra osztja. Ezeket kiszínezzük <b>pirosra, sárgára vagy kékre</b> úgy, hogy minden színt legalább egy tartományhoz felhasználunk, és <b>oldalszomszédos tartományok nem lehetnek azonos színűek</b>. Hányféleképpen színezhető ki?') },
      { say: 'Segítségül: négy tartomány van, de csak három szín. Mi következik ebből?', show: jegyzet('4 tartomány, 3 szín, mind kell   ⟶   az egyik színt …?') },
      SZUNET(),
    ] },
    // 4
    { kicker: '2. feladat', title: '2. megoldás: melyik szín szerepel kétszer?', steps: [
      { say: 'Az egyik színt kétszer kell használni. Ezt háromféleképpen választhatom ki. Legyen mondjuk a piros!', show: [A.abra('p', PARA, 'paralelogramma négy tartománya', { w: 640, bal: true }), sor('red', '1', 'a kétszer használt szín:   <b>3</b>-féle')] },
      { say: 'Ezt a színt csak két szemközti tartomány kaphatja, mert a szomszédosak nem lehetnek egyformák. Vagy a felső és az alsó, vagy a bal és a jobb. Ez 2 lehetőség.',
        show: [cs('p', { szin: [['f', A.C.piros], ['a', A.C.piros]], leir: 'a felső és az alsó tartomány piros lesz' }), sor('indigo', '2', 'melyik szemközti pár:   <b>2</b>-féle')] },
      { say: 'A maradék két tartományt a maradék két színnel kétféleképpen színezhetem.', show: [cs('p', { szin: [['b', A.C.sarga], ['j', A.C.kek]], leir: 'a bal oldali sárga, a jobb oldali kék lesz' }), sor('indigo', '3', 'a másik két szín:   <b>2</b>-féle')] },
      { say: 'Háromszor kettő szorozva kettővel, az 12.', show: valasz('3 · 2 · 2 = <b>12</b>') },
      { say: 'Ez 4 pont. A leggyakoribb hiba: valaki csak körbeszoroz, és nem ellenőrzi, hogy mind a három szín szerepel-e.', show: { ...pontok('egy szín kétszer 1 + szemközti pár 1 + maradék 1 + eredmény 1'), teljes: true } },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Viharjelzés a Balatonon', steps: [
      { say: 'A Balatonon három medence van: nyugati, középső és keleti. A viharjelzés lehet alap, elsőfokú vagy másodfokú. A szomszédos medencék jelzése legfeljebb egy fokozattal térhet el. Hányféle viharjelzés adható ki?',
        show: feladat(3, 2, '2024. október · II. rész, 18. b)', 5, 'A Balatont három medencére osztották: nyugati, középső és keleti. A viharjelzés <b>alap, elsőfokú vagy másodfokú</b> lehet. Szomszédos medencékben a jelzések legfeljebb <b>egy fokozattal</b> térhetnek el egymástól. Hányféleképpen adható ki viharjelzés a teljes Balatonra?') },
      { say: 'Segítségül: melyik medencével érdemes kezdeni?', show: jegyzet('Melyik medencének van két szomszédja?') },
      SZUNET(),
    ] },
    // 6
    { kicker: '3. feladat', title: '3. megoldás: kezdd a középsővel!', steps: [
      { say: 'A középsővel kezdek, mert annak két szomszédja van.', show: A.abra('t', BALATON, 'a Balaton három medencéje') },
      { say: 'Ha középen elsőfokú a jelzés, akkor a két szélsőn bármi lehet: 3-szor 3, az 9.', show: [cs('t', { szin: [['ko', A.C.sarga]], leir: 'a középső medence sárga' }), sor('amber', '1', 'középen elsőfokú:   3 · 3 = <b>9</b>')] },
      { say: 'Ha középen alap van, akkor a széleken alap vagy elsőfokú lehet: 2-ször 2, az 4. Ha középen másodfokú, ugyanígy 4.', show: [cs('t', { szin: [['ko', A.C.piros]], leir: 'a középső medence piros' }), sor('red', '2', 'középen alap vagy másodfokú:   2 · 2 · 2 = <b>8</b>')] },
      { say: 'Összesen 9 meg 8, az 17.', show: valasz('9 + 8 = <b>17</b>-féle viharjelzés') },
      { say: 'Ez 5 pont: a két eset két-két pontot ér, az összeg egyet. A rendezett felsorolás is teljes értékű.', show: pontok('első eset 2 + második eset 2 + összeg 1') },
    ] },
    // 7
    { kicker: '4. feladat', title: 'Öten az autóban', steps: [
      { say: 'András, Balázs, Cili, Dóra és Endre egy ötszemélyes autóval utazik. Elöl ketten, hátul hárman ülnek. Csak András és Dóra vezethet. Hányféle ülésrend lehet, ha András mindenképpen Cili mellett ül?',
        show: feladat(4, 2, '2022. október · II. rész, 15. b)', 5, 'András, Balázs, Cili, Dóra és Endre egy ötszemélyes autóval utaznak (elöl ketten, hátul hárman ülnek). Csak <b>András és Dóra</b> vezethet. Hányféle ülésrendben utazhatnak, ha <b>András mindenképpen Cili mellett ül</b>? (Aki elöl ül, egymás mellett ül.)') },
      { say: 'Segítségül: bontsd két esetre aszerint, hogy ki vezet!', show: jegyzet('Két eset: ki vezet?') },
      SZUNET(),
    ] },
    // 8
    { kicker: '4. feladat', title: '4. megoldás: ki vezet?', steps: [
      { say: 'Első eset: András vezet. Cili mellette ül, az anyósülésen. Hátul a másik három ember 3-szor 2-szer 1, vagyis 6-féleképpen ülhet.',
        show: [A.abra('u', auto(['András', 'Cili', 'B', 'D', 'E']), 'autó öt üléssel: András vezet, Cili mellette', { w: 660, bal: true }), sor('blue', '1', 'András vezet:   3 · 2 · 1 = <b>6</b>')] },
      { say: 'Második eset: Dóra vezet. Akkor András és Cili csak hátul ülhet egymás mellett, hiszen elöl már csak egy hely van.', show: sor('purple', '2', 'Dóra vezet   ⟶   András és Cili <b>hátul</b>, egymás mellett') },
      { say: 'Ez négyféle lehet: a két bal oldali vagy a két jobb oldali ülésen, és mindkét helyen kétféle sorrendben.', show: sor('purple', '3', 'AC_   CA_   _AC   _CA:      <b>4</b>-féle') },
      { say: 'A maradék két helyen Balázs és Endre kétféleképpen ülhet. Ez 4-szer 2, vagyis 8.', show: sor('purple', '4', 'Balázs és Endre:   4 · 2 = <b>8</b>') },
      { say: 'Összesen 6 meg 8, az 14.', show: { ...valasz('6 + 8 = <b>14</b>-féle ülésrend'), teljes: true } },
      { say: 'Ez 5 pont. Figyelj: a kétféle sorrendet András és Cili között sokan elfelejtik!', show: { ...pontok('András vezet 1 + a hátsó 4 hely 1 + másik kettő 1 + 8 eset 1 + összeg 1'), teljes: true } },
    ] },
    // 9
    { kicker: '5. feladat', title: 'Csokigolyók', steps: [
      { say: 'Egy dobozban 15 csokigolyó van, négyféle: étcsokis, tejcsokis, fehér csokis és mogyorós. Mindegyikből legalább 3 darab. Hányféle összeállítás lehetséges?',
        show: feladat(5, 2, '2026. október · II. rész, 18. b)', 5, 'Egy dobozba 15 csokigolyó kerül, <b>négyféle</b>: étcsokis, tejcsokis, fehér csokis és mogyorós. Mind a négy fajtából <b>legalább 3</b> darab van. Hányféle különböző összeállításban kerülhet 15 csokigolyó egy dobozba?') },
      { say: 'Segítségül: hány golyó sorsa dől el rögtön a feltétel miatt?', show: jegyzet('4 · 3 golyó már megvan. Mennyi marad?') },
      SZUNET(),
    ] },
    // 10
    { kicker: '5. feladat', title: '5. megoldás: csak három golyó a kérdés', steps: [
      { say: 'Mindegyik fajtából 3 biztosan van. Ez 12 golyó, ezekkel nincs több dolgunk. A kérdés csak az, milyen a maradék három.', show: { t: 'svg', html: CSOKI, leiras: 'négyféle csokigolyó, mindegyikből három' } },
      { say: 'Ha mind a három egyforma, akkor 4 lehetőség van, hiszen négy fajta van.', show: sor('green', '1', 'mind a 3 egyforma:   <b>4</b>') },
      { say: 'Ha kettő egyforma, a harmadik más: a dupla 4-féle lehet, a szimpla 3-féle. Ez 12.', show: sor('indigo', '2', '2 egyforma + 1 másik:   4 · 3 = <b>12</b>') },
      { say: 'Ha mind a három különböző, akkor pont egy fajta marad ki. Ezt 4-féleképpen választhatom meg.', show: sor('purple', '3', '3 különböző (egy fajta kimarad):   <b>4</b>') },
      { say: 'Összesen 4 meg 12 meg 4, az 20.', show: valasz('4 + 12 + 4 = <b>20</b>-féle összeállítás') },
      { say: 'Ez 5 pont. Az ötlet itt az volt, hogy a kötelező golyókat előre félretettük.', show: pontok('12 golyó adott 1 + a három eset 1–1–1 + összeg 1') },
    ] },
    // 11
    { kicker: '6. feladat', title: 'Három pont színezése', steps: [
      { say: 'Három pontot, az A-t, a B-t és a C-t színezzük kékkel, zölddel és sárgával. De egy színezésen belül nem használjuk fel mindhárom színt! Hányféle színezés lehetséges?',
        show: feladat(6, 2, '2020. május · II. rész, 16. d)', 6, 'Az A, B és C pontokat szeretnénk a <b>kék, zöld és sárga</b> színekkel színezni úgy, hogy mindhárom pontot színezzük, de egy színezésen belül <b>nem használjuk fel mindhárom színt</b>. Hány különböző színezés lehetséges?') },
      { say: 'Segítségül: kétféleképpen is meg lehet oldani. Próbáld ki mind a kettőt!', show: jegyzet('Két út: esetekre bontás   vagy   összes mínusz rossz') },
      SZUNET(),
    ] },
    // 12
    { kicker: '6. feladat', title: '6. megoldás két úton', steps: [
      { say: 'Nézzük a két utat egymás mellett!', show: { t: 'esetek', id: 'u', h: 400, cols: [{ cim: '1. út: esetekre bontva', tone: 'blue' }, { cim: '2. út: összes mínusz rossz', tone: 'purple' }] } },
      { say: 'Az első út: ha csak egy színt használok, az 3 lehetőség.', show: cs('u', { col: 0, html: 'egy színnel:   3' }) },
      { say: 'Ha pontosan két színt: a színpárt háromféleképpen választhatom. Két színnel három pont 2-szer 2-szer 2, vagyis 8-féle, de ebből kettő egyszínű, marad 6. Háromszor hat, az 18.',
        show: cs('u', { col: 0, html: 'két színnel:   3 · (2 · 2 · 2 − 2) = 18' }) },
      { say: 'Összesen 21.', show: cs('u', { col: 0, html: '3 + 18 = <b>21</b>', jel: 'ok', text: '21' }) },
      { say: 'A második út: az összes színezés 3-szor 3-szor 3, az 27. A rossz az, ahol mindhárom szín szerepel, ez 3-szor 2-szer 1, vagyis 6.', show: cs('u', { col: 1, html: 'összes:   3 · 3 · 3 = 27\nmindhárom szín:   3 · 2 · 1 = 6' }) },
      { say: '27 mínusz 6, az is 21. Rövidebb, és önellenőrzésnek is remek!', show: cs('u', { col: 1, html: '27 − 6 = <b>21</b>', jel: 'ok', text: '21' }) },
      { say: 'Ha van időd, számold ki kétféleképpen! Ha a kettő egyezik, nyugodtan mehetsz tovább.', show: valasz('<b>21</b> különböző színezés lehetséges.') },
    ] },
    // 13
    { kicker: '7. feladat', title: 'Ötjegyű számok 4-gyel', steps: [
      { say: 'És most a legnehezebb, 7 pontért. A 0, 1, 2, 4 és 9 számjegyekből elkészítjük az összes olyan ötjegyű számot, amely különböző számjegyekből áll. Hány 4-gyel osztható van köztük?',
        show: feladat(7, 3, '2022. május · II. rész, 18. d)', 7, 'A <b>0, 1, 2, 4 és 9</b> számjegyeket felhasználva elkészítjük az összes olyan ötjegyű számot, melyek különböző számjegyekből állnak. Hány <b>4-gyel osztható</b> szám van az elkészített számok között?') },
      { say: 'Segítségül: hasonlít az első feladatra, de most itt a nulla is. Mire kell figyelni?', show: jegyzet('Végződések + a 0 nem állhat elöl!') },
      SZUNET(),
    ] },
    // 14
    { kicker: '7. feladat', title: '7. megoldás: hol van a nulla?', steps: [
      { say: 'A 4-gyel osztható végződések: 04, 12, 20, 24, 40 és 92. Ez hat darab. Ezért már 3 pont jár!', show: sor('indigo', '1', 'végződések:   04,   12,   20,   24,   40,   92') },
      { say: 'Ha a 0 a végződésben van, tehát 04, 20 vagy 40, akkor az első három helyre a maradék bármilyen sorrendben jöhet: 3-szor 2-ször 1, az 6.',
        show: [rekesz('a', 3, { s: 100, koz: 110, h: 176 }), ir('a', [[0, 3], [1, 2, '04, 20, 40'], [2, 1]], '= 6')] },
      { say: 'Ha a 0 nincs a végén, tehát 12, 24 vagy 92, akkor az első helyre nem kerülhet. Ott 2 lehetőség marad, aztán 2, aztán 1. Ez 4.',
        show: [rekesz('b', 3, { s: 100, koz: 110, h: 176 }), ir('b', [[0, 2, 'a 0 nem', 'red'], [1, 2, '12, 24, 92'], [2, 1]], '= 4')] },
      { say: 'Három végződésnél 6, három végződésnél 4: 18 meg 12, az 30.', show: valasz('3 · 6 + 3 · 4 = <b>30</b>') },
      { say: 'A tipikus hiba: a 04 kimarad, mert elsőre nem tűnik kétjegyű számnak. Pedig végződésnek tökéletes!', show: jegyzet('A 04 végződés ne maradjon ki!') },
    ] },
    // 15
    { kicker: 'Vizsgatipp', title: 'Mire jár a pont?', steps: [
      { say: 'Nézzük, mit tanulhatunk a pontozásból! Részpontot kapsz minden helyesen megszámolt esetért, akkor is, ha a végeredmény nem jön ki.', show: sor('green', '1', 'minden jól megszámolt <b>eset</b> külön pont') },
      { say: 'Ezért írd le, mit számolsz éppen! Néhány szó is elég: András vezet, Dóra vezet.', show: sor('blue', '2', 'írd oda, <b>mit</b> számolsz: „András vezet: 6”') },
      { say: 'És ne feledd: a teljes, rendezett felsorolás mindig teljes pontot ér.', show: sor('purple', '3', 'a rendezett, teljes <b>felsorolás</b> is maximális pont') },
      { say: 'Egy puszta végeredmény viszont indoklás nélkül a hosszabb feladatoknál kevés.', show: kiemelt('amber', 'Vizsgatipp', 'A gondolatmenetet is írd le, ne csak a számot!') },
    ] },
    // 16
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál! Ma három dolog segített: kezdd a legszigorúbb hellyel, bontsd esetekre, és ha lehet, vond ki a rosszakat.', show: sor('green', '✓', 'legszigorúbb hely először · esetek · összes − rossz') },
      { say: 'És a házi kihívás, szintén érettségi feladat! Egy négyes csoportban mindenki mindenkivel egyszer játszott. A győzelem 3 pont, a döntetlen 1 pont mindkét csapatnak. A végeredmény 7, 5, 4 és 0 pont. Hány mérkőzés végződött döntetlenre?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: '2024. október · II. rész, 17. b)', pont: 4, html: 'Négy csapat mindegyike egyszer játszott mindegyikkel. A győzelemért 3, a döntetlenért mindkét csapatnak 1-1, a vereségért 0 pont járt. A végső pontszámok: <b>7, 5, 4, 0</b>. Hány mérkőzés végződött döntetlenre?' } },
      { say: 'Segítségül: minden csapat három meccset játszott. Hogyan jöhet ki 7 pont három meccsből?', show: jegyzet('3 meccsből 7 pont = 3 + 3 + …?') },
      { say: 'A következő videóban jön a permutáció és a variáció. Ügyes voltál, szia!', show: eredmeny('Folytatjuk a permutációval! 💪') },
    ] },
  ],
};
