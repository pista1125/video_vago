// Érettségi · 1. Halmazok és logika · 1.3 Matematikai logika · FELADATMEGOLDÁS (középszint)
// Valódi érettségi feladatok (OH, 2020–2026); a végeredmények és a pontozás a hivatalos javítási útmutatóból.
// Párja: ../tananyag. Hangfájlok: 02 … 17.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, feladat, pontok, SZUNET } = require('../../../../engine/elemek');

module.exports = {
  id: 'erettsegi_1_3_logika_feladatmegoldas',
  course: 'Érettségi · 1. Halmazok és logika',
  lesson: 'Matematikai logika – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban átvettük a tagadást, a megfordítást és a „ha, akkor” állításokat. Most érettségi feladatokon próbáljuk ki!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc valódi középszintű feladat jön, összesen 24 pontért. Ha megjelenik ez a jel, állítsd meg a videót, és dönts egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.5 }, { t: 'iras', text: 'Állítsd meg, és dönts!', at: 0.7 }] },
    { say: 'Lesz oszthatóság, lesz két tagadásos feladat, utána négyszögek, végül indoklással és megfordítással nehezített kérdések.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Oszthatósági állítások', szo: 'oszthatóság' },
        { html: 'Melyik a tagadása?', szo: 'tagadásos' },
        { html: 'Négyszögek', szo: 'négyszögek' },
        { html: 'Indoklás és megfordítás', szo: 'indoklással' }] } },
    { say: 'Papírt, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 1. Halmazok és logika · 1.3', title: 'Matematikai logika – érettségi feladatok', steps: [] },
    // 2
    { kicker: 'I. rész', title: '1. feladat: Oszthatósági állítások', steps: [
      { say: 'Az első feladatban három „ha, akkor” állításról kell eldönteni, hogy igaz vagy hamis. Olvasd végig mindhármat!',
        show: feladat(1, 1, '2020. május · I. rész, 5.', 2, 'Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)!\nA: Ha egy pozitív egész szám osztója 24-nek, akkor osztója 12-nek is.\nB: Ha egy pozitív egész szám osztható 12-vel, akkor osztható 6-tal is.\nC: Ha egy pozitív egész szám osztható 2-vel és 4-gyel, akkor osztható 8-cal is.') },
      { say: 'Egy tipp: mindegyiknél próbálj ellenpéldát keresni!', show: jegyzet('Keress ellenpéldát: a feltétel teljesül, a következmény nem.') },
      SZUNET(),
    ] },
    // 3
    { kicker: 'I. rész', title: '1. megoldás', steps: [
      { say: 'Az A állítás: a 24 osztói közül nézzük a nagyokat! A 8 osztója a 24-nek, de a 12-nek nem. Megvan az ellenpélda, tehát hamis.',
        show: hamis('<b>A:</b> osztója 24-nek ⟹ osztója 12-nek      Ellenpélda: 8') },
      { say: 'A B állítás: a 12 az 6-szor 2. Ami osztható 12-vel, az 6-tal is osztható. Ez igaz.',
        show: igaz('<b>B:</b> osztható 12-vel ⟹ osztható 6-tal      12 = 6 · 2') },
      { say: 'A C állítás a csapda! Sokan összeszorozzák a 2-t és a 4-et. De a 4 osztható 2-vel is és 4-gyel is, 8-cal viszont nem. Tehát hamis.',
        show: hamis('<b>C:</b> osztható 2-vel és 4-gyel ⟹ osztható 8-cal      Ellenpélda: 4') },
      { say: 'Két pontot ér a három jó válasz. Ha csak kettő jó, egy pont jár.', show: pontok('3 jó válasz ⟶ 2 pont,   2 jó válasz ⟶ 1 pont') },
    ] },
    // 4
    { kicker: 'I. rész', title: '2. feladat: Esett az eső?', steps: [
      { say: 'Második feladat, tagadás. Az állítás: volt olyan nap a múlt héten, amikor esett az eső. Válaszd ki az összes tagadását! Vigyázz, több jó válasz is lehet!',
        show: feladat(2, 1, '2021. május · I. rész, 5.', 2, 'Válassza ki az összes állítást, amely tagadása a következőnek:\n<b>„Volt olyan nap a múlt héten, amikor esett az eső.”</b>\nA: A múlt héten minden nap esett az eső.\nB: A múlt héten egyik nap sem esett az eső.\nC: Nem volt olyan nap a múlt héten, amikor esett az eső.\nD: Volt olyan nap a múlt héten, amikor nem esett az eső.') },
      SZUNET(),
    ] },
    // 5
    { kicker: 'I. rész', title: '2. megoldás', steps: [
      { say: 'Mikor nem igaz, hogy volt esős nap? Ha egész héten egyszer sem esett. Ezt keressük.',
        show: kiemelt('purple', 'Mit keresünk?', '„Volt olyan nap, amikor esett.”   Tagadása: <b>egyszer sem esett.</b>') },
      { say: 'Az A szerint minden nap esett. Ez nem tagadás, hiszen ilyenkor az eredeti is igaz.', show: sor('red', '✗', '<b>A:</b> minden nap esett', 'Nem tagadás') },
      { say: 'A B szerint egyik nap sem esett. Ez jó válasz!', show: sor('green', '✓', '<b>B:</b> egyik nap sem esett', 'Jó') },
      { say: 'A C szerint nem volt olyan nap, amikor esett. Ez ugyanazt jelenti, tehát ez is jó.', show: sor('green', '✓', '<b>C:</b> nem volt olyan nap, amikor esett', 'Jó') },
      { say: 'A D szerint volt száraz nap. De attól még eshetett egy másik napon, tehát ez sem, ez nem tagadás.', show: sor('red', '✗', '<b>D:</b> volt olyan nap, amikor nem esett', 'Nem tagadás') },
      { say: 'A válasz: B és C. Ha csak az egyiket írod be, egy pontot kapsz. Ezért mindig mind a négyet nézd végig!',
        show: pontok('B és C ⟶ 2 pont.   Csak az egyik ⟶ 1 pont') },
    ] },
    // 6
    { kicker: 'I. rész', title: '3. feladat: Minden út Rómába vezet', steps: [
      { say: 'Harmadik feladat, most egy „minden” kezdetű állítással. Minden út Rómába vezet. Melyek a tagadásai?',
        show: feladat(3, 1, '2023. május · I. rész, 9.', 2, 'Válassza ki azokat, amelyek tagadásai ennek az állításnak:\n<b>Minden út Rómába vezet.</b>\nA: Nincs olyan út, ami Rómába vezet.\nB: Van olyan út, amelyik nem Rómába vezet.\nC: Semelyik út nem vezet Rómába.\nD: Nem minden út vezet Rómába.') },
      SZUNET(),
    ] },
    // 7
    { kicker: 'I. rész', title: '3. megoldás', steps: [
      { say: 'Emlékezz a szabályra: a „minden” tagadása az, hogy „van olyan, amelyik nem”.',
        show: kiemelt('purple', 'A szabály', 'minden…   tagadása:   <b>van olyan, amelyik nem…</b>') },
      { say: 'Az A szerint nincs Rómába vezető út. Ez túl erős, nem tagadás.', show: sor('red', '✗', '<b>A:</b> nincs olyan út, ami Rómába vezet', 'Nem tagadás') },
      { say: 'A B szerint van olyan út, amelyik nem Rómába vezet. Pontosan a szabály, ez jó!', show: sor('green', '✓', '<b>B:</b> van olyan út, amelyik nem Rómába vezet', 'Jó') },
      { say: 'A C ugyanaz, mint az A, csak más szavakkal. Ez sem, ez nem tagadás.', show: sor('red', '✗', '<b>C:</b> semelyik út nem vezet Rómába', 'Nem tagadás') },
      { say: 'A D szerint nem minden út vezet Rómába. Ez is jó, hiszen egyszerűen elé tettük a nemet.', show: sor('green', '✓', '<b>D:</b> nem minden út vezet Rómába', 'Jó') },
      { say: 'A válasz tehát B és D. Az A és a C a leggyakoribb hiba: az „egyik sem” nem tagadása a „mindennek”!',
        show: pontok('B és D ⟶ 2 pont.   Csak az egyik ⟶ 1 pont') },
    ] },
    // 8
    { kicker: 'I. rész', title: '4. feladat: Négyszögek', steps: [
      { say: 'Negyedik feladat, 2026 októberéből. Itt a négyszögekről tanultakat is elő kell venni.',
        show: feladat(4, 2, '2026. október · I. rész, 9.', 2, 'Adja meg az alábbi állítások logikai értékét (igaz vagy hamis)!\nI. Minden rombusz trapéz.\nII. Minden paralelogramma tengelyesen szimmetrikus.\nIII. Ha egy deltoidnak minden szöge egyenlő, akkor ez a deltoid egy négyzet.') },
      { say: 'Segítségül: a trapéznak van párhuzamos oldalpárja. Nem kell, hogy csak egy legyen!', show: jegyzet('Trapéz: <b>van</b> párhuzamos oldalpárja (lehet kettő is).') },
      SZUNET(),
    ] },
    // 9
    { kicker: 'I. rész', title: '4. megoldás', steps: [
      { say: 'Minden rombusz trapéz? A rombusz szemközti oldalai párhuzamosak, tehát van párhuzamos oldalpárja. Ez igaz.',
        show: igaz('<b>I.</b> Minden rombusz trapéz.      van párhuzamos oldalpárja') },
      { say: 'Minden paralelogramma tengelyesen szimmetrikus? Rajzolj egy ferde paralelogrammát, amelynek az oldalai sem egyenlők! Azt nem lehet tükrösen félbehajtani. Ez hamis.',
        show: hamis('<b>II.</b> Minden paralelogramma tengelyesen szimmetrikus.      „ferde”, különböző oldalú') },
      { say: 'A harmadik: ha egy deltoid minden szöge egyenlő, akkor minden szöge 90 fok, tehát téglalap. A deltoidnak két-két szomszédos oldala egyenlő. Olyan téglalap, amelynek szomszédos oldalai egyenlők, csak a négyzet. Tehát igaz.',
        show: igaz('<b>III.</b> Deltoid + egyenlő szögek ⟹ négyzet.      szögek: 360° : 4 = 90°') },
      { say: 'A pontozás ugyanaz, mint az első feladatnál: két jó válaszra egy pont jár.', show: pontok('3 jó válasz ⟶ 2 pont,   2 jó válasz ⟶ 1 pont') },
    ] },
    // 10
    { kicker: 'II. rész', title: '5. feladat: Indokolni is kell!', steps: [
      { say: 'Az ötödik feladat már a második részből való, és itt indokolni is kell.',
        show: feladat(5, 2, '2023. október · II. rész, 15. b)', 4, 'Határozza meg az alábbi állítások logikai értékét (igaz vagy hamis)! Válaszait indokolja!\nI. Ha az A és a B halmaznak is két eleme van, akkor az A ∪ B halmaz négyelemű.\nII. A kétjegyű négyzetszámok halmazának hat eleme van.') },
      { say: 'Ha szerinted hamis, írj ellenpéldát! Ha szerinted igaz, mutasd meg, miért!', show: jegyzet('Hamis ⟶ ellenpélda.      Igaz ⟶ indoklás.') },
      SZUNET(),
    ] },
    // 11
    { kicker: 'II. rész', title: '5. megoldás', steps: [
      { say: 'Az első: két kételemű halmaz uniója. Ha van közös elemük, az unió kisebb lesz! Tehát az állítás hamis.',
        show: hamis('<b>I.</b> Két kételemű halmaz uniója négyelemű.') },
      { say: 'Ellenpélda: A elemei 1 és 2, B elemei 1 és 3. Az unió 1, 2, 3, ez csak három elem.',
        show: sor('blue', '→', 'A = {1; 2},   B = {1; 3}   ⟹   A ∪ B = {1; 2; 3}') },
      { say: 'A második: a kétjegyű négyzetszámok. Az első a 4 négyzete, az utolsó a 9 négyzete, mert a 10 négyzete már háromjegyű. Ez hat darab, tehát igaz.',
        show: igaz('<b>II.</b> Hat kétjegyű négyzetszám van.') },
      { say: 'Az indoklás egyszerű: sorold fel őket! 16, 25, 36, 49, 64 és 81.', show: sor('blue', '→', '16;  25;  36;  49;  64;  81') },
      { say: 'Négy pontból kettő az indoklásokért jár! Aki csak annyit ír, hogy hamis és igaz, a pontok felét elveszíti.',
        show: pontok('döntés 1 + indoklás 1, mindkét állításnál') },
    ] },
    // 12
    { kicker: 'II. rész', title: '6. feladat: Felező átlók', steps: [
      { say: 'Hatodik feladat, 2025 májusából. Ha egy négyszög átlói felezik egymást, akkor a négyszög rombusz. Igaz ez vagy hamis? Ha kell, rajzolj!',
        show: feladat(6, 2, '2025. május · II. rész, 14. c)', 2, 'Határozza meg az állítás logikai értékét (igaz vagy hamis)! Válaszát indokolja!\n<b>Ha egy négyszög átlói felezik egymást, akkor a négyszög rombusz.</b>') },
      SZUNET(),
      { say: 'Melyik négyszögek átlói felezik egymást? Az összes paralelogrammáé, tehát a téglalapé is.',
        show: sor('blue', '1', 'Felező átlók: minden paralelogramma, a téglalap is') },
      { say: 'Vegyél egy téglalapot, amelyik nem négyzet! Az átlói felezik egymást, de az oldalai nem egyenlők, tehát nem rombusz. Az állítás hamis.',
        show: hamis('Ellenpélda: egy téglalap, amely nem négyzet') },
      { say: 'Egy pont a döntésért, egy pont az ellenpéldáért.', show: pontok('„hamis” 1 + ellenpélda 1') },
    ] },
    // 13
    { kicker: 'II. rész', title: '7. feladat: Halmazok és logika együtt', steps: [
      { say: 'A hetedik feladatban összeér a két téma: halmazokról szólnak az állítások.',
        show: feladat(7, 2, '2022. május · II. rész, 18. a), b)', 5, 'a) Igaz vagy hamis? (A és B halmazokat jelöl.)\nI. Ha B üres halmaz, akkor A ∩ B üres halmaz.\nII. Ha A = B, akkor A \\ B üres halmaz.\nIII. Ha A ∪ B = A, akkor A = B.\nb) Az I. állítás megfordítása: Ha A ∩ B üres halmaz, akkor B üres halmaz. Igaz vagy hamis? Indokolja!') },
      SZUNET(),
    ] },
    // 14
    { kicker: 'II. rész', title: '7. megoldás', steps: [
      { say: 'Az első: ha B üres, akkor nincs olyan elem, amelyik mindkettőben benne lehetne. Ez igaz.', show: igaz('<b>I.</b> B = ∅  ⟹  A ∩ B = ∅') },
      { say: 'A második: ha a két halmaz egyenlő, és A-ból kivesszük B elemeit, nem marad semmi. Igaz.', show: igaz('<b>II.</b> A = B  ⟹  A \\ B = ∅') },
      { say: 'A harmadik: ha az unió maga az A, akkor B benne van A-ban, de lehet kisebb is. Például A elemei 1 és 2, B egyetlen eleme az 1. Ez hamis.',
        show: hamis('<b>III.</b> A ∪ B = A  ⟹  A = B      Ellenpélda: A = {1; 2}, B = {1}') },
      { say: 'Végül a megfordítás. A metszet akkor is lehet üres, ha egyik halmaz sem az, csak nincs közös elemük. Ez is hamis. Ellenpélda: A egyetlen eleme 1, B egyetlen eleme 2.',
        show: hamis('<b>b)</b> A ∩ B = ∅  ⟹  B = ∅      Ellenpélda: A = {1}, B = {2}') },
      { say: 'A b) részben a döntésért 1, az indoklásért 2 pont járt. Az ellenpélda vagy egy jó ábra is elég.', show: pontok('a) 2 pont      b) „hamis” 1 + indoklás 2') },
    ] },
    // 15
    { kicker: 'II. rész', title: '8. feladat: Szimmetrikus négyszögek', steps: [
      { say: 'És a nyolcadik, 2024 októberéből. Itt már neked kell megfogalmazni a megfordítást is. Az állítás: ha egy négyszög tengelyesen szimmetrikus, akkor középpontosan is szimmetrikus.',
        show: feladat(8, 3, '2024. október · II. rész, 15. c), d)', 5, '<b>„Ha egy négyszög tengelyesen szimmetrikus, akkor az a négyszög középpontosan is szimmetrikus.”</b>\nc) Igaz vagy hamis? Válaszát indokolja!\nd) Fogalmazza meg az állítás megfordítását, és döntse el, hogy igaz vagy hamis! Válaszát indokolja!') },
      { say: 'Rajzolj fel néhány négyszöget, és nézd meg, melyik hogyan szimmetrikus!', show: jegyzet('Rajzolj: húrtrapéz, deltoid, paralelogramma, téglalap, rombusz') },
      SZUNET(),
    ] },
    // 16
    { kicker: 'II. rész', title: '8. megoldás', steps: [
      { say: 'A c) rész. Olyan négyszöget keresünk, amelyik tengelyesen szimmetrikus, de középpontosan nem. Ilyen a húrtrapéz, ha nem téglalap. Tehát az állítás hamis.',
        show: hamis('<b>c)</b> tengelyes ⟹ középpontos      Ellenpélda: húrtrapéz, amely nem téglalap') },
      { say: 'A d) rész. Megcseréljük a két részt: ha egy négyszög középpontosan szimmetrikus, akkor tengelyesen is szimmetrikus.',
        show: sor('purple', '⇄', '<b>d)</b> Ha egy négyszög középpontosan szimmetrikus, akkor tengelyesen is szimmetrikus.') },
      { say: 'Középpontosan szimmetrikus minden paralelogramma. De ha nem téglalap és nem rombusz, akkor nincs tükörtengelye. Ez is hamis!',
        show: hamis('Ellenpélda: paralelogramma, amely nem téglalap és nem rombusz') },
      { say: 'Érdekes: itt az állítás is, és a megfordítása is hamis. Ilyen is van!', show: jegyzet('Az állítás és a megfordítása lehet <b>egyszerre</b> hamis is.') },
      { say: 'A megfordítás helyes leírása már önmagában 1 pont. Akkor is írd le, ha utána elbizonytalanodsz!', show: pontok('c) döntés 1 + ellenpélda 1      d) megfordítás 1 + döntés 1 + ellenpélda 1') },
    ] },
    // 17
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, végigértünk! Három dolgot jegyezz meg! Ha hamis, írj ellenpéldát. A „minden” tagadása „van olyan, amelyik nem”. Ha indoklást kérnek, mindig írd le, mert pont jár érte.',
        show: [sor('red', '1', 'Hamis állítás ⟶ <b>ellenpélda</b>'), sor('purple', '2', '„minden” tagadása ⟶ <b>„van olyan, amely nem”</b>'), sor('green', '3', 'Indoklást kérnek ⟶ <b>írd le</b>, pontot ér!')] },
      { say: 'A házi kihívás 2023 májusából való, és a függvényekhez kapcsolódik. Az f függvény hozzárendelése: x meg 3 a négyzeten, mínusz 2,25. Igaz-e, hogy az értékkészlete a valós számok halmaza?',
        show: { ...feladat(0, 2, '2023. május · II. rész, 13. d)', 2, 'f(x) = (x + 3)<sup>2</sup> − 2,25      (x valós szám)\nIgaz vagy hamis? Válaszát indokolja!   <b>Az f függvény értékkészlete a valós számok halmaza.</b>'), cim: '🏠 Házi kihívás' } },
      { say: 'Segítségül: gondold végig, mennyi lehet egy négyzet legkisebb értéke! A következő témában a bizonyításokkal folytatjuk. Szia!',
        show: jegyzet('Ötlet: mennyi lehet (x + 3)<sup>2</sup> legkisebb értéke?') },
    ] },
  ],
};
