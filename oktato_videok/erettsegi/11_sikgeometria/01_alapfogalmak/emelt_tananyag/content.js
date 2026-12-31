// Érettségi · Emelt szint · 11. Síkgeometria · 11.1 Alapfogalmak, szögek, ponthalmazok · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/11-sikgeometria/01-geometriai-alapfogalmak (theory.tsx, examples.tsx); weboldal-kulcs: e-geometriai-alapfogalmak.
// Csak elmélet és kidolgozott minták: ponthalmaz-tételek kétirányú bizonyítása, két metsző egyenes szögfelezőpárja,
// összetett ponthalmazok és a megoldások száma (diszkusszió), szerkesztési feladat elemzése. Feladatok: ../emelt_feladatmegoldas.
// Visszautalás: a négy nevezetes ponthalmaz – 11.1 közép; egybevágósági alapesetek – 11.5; Pitagorasz-tétel – 11.2; „ha … akkor” és megfordítás – 1.3, 1.4.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16. Ábrák: ../abrak111.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../abrak111');

const telj = (e) => ({ ...e, teljes: true });
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 600 });

const FBIZ = G.felezoBiz({ sz: 600 });
const SZBIZ = G.szogfelezoBiz({ sz: 540 });
const SZPAR = G.szogPar({ alfa: 50, sz: 620 });
const KORTAV = G.korTav({ sz: 460 });
const KINCS = G.kincs({ sz: 500 });
const KDISZ = G.kincsDisz({ sz: 1500 });
const EKOR = G.egyenesKor({ sz: 1500 });
const KETE = G.ketEgyenes({ alfa: 60, sz: 600 });
const SZERK = G.szerk({ sz: 600 });

