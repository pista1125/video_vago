// Rövid videó: Mennyibe kerül a toll? (forrás: érettségi 6.2 feladatmegoldás fejtörője)
const sor = (bal, jobb) => `<span style="font-size:114px"><span class="bal">${bal}</span> = ${jobb}</span>`;
module.exports = {
  id: 'rovid_01_toll',
  cim: 'Mennyibe kerül a toll?',
  reszek: [
    { tipus: 'tanar',
      lepesek: [{ say: 'Mennyibe kerül a toll? Ezt nagyon könnyű elrontani!' }],
      els: [{ cls: 'cim', html: 'Mennyibe kerül<br>a toll? 🖊️', x: 110, y: 270, w: 860, kezdet: true }] },

    { tipus: 'anim',
      lepesek: [
        { say: 'Egy tolltartó és egy toll együtt 1100 forint.' },
        { say: 'A tolltartó 1000 forinttal drágább, mint a toll.' },
        { say: 'Te mit mondanál?', pause: 3 },
      ],
      els: [
        { cls: 'emoji', html: '👝', x: 150, y: 260, w: 300, d: 0.3 },
        { cls: 'focim', html: '+', x: 480, y: 330, w: 120, d: 0.9 },
        { cls: 'emoji', html: '🖊️', x: 630, y: 260, w: 300, d: 0.9 },
        { cls: 'kezi', html: 'együtt 1100 Ft', x: 185, y: 510, ir: true, d: 1.7 },
        { cls: 'kisemoji', html: '👝', x: 60, y: 750, w: 140, h: 120, s: 1 },
        { cls: 'sav s', html: '?', x: 210, y: 750, w: 120, h: 120, s: 1 },
        { cls: 'sav', html: '+ 1000 Ft', x: 342, y: 750, w: 560, h: 120, s: 1, d: 0.7 },
        { cls: 'kisemoji', html: '🖊️', x: 60, y: 910, w: 140, h: 120, s: 1, d: 1.8 },
        { cls: 'sav s', html: '?', x: 210, y: 910, w: 120, h: 120, s: 1, d: 1.8 },
        { cls: 'kezi', html: '<span style="color:var(--lila)">Te mit mondanál?</span>', x: 120, y: 1045, s: 2, ir: true, irdur: 0.8 },
        { ora: 3, cls: 'ora', x: 410, y: 1205, w: 170, h: 170, s: 2, d: 1.4 },
      ] },

    { tipus: 'tanar',
      lepesek: [
        { say: 'Ha 100 forintot mondtál, nézd csak!' },
        { say: 'Akkor a tolltartó 1100 lenne, és együtt már 1200-at fizetnél.' },
      ],
      els: [
        { cls: 'cim', html: '100 forint? 🤔', x: 110, y: 250, w: 860, kezdet: true, kf: [{ s: 1, d: 2.4, html: '100 forint? ❌', pop: true }] },
        { cls: 'hiba', html: '1100 + 100 = 1200 Ft', x: 150, y: 450, w: 780, h: 140, s: 1, d: 2 },
      ] },

    { tipus: 'anim',
      lepesek: [
        { say: 'Vedd el azt az 1000 forintot, amennyivel a tolltartó drágább!' },
        { say: 'Marad 100 forint.' },
        { say: 'Ez két egyforma rész, tehát a toll 50 forint,' },
        { say: 'a tolltartó pedig 1050.' },
        { say: 'Ellenőrizzük: 1050 meg 50, az pont 1100.' },
      ],
      els: [
        { cls: 'focim', html: 'Együtt 1100 Ft', x: 60, y: 255, w: 960, kezdet: true, kf: [{ s: 1, html: 'Marad 100 Ft', pop: true }, { s: 3, html: 'Együtt 1100 Ft', pop: true }] },
        { cls: 'kisemoji', html: '👝', x: 60, y: 420, w: 140, h: 120, kezdet: true },
        { cls: 'sav s', html: '?', x: 210, y: 420, w: 120, h: 120, kezdet: true, kf: [{ s: 2, sc: 1.12, dur: 0.25 }, { s: 2, d: 0.5, sc: 1, dur: 0.25 }, { s: 2, d: 2.2, html: '50', pop: true }] },
        { cls: 'sav', html: '+ 1000 Ft', x: 342, y: 420, w: 600, h: 120, kezdet: true, kf: [{ s: 0, d: 1.2, x: 1120, op: 0, dur: 0.9 }, { s: 3, x: 342, op: 1, dur: 0.6 }, { s: 3, d: 0.9, html: '+ 1000 = 1050 Ft', pop: true }] },
        { cls: 'kisemoji', html: '🖊️', x: 60, y: 580, w: 140, h: 120, kezdet: true },
        { cls: 'sav s', html: '?', x: 210, y: 580, w: 120, h: 120, kezdet: true, kf: [{ s: 2, sc: 1.12, dur: 0.25 }, { s: 2, d: 0.5, sc: 1, dur: 0.25 }, { s: 2, d: 2.2, html: '50', pop: true }] },
        { cls: 'kezi', html: sor('1100 − 1000', '100'), egyenlo: 570, y: 755, s: 0, d: 2.3, ir: true, irdur: 1.6 },
        { cls: 'kezi', html: sor('100 : 2', '50'), egyenlo: 570, y: 890, s: 2, d: 1, ir: true, irdur: 1.1 },
        { cls: 'kezi', html: sor('1050 + 50', '1100') + ' <span style="color:var(--zold)">✓</span>', egyenlo: 570, y: 1025, s: 4, d: 1, ir: true, irdur: 1.6 },
        { cls: 'valasz', html: 'A toll 50 Ft', x: 190, y: 1195, w: 620, h: 150, s: 4, d: 3.0 },
      ] },

    { tipus: 'tanar',
      lepesek: [
        { say: 'Az érettségin is ezért éri meg ellenőrizni.' },
        { say: 'Te mennyit mondtál elsőre? Írd meg kommentben!' },
      ],
      els: [
        { cls: 'cim', html: 'Ellenőrizz! ✅', x: 110, y: 270, w: 860, kezdet: true, kf: [{ s: 1, html: 'Te mennyit<br>mondtál? 💬', pop: true }] },
        { cls: 'pirula', html: 'DiákZóna · érettségi matek', x: 190, y: 1260, w: 620, h: 90, s: 1, d: 0.4 },
      ] },
  ],
};
