// Bemutatkozás, kitűzött videó. A személyes mondatokat a tanár a saját szavaival mondja.
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
module.exports = { id: 'rovid_12_bemutatkozas', cim: 'Bemutatkozás', reszek: [
  T(['Szia! István vagyok, matematikatanár.', 'Azért csinálom a DiákZónát, mert szerintem a matek mindenkinek mehet, ha érthetően elmagyarázzák.'],
    [cim('Szia, István vagyok! 👋', { kf: [{ s: 1, html: 'Matek,<br>érthetően ✏️', pop: true }] })]),
  A(['A diakzona.hu-n 1. osztálytól az érettségiig találsz matekot.', 'Vannak magyarázatok, kvízek és játékok. Ha tanár vagy, eszközök is az óráidhoz.', 'Az érettségizőket próbaérettségi, villámteszt és korábbi feladatsorok várják.'], [
    fo('diakzona.hu', 255, { kezdet: true, kf: [{ s: 2, html: 'Érettségi 🎓', pop: true }] }),
    k('1. osztálytól az érettségiig', 90, 370, { d: 1.4, irdur: 1.5, kf: [{ s: 2, op: 0, dur: 0.2 }] }),
    ...[['📖', 'magyarázatok'], ['❓', 'kvízek'], ['🎮', 'játékok'], ['🧰', 'tanári eszközök']].map((q, i) => sav(q.join(' '), 180, 590 + i * 160, 660, { s: 1, d: 0.6 + i * 0.8, h: 130, kf: [{ s: 2, op: 0, dur: 0.2 }] })),
    telefon('proba.jpg', { s: 2, d: 0.3 , kf: [{ s: 2, d: 1.9, x: -700, dur: 0.5 }] }), telefon('villam.jpg', { x: 1180, s: 2, d: 0.3, kf: [{ s: 2, d: 1.9, x: 250, dur: 0.5 }, { s: 2, d: 3.4, x: -700, dur: 0.5 }] }),
    telefon('oh.jpg', { x: 1180, s: 2, d: 0.3, kf: [{ s: 2, d: 3.4, x: 250, dur: 0.5 }] })]),
  T(['Itt minden nap kapsz tőlem egy rövid matekos fejtörőt.', 'Olyat, amin tényleg el lehet gondolkodni. Kövess be, és tarts velem!'],
    [cim('Minden nap egy<br>fejtörő 🧠', { kf: [{ s: 1, d: 2.4, html: 'Kövess be! 🔔', pop: true }] }), pirula('diakzona.hu', { s: 1, d: 2.6 })]),
] };
