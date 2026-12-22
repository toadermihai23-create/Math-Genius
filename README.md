# Math++

Aplicație de pregătire pentru **Evaluarea Națională – Matematică (clasa a VIII-a)**.

## Pornire

```bash
npm install
npm run dev      # dezvoltare
npm run build    # build de producție în dist/
npm run check    # verifică datele (capitole, barem, formule KaTeX)
```

Local (`npm run dev`): profesor cu PIN implicit `1234` (se schimbă din panoul profesorului).

Pe pagina găzduită pe claude.ai, datele se sincronizează prin baza de date a paginii:
proprietarul paginii intră ca **profesor** (fără PIN), iar elevii intră cu contul lor claude.ai
(trebuie invitați din Share ca *Contributor*, ca să poată trimite rezolvări).

## Cele 3 moduri de învățare

1. **Structura examenului** — simulări complete (Model 2027 cu barem oficial, Simulare 28.04.2026, EN 24.06.2026):
   Subiectul I (6×5p), II (6×5p), III (6 probleme × (2p+3p)), 10p din oficiu, cronometru 2h, notă = total/10.
2. **Pe capitole** — 13 capitole, fiecare cu tipuri de probleme; fiecare tip are o bifă
   (parcurs / punctaj maxim / la profesor) și progres procentual (% parcurs și % corect).
3. **Teorie & formule** — formulele pe capitolele examenului + rezolvări simple care aplică direct formula,
   plus **formularul complet V–VIII** (22 de capitole: Algebră I–X, Geometrie I–XII, ~355 de formule și noțiuni,
   cu exemple rezolvate), legat de capitolele examenului în care se folosește.

## Chestionare, memorare, greșeli

- **Chestionar de probleme (ca la școala de șoferi):** 26 de întrebări grilă din toată materia (sau dintr-o clasă), 30 de minute, admis cu minimum 22 corecte (profesorul poate pune 21). Contoare: rămase / corecte / greșite, „Răspunde mai târziu”; testul se oprește când nu mai poți promova. La final: fiecare întrebare cu răspunsul ales, cel corect și rezolvarea pe pași.
- **Chestionare din formule:** 18, 22 sau 26 de întrebări din toată materia, sau pe fiecare capitol de teorie din formular; admis cu 90%.
- **Memorare:** cartonașe cu toate formulele din formular (enunț → formulă), cu „Știu / Mai repet”.
- **Greșelile mele:** exercițiile corectate cu punctaj incomplet (cu pasul greșit și rezolvarea corectă) și întrebările greșite din chestionare, cu „Refă-le ca chestionar”.
- **Exersează cu filtre:** pe clasă (V–VIII), capitol de examen, capitol de teorie, subiect (I/II/III) și nivel (ușor / mediu / dificil).
- **Geometrie:** fiecare problemă are „Schema problemei” — desenul-tip, ce știu → ce caut → ce teoreme leagă datele → schema de rezolvare; după corectare apar și pașii problemei concrete.

## Instalare și sincronizare

- Pe claude.ai pagina se poate instala ca aplicație pe calculator (Mac / Windows / Linux) din aplicația Claude desktop — butonul „Instalează” apare pe ecranul principal. Contul claude.ai poate fi deschis cu Google.
- La deschidere se afișează imediat ultima copie a datelor (cache pe dispozitiv), apoi se actualizează live. Scrierile apar instant și se trimit în fundal; indicatorul arată „se salvează / sincronizat”.
- Fiecare încercare la un chestionar este un document separat (`u/{elev}/quiz/{id}`).

## Rezolvare pe pași

- **Subiectele I și II (grilă):** fiecare pas are **două variante** (una corectă). Elevul alege la fiecare pas,
  apoi răspunsul final. **5p doar dacă drumul ales este corect până la capăt** (altfel 0p, ca în barem).
- **Subiectul III:** elevul construiește rezolvarea pas cu pas, pe pașii barem-ului: la fiecare pas alege una din 4 variante (una corectă, trei cu greșeli tipice), iar pasul ales se adaugă la rezolvare; la geometrie figura se completează cu fiecare pas. Punctajul automat = punctele pașilor aleși corect; profesorul vede pașii aleși, cu baremul precompletat, și poate ajusta.
  Rezolvarea se afișează pe structura barem-ului (subpunct → pași → puncte). La geometrie (III.4–6)
  fiecare pas are **figura lui**: construcțiile pasului (înălțimi, unghiuri drepte, triunghiuri asemenea)
  sunt evidențiate, iar figura se construiește pas cu pas.
- **Răspunsurile (rezolvarea pe pași + punctajul) apar doar după aprobarea profesorului.**
  Profesorul poate activa „Mod antrenament” pentru feedback imediat la grile.

## Profesor

- adaugă elevi, stabilește **ordinea următoarelor capitole** (pentru un elev sau pentru toată clasa),
  poate bloca restul capitolelor;
- coada de aprobări (grilele se pot aproba toate odată; Subiectul III se corectează pe barem);
- evaluare pe capitole și pe simulări pentru fiecare elev.

## Structura codului

- `src/data/chapters.js` — capitole, teorie, formule, exemple, tipuri de probleme
- `src/data/exams.js` — subiectele de examen cu pași și barem
- `src/data/practice.js` — exerciții suplimentare pentru tipurile care nu apar în subiecte
- `src/data/manuals.js` — 118 exerciții din manualele digitale (cls. VI–VIII, paginile de evaluare/recapitulare), câte un set pentru fiecare capitol, cu sursa „Manual cls. … · Unitatea …”
- `src/data/formulas.js` — formularul complet V–VIII
- `src/data/manual-sub3.js` — 10 probleme de tip Subiectul III după manuale (procente, reale, date, unghiuri, relații metrice, sisteme, triunghi isoscel, hexagon, con, funcții), cu pași, variante și figuri
- `src/data/sub3-alts.js` — cele 3 variante greșite (cu explicație) pentru fiecare pas al problemelor de Subiectul III
- `src/data/geo-figs.js` — figurile de geometrie pentru Subiectul III, cu construcțiile pe pași
- `src/data/taxonomy.js` — clasa, capitolul de teorie și nivelul fiecărui tip de problemă
- `src/data/schemes.js` — schemele de înțelegere și de rezolvare pentru geometrie (16 tipuri)
- `src/data/quizzes.js` — generatorul de chestionare (probleme și formule), determinist după id
- `src/views/Learn.jsx` — Exersează, Chestionare, Memorare, Greșelile mele
- `src/logic.js` — punctare, progres, rezultate
- `src/store.js` — stare: baza de date a paginii claude.ai (sincronizare elev–profesor) sau `localStorage` local

Pentru a adăuga un subiect nou, adaugă un obiect în `EXAMS` (vezi formatul din `exams.js`) și rulează `npm run check`.
