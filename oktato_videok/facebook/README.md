# DiákZóna Facebook-oldal

Az oldal: facebook.com/1419745204566056 („Diákzóna”, a nagy Z-t a Facebook névszabálya nem engedi).
A kulcsok és a tokenek NEM itt vannak, hanem a tárolón kívül: `C:\Users\István\Documents\facebook_diakzona.txt`.
**A tároló nyilvános: ide token, jelszó, diáknév, diákarc nem kerülhet.**

## A terv
| Fájl | Miről szól |
|---|---|
| [terv/01_strategia.md](terv/01_strategia.md) | célok, célcsoportok, a 7 tartalmi pillér, hangnem, mérés |
| [terv/02_sorozatok.md](terv/02_sorozatok.md) | a sorozatok epizódlistája (kb. 100 téma) |
| [terv/03_naptar_2027_tavasz.md](terv/03_naptar_2027_tavasz.md) | heti ritmus; januári napi bontás; február–május heti bontás |
| [terv/04_gyartas_es_automatizalas.md](terv/04_gyartas_es_automatizalas.md) | hogyan készülnek a videók és a képek, és hogyan mennek ki maguktól |
| [terv/05_teendok.md](terv/05_teendok.md) | nyitott kérdések, fejlesztési feladatok, a tanár teendői |

## Mappák (a terv szerint, a gyártás indulásakor jönnek létre)
```
facebook/
  boritokep.html, render.js     borítókép (node facebook/render.js)
  terv/                         ez a terv
  sablonok/                     képes posztok HTML-sablonjai (fejtörő, élő óra, idézet…)
  posztok/2027-01/              havi posztsor: egy poszt = egy mappa
      2027-01-04_bemutatkozas/  poszt.md (időpont, szöveg, link) + kep.png / video.mp4
  felvetel/                     képernyőfelvétel-forgatókönyvek (puppeteer)
```

## Parancsok
```
node facebook/render.js [boritokep]     HTML -> PNG (az oktato_videok/ mappából)
```
