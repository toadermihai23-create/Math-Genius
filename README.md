# Math++

Aplicație de pregătire pentru **Evaluarea Națională – Matematică (clasa a VIII-a)**.

## Pornire

```bash
npm install
npm run dev      # dezvoltare
npm run build    # build de producție în dist/
npm run check    # verifică datele (capitole, barem, formule KaTeX)
```

Profesor: PIN implicit `1234` (se schimbă din panoul profesorului).

## Cele 3 moduri de învățare

1. **Structura examenului** — simulări complete (Model 2027 cu barem oficial, Simulare 28.04.2026, EN 24.06.2026):
   Subiectul I (6×5p), II (6×5p), III (6 probleme × (2p+3p)), 10p din oficiu, cronometru 2h, notă = total/10.
2. **Pe capitole** — 13 capitole, fiecare cu tipuri de probleme; fiecare tip are o bifă
   (parcurs / punctaj maxim / la profesor) și progres procentual (% parcurs și % corect).
3. **Teorie & formule** — formulele pe capitole + rezolvări simple care aplică direct formula.

## Rezolvare pe pași

- **Subiectele I și II (grilă):** fiecare pas are **două variante** (una corectă). Elevul alege la fiecare pas,
  apoi răspunsul final. **5p doar dacă drumul ales este corect până la capăt** (altfel 0p, ca în barem).
- **Subiectul III:** elevul scrie rezolvarea pentru a) și b); profesorul bifează pașii din barem (1p/pas).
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
- `src/logic.js` — punctare, progres, rezultate
- `src/store.js` — stare (momentan `localStorage`, un singur dispozitiv)

Pentru a adăuga un subiect nou, adaugă un obiect în `EXAMS` (vezi formatul din `exams.js`) și rulează `npm run check`.

> Limitare actuală: datele sunt salvate local în browser, deci elevul și profesorul trebuie să folosească
> același dispozitiv. Pentru uz real, `store.js` trebuie conectat la un backend (ex. Supabase / Firebase).
