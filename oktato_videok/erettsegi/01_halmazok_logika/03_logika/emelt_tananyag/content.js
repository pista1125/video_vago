// Érettségi · 1. Halmazok és logika · 1.3 Matematikai logika · EMELT SZINTŰ KIEGÉSZÍTŐ
// Forrás: skillup-academy …/01-halmazok-logika/03-logika (theory.tsx, EMELT részek) + emelt szintű OH-feladatok.
// A középszintű tananyagvideóra épül (../tananyag). Az érettségi feladatok a ../emelt_feladatmegoldas videóban vannak. Hangfájlok: 02 … 11.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, SZUNET } = require('../../../../engine/elemek');
const K = (x) => `<span class="kom">${x}</span>`;
const O4 = '1fr 1fr 1.5fr 1.5fr', O3 = '1fr 1fr 2fr';

module.exports = {
  id: 'erettsegi_1_3_emelt_logika',
  course: 'Érettségi · Emelt szint · 1. Halmazok és logika',
  lesson: 'Matematikai logika – emelt szint',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a videó az emelt szintű érettségire készülőknek szól, a témánk a matematikai logika.',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.5 }] },
    { say: 'Egy híres fejtörővel kezdünk! Négy kártya fekszik az asztalon. Az egyik oldalukon betű van, a másikon szám. Ezt látod: A, K, 4, 7. Az állítás: ha az egyik oldalon magánhangzó van, akkor a másikon páros szám. Melyik kártyákat kell megfordítanod, hogy kiderüljön, igaz-e?',
      show: [{ t: 'iras', text: 'A     K     4     7', at: 0.35 }, { t: 'cimke', html: 'Ha magánhangzó ⟹ páros szám', at: 0.6 }] },
    { say: 'Vigyázz, a legtöbben elrontják! Döntsd el most, és a videó közben kiderül, jól választottál-e.',
      show: { t: 'emoji', e: '🤔', at: 0.05 } },
    { say: 'Ma átnézzük, hogyan kell tagadni a „ha, akkor” állítást, mi az a kontrapozíció, mit jelent a szükséges és az elégséges feltétel, és a végén a kizáró vagyot és a De Morgan-azonosságokat.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A „ha–akkor” tagadása', szo: 'tagadni' },
        { html: 'Kontrapozíció', szo: 'kontrapozíció' },
        { html: 'Szükséges és elégséges', szo: 'szükséges' },
        { html: 'Kizáró „vagy”, De Morgan', szo: 'kizáró' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 1.3', title: 'Matematikai logika – emelt szint', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Miben több az emelt szint?', steps: [
      { say: 'A logika emelt szinten is a biztos pontok közé tartozik. Többnyire az első feladatok egyikében bújik meg, 3–4 pontért.',
        show: kiemelt('blue', 'Biztos pontok', 'Gyakran az I. rész első feladataiban, 3–4 pontos kérdésként') },
      { say: 'Kérhetik, hogy fogalmazd meg egy állítás megfordítását, és döntsd el, igaz-e.', show: sor('purple', '1', 'megfordítás + logikai érték + <b>indoklás</b>') },
      { say: 'Itt már logikai jelekkel is találkozol. Ezeket ismerned kell!', show: sor('indigo', '2', 'jelek:   ¬ nem      ∧ és      ∨ vagy      ⟹ ha–akkor      ⟺ pontosan akkor') },
      { say: 'És a logika adja a bizonyítások nyelvét is, erre a következő videóban nagy szükségünk lesz.', show: sor('green', '3', 'a bizonyítások nyelve') },
    ] },
    // 3
    { kicker: 'Ha–akkor', title: 'A „ha A, akkor B” átírása', steps: [
      { say: 'Emlékszel? A „ha A, akkor B” egyetlen esetben hamis: ha A igaz, de B hamis. Nézzük mellette a „nem A vagy B” állítást!',
        show: fej(['A', 'B', 'A ⟹ B', '¬A ∨ B'], O4) },
      { say: 'Ha mindkettő igaz, akkor mindkét oszlop igaz.', show: tabla(['I', 'I', 'I', 'I'], O4) },
      { say: 'Ha A igaz és B hamis, akkor a „nem A” is hamis, a B is. Mindkét oszlop hamis.', show: tabla(['I', 'H', 'H', 'H'], O4) },
      { say: 'Ha pedig A hamis, akkor a „nem A” igaz, tehát mindkét oszlop igaz.', show: [tabla(['H', 'I', 'I', 'I'], O4), tabla(['H', 'H', 'I', 'I'], O4)] },
      { say: 'A két oszlop teljesen egyezik. Tehát a „ha A, akkor B” ugyanazt jelenti, mint a „nem A vagy B”.', show: eredmeny('A ⟹ B   ugyanaz, mint   ¬A ∨ B') },
    ] },
    // 4
    { kicker: 'Ha–akkor', title: 'Hogyan tagadjuk a „ha–akkor”-t?', steps: [
      { say: 'Az állítás: ha esik az eső, akkor viszek esernyőt. Mi a tagadása?', show: sor('blue', 'A', 'Ha esik az eső, <b>akkor</b> viszek esernyőt.') },
      { say: 'Sokan azt mondják: ha esik az eső, akkor nem viszek esernyőt. Ez hibás! Ha nem esik, ez is igaz, és az eredeti is igaz, a kettő tehát nem egymás tagadása.',
        show: sor('red', '✗', 'Ha esik az eső, akkor <b>nem</b> viszek esernyőt.', 'Hibás') },
      { say: 'Mikor szegem meg, amit mondtam? Ha esik az eső, és mégsem viszek esernyőt. Ez a helyes tagadás.',
        show: sor('green', '✓', 'Esik az eső, <b>és</b> nem viszek esernyőt.', 'Helyes') },
      { say: 'Figyeld meg: a „ha, akkor” tagadásában már nincs „ha”! „És” lesz belőle.', show: kiemelt('purple', 'A „ha–akkor” tagadása', '¬(A ⟹ B)   =   A ∧ ¬B      „A, és mégsem B”') },
    ] },
    // 5
    { kicker: 'Kontrapozíció', title: 'Megfordítás és kontrapozíció', steps: [
      { say: 'Induljunk ki egy igaz állításból: ha egy szám osztható 10-zel, akkor páros.', show: igaz('Ha egy szám osztható 10-zel, akkor páros.      A ⟹ B') },
      { say: 'A megfordítása, vagyis amikor csak megcseréljük a két részt, hamis. A 4 páros, de 10-zel nem osztható.', show: hamis('<b>Megfordítás:</b> ha páros, akkor osztható 10-zel.      B ⟹ A') },
      { say: 'És ha megcseréljük, és mindkettőt tagadjuk is? Ha egy szám nem páros, akkor nem osztható 10-zel. Ez igaz! Ezt hívjuk kontrapozíciónak.',
        show: igaz('<b>Kontrapozíció:</b> ha nem páros, akkor nem osztható 10-zel.      ¬B ⟹ ¬A') },
      { say: 'És ez nem véletlen! Az állítás és a kontrapozíciója mindig egyszerre igaz vagy egyszerre hamis. Ugyanazt mondják, csak más szavakkal.',
        show: kiemelt('green', 'Kontrapozíció', 'A ⟹ B   és   ¬B ⟹ ¬A   <b>mindig egyenértékű</b>.') },
      { say: 'Bizonyításnál ez aranyat ér: ha az eredeti nehéz, bizonyítsd helyette a kontrapozícióját!', show: jegyzet('A megfordítás nem egyenértékű az állítással, a kontrapozíció igen!') },
    ] },
    // 6
    { kicker: 'Kontrapozíció', title: 'A videó eleji fejtörő', steps: [
      { say: 'Most már könnyű lesz a kártyás fejtörő! Az állítás: ha magánhangzó, akkor a másik oldalon páros szám van. Melyiket kell megfordítani: A, K, 4, 7?',
        show: [kiemelt('blue', '🃏 A fejtörő', 'Ha az egyik oldalon magánhangzó van, akkor a másikon páros szám.'),
          { t: 'chips', items: [{ tone: 'blue', html: 'A' }, { tone: 'blue', html: 'K' }, { tone: 'blue', html: '4' }, { tone: 'blue', html: '7' }] }] },
      { say: 'Az A-t meg kell fordítani: ha páratlan szám van mögötte, az állítás megdőlt.', show: sor('green', 'A', 'magánhangzó: mögötte páros kell ⟶ <b>megfordítom</b>') },
      { say: 'A K mássalhangzó, arról az állítás nem mond semmit. Nem kell.', show: sor('neutral', 'K', 'mássalhangzó: az állítás nem szól róla ⟶ nem kell') },
      { say: 'A 4-nél hibáznak a legtöbben! Ha mássalhangzó van mögötte, az sem baj. Nem mondtuk, hogy páros szám mögött csak magánhangzó állhat, az a megfordítás lenne!',
        show: sor('neutral', '4', 'páros: mögötte bármi lehet ⟶ nem kell') },
      { say: 'A 7-et viszont meg kell fordítani! A kontrapozíció szerint ha nem páros, akkor nem magánhangzó. Ha magánhangzó van mögötte, az állítás hamis.',
        show: sor('green', '7', 'páratlan: mögötte nem lehet magánhangzó ⟶ <b>megfordítom</b>') },
      { say: 'A helyes válasz tehát: az A és a 7.', show: valasz('Az <b>A</b> és a <b>7</b>') },
    ] },
    // 7
    { kicker: 'Feltételek', title: 'Szükséges és elégséges feltétel', steps: [
      { say: 'A „ha A, akkor B” állítást úgy is mondhatjuk, hogy A elégséges feltétele B-nek: ha A teljesül, az már elég.',
        show: kiemelt('green', 'Elégséges feltétel:  A ⟹ B', '„Osztható 10-zel” <b>elég</b> ahhoz, hogy páros legyen.') },
      { say: 'Ugyanezt B felől nézve: B szükséges feltétele A-nak, mert B nélkül A nem teljesülhet.',
        show: kiemelt('blue', 'Szükséges feltétel:  nélküle nem megy', '„Páros” <b>kell</b> ahhoz, hogy osztható legyen 10-zel – de nem elég.') },
      { say: 'Ha mindkét irány igaz, akkor a feltétel szükséges és elégséges is. Ez a „pontosan akkor”.',
        show: kiemelt('purple', 'Szükséges és elégséges:  A ⟺ B', '„0-ra végződik” <b>pontosan akkor</b>, ha osztható 10-zel.') },
      { say: 'A módszer: mindig rajzold fel a két nyilat, és külön döntsd el mindkettőt!', show: jegyzet('Mindig vizsgáld meg <b>mindkét nyilat</b>!') },
    ] },
    // 8
    { kicker: 'Gyakorlás', title: 'Most te jössz! – Szükséges? Elégséges?', steps: [
      { say: 'Most te jössz! Három feltételről döntsd el, hogy szükséges-e, illetve elégséges-e! Az első: 0-ra végződik, ahhoz, hogy osztható legyen 5-tel. A második: páros, ahhoz, hogy osztható legyen 4-gyel. A harmadik: a számjegyeinek összege osztható 3-mal, ahhoz, hogy a szám osztható legyen 3-mal.',
        show: { t: 'feladat', n: 0, szint: 2, html: 'Szükséges? Elégséges?\n1)  „0-ra végződik”    ahhoz, hogy osztható legyen 5-tel\n2)  „páros”    ahhoz, hogy osztható legyen 4-gyel\n3)  „a számjegyek összege osztható 3-mal”    ahhoz, hogy osztható legyen 3-mal' } },
      SZUNET(),
      { say: 'Az első: ha 0-ra végződik, biztosan osztható 5-tel, tehát elég. De nem szükséges, mert az 15 is osztható 5-tel.', show: sor('green', '1', '<b>elégséges</b>, de nem szükséges      (15)') },
      { say: 'A második: 4-gyel osztható szám biztosan páros, tehát szükséges. De nem elég, mert a 6 páros, és nem osztható 4-gyel.', show: sor('blue', '2', '<b>szükséges</b>, de nem elégséges      (6)') },
      { say: 'A harmadik: ez az oszthatósági szabály, oda-vissza igaz. Szükséges és elégséges is.', show: sor('purple', '3', '<b>szükséges és elégséges</b>') },
    ] },
    // 9
    { kicker: 'Műveletek', title: 'A kizáró „vagy”', steps: [
      { say: 'A matematikában a „vagy” megengedő: mindkettő is teljesülhet. Van viszont egy másik is, a kizáró vagy. Így mondjuk: vagy az egyik, vagy a másik, de nem mindkettő.',
        show: fej(['A', 'B', 'vagy A, vagy B   (A ⊕ B)'], O3) },
      { say: 'Ha mindkettő igaz, akkor ez most hamis! Ez az egyetlen eltérés a megengedő vagyhoz képest.', show: tabla(['I', 'I', 'H'], O3) },
      { say: 'Ha pontosan az egyik igaz, akkor igaz.', show: [tabla(['I', 'H', 'I'], O3), tabla(['H', 'I', 'I'], O3)] },
      { say: 'Ha egyik sem, akkor hamis.', show: tabla(['H', 'H', 'H'], O3) },
      { say: 'Ha a feladatban azt olvasod, hogy „pontosan az egyik”, akkor ezt kell használni.', show: jegyzet('Jelzőszavak:  „pontosan az egyik”,  „vagy…, vagy…”,  „de nem mindkettő”') },
    ] },
    // 10
    { kicker: 'Műveletek', title: 'De Morgan a logikában', steps: [
      { say: 'A halmazos videóból ismerős lehet: ha a tagadást beviszed a zárójelbe, a jel megfordul.',
        show: kiemelt('blue', 'De Morgan-azonosságok', '¬(A ∨ B) = ¬A ∧ ¬B            ¬(A ∧ B) = ¬A ∨ ¬B') },
      { say: 'Példa: nem igaz, hogy kávét vagy teát kérek. Vagyis nem kérek kávét, és nem kérek teát.', show: sor('purple', '1', 'nem (kávé <b>vagy</b> tea)   =   nem kávé <b>és</b> nem tea') },
      { say: 'A másik: nem igaz, hogy x nagyobb, mint 2, és kisebb, mint 5. A tagadása: x legfeljebb 2, vagy legalább 5.',
        show: sor('indigo', '2', 'nem (x &gt; 2 <b>és</b> x &lt; 5)   =   x ≤ 2 <b>vagy</b> x ≥ 5') },
      { say: 'Tipikus hiba, hogy az „és” benne marad. De olyan szám nincs, amelyik egyszerre legfeljebb 2 és legalább 5!', show: jegyzet('Tagadásnál az „és”-ből <b>„vagy”</b> lesz, és fordítva!') },
    ] },
    // 11
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A „ha A, akkor B” tagadása: A, és mégsem B.', show: sor('purple', '1', '¬(A ⟹ B)   =   A ∧ ¬B') },
      { say: 'A kontrapozíció egyenértékű az állítással, a megfordítás nem.', show: sor('green', '2', 'A ⟹ B   egyenértékű:   ¬B ⟹ ¬A      (a megfordítás nem!)') },
      { say: 'Elégséges: ha teljesül, az elég. Szükséges: nélküle nem megy. Mindig mindkét nyilat vizsgáld!', show: sor('blue', '3', 'elégséges: elég      szükséges: nélküle nem megy') },
      { say: 'Tagadásnál az „és” és a „vagy” helyet cserél.', show: sor('indigo', '4', 'De Morgan:   ¬(A ∧ B) = ¬A ∨ ¬B') },
      { say: 'Az érettségi feladatokat a következő, feladatmegoldó videóban oldjuk meg együtt. Ügyes voltál, szia!', show: eredmeny('Jönnek az érettségi feladatok! 💪') },
    ] },
  ],
};