module.exports = {
  id: 'erettsegi_11_1_emelt_alapfogalmak',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Ponthalmazok, bizonyítás, szerkesztés',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a ponthalmazokat visszük emelt szintre: bizonyítás, összetett feltételek és szerkesztési feladatok.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy kalóztérkép szerint a kincs a tölgyfától és a fenyőfától egyenlő messze van, és az ösvénytől pontosan 3 lépésre. Hány helyen kell ásnod?',
      show: [{ t: 'emojik', e: ['🗺️', '🌳', '🌲'], at: 0.15 }, { t: 'iras', text: 'PA = PB  és  3 lépés az ösvénytől', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a videó közepén megmutatom, és kiderül, hogy nem mindig ugyanannyi.',
      show: [{ t: 'emoji', e: '💰', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'A témák: a ponthalmaz-tételek bizonyítása két irányban, két metsző egyenes szögfelezői, összetett ponthalmazok és a megoldások száma, végül a szerkesztési feladat.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Kétirányú bizonyítás', szo: 'két irányban' }, { html: 'Szögfelezőpár', szo: 'szögfelezői' },
        { html: 'Hány megoldás?', szo: 'megoldások' }, { html: 'Szerkesztési feladat', szo: 'szerkesztési' }] } },
    { say: 'Körzőt, vonalzót elő, és kezdjük!', show: [{ t: 'emojik', e: ['📏', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.1', title: 'Ponthalmazok, bizonyítás, szerkesztés', steps: [] },
    // 2
    { kicker: 'Az emelt érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten a ponthalmazok ritkán önálló feladatok. Inkább eszközök: egy bizonyítás, egy koordinátageometriai vagy egy szerkesztési feladat része.',
        show: kiemelt('purple', 'Ponthalmaz mint eszköz', 'Két vagy több feltétel ⟶ a ponthalmazok metszete ⟶ hány megoldás van?') },
      { say: 'Az első típus: bizonyítsd be, hogy egy alakzat pontosan egy feltétel ponthalmaza. Ehhez két irány kell.', show: sor('blue', '1', 'bizonyítás: „pontosan azok a pontok” ⟶ <b>két irány</b>') },
      { say: 'A második: egyszerre két feltétel, például két ponttól egyenlő messze és egy egyenestől adott távolságra. A megoldás a két ponthalmaz közös része.', show: sor('green', '2', 'összetett feltétel: H₁ ∩ H₂') },
      { say: 'A harmadik a diszkusszió: az adatoktól függően hány megoldás van. Nulla, egy, kettő, vagy végtelen sok.', show: sor('amber', '3', 'diszkusszió: 0, 1, 2, … vagy végtelen sok megoldás – <b>minden esetet</b> vizsgálj!') },
      { say: 'És a negyedik: a szerkesztési feladat. Itt is ponthalmazokkal keresed a hiányzó csúcsot, és meg kell mondanod, hány megoldás van.', show: sor('purple', '4', 'szerkesztés: elemzés, szerkesztés, bizonyítás, diszkusszió') },
    ] },
    // 3
    { kicker: 'Ponthalmaz', title: 'Mit jelent: pontosan azok a pontok?', steps: [
      { say: 'A H alakzat a T tulajdonságú pontok halmaza, ha két dolog teljesül. Az első: a H minden pontja T tulajdonságú. A második: minden T tulajdonságú pont benne van H-ban.',
        show: kiemelt('purple', 'H a T tulajdonság ponthalmaza', '1. P ∈ H  ⟹  P-re igaz T      2. P-re igaz T  ⟹  P ∈ H') },
      { say: 'Ha csak az első irányt bizonyítod, nem zártad ki, hogy H-n kívül is van jó pont. Ha csak a másodikat, akkor azt, hogy H-ban van rossz pont.',
        show: sor('blue', '!', 'csak az 1. irány: lehet jó pont H-n <b>kívül</b> is;   csak a 2. irány: lehet <b>rossz</b> pont H-ban') },
      { say: 'Egy példa: az A-tól és B-től egyenlő messze lévő pontok. A felezőpont jó pont, de nem ez a ponthalmaz: a második irány hiányzik, sok más jó pont is van.',
        show: sor('red', '1', '„PA = PB pontjai: az F felezőpont” – az 1. irány igaz, a 2. nem (a felezőmerőleges többi pontja is jó)') },
      { say: 'A másik irányból: az AB egyenesre merőleges összes egyenes együtt tartalmaz minden jó pontot, de rengeteg rossz pontot is.',
        show: sor('red', '2', '„az AB-re merőleges egyenesek” – a 2. irány igaz, az 1. nem (a legtöbb pontjuk rossz)') },
      { say: 'A második irányt gyakran fordítva bizonyítjuk: ha P nincs H-ban, akkor nem T tulajdonságú. Ez ugyanaz, a kontrapozíció.',
        show: jegyzet('A 2. irány helyett: P ∉ H ⟹ P-re nem igaz T (kontrapozíció, 1.3).') },
    ] },
    // 4
    { kicker: 'Bizonyítás', title: 'A felezőmerőleges tétele, két irányban', steps: [
      { say: 'Az első irány: legyen P a felezőmerőlegesen. Ha P éppen F, kész vagyunk. Különben nézd a PFA és a PFB háromszöget!',
        show: [GR('b', FBIZ, 'az AB szakasz, a felezőmerőleges, a P pont és a két háromszög', 600), cs('b', { mutat: ['P', 't1', 't2'] }), sor('blue', '1', 'P ∈ f, P ≠ F:   PFA △ és PFB △')] },
      { say: 'AF egyenlő FB, a PF oldal közös, és a közbezárt szög mindkettőben derékszög. Két oldal és a közbezárt szög egyezik, tehát a háromszögek egybevágók, és PA egyenlő PB.',
        show: [cs('b', { mutat: ['jel'] }), sor('blue', '→', 'AF = FB,  PF közös,  PFA∠ = PFB∠ = 90°   ⟶   egybevágók   ⟶   PA = PB')] },
      { say: 'A második irány: legyen PA egyenlő PB. Ha P az AB egyenesen van, akkor csak F lehet. Különben a PAB háromszög egyenlő szárú.',
        show: sor('purple', '2', 'PA = PB:   P ∈ AB ⟶ P = F;   különben PAB △ egyenlő szárú') },
      { say: 'Most a PFA és a PFB háromszög három oldala egyezik: PA egyenlő PB, AF egyenlő FB, PF közös. Tehát egybevágók, és az F-nél lévő két szög egyenlő. Mivel mellékszögek, mindkettő 90 fok: P a felezőmerőlegesen van.',
        show: sor('purple', '→', 'három oldal egyezik ⟶ PFA∠ = PFB∠, és összegük 180° ⟶ mindkettő 90° ⟶ P ∈ f') },
      { say: 'Egy bónusz: ha egy Q pont nincs a felezőmerőlegesen, akkor a hozzá közelebbi pont felé esik. Ha QB kisebb, mint QA, akkor Q a B-t tartalmazó félsíkban van.',
        show: [cs('b', { mutat: ['Q'] }), jegyzet('QB < QA ⟺ Q a B felőli nyílt félsíkban van (f a határ).')] },
    ] },
    // 5
    { kicker: 'Bizonyítás', title: 'A szögfelező tétele, két irányban', steps: [
      { say: 'A szögfelező tétele: a szög belsejében a két szártól egyenlő távolságra lévő pontok halmaza a szögfelező. Az első irány: P a szögfelezőn van. Bocsáss merőlegest a két szárra!',
        show: [GR('g', SZBIZ, 'a szög, a szögfelező, a P pont és a két derékszögű háromszög', 540), cs('g', { mutat: ['f', 'P'] }), sor('blue', '1', 'P a felezőn:   OT₁P △ és OT₂P △ derékszögűek')] },
      { say: 'A két derékszögű háromszögben az OP átfogó közös, és az O-nál lévő szögek egyenlők. Ezért egybevágók, és PT egy egyenlő PT kettő.',
        show: [cs('g', { mutat: ['t1', 't2', 'jel'] }), sor('blue', '→', 'OP közös,  T₁OP∠ = T₂OP∠,  derékszög   ⟶   egybevágók   ⟶   PT₁ = PT₂')] },
      { say: 'A második irány: PT egy egyenlő PT kettő. A két derékszögű háromszögben két oldal egyezik, és a nagyobbikkal szemközti szög, a derékszög is. Ezért egybevágók.',
        show: sor('purple', '2', 'PT₁ = PT₂,  OP közös,  a nagyobbikkal (OP) szemközti szög 90°   ⟶   egybevágók') },
      { say: 'Így az O-nál lévő két szög egyenlő, vagyis P a szögfelezőn van. Kész a bizonyítás.', show: sor('purple', '→', 'T₁OP∠ = T₂OP∠   ⟶   P a szögfelezőn van') },
      { say: 'Figyeld meg: a második iránynál nem elég azt mondani, hogy két oldal egyezik. Az egybevágósághoz a két oldallal szemközti szög is kell, itt a derékszög. Az alapesetekről a 11.5-ös videó szól.',
        show: jegyzet('Két oldal + a nagyobbikkal szemközti szög: ez az egybevágósági alapeset (11.5).') },
    ] },
    // 6
    { kicker: 'Szögfelezőpár', title: 'Két metsző egyenestől egyenlő távolságra', steps: [
      { say: 'Mi a helyzet, ha nem egy szög két szárától, hanem két teljes, metsző egyenestől kérdezzük az egyenlő távolságot? A két egyenes négy szögtartományt alkot, és mindegyikben vannak jó pontok.',
        show: [GR('p', SZPAR, 'két metsző egyenes és a két szögfelező egyenes', 620), cs('p', { mutat: ['P'] }), sor('blue', '1', 'két <b>egyenes</b> ⟶ 4 szögtartomány, mindegyikben van jó pont')] },
      { say: 'A ponthalmaz két egyenes: az egyik a két hegyesszöget, a másik a két tompaszöget felezi.', show: [cs('p', { mutat: ['s1', 's2'] }), sor('purple', '2', 'ponthalmaz: <b>s₁ ∪ s₂</b>, a két szögfelező egyenes')] },
      { say: 'És ez a két egyenes mindig merőleges egymásra! Ha a szög alfa, a mellékszöge 180 mínusz alfa. A felezőik között alfa fele plusz 180 mínusz alfa fele van, és ez 90 fok.',
        show: [cs('p', { mutat: ['iv', 'd'] }), eredmeny('α/2 + (180° − α)/2 = 90°   ⟶   s₁ ⊥ s₂')] },
      { say: 'Itt az alfa 50 fok: a felezők 25 és 65 fokot zárnak be az e egyenessel, és 25 plusz 65 az 90.', show: sor('green', '✓', 'α = 50°:   25° + 65° = 90° ✓') },
      { say: 'A vizsgacsapda: ha a feladat két egyenesről szól, és te csak az egyik szögfelezőt rajzolod meg, a megoldások felét elveszíted.', show: jegyzet('Két metsző EGYENES: két szögfelező egyenes. Szög két SZÁRA: egy szögfelező félegyenes.') },
    ] },
    // 7
    { kicker: 'Ponthalmazok', title: 'A ponthalmazok tára', steps: [
      { say: 'Gyűjtsük össze a ponthalmazokat! A ponttól adott távolságra kör, legfeljebb ennyire körlap.', show: sor('blue', '1', 'O-tól r-re: kör;   legfeljebb r-re: körlap') },
      { say: 'Az egyenestől adott távolságra két párhuzamos egyenes, legfeljebb ennyire a köztük lévő sáv. Két párhuzamostól egyenlő távolságra a középvonal.', show: sor('purple', '2', 'e-től d-re: párhuzamos egyenespár;   két párhuzamostól egyenlő messze: középvonal') },
      { say: 'Két ponttól egyenlő távolságra a felezőmerőleges, két metsző egyenestől egyenlő távolságra a szögfelezőpár.', show: sor('green', '3', 'PA = PB: felezőmerőleges;   két metsző egyenestől: két merőleges szögfelező') },
      { say: 'És egy új: a k körtől d távolságra lévő pontok. Ha d kisebb, mint a sugár, két kör: r plusz d és r mínusz d sugárral. Ha d legalább r, csak a külső kör marad.',
        show: [GR('t', KORTAV, 'egy kör és a tőle d távolságra lévő két koncentrikus kör', 460), cs('t', { mutat: ['ki', 'be', 'd'] }), sor('amber', '4', 'k(O; r)-től d-re: k(O; r + d) és k(O; r − d), ha d < r')] },
      { say: 'Ezekből építjük az összetett feladatokat: minden feltételhez kiválasztasz egy alakzatot a tárból, és a közös pontjaikat keresed.', show: jegyzet('Minden feltételhez egy alakzat a tárból, aztán a közös pontjaik.') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji kérdés: hány helyen áss?', steps: [
      { say: 'És itt a videó eleji kérdés! A kincs a tölgytől, A-tól és a fenyőtől, B-től egyenlő messze van. Ez az első feltétel: a kincs az AB felezőmerőlegesén van.',
        show: [GR('k', KINCS, 'a két fa, az ösvény, a felezőmerőleges és a párhuzamos egyenespár', 500), cs('k', { mutat: ['f'] }), sor('blue', '1', 'PA = PB   ⟶   H₁: az AB felezőmerőlegese (f)')] },
      { say: 'A második feltétel: 3 lépésre az ösvénytől. Ez két párhuzamos egyenes, az ösvény két oldalán.', show: [cs('k', { mutat: ['par'] }), sor('purple', '2', 'd(P, e) = 3   ⟶   H₂: két párhuzamos egyenes, p₁ és p₂')] },
      { say: 'A kincs a kettő közös pontja. A felezőmerőleges mindkét párhuzamost egy-egy pontban metszi: két helyen kell ásnod.', show: [cs('k', { mutat: ['P'] }), sor('green', '3', 'H₁ ∩ H₂ = { P₁; P₂ }')] },
      { say: 'Ez a válasz, ha a felezőmerőleges nem párhuzamos az ösvénnyel. De mi van, ha igen? Nézzük a következő dián!', show: valasz('általában <b>2</b> helyen kell ásnod') },
    ] },
    // 9
    { kicker: 'Diszkusszió', title: 'Nem mindig kettő: a különleges esetek', steps: [
      { say: 'Általános helyzetben az f metszi mindkét párhuzamost, ez két pont.',
        show: [telj(A.abra('d', KDISZ, 'három eset: két pont, nincs pont, végtelen sok pont')), cs('d', { mutat: ['k1'] })] },
      { say: 'Ha viszont AB merőleges az ösvényre, akkor a felezőmerőleges párhuzamos vele. Ha a felezőpont nem éppen 3 lépésre van az ösvénytől, nincs közös pont.',
        show: [cs('d', { mutat: ['k2'] }), sor('red', '1', 'AB ⊥ e és d(F; e) ≠ 3   ⟶   f ∥ p₁, p₂, de nem esik egybe velük:   <b>0</b> megoldás')] },
      { say: 'Ha pedig a felezőpont pontosan 3 lépésre van, a felezőmerőleges egybeesik az egyik párhuzamossal: végtelen sok megoldás van, egy egész egyenes.',
        show: [cs('d', { mutat: ['k3'] }), sor('blue', '2', 'AB ⊥ e és d(F; e) = 3   ⟶   f = p₁:   <b>végtelen sok</b> megoldás')] },
      { say: 'A diszkusszió tehát: ha AB nem merőleges e-re, két megoldás. Ha merőleges, akkor nulla, vagy végtelen sok. Egy megoldás itt sosem lehet.',
        show: eredmeny('AB ⊥̸ e: 2      AB ⊥ e: 0 vagy ∞') },
    ] },
    // 10
    { kicker: 'Diszkusszió', title: 'Egyenes és kör: 0, 1 vagy 2 közös pont', steps: [
      { say: 'Nagyon gyakori, hogy az egyik ponthalmaz egyenes, a másik kör. A közös pontok száma az O középpont és az egyenes távolságától függ.',
        show: [telj(A.abra('e', EKOR, 'egyenes és kör három helyzete')), cs('e', { mutat: ['k1', 'k2', 'k3'] })] },
      { say: 'Ha a d távolság nagyobb a sugárnál, nincs közös pont. Ha egyenlő, az egyenes érinti a kört, egy közös pont. Ha kisebb, két pontban metszi.',
        show: sor('blue', '1', 'd = d(O; f):    d > r ⟶ 0,    d = r ⟶ 1 (érintő),    d < r ⟶ 2') },
      { say: 'Példa: AB egyenlő 10, az O pont 6 centire van az AB felezőmerőlegesétől. Hány olyan P van, amelyre PA egyenlő PB, és OP egyenlő 6 centi? A kör sugara egyenlő a távolsággal: érinti az egyenest, egy megoldás.',
        show: sor('green', '2', 'PA = PB: f;   OP = 6: k(O; 6);   d(O; f) = 6 = r   ⟶   <b>1</b> megoldás') },
      { say: 'Két kör közös pontjai a középpontjaik távolságától függnek: ha ez a két sugár különbsége és összege közé esik, két pont van. Ha éppen az összeg vagy a különbség, egy.',
        show: sor('purple', '3', 'két kör: |r₁ − r₂| < d < r₁ + r₂ ⟶ 2;   d = r₁ + r₂ vagy d = |r₁ − r₂| ⟶ 1;   különben 0') },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az e és az f egyenes 60 fokos szögben metszi egymást. Az a) részben: hány olyan pont van, amely mindkét egyenestől 3 centire van? Hol vannak ezek? A b) részben e párhuzamos f-fel, a távolságuk 6 centi. A c) részben a távolságuk 8 centi. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Hány olyan pont van, amely az e és az f egyenestől is 3 cm-re van, ha\na)  e és f 60°-os szögben metszik egymást (hol vannak ezek a pontok?);     b)  e ∥ f, távolságuk 6 cm;     c)  e ∥ f, távolságuk 8 cm?' }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben az e-től 3 centire két párhuzamos egyenes van, és az f-től is kettő. Két-két egyenes négy pontban metszi egymást.',
        show: [GR('m', KETE, 'két metsző egyenes, a velük párhuzamos egyenespárok és a négy metszéspont', 600), cs('m', { mutat: ['pe', 'pf', 'P'] }), sor('blue', 'a', '2 párhuzamos e-vel × 2 párhuzamos f-fel ⟶ <b>4</b> pont')] },
      { say: 'Ezek a pontok mindkét egyenestől egyenlő messze vannak, ezért a két szögfelezőn fekszenek. Egy rombusz négy csúcsa.', show: [cs('m', { mutat: ['s'] }), sor('purple', 'a', 'a 4 pont a két szögfelezőn van: egy rombusz csúcsai')] },
      { say: 'A b) részben a két párhuzamos között a középvonal pontjai mindkettőtől 3 centire vannak: végtelen sok pont. A c) részben a középvonal 4 centire van: nincs megoldás.',
        show: sor('green', 'b, c', 'b) d = 6: a középvonal, <b>végtelen sok</b> pont;      c) d = 8: <b>nincs</b> ilyen pont') },
      { say: 'Ha az a) részben csak egy pontot találtál, csak egy párhuzamost rajzoltál. Mindkét egyenesnek két párhuzamosa van!', show: jegyzet('Egyenestől 3 cm: két egyenes. 2 × 2 = 4 metszéspont.') },
    ] },
    // 12
    { kicker: 'Szerkesztés', title: 'A szerkesztési feladat négy lépése', steps: [
      { say: 'A szerkesztési feladat megoldása négy részből áll, és mindegyikért pont jár. Az első az elemzés: rajzolj egy vázlatot, mintha kész lenne, és keresd meg, melyik pont milyen ponthalmazon van.',
        show: sor('blue', '1', '<b>elemzés</b>: vázlat, adatok, a hiányzó pont ponthalmazai') },
      { say: 'A második a szerkesztés menete: lépésről lépésre, körzővel és vonalzóval.', show: sor('purple', '2', '<b>szerkesztés</b>: a lépések sorban (körző, vonalzó)') },
      { say: 'A harmadik a bizonyítás: a kapott alakzat tényleg teljesíti a feltételeket.', show: sor('green', '3', '<b>bizonyítás</b>: a megszerkesztett alakzat jó') },
      { say: 'A negyedik a diszkusszió: az adatoktól függően hány megoldás van. Az egybevágó alakzatokat egynek számítjuk.', show: sor('amber', '4', '<b>diszkusszió</b>: hány megoldás? (egybevágók egynek számítanak)') },
      { say: 'Emelt szinten a szerkesztést ritkán kell ténylegesen elvégezni, de az elemzés és a diszkusszió gyakran előkerül.', show: jegyzet('A pont az elemzésért és a diszkusszióért jár – a megoldások száma a lényeg!') },
    ] },
    // 13
    { kicker: 'Szerkesztés', title: 'Háromszög szerkesztése: c, a és a magasság', steps: [
      { say: 'Szerkessz háromszöget, ha az AB oldal 6 centi, a C-hez tartozó magasság 4 centi, és a BC oldal 5 centi! Az elemzés: az AB szakaszt felveheted. Csak a C csúcs hiányzik.',
        show: [GR('s', SZERK, 'az AB szakasz, a két párhuzamos és a B körüli kör', 600), sor('blue', '1', 'c = AB = 6 cm,   m<sub>c</sub> = 4 cm,   a = BC = 5 cm:   csak C a kérdés')] },
      { say: 'C az AB egyenestől 4 centire van: ez a két párhuzamos egyenes, AB két oldalán.', show: [cs('s', { mutat: ['par'] }), sor('purple', '2', 'd(C; AB) = m<sub>c</sub> = 4   ⟶   két párhuzamos egyenes')] },
      { say: 'C a B-től 5 centire van: ez a B középpontú, 5 centi sugarú kör.', show: [cs('s', { mutat: ['kor'] }), sor('purple', '3', 'BC = a = 5   ⟶   k(B; 5)')] },
      { say: 'A szerkesztés: felvesszük AB-t, megrajzoljuk a két párhuzamost és a kört. A metszéspontok a lehetséges C csúcsok. Itt négy ilyen pont van.',
        show: [cs('s', { mutat: ['C'] }), sor('green', '4', 'C ∈ párhuzamos egyenespár ∩ k(B; 5):   C₁, C₂, C₃, C₄')] },
    ] },
    // 14
    { kicker: 'Szerkesztés', title: 'Bizonyítás és diszkusszió', steps: [
      { say: 'A bizonyítás rövid: a C pont a körön van, ezért BC 5. A párhuzamoson van, ezért a távolsága AB-től 4, vagyis a magasság 4. Az AB 6. Minden feltétel teljesül.',
        show: [GR('s', SZERK, 'a két nem egybevágó megoldás', 600), cs('s', { mutat: ['par', 'kor', 'C'] }), sor('blue', '1', 'C ∈ k(B; 5) ⟶ BC = 5;   C a párhuzamoson ⟶ m<sub>c</sub> = 4 ✓')] },
      { say: 'A négy pontból hány háromszög? A C három és a C négy a C egy és a C kettő tükörképe az AB egyenesre, így egybevágó háromszöget adnak. Marad kettő.',
        show: [cs('s', { mutat: ['t1', 't2'] }), sor('purple', '2', 'C₃, C₄: tükörképek ⟶ egybevágók.   Két megoldás: ABC₁ és ABC₂')] },
      { say: 'A két háromszög nem egybevágó, mert az AC oldaluk más. A C egynél a vízszintes távolság A-tól 9, a magasság 4. Pitagorasz-tétellel AC egy négyzet egyenlő 81 plusz 16, az 97, tehát AC egy gyök 97, körülbelül 9,85 centi.',
        show: [lev('AC₁²', '9² + 4²', 'Pitagorasz-tétel', { tone: 'green' }), lev('AC₁²', '97', '√', { tone: 'green' }), lev('AC₁', '√97', '≈ 9,85 cm', { tone: 'green' })] },
      { say: 'A C kettőnél a vízszintes távolság csak 3: AC kettő négyzet egyenlő 9 plusz 16, az 25, tehát AC kettő 5 centi.',
        show: [lev('AC₂²', '3² + 4²', 'Pitagorasz-tétel', { uj: true, tone: 'green' }), lev('AC₂²', '25', '√', { tone: 'green' }), lev('AC₂', '5', 'cm', { tone: 'green' })] },
      { say: 'A diszkusszió: ha a nagyobb, mint a magasság, két megoldás. Ha a egyenlő a magassággal, a kör érinti a párhuzamost, egy megoldás: a B-nél derékszög van. Ha a kisebb, nincs megoldás.',
        show: valasz('a > m<sub>c</sub>: <b>2</b>      a = m<sub>c</sub>: <b>1</b> (derékszög B-nél)      a < m<sub>c</sub>: <b>0</b>') },
    ] },
    // 15
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a ponthalmaz bizonyításánál csak az egyik irányt írod le.', show: sor('red', '1', 'csak „P ∈ H ⟹ T(P)”: hiányzik a megfordítás') },
      { say: 'A második: két metsző egyenesnél csak az egyik szögfelezőt rajzolod meg.', show: sor('red', '2', 'két metsző egyenes ⟶ <b>két</b> szögfelező egyenes') },
      { say: 'A harmadik: az egyenestől adott távolságra csak egy párhuzamos.', show: sor('red', '3', 'egyenestől d-re ⟶ <b>két</b> párhuzamos') },
      { say: 'A negyedik: a diszkusszióból kimarad a különleges eset: érintés, párhuzamosság, egybeesés.', show: sor('red', '4', 'különleges esetek: érint, párhuzamos, egybeesik (0, 1 vagy ∞)') },
      { say: 'Az ötödik: a szerkesztésnél az egybevágó háromszögeket külön megoldásnak számolod.', show: sor('red', '5', 'tükörképek = egybevágók ⟶ egy megoldás') },
    ] },
    // 16
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A ponthalmaz-tétel két irány: H minden pontja jó, és minden jó pont H-ban van.', show: sor('blue', '1', 'P ∈ H ⟹ T(P)   és   T(P) ⟹ P ∈ H') },
      { say: 'A felezőmerőleges és a szögfelező tételét egybevágó háromszögekkel bizonyítjuk.', show: sor('purple', '2', 'bizonyítás: két egybevágó háromszög') },
      { say: 'Két metsző egyenestől egyenlő távolságra: két, egymásra merőleges szögfelező.', show: sor('green', '3', 's₁ ⊥ s₂:   α/2 + (180° − α)/2 = 90°') },
      { say: 'Összetett feltételnél a ponthalmazok metszete a megoldás, és a különleges esetek miatt a megoldások száma változhat.', show: sor('amber', '4', 'H₁ ∩ H₂;   diszkusszió: 0, 1, 2, … vagy ∞') },
      { say: 'A következő videóban emelt szintű feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Ponthalmaz + diszkusszió = emelt pontok! 💪') },
    ] },
  ],
};
