# Scamă și Blană — Furnicarul

Moodboard scenografic interactiv, construit ca website static.

## Deschidere

Deschide `index.html` într-un browser modern. Pentru o previzualizare locală poți rula `python3 -m http.server 8080` în acest folder și accesa `http://localhost:8080`.

## Publicare pe Vercel

Publică acest folder ca rădăcină a proiectului. În repository, `index.html`, `vercel.json` și folderul `assets` trebuie să fie la același nivel. Dacă repository-ul conține un folder exterior, setează în Vercel **Root Directory** la `furnicarul-moodboard`.

Nu încărca doar fișierele HTML/CSS/JS: folderul complet `assets/images` este obligatoriu.

## Structură

- `index.html` — conținutul celor 14 planșe
- `styles.css` — sistemul vizual și layout responsive
- `script.js` — progres, animații și lightbox
- `vercel.json` — configurare pentru publicarea statică pe Vercel
- `assets/images/` — referințe și randări scenografice

## Înlocuirea imaginilor

Păstrează numele `hero.png`, `alt.png` și `details.png` pentru a înlocui randările fără modificări în cod. Fotografiile de referință sunt păstrate separat.

## Export PDF

Folosește Print / Save as PDF din browser. Stilurile de print elimină navigația și elementele interactive.

## De validat în producție

Spațiul, dimensiunile, accesul păpușarilor, unghiurile de cameră, lumina, bugetul și mock-up-ul fizic.
