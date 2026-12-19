// Érettségi · 1. Halmazok és logika · 1.3 Matematikai logika · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/01-halmazok-logika/03-logika (theory.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, SZUNET } = require('../../../../engine/elemek');

const OSZLOP = '1fr 1fr 2fr';

module.exports = {
  id: 'erettsegi_1_3_logika',
  course: 'Érettségi · 1. Halmazok és logika',
  lesson: 'Matematikai logika',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ebben a videóban a matematikai logikával foglalkozunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy fejtörővel! Anyukád azt mondja: ha megírod a leckét, mehetsz moziba. Nem írtad meg a leckét, és mégis mehettél moziba. Hazudott anyukád?',
      show: [{ t: 'emojik', e: ['📚', '🎬'], size: 120, at: 0.2 }, { t: 'iras', text: 'Hazudott?', at: 0.85 }] },
    { say: 'Döntsd el most, és jegyezd meg a válaszod! A videó közben kiderül, igazad volt-e.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma megtanuljuk, mi az állítás, és hogyan kell tagadni. Megnézzük az és, a vagy és a ha–akkor jelentését, aztán a megfordítást, végül a minden és a van olyan kezdetű mondatokat.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Állítás és tagadás', szo: 'állítás' },
        { html: 'És, vagy, ha–akkor', szo: 'vagy' },
        { html: 'Megfordítás', szo: 'megfordítást' },
        { html: '„Minden” és „van olyan”', szo: 'minden' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 1. Halmazok és logika · 1.3', title: 'Matematikai logika', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A logikához alig kell számolni, mégis sok pontot ér. Háromféle kérdéssel találkozhatsz.',
        show: kiemelt('blue', 'Három kérdéstípus', 'Alig kell számolni, a pontos olvasás hozza a pontot.') },
      { say: 'Az első: döntsd el, hogy az állítás igaz vagy hamis. Ez bármelyik témakörből jöhet, geometriából és számelméletből is.',
        show: sor('green', '1', 'Igaz vagy hamis? – bármelyik témakörből') },
      { say: 'A második: válaszd ki egy állítás tagadását.', show: sor('purple', '2', 'Melyik a tagadása?') },
      { say: 'A harmadik: fogalmazd meg egy állítás megfordítását, és döntsd el, hogy igaz-e.', show: sor('indigo', '3', 'Mi a megfordítása? Igaz-e az is?') },
      { say: 'Ezek általában 2–5 pontot érnek. Mind a hármat megtanuljuk!', show: jegyzet('Általában <b>2–5 pont</b> egy ilyen kérdés.') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Állítás vagy nem állítás?', steps: [
      { say: 'Mi számít állításnak? Az olyan kijelentő mondat, amelyről egyértelműen el lehet dönteni, hogy igaz vagy hamis.',
        show: kiemelt('blue', 'Állítás', 'Olyan kijelentés, amely egyértelműen <b>igaz vagy hamis</b>.') },
      { say: '„A 7 prímszám.” Ez eldönthető, tehát ez állítás, méghozzá igaz.', show: sor('green', '✓', '„A 7 prímszám.”', 'Állítás') },
      { say: '„A 9 prímszám.” Figyelj, ez is állítás! Igaz, hogy hamis, de eldönthető.', show: sor('green', '✓', '„A 9 prímszám.”', 'Állítás') },
      { say: '„Mennyi az idő?” Ez kérdés, tehát nem állítás.', show: sor('red', '✗', '„Mennyi az idő?”', 'Nem állítás') },
      { say: 'És az, hogy x meg 3 egyenlő 7? Amíg nem tudjuk, mennyi az x, addig nem dönthető el. Tehát ez sem, ez így nem állítás.',
        show: sor('red', '✗', 'x + 3 = 7', 'Nem állítás') },
    ] },
    // 4
    { kicker: 'Tagadás', title: 'Hogyan tagadunk jól?', steps: [
      { say: 'A tagadás pontosan akkor igaz, amikor az eredeti állítás hamis. A kettő közül mindig pontosan az egyik igaz, harmadik lehetőség nincs.',
        show: kiemelt('purple', 'Tagadás', 'Az állítás és a tagadása közül mindig <b>pontosan az egyik</b> igaz.') },
      { say: 'Mi a tagadása annak, hogy x kisebb, mint 5? Nézzük a számegyenesen! A kék rész a kisebb, mint 5.',
        show: [{ t: 'szamegyenes', id: 't', from: 0, to: 10, h: 240, big: [5] },
          { t: 'do', id: 't', szakasz: [{ a: null, b: 5, zb: false, tone: 'blue', szint: 1 }], delay: 2 }] },
      { say: 'Ami kimarad, az nem csak a nagyobb, mint 5, hanem maga az 5 is! Tehát a tagadás: x nagyobb vagy egyenlő 5.',
        show: [{ t: 'do', id: 't', szakasz: [{ a: 5, b: null, za: true, tone: 'red', szint: 1 }] },
          sor('red', '¬', '„x &lt; 5”  tagadása:   <b>x ≥ 5</b>')] },
      { say: 'Ugyanígy a „legalább 3” tagadása nem az, hogy „legalább 4”, és nem is az, hogy „3-nál több”. Ha nincs legalább 3, akkor legfeljebb 2 van.',
        show: sor('red', '¬', '„legalább 3 alma van”  tagadása:   <b>legfeljebb 2</b> alma van') },
    ] },
    // 5
    { kicker: 'Műveletek', title: '„És”: mindkettőnek igaznak kell lennie', steps: [
      { say: 'Két állítást össze is kapcsolhatunk. Az „és” akkor igaz, ha mindkét rész igaz. Írjuk fel táblázatban! I az igaz, H a hamis.',
        show: fej(['A', 'B', 'A és B   (A ∧ B)'], OSZLOP) },
      { say: 'Ha mindkettő igaz, akkor az egész is igaz.', show: tabla(['I', 'I', 'I'], OSZLOP) },
      { say: 'Ha bármelyik hamis, akkor az egész már hamis.', show: [tabla(['I', 'H', 'H'], OSZLOP), tabla(['H', 'I', 'H'], OSZLOP)] },
      { say: 'És akkor is, ha mindkettő hamis.', show: tabla(['H', 'H', 'H'], OSZLOP) },
      { say: 'Például: a 6 páros, és a 6 prímszám. Az első fele igaz, a második nem, ezért az egész mondat hamis.',
        show: hamis('„A 6 páros <b>és</b> a 6 prímszám.”') },
    ] },
    // 6
    { kicker: 'Műveletek', title: '„Vagy”: elég az egyik', steps: [
      { say: 'A „vagy” akkor igaz, ha legalább az egyik rész igaz. Itt van egy fontos különbség a hétköznapi beszédhez képest.',
        show: fej(['A', 'B', 'A vagy B   (A ∨ B)'], OSZLOP) },
      { say: 'Ha mindkettő igaz, a matematikában a „vagy” akkor is igaz! Ezt megengedő vagynak hívjuk.',
        show: tabla(['I', 'I', 'I'], OSZLOP) },
      { say: 'Ha csak az egyik igaz, akkor is igaz.', show: [tabla(['I', 'H', 'I'], OSZLOP), tabla(['H', 'I', 'I'], OSZLOP)] },
      { say: 'Egyetlen esetben hamis: ha mindkettő hamis.', show: tabla(['H', 'H', 'H'], OSZLOP) },
      { say: 'Ismerős? Az „és” a halmazoknál a metszet, a „vagy” pedig az unió. Ugyanaz a gondolat, más jelekkel!',
        show: jegyzet('és ⟶ metszet (∩)      vagy ⟶ unió (∪)') },
    ] },
    // 7
    { kicker: 'Műveletek', title: '„Ha…, akkor…”', steps: [
      { say: 'Most jön a legfontosabb: a „ha, akkor”. Vegyük ezt az ígéretet: ha süt a nap, akkor lemegyek a strandra. Mikor szegem meg az ígéretem?',
        show: [kiemelt('indigo', 'Ígéret', 'Ha süt a nap, akkor lemegyek a strandra.'), fej(['süt a nap', 'strand', 'megtartottam?'], OSZLOP)] },
      { say: 'Süt a nap, és lementem: az ígéret igaz maradt.', show: tabla(['I', 'I', 'I'], OSZLOP) },
      { say: 'Süt a nap, és mégsem mentem le: ekkor szegtem meg az ígéretem. Ez a hamis eset.', show: tabla(['I', 'H', 'H'], OSZLOP) },
      { say: 'És ha nem süt a nap? Arra az esetre nem ígértem semmit! Akár lemegyek, akár nem, nem szegtem meg a szavam. Tehát mindkétszer igaz.',
        show: [tabla(['H', 'I', 'I'], OSZLOP), tabla(['H', 'H', 'I'], OSZLOP)] },
    ] },
    // 8
    { kicker: 'Műveletek', title: 'A videó eleji fejtörő', steps: [
      { say: 'Most már tudunk válaszolni a videó eleji kérdésre! Ha megírod a leckét, mehetsz moziba. Nem írtad meg, mégis mehettél. Hazudott anyukád?',
        show: kiemelt('blue', '📚 🎬 A fejtörő', '„Ha megírod a leckét, mehetsz moziba.” Nem írtad meg, mégis mehettél. Hazudott?') },
      { say: 'A feltétel, vagyis a „megírtad a leckét”, nem teljesült.', show: sor('blue', '1', 'feltétel: megírtad a leckét ⟶ nem teljesült') },
      { say: 'Anyukád arról, hogy mi lesz, ha nem írod meg, egy szót sem szólt. Tehát nem hazudott!',
        show: valasz('<b>Nem hazudott.</b> Erre az esetre nem ígért semmit.') },
      { say: 'Csak egyetlen esetben hazudott volna: ha megírod a leckét, és mégsem mehetsz moziba.',
        show: jegyzet('A „ha A, akkor B” <b>csak akkor hamis</b>, ha A igaz, de B hamis.') },
      { say: 'Ebből jön az ellenpélda receptje: olyan esetet keress, amelyre a feltétel teljesül, a következmény viszont nem!',
        show: eredmeny('Ellenpélda: a feltétel teljesül, a következmény <b>nem</b>.') },
    ] },
    // 9
    { kicker: 'Megfordítás', title: 'Az állítás megfordítása', steps: [
      { say: 'Ha egy „ha, akkor” állításban megcseréljük a két részt, megkapjuk a megfordítását.',
        show: kiemelt('purple', 'Megfordítás', 'Ha <b>A</b>, akkor <b>B</b>.      ⟷      Ha <b>B</b>, akkor <b>A</b>.') },
      { say: 'Nézzünk egy példát! Ha egy szám osztható 6-tal, akkor páros. Ez igaz: a 6-tal osztható számok mind a páros számok között vannak.',
        show: [{ t: 'venn', id: 'mf', h: 340, pool: false, u: { label: 'egész számok', x: 10, y: 10, w: 1660, h: 320, lx: 1480, ly: 285 },
          sets: [{ name: 'P', label: 'páros', cx: 700, cy: 170, rx: 520, ry: 140, tone: 'blue', lx: 1010, ly: 130 },
            { name: 'H', label: '6-tal osztható', cx: 520, cy: 175, rx: 260, ry: 92, tone: 'green', lx: 520, ly: 140 }],
          items: [{ v: '12', x: 520, y: 210, size: 60 }, { v: '4', x: 900, y: 210, size: 60 }] },
        igaz('Ha egy szám osztható 6-tal, akkor páros.')] },
      { say: 'A megfordítása: ha egy szám páros, akkor osztható 6-tal. Ez már hamis! Ellenpélda a 4: páros, de 6-tal nem osztható.',
        show: [{ t: 'do', id: 'mf', put: [0, 1], ring: [1], tone: 'red' }, hamis('Ha egy szám páros, akkor osztható 6-tal.     Ellenpélda: 4')] },
      { say: 'Jól jegyezd meg: abból, hogy egy állítás igaz, nem következik, hogy a megfordítása is az!',
        show: jegyzet('Igaz állítás megfordítása lehet hamis. Mindig <b>külön</b> vizsgáld meg!') },
    ] },
    // 10
    { kicker: 'Megfordítás', title: '„Akkor és csak akkor”', steps: [
      { say: 'Van, amikor mindkét irány igaz. Például: ha egy szám osztható 10-zel, akkor 0-ra végződik. Ez igaz.',
        show: igaz('Ha egy szám osztható 10-zel, akkor 0-ra végződik.') },
      { say: 'Fordítva: ha egy szám 0-ra végződik, akkor osztható 10-zel. Ez is igaz!',
        show: igaz('Ha egy szám 0-ra végződik, akkor osztható 10-zel.') },
      { say: 'Ilyenkor a kettőt egy mondatba is összevonhatjuk: egy szám akkor és csak akkor osztható 10-zel, ha 0-ra végződik.',
        show: kiemelt('green', 'Akkor és csak akkor  ( ⟺ )', 'Egy szám <b>akkor és csak akkor</b> osztható 10-zel, ha 0-ra végződik.') },
      { say: 'Ugyanezt jelenti a „pontosan akkor” is. Ha ilyet látsz, két állítást kell ellenőrizned: az egyik irányt és a másikat is.',
        show: jegyzet('„Pontosan akkor” = „akkor és csak akkor”: <b>mindkét irányt</b> ellenőrizd!') },
    ] },
    // 11
    { kicker: 'Minden, van olyan', title: '„Minden” és „van olyan”', steps: [
      { say: 'Kétféle állítást nagyon szeretnek az érettségin. Az első így kezdődik: minden. Ez mindenkire vonatkozik, kivétel nélkül.',
        show: kiemelt('blue', 'Minden…', 'Cáfolni <b>egyetlen ellenpélda</b> elég.') },
      { say: 'Például: minden prímszám páratlan. Keress kivételt! A 2 prímszám, és páros. Tehát az állítás hamis.',
        show: hamis('Minden prímszám páratlan.     Ellenpélda: 2') },
      { say: 'A másik így kezdődik: van olyan. Itt elég egyetlen jó példát mutatni.',
        show: kiemelt('green', 'Van olyan…', 'Igazolni <b>egyetlen jó példa</b> elég.') },
      { say: 'Például: van olyan prímszám, amelyik páros. Ez igaz, mert a 2 ilyen.',
        show: igaz('Van olyan prímszám, amelyik páros.     Példa: 2') },
    ] },
    // 12
    { kicker: 'Minden, van olyan', title: 'Hogyan tagadjuk őket?', steps: [
      { say: 'És most a kettő összeér! Ha a „minden” állítás nem igaz, akkor van legalább egy kivétel.',
        show: kiemelt('purple', 'A szabály', 'minden   ⟷   van olyan,      és a tulajdonságot is tagadjuk') },
      { say: 'Minden diák szereti a matekot. A tagadása: van olyan diák, aki nem szereti a matekot.',
        show: [sor('blue', 'A', '<b>Minden</b> diák szereti a matekot.'), sor('red', '¬', '<b>Van olyan</b> diák, aki <b>nem</b> szereti a matekot.')] },
      { say: 'Fordítva is működik. Van olyan ablak, amelyik nyitva van. A tagadása: minden ablak csukva van.',
        show: [sor('blue', 'A', '<b>Van olyan</b> ablak, amelyik nyitva van.'), sor('red', '¬', '<b>Minden</b> ablak csukva van.')] },
      { say: 'Ezt így is mondhatod: egyik ablak sincs nyitva, vagy nincs olyan ablak, amelyik nyitva van. Ezek mind ugyanazt jelentik!',
        show: jegyzet('Ugyanaz másképp: „egyik sincs nyitva”, „nincs olyan, amelyik nyitva van”') },
    ] },
    // 13
    { kicker: 'Csapda', title: 'A leggyakoribb hiba', steps: [
      { say: 'Van egy hiba, amit nagyon sokan elkövetnek. Mi a tagadása ennek: minden diák szereti a matekot?',
        show: sor('blue', 'A', '<b>Minden</b> diák szereti a matekot.') },
      { say: 'Sokan azt mondják: egyik diák sem szereti a matekot. Ez hibás!',
        show: sor('red', '✗', 'Egyik diák sem szereti a matekot.', 'Hibás') },
      { say: 'Miért? Képzelj el egy osztályt, ahol a fele szereti, a fele nem! Ekkor a „minden” hamis. De az „egyik sem” is hamis! Pedig az állítás és a tagadása közül az egyiknek mindig igaznak kell lennie.',
        show: kiemelt('amber', 'Próba', 'Ha az osztály fele szereti:  „minden” ⟶ H,   „egyik sem” ⟶ H.   Nem lehet mindkettő hamis!') },
      { say: 'A helyes tagadás: van olyan diák, aki nem szereti a matekot. Vagy egyszerűen: nem minden diák szereti a matekot.',
        show: sor('green', '✓', 'Van olyan diák, aki nem szereti.   =   Nem minden diák szereti.', 'Helyes') },
    ] },
    // 14
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az állítás: minden páros szám osztható 4-gyel. Három kérdésem van. Igaz-e? Mi a tagadása? És mi a megfordítása ennek: ha egy szám páros, akkor osztható 4-gyel?',
        show: { t: 'feladat', n: 0, szint: 2, html: 'Állítás: „Minden páros szám osztható 4-gyel.”\na) Igaz vagy hamis?    b) Tagadd!\nc) Fordítsd meg: „Ha egy szám páros, akkor osztható 4-gyel.” Igaz a megfordítása?' } },
      SZUNET(),
      { say: 'Az a) rész: hamis. Ellenpélda a 6: páros, de 4-gyel nem osztható.', show: sor('red', 'a', 'Hamis.   Ellenpélda: 6') },
      { say: 'A b) rész: van olyan páros szám, amelyik nem osztható 4-gyel.', show: sor('purple', 'b', '<b>Van olyan</b> páros szám, amely <b>nem</b> osztható 4-gyel.') },
      { say: 'A c) rész: ha egy szám osztható 4-gyel, akkor páros. Ez igaz! Látod, itt az eredeti állítás hamis, a megfordítása viszont igaz.',
        show: sor('green', 'c', 'Ha egy szám osztható 4-gyel, akkor páros.   Ez igaz.') },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Az „és” csak akkor igaz, ha mindkettő igaz. A „vagy” akkor is, ha csak az egyik.',
        show: sor('blue', '1', 'és: mindkettő igaz      vagy: legalább az egyik igaz') },
      { say: 'A „ha, akkor” egyetlen esetben hamis: ha a feltétel teljesül, a következmény viszont nem.',
        show: sor('indigo', '2', 'ha A, akkor B: csak akkor hamis, ha A igaz és B hamis') },
      { say: 'A megfordításnál megcseréled a két részt, és külön megvizsgálod, hogy igaz-e.',
        show: sor('purple', '3', 'megfordítás: csere, és <b>külön</b> vizsgálat') },
      { say: 'A „minden” tagadása: van olyan, amelyik nem.', show: sor('red', '4', '„minden” tagadása: <b>„van olyan, amely nem”</b>') },
      { say: 'A következő videóban igazi érettségi feladatokon próbáljuk ki. Ügyes voltál, szia!',
        show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
