// Subiecte complete de Evaluare Națională, pe structura oficială:
//   Subiectul I   – 6 itemi grilă × 5p (aritmetică/algebră)
//   Subiectul II  – 6 itemi grilă × 5p (geometrie)
//   Subiectul III – 6 probleme × 5p, fiecare cu a) 2p și b) 3p
//   + 10p din oficiu  → nota = total / 10
//
// Item grilă (Subiect I și II):
//   options/correct  – variantele A–D și indexul corect
//   steps            – pași de rezolvare; fiecare pas are două variante:
//                      ok (corectă) și bad (greșită) + why (explicația).
//                      Punctaj complet (5p) doar dacă TOȚI pașii și răspunsul final sunt corecți.
// Problemă Subiect III:
//   parts[]          – a), b); fiecare cu steps[] punctați ca în barem (1p/pas)
//                      + alts (sub3-alts.js): 3 variante greșite pe pas → elevul alege din 4
import { ITEM_FIGS } from './geo-items.js';
import { GEO_FIGS } from './geo-figs.js';
import { SUB3_ALTS } from './sub3-alts.js';

const t = String.raw;

const MC = (o) => ({ points: 5, kind: 'mc', ...o });
const PB = (o) => ({ points: 5, kind: 'open', subject: 'III', ...o });

// ───────────────────────── MODEL 2027 (cu barem oficial) ─────────────────────────
const model2027 = [
  MC({
    id: 'm27-I1', subject: 'I', nr: 1, chapter: 'naturale', type: 'ordine-operatii',
    statement: t`Rezultatul calculului $16+6\cdot 2$ este egal cu:`,
    options: ['44', '28', '4', '2'], correct: 1,
    steps: [
      { ok: t`Efectuăm întâi înmulțirea: $6\cdot 2=12$.`, bad: t`Efectuăm întâi adunarea: $16+6=22$.`, why: 'Înmulțirea (operație de ordinul II) se face înaintea adunării (ordinul I).' },
      { ok: t`Apoi adunarea: $16+12=28$.`, bad: t`Apoi $16+12=26$.`, why: t`$16+12=28$.` },
    ],
  }),
  MC({
    id: 'm27-I2', subject: 'I', nr: 2, chapter: 'rationale', type: 'proportionalitate',
    statement: t`Știind că $6$ kg de mere costă $18$ lei, $2$ kg de mere de același fel costă:`,
    options: ['12 lei', '9 lei', '6 lei', '3 lei'], correct: 2,
    steps: [
      { ok: t`Prețul unui kilogram: $18:6=3$ lei.`, bad: t`Prețul unui kilogram: $18-6=12$ lei.`, why: 'Prețul pe unitate se află prin împărțire, nu prin scădere.' },
      { ok: t`$2$ kg costă $2\cdot 3=6$ lei.`, bad: t`$2$ kg costă $3:2$ lei.`, why: 'Cantitatea crește de 2 ori ⇒ prețul crește de 2 ori (mărimi direct proporționale).' },
    ],
  }),
  MC({
    id: 'm27-I3', subject: 'I', nr: 3, chapter: 'ecuatii', type: 'ecuatie-grad1',
    statement: t`Soluția ecuației $2-x=8$ este numărul întreg:`,
    options: ['−10', '−6', '6', '10'], correct: 1,
    steps: [
      { ok: t`Trecem $2$ în dreapta cu semn schimbat: $-x=8-2=6$.`, bad: t`Trecem $2$ în dreapta: $-x=8+2=10$.`, why: 'Un termen trecut în celălalt membru își schimbă semnul: +2 devine −2.' },
      { ok: t`Înmulțim cu $-1$: $x=-6$.`, bad: t`Deci $x=6$.`, why: t`Din $-x=6$ rezultă $x=-6$ (verificare: $2-(-6)=8$).` },
    ],
  }),
  MC({
    id: 'm27-I4', subject: 'I', nr: 4, chapter: 'rationale', type: 'fractii-zecimale',
    statement: t`Cel mai mare element al mulțimii $A=\{3{,}51;\ 3{,}5(1);\ 3,(51);\ 3{,}511\}$ este numărul:`,
    options: [t`$3{,}51$`, t`$3{,}5(1)$`, t`$3,(51)$`, t`$3{,}511$`], correct: 2,
    steps: [
      { ok: t`Scriem pe larg: $3{,}5100$; $3{,}5111\ldots$; $3{,}5151\ldots$; $3{,}5110$.`, bad: t`Numărul cu cele mai multe zecimale scrise ($3{,}511$) este cel mai mare.`, why: 'Numărul de zecimale scrise nu contează; comparăm cifră cu cifră după ce scriem zecimalele pe larg.' },
      { ok: t`Primele cifre diferă la a treia zecimală: $5>1$, deci $3,(51)=3{,}515\ldots$ este cel mai mare.`, bad: t`Toate încep cu $3{,}51$, deci sunt egale.`, why: 'Comparăm până la prima cifră diferită: 3,515… > 3,511… > 3,510.' },
    ],
  }),
  MC({
    id: 'm27-I5', subject: 'I', nr: 5, chapter: 'reale', type: 'medii',
    statement: t`Patru elevi, Ioana, Sofia, Andrei și Dan, calculează media geometrică a numerelor $a=10\sqrt5$ și $b=\frac{10}{\sqrt5}$. Rezultatele: Ioana $10\sqrt5$, Sofia $6\sqrt5$, Andrei $10$, Dan $50$. Rezultatul corect a fost obținut de:`,
    options: ['Ioana', 'Sofia', 'Andrei', 'Dan'], correct: 2,
    steps: [
      { ok: t`$m_g=\sqrt{a\cdot b}$.`, bad: t`$m_g=\frac{a+b}{2}$.`, why: t`$\frac{a+b}{2}$ este media aritmetică. Media geometrică este $\sqrt{ab}$.` },
      { ok: t`$a\cdot b=10\sqrt5\cdot\frac{10}{\sqrt5}=100$.`, bad: t`$a\cdot b=10\sqrt5\cdot\frac{10}{\sqrt5}=100\sqrt5$.`, why: t`$\sqrt5$ se simplifică: $\frac{\sqrt5}{\sqrt5}=1$.` },
      { ok: t`$m_g=\sqrt{100}=10$ — Andrei.`, bad: t`$m_g=100:2=50$ — Dan.`, why: 'Se extrage radicalul, nu se împarte la 2.' },
    ],
  }),
  MC({
    id: 'm27-I6', subject: 'I', nr: 6, chapter: 'date', type: 'diagrame',
    statement: t`Diagrama arată numărul de cărți vândute într-o librărie în primele cinci luni ale anului 2026. Enunțul „Numărul de cărți vândute în luna martie este egal cu un sfert din numărul de cărți vândute în luna februarie.” este:`,
    figure: { kind: 'bars', ylabel: 'Număr de cărți', max: 3000, stepY: 500, labels: ['Ian', 'Feb', 'Mar', 'Apr', 'Mai'], values: [1500, 2000, 500, 2500, 1500] },
    options: ['adevărat', 'fals'], correct: 0,
    steps: [
      { ok: 'Citim din diagramă: februarie = 2000, martie = 500.', bad: 'Citim din diagramă: februarie = 2500, martie = 500.', why: 'Bara lui februarie ajunge la 2000; 2500 este aprilie.' },
      { ok: t`Un sfert din $2000$ este $2000:4=500$ = martie ⇒ adevărat.`, bad: t`Un sfert din $2000$ este $2000:2=1000\neq500$ ⇒ fals.`, why: 'Un sfert înseamnă împărțire la 4 (jumătatea ar fi împărțire la 2).' },
    ],
  }),
  MC({
    id: 'm27-II1', subject: 'II', nr: 1, chapter: 'drepte-unghiuri', type: 'segmente',
    statement: t`Punctele $M, N, P, Q$ și $R$ sunt coliniare, în această ordine, astfel încât $MN=NP=PQ=QR$. Simetricul punctului $M$ față de punctul $P$ este punctul:`,
    figure: { kind: 'line', points: ['M', 'N', 'P', 'Q', 'R'] },
    options: ['N', 'P', 'Q', 'R'], correct: 3,
    steps: [
      { ok: t`Simetricul $X$ al lui $M$ față de $P$ verifică: $P$ este mijlocul lui $MX$.`, bad: t`Simetricul lui $M$ față de $P$ este vecinul lui $P$: punctul $Q$.`, why: 'Definiția simetricului: centrul de simetrie este mijlocul segmentului.' },
      { ok: t`$MP=2u$ (u = o diviziune), deci $PX=2u$ ⇒ $X=R$.`, bad: t`$MP=2u$, deci $PX=u$ ⇒ $X=Q$.`, why: t`$PX$ trebuie să fie egal cu $MP=2u$, deci la două diviziuni după $P$: punctul $R$.` },
    ],
  }),
  MC({
    id: 'm27-II2', subject: 'II', nr: 2, chapter: 'drepte-unghiuri', type: 'unghiuri-paralele',
    statement: t`Dreptele $AB$ și $CD$ sunt paralele. Punctele $B$ și $C$ sunt de o parte și de alta a dreptei $DA$. Dreapta $DA$ este perpendiculară pe $AC$ și $\angle ADC=35^\circ$. Măsura unghiului $CAB$ este egală cu:`,
    options: [t`$55^\circ$`, t`$90^\circ$`, t`$125^\circ$`, t`$145^\circ$`], correct: 2,
    steps: [
      { ok: t`$AB\parallel CD$, secanta $AD$ ⇒ $\angle DAB=\angle ADC=35^\circ$ (alterne interne).`, bad: t`$\angle DAB=180^\circ-35^\circ=145^\circ$ (suplementare).`, why: 'B și C sunt de o parte și de alta a lui AD, deci unghiurile sunt alterne interne ⇒ congruente.' },
      { ok: t`$\angle CAB=\angle CAD+\angle DAB=90^\circ+35^\circ=125^\circ$.`, bad: t`$\angle CAB=90^\circ-35^\circ=55^\circ$.`, why: 'Semidreapta AD se află în interiorul unghiului CAB, deci unghiurile se adună.' },
    ],
  }),
  MC({
    id: 'm27-II3', subject: 'II', nr: 3, chapter: 'triunghiul', type: 'perimetru-unghiuri',
    statement: t`Triunghiul isoscel $ABC$ are $AB=AC$ și $BC=12$ cm. Perimetrul triunghiului este $32$ cm. Lungimea segmentului $AB$ este:`,
    options: ['8 cm', '10 cm', '12 cm', '20 cm'], correct: 1,
    steps: [
      { ok: t`$P=AB+AC+BC=2AB+12=32$.`, bad: t`$P=AB+BC=32$ ⇒ $AB=20$.`, why: 'Perimetrul cuprinde toate cele trei laturi, iar AB = AC.' },
      { ok: t`$2AB=20$ ⇒ $AB=10$ cm.`, bad: t`$2AB=20$ ⇒ $AB=20\cdot 2=40$ cm.`, why: t`$2AB=20$ ⇒ $AB=20:2=10$.` },
    ],
  }),
  MC({
    id: 'm27-II4', subject: 'II', nr: 4, chapter: 'patrulatere', type: 'arii-patrulatere',
    statement: t`Paralelogramul $ABCD$ are $AB=20$ cm, $AD=10$ cm și $\angle BAD=45^\circ$. Aria paralelogramului este:`,
    options: [t`$50\sqrt2\text{ cm}^2$`, t`$100\text{ cm}^2$`, t`$100\sqrt2\text{ cm}^2$`, t`$200\text{ cm}^2$`], correct: 2,
    steps: [
      { ok: t`$\mathcal A=AB\cdot AD\cdot\sin\angle BAD$.`, bad: t`$\mathcal A=AB\cdot AD=200$.`, why: 'AB · AD este aria doar dacă unghiul este drept (dreptunghi).' },
      { ok: t`$\mathcal A=20\cdot10\cdot\frac{\sqrt2}{2}=100\sqrt2\text{ cm}^2$.`, bad: t`$\mathcal A=\frac{20\cdot10\cdot\frac{\sqrt2}{2}}{2}=50\sqrt2\text{ cm}^2$.`, why: 'Formula cu sinus fără „/2” e pentru paralelogram; cea cu „/2” e pentru triunghi.' },
    ],
  }),
  MC({
    id: 'm27-II5', subject: 'II', nr: 5, chapter: 'cercul', type: 'unghiuri-cerc',
    statement: t`Punctele $A, B$ și $C$ sunt situate pe cercul de centru $O$ astfel încât arcele mici $AB$, $BC$ și $AC$ au măsuri egale. Măsura unghiului $ABC$ este:`,
    options: [t`$30^\circ$`, t`$60^\circ$`, t`$90^\circ$`, t`$120^\circ$`], correct: 1,
    steps: [
      { ok: t`Fiecare arc are $360^\circ:3=120^\circ$.`, bad: t`Fiecare arc are $180^\circ:3=60^\circ$.`, why: 'Cele trei arce acoperă tot cercul: 360°.' },
      { ok: t`$\angle ABC$ este înscris și cuprinde arcul $AC$: $\frac{120^\circ}{2}=60^\circ$.`, bad: t`$\angle ABC$ are măsura arcului $AC$: $120^\circ$.`, why: 'Unghiul înscris are jumătate din măsura arcului cuprins (cel la centru are măsura arcului).' },
    ],
  }),
  MC({
    id: 'm27-II6', subject: 'II', nr: 6, chapter: 'spatiu', type: 'unghiuri-spatiu',
    statement: t`În cubul $ABCDA'B'C'D'$, măsura unghiului dreptelor $AC$ și $DD'$ este:`,
    options: [t`$90^\circ$`, t`$60^\circ$`, t`$45^\circ$`, t`$30^\circ$`], correct: 0,
    steps: [
      { ok: t`$DD'\perp (ABC)$, deoarece $DD'\perp DA$ și $DD'\perp DC$.`, bad: t`$DD'$ și $AC$ nu se intersectează, deci unghiul lor este $0^\circ$.`, why: 'Dreptele necoplanare au și ele unghi: îl calculăm prin paralele sau prin perpendicularitate pe plan.' },
      { ok: t`$AC\subset(ABC)$ ⇒ $DD'\perp AC$ ⇒ unghiul este $90^\circ$.`, bad: t`$AC$ este diagonală, deci face $45^\circ$ cu $DD'$.`, why: '45° este unghiul dintre AC și o latură a bazei, nu cu muchia verticală.' },
    ],
  }),
  PB({
    id: 'm27-III1', nr: 1, chapter: 'naturale', type: 'impartire-rest',
    statement: t`Într-o cutie sunt pixuri. Dacă pixurile se împart în mod egal la $5$ copii, în cutie rămân $4$ pixuri. Dacă pixurile se împart în mod egal la $6$ copii, în cutie rămân $5$ pixuri.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Este posibil ca în cutie să fie exact $26$ de pixuri? Justifică răspunsul dat.`,
        answer: 'Nu',
        steps: [
          { text: t`$26=5\cdot5+1$: restul împărțirii lui $26$ la $5$ este $1$, deci ar rămâne un pix.`, points: 1, why: 'Aplicăm teorema împărțirii cu rest.' },
          { text: t`Cum $1\neq4$, în cutie nu pot fi exact $26$ de pixuri.`, points: 1, why: 'Concluzia trebuie scrisă explicit.' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Știind că numărul de pixuri este cuprins între $80$ și $100$, determină câte pixuri sunt în cutie.`,
        answer: '89',
        steps: [
          { text: t`$x=5a+4$ și $x=6b+5$, unde $x$ este numărul de pixuri.`, points: 1, why: 'Traducem enunțul cu teorema împărțirii cu rest.' },
          { text: t`$x+1=5(a+1)$ și $x+1=6(b+1)$, deci $x+1$ este multiplu comun al lui $5$ și $6$.`, points: 1, why: 'Truc: restul este cu 1 mai mic decât împărțitorul, deci adunăm 1.' },
          { text: t`$[5,6]=30$, deci $x+1\in\{30,60,90,\ldots\}$; cum $80<x<100$ ⇒ $x+1=90$ ⇒ $x=89$.`, points: 1, why: 'Alegem multiplul de 30 compatibil cu intervalul.' },
        ],
      },
    ],
  }),
  PB({
    id: 'm27-III2', nr: 2, chapter: 'algebric', type: 'expresie-ex',
    statement: t`Se consideră expresia $E(x)=\left(\frac{x}{x^3-x}-\frac{1}{x-1}\right)\cdot\frac{x^2+2x+1}{x}$, unde $x$ este număr real, $x\neq-1$, $x\neq0$, $x\neq1$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $\frac{x}{x^3-x}-\frac{1}{x-1}=\frac{x}{(1-x)(x+1)}$.`,
        answer: 'demonstrație',
        steps: [
          { text: t`$\frac{x}{x(x^2-1)}-\frac{1}{x-1}=\frac{1}{(x-1)(x+1)}-\frac{x+1}{(x-1)(x+1)}$.`, points: 1, why: 'Descompunem x³ − x = x(x − 1)(x + 1), simplificăm cu x și aducem la numitor comun.' },
          { text: t`$=\frac{1-x-1}{(x-1)(x+1)}=\frac{-x}{(x-1)(x+1)}=\frac{x}{(1-x)(x+1)}$.`, points: 1, why: 'Minusul trece la numitor: −(x − 1) = 1 − x.' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Arată că $A=E(2)\cdot E(3)\cdot E(4)\cdot E(5)$ este număr natural.`,
        answer: 'A = 15',
        steps: [
          { text: t`$E(x)=\frac{x}{(1-x)(x+1)}\cdot\frac{(x+1)^2}{x}=\frac{x+1}{1-x}$.`, points: 1, why: 'Folosim a) și x² + 2x + 1 = (x + 1)².' },
          { text: t`$A=\left(-\frac31\right)\cdot\left(-\frac42\right)\cdot\left(-\frac53\right)\cdot\left(-\frac64\right)$.`, points: 1, why: 'Înlocuim x = 2, 3, 4, 5.' },
          { text: t`Se simplifică „în lanț”: $A=\frac{5\cdot6}{1\cdot2}=15\in\mathbb N$.`, points: 1, why: 'Patru factori negativi ⇒ produs pozitiv.' },
        ],
      },
    ],
  }),
  PB({
    id: 'm27-III3', nr: 3, chapter: 'functii', type: 'grafic-axe',
    statement: t`Se consideră funcția $f:\mathbb R\to\mathbb R$, $f(x)=x-2$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $f(0)+f(2)=-2$.`, answer: '−2',
        steps: [
          { text: t`$f(0)=0-2=-2$.`, points: 1, why: '' },
          { text: t`$f(2)=0$, deci $f(0)+f(2)=-2$.`, points: 1, why: '' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Graficul lui $f$ intersectează axele $Ox$ și $Oy$ în $A$, respectiv $B$. Știind că $A$, $B$ și $C(2a,\,a-3)$ sunt coliniare, arată că $\mathcal A_{\triangle AOC}=2\cdot\mathcal A_{\triangle AOB}$.`,
        answer: 'demonstrație (a = −1)',
        steps: [
          { text: t`$A(2,0)$ și $B(0,-2)$.`, points: 1, why: 'Ox: f(x) = 0; Oy: x = 0.' },
          { text: t`$A,B,C$ coliniare ⇒ $C\in G_f$ ⇒ $f(2a)=a-3$ ⇒ $2a-2=a-3$ ⇒ $a=-1$, $C(-2,-4)$.`, points: 1, why: 'Dreapta AB este chiar graficul funcției.' },
          { text: t`$\mathcal A_{AOB}=\frac{OA\cdot OB}{2}=2$, $\mathcal A_{AOC}=\frac{d(C,Ox)\cdot OA}{2}=\frac{4\cdot2}{2}=4=2\cdot\mathcal A_{AOB}$.`, points: 1, why: 'Înălțimea din C este distanța la Ox: |y_C| = 4.' },
        ],
      },
    ],
  }),
  PB({
    id: 'm27-III4', nr: 4, chapter: 'patrulatere', type: 'probleme-patrulatere',
    statement: t`Dreptunghiul $ABCD$ are $AB=9$ cm și $BC=6$ cm. Punctele $M$, $N$ și $P$ sunt mijloacele laturilor $CD$, $BC$, respectiv $AD$. Dreapta $AM$ intersectează dreapta $CP$ în punctul $G$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Demonstrează că punctul $G$ aparține dreptei $BD$.`, answer: 'demonstrație',
        steps: [
          { text: t`În triunghiul $ADC$, $AM$ și $CP$ sunt mediane, deci $G$ este centrul de greutate.`, points: 1, why: '' },
          { text: t`$O=AC\cap BD$ este mijlocul lui $AC$, deci $DO$ este a treia mediană ⇒ $D, G, O$ coliniare ⇒ $G\in BD$.`, points: 1, why: 'Diagonalele dreptunghiului se înjumătățesc.' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Demonstrează că $GN=\sqrt{37}$ cm.`, answer: t`$\sqrt{37}$ cm`,
        steps: [
          { text: t`$GQ\perp BC$, $Q\in BC$ ⇒ $GQ\parallel DC$ ⇒ $\triangle BGQ\sim\triangle BDC$: $\frac{BQ}{BC}=\frac{BG}{BD}=\frac{GQ}{DC}$.`, points: 1, why: 'Teorema fundamentală a asemănării.' },
          { text: t`$DG=\frac23DO=\frac13BD$ ⇒ $\frac{BG}{BD}=\frac23$ ⇒ $GQ=6$ cm, $BQ=4$ cm, deci $NQ=1$ cm.`, points: 1, why: 'G e la 2/3 de vârf pe mediana DO.' },
          { text: t`În $\triangle NGQ$ dreptunghic în $Q$: $GN=\sqrt{GQ^2+QN^2}=\sqrt{36+1}=\sqrt{37}$ cm.`, points: 1, why: 'Teorema lui Pitagora.' },
        ],
      },
    ],
  }),
  PB({
    id: 'm27-III5', nr: 5, chapter: 'patrulatere', type: 'probleme-patrulatere',
    statement: t`Trapezul $ABCD$ are $AB\parallel CD$, $CD=4$ cm, $AD=6$ cm. Punctul $M$ aparține segmentului $AB$ astfel încât $DM\perp AD$ și $AM=12$ cm.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Determină măsura unghiului $DAB$.`, answer: '60°',
        steps: [
          { text: t`În $\triangle DAM$ dreptunghic în $D$: $\cos\angle DAM=\frac{AD}{AM}=\frac{6}{12}=\frac12$.`, points: 1, why: 'Cosinus = cateta alăturată / ipotenuză.' },
          { text: t`$\angle DAB=60^\circ$.`, points: 1, why: '' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Determină lungimea segmentului $BM$, știind că aria trapezului este $\frac{57\sqrt3}{2}\text{ cm}^2$.`, answer: '3 cm',
        steps: [
          { text: t`$DN\perp AB$: în $\triangle AND$, $\sin\angle NAD=\frac{DN}{AD}$ ⇒ $DN=6\cdot\frac{\sqrt3}{2}=3\sqrt3$ cm.`, points: 1, why: 'Înălțimea trapezului.' },
          { text: t`$\frac{(AB+4)\cdot3\sqrt3}{2}=\frac{57\sqrt3}{2}$ ⇒ $AB+4=19$ ⇒ $AB=15$ cm.`, points: 1, why: 'Formula ariei trapezului.' },
          { text: t`$MB=AB-AM=15-12=3$ cm.`, points: 1, why: '' },
        ],
      },
    ],
  }),
  PB({
    id: 'm27-III6', nr: 6, chapter: 'spatiu', type: 'distante-spatiu',
    statement: t`Rombul $ABCD$ are $AB=12$ cm și $\angle ADC=60^\circ$. $O=AC\cap BD$, $VO\perp(ABC)$, $VO=6$ cm. Punctele $M, N, P$ sunt pe $VA, VD, VO$ astfel încât $\frac{VM}{VA}=\frac23$, $DN=4$ cm și $PO=\frac{VP}{2}$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $OD=6\sqrt3$ cm.`, answer: t`$6\sqrt3$ cm`,
        steps: [
          { text: t`$AD=DC$ și $\angle ADC=60^\circ$ ⇒ $\triangle ADC$ echilateral.`, points: 1, why: 'Isoscel cu un unghi de 60° ⇒ echilateral.' },
          { text: t`$DO$ e înălțime în $\triangle ADC$: $DO=\frac{12\sqrt3}{2}=6\sqrt3$ cm.`, points: 1, why: 'Diagonalele rombului sunt perpendiculare.' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Determină distanța dintre planele $(MNP)$ și $(ABC)$.`, answer: '2 cm',
        steps: [
          { text: t`$VD=\sqrt{VO^2+OD^2}=\sqrt{36+108}=12$ cm; $DN=4$ ⇒ $\frac{VN}{VD}=\frac23=\frac{VM}{VA}$ ⇒ $MN\parallel AD$.`, points: 1, why: 'Reciproca teoremei lui Thales.' },
          { text: t`$\frac{VP}{VO}=\frac23=\frac{VM}{VA}$ ⇒ $MP\parallel AO$; cum $MN, MP$ sunt concurente ⇒ $(MNP)\parallel(ABC)$.`, points: 1, why: 'Criteriul de paralelism al planelor.' },
          { text: t`$VO\perp(MNP)$ și $VO\cap(MNP)=\{P\}$ ⇒ $d=PO=\frac{VO}{3}=2$ cm.`, points: 1, why: '' },
        ],
      },
    ],
  }),
];

// ───────────────────── SIMULARE NAȚIONALĂ — 28 aprilie 2026 ─────────────────────
const sim2026 = [
  MC({
    id: 's26-I1', subject: 'I', nr: 1, chapter: 'naturale', type: 'ordine-operatii',
    statement: t`Rezultatul calculului $39-9:3$ este egal cu:`,
    options: ['10', '12', '36', '90'], correct: 2,
    steps: [
      { ok: t`Întâi împărțirea: $9:3=3$.`, bad: t`Întâi scăderea: $39-9=30$.`, why: 'Împărțirea are prioritate față de scădere.' },
      { ok: t`$39-3=36$.`, bad: t`$30:3=10$.`, why: '' },
    ],
  }),
  MC({
    id: 's26-I2', subject: 'I', nr: 2, chapter: 'rationale', type: 'proportionalitate',
    statement: t`Cinci caiete de același fel costă $50$ de lei. Prețul unui astfel de caiet este:`,
    options: ['1 leu', '5 lei', '10 lei', '50 de lei'], correct: 2,
    steps: [
      { ok: t`Prețul unui caiet $=$ prețul total $:$ numărul de caiete.`, bad: t`Prețul unui caiet $=$ prețul total $-$ numărul de caiete.`, why: 'Împărțim suma în părți egale.' },
      { ok: t`$50:5=10$ lei.`, bad: t`$50:5=5$ lei.`, why: '' },
    ],
  }),
  MC({
    id: 's26-I3', subject: 'I', nr: 3, chapter: 'reale', type: 'intervale',
    statement: t`Cel mai mare număr natural din intervalul $(-1,\,6)$ este:`,
    options: ['6', '5', '0', '−1'], correct: 1,
    steps: [
      { ok: t`Intervalul este deschis: $6\notin(-1,6)$.`, bad: t`$6$ este capătul intervalului, deci îi aparține.`, why: 'Paranteza rotundă înseamnă capăt exclus.' },
      { ok: t`Numerele naturale din interval: $0,1,2,3,4,5$ ⇒ cel mai mare e $5$.`, bad: t`Cel mai mare este $6$.`, why: '' },
    ],
  }),
  MC({
    id: 's26-I4', subject: 'I', nr: 4, chapter: 'rationale', type: 'fractii-ordinare',
    statement: t`Fracția subunitară din mulțimea $\left\{\frac52,\ \frac{15}{16},\ \frac{16}{15},\ 5\right\}$ este:`,
    options: [t`$\frac52$`, t`$\frac{15}{16}$`, t`$\frac{16}{15}$`, '5'], correct: 1,
    steps: [
      { ok: 'Subunitară: numărătorul < numitorul.', bad: 'Subunitară: numărătorul > numitorul.', why: 'Subunitară = mai mică decât 1.' },
      { ok: t`$15<16$ ⇒ $\frac{15}{16}$.`, bad: t`$16>15$ ⇒ $\frac{16}{15}$.`, why: '' },
    ],
  }),
  MC({
    id: 's26-I5', subject: 'I', nr: 5, chapter: 'reale', type: 'radicali',
    statement: t`Patru elevi au calculat suma numerelor $a=3+2\sqrt2$ și $b=3-\sqrt8$. Rezultate: Ana $17$, Mihaela $6$, Paul $5$, Tudor $1$. Rezultatul corect a fost obținut de:`,
    options: ['Ana', 'Mihaela', 'Paul', 'Tudor'], correct: 1,
    steps: [
      { ok: t`$\sqrt8=\sqrt{4\cdot2}=2\sqrt2$.`, bad: t`$\sqrt8=4\sqrt2$.`, why: '8 = 4 · 2, iar √4 = 2.' },
      { ok: t`$a+b=3+2\sqrt2+3-2\sqrt2=6$ — Mihaela.`, bad: t`$a+b=3\cdot3+\ldots=17$ — Ana.`, why: 'Termenii cu √2 se reduc.' },
    ],
  }),
  MC({
    id: 's26-I6', subject: 'I', nr: 6, chapter: 'rationale', type: 'procente',
    statement: t`După o scumpire cu $10\%$, un obiect costă $110$ lei. Ana afirmă: „Prețul inițial al acestui obiect este de $100$ de lei.” Afirmația este:`,
    options: ['adevărată', 'falsă'], correct: 0,
    steps: [
      { ok: t`Notăm prețul inițial $x$: $x+\frac{10}{100}x=110$.`, bad: t`Scădem $10\%$ din $110$: $110-11=99$.`, why: '10% se calculează din prețul INIȚIAL, nu din cel final.' },
      { ok: t`$\frac{110}{100}x=110$ ⇒ $x=100$ ⇒ adevărată.`, bad: t`$x=99$ ⇒ falsă.`, why: 'Verificare: 100 + 10% · 100 = 110.' },
    ],
  }),
  MC({
    id: 's26-II1', subject: 'II', nr: 1, chapter: 'drepte-unghiuri', type: 'segmente',
    statement: t`Punctele $A, B, C, D$ sunt coliniare, în această ordine, $AB=20$ cm, $BC$ este jumătate din $AB$, iar $D$ este simetricul lui $B$ față de $C$. Lungimea segmentului $AD$ este:`,
    figure: { kind: 'line', points: ['A', 'B', 'C', 'D'], pos: [0, 2, 3, 4] },
    options: ['40 cm', '35 cm', '30 cm', '10 cm'], correct: 0,
    steps: [
      { ok: t`$BC=20:2=10$ cm și, $C$ fiind mijlocul lui $BD$, $CD=BC=10$ cm.`, bad: t`$BC=10$ cm și $CD=BC:2=5$ cm.`, why: 'Simetric față de C ⇒ C este mijlocul lui BD ⇒ CD = BC.' },
      { ok: t`$AD=20+10+10=40$ cm.`, bad: t`$AD=20+10+5=35$ cm.`, why: '' },
    ],
  }),
  MC({
    id: 's26-II2', subject: 'II', nr: 2, chapter: 'drepte-unghiuri', type: 'unghiuri-paralele',
    statement: t`Dreptele $AB$ și $CD$ sunt paralele, cu $A$ și $D$ de o parte și de alta a dreptei $BC$. $\angle BCD=45^\circ$. Măsura unghiului $ABC$ este:`,
    options: [t`$45^\circ$`, t`$75^\circ$`, t`$135^\circ$`, t`$145^\circ$`], correct: 0,
    steps: [
      { ok: t`$\angle ABC$ și $\angle BCD$ sunt alterne interne (secanta $BC$).`, bad: t`$\angle ABC$ și $\angle BCD$ sunt interne de aceeași parte.`, why: 'A și D sunt de o parte și de alta a secantei ⇒ alterne interne.' },
      { ok: t`Alterne interne ⇒ congruente ⇒ $\angle ABC=45^\circ$.`, bad: t`Suplementare ⇒ $\angle ABC=135^\circ$.`, why: '' },
    ],
  }),
  MC({
    id: 's26-II3', subject: 'II', nr: 3, chapter: 'triunghiul', type: 'perimetru-unghiuri',
    statement: t`Triunghiul isoscel $ABC$ are $AB=AC$. Punctul $E\in BC$ astfel încât $AE=CE$ și $\angle BEA=78^\circ$. Măsura unghiului $CAB$ este:`,
    options: [t`$39^\circ$`, t`$78^\circ$`, t`$102^\circ$`, t`$141^\circ$`], correct: 2,
    steps: [
      { ok: t`$\angle AEC=180^\circ-78^\circ=102^\circ$; $\triangle AEC$ isoscel ⇒ $\angle C=\frac{180^\circ-102^\circ}{2}=39^\circ$.`, bad: t`$\angle C=78^\circ:2=39^\circ$ deoarece $\angle AEC=78^\circ$.`, why: 'Unghiul BEA este exterior triunghiului AEC; AEC este suplementul lui.' },
      { ok: t`$\angle B=\angle C=39^\circ$ ⇒ $\angle CAB=180^\circ-78^\circ=102^\circ$.`, bad: t`$\angle CAB=180^\circ-39^\circ=141^\circ$.`, why: 'Scădem AMBELE unghiuri de la bază.' },
    ],
  }),
  MC({
    id: 's26-II4', subject: 'II', nr: 4, chapter: 'patrulatere', type: 'arii-patrulatere',
    statement: t`Trapezul dreptunghic $ABCD$ are $AD\perp AB$, $AB\parallel CD$, $AB=8$ cm, $CD=4$ cm și $AD=4\sqrt3$ cm. Aria trapezului este:`,
    options: [t`$40\text{ cm}^2$`, t`$24\sqrt3\text{ cm}^2$`, t`$32\text{ cm}^2$`, t`$8\sqrt3\text{ cm}^2$`], correct: 1,
    steps: [
      { ok: t`Înălțimea este latura perpendiculară pe baze: $h=AD=4\sqrt3$.`, bad: t`Înălțimea este diferența bazelor: $h=8-4=4$.`, why: 'În trapezul dreptunghic, latura perpendiculară pe baze este înălțimea.' },
      { ok: t`$\mathcal A=\frac{(8+4)\cdot4\sqrt3}{2}=24\sqrt3\text{ cm}^2$.`, bad: t`$\mathcal A=(8+4)\cdot4\sqrt3=48\sqrt3\text{ cm}^2$.`, why: 'Nu uita de împărțirea la 2.' },
    ],
  }),
  MC({
    id: 's26-II5', subject: 'II', nr: 5, chapter: 'cercul', type: 'unghiuri-cerc',
    statement: t`$AB$ este diametru în cercul de centru $O$. $C$ și $D$ aparțin cercului, $AB\parallel CD$ și $\angle BOC=60^\circ$. Măsura unghiului $ADC$ este:`,
    options: [t`$30^\circ$`, t`$60^\circ$`, t`$110^\circ$`, t`$120^\circ$`], correct: 3,
    steps: [
      { ok: t`Arcul $BC=60^\circ$; coardele paralele $AB, CD$ determină arce egale: $AD=60^\circ$, deci arcul $CD=60^\circ$.`, bad: t`Arcul $CD=180^\circ-60^\circ=120^\circ$.`, why: 'Semicercul (180°) se împarte în arcele BC, CD, DA: 60 + CD + 60 = 180.' },
      { ok: t`$\angle ADC$ cuprinde arcul $AC$ ce conține $B$: $180^\circ+60^\circ=240^\circ$ ⇒ $\angle ADC=120^\circ$.`, bad: t`$\angle ADC$ cuprinde arcul $AC$ de $120^\circ$ ⇒ $60^\circ$.`, why: 'Unghiul înscris cuprinde arcul opus vârfului D (cel care nu îl conține pe D).' },
    ],
  }),
  MC({
    id: 's26-II6', subject: 'II', nr: 6, chapter: 'spatiu', type: 'unghiuri-spatiu',
    statement: t`În cubul $ABCDEFGH$, măsura unghiului dreptelor $BF$ și $CD$ este:`,
    options: [t`$30^\circ$`, t`$45^\circ$`, t`$60^\circ$`, t`$90^\circ$`], correct: 3,
    steps: [
      { ok: t`$CD\parallel AB$ ⇒ $\angle(BF, CD)=\angle(BF, AB)$.`, bad: t`$CD\parallel BF$.`, why: 'CD este muchie orizontală, BF este verticală.' },
      { ok: t`$ABFE$ este pătrat ⇒ $\angle ABF=90^\circ$.`, bad: t`$\angle ABF=45^\circ$.`, why: 'Fețele cubului sunt pătrate.' },
    ],
  }),
  PB({
    id: 's26-III1', nr: 1, chapter: 'naturale', type: 'impartire-rest',
    statement: t`Silvia a scris un număr natural care, împărțit la $5$, dă restul $2$, iar împărțit la $6$ dă restul $3$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Este posibil ca numărul să fie $158$? Justifică.`, answer: 'Nu',
        steps: [
          { text: t`$158=5\cdot31+3$, deci restul împărțirii la $5$ este $3$.`, points: 1, why: '' },
          { text: t`$3\neq2$, deci numărul nu poate fi $158$.`, points: 1, why: '' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Silvia a scris cel mai mic număr natural care îndeplinește condițiile. Determină-l.`, answer: '27',
        steps: [
          { text: t`$n=5a+2$ și $n=6b+3$.`, points: 1, why: '' },
          { text: t`$n+3=5(a+1)$ și $n+3=6(b+1)$ ⇒ $n+3$ multiplu comun al lui $5$ și $6$.`, points: 1, why: 'Diferența împărțitor − rest este 3 în ambele cazuri.' },
          { text: t`Cel mai mic: $n+3=30$ ⇒ $n=27$.`, points: 1, why: 'Verificare: 27 = 5·5 + 2 = 6·4 + 3.' },
        ],
      },
    ],
  }),
  PB({
    id: 's26-III2', nr: 2, chapter: 'algebric', type: 'expresie-aplicatie',
    statement: t`Se consideră $E(x)=\left(\frac{x-4}{x-2}-\frac{2-x}{x-4}-2\right):\frac{1}{x-2}$, $x\neq2$, $x\neq4$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $x^2-6x+8=(x-2)(x-4)$.`, answer: 'demonstrație',
        steps: [
          { text: t`$x^2-6x+8=x^2-2x-4x+8$.`, points: 1, why: 'Despărțim −6x în −2x − 4x.' },
          { text: t`$=x(x-2)-4(x-2)=(x-2)(x-4)$.`, points: 1, why: 'Factor comun.' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Determină suma soluțiilor ecuației $E(x)=\frac{x+4}{12}$.`, answer: '0',
        steps: [
          { text: t`Numitor comun $(x-2)(x-4)$: paranteza $=\frac{(x-4)^2+(x-2)^2-2(x-2)(x-4)}{(x-2)(x-4)}=\frac{\big((x-4)-(x-2)\big)^2}{(x-2)(x-4)}=\frac{4}{(x-2)(x-4)}$.`, points: 1, why: t`$-(2-x)(x-2)=(x-2)^2$ și recunoaștem $(a-b)^2$.` },
          { text: t`$E(x)=\frac{4}{(x-2)(x-4)}\cdot(x-2)=\frac{4}{x-4}$.`, points: 1, why: 'Împărțirea la o fracție = înmulțirea cu inversa.' },
          { text: t`$\frac{4}{x-4}=\frac{x+4}{12}$ ⇒ $x^2-16=48$ ⇒ $x=\pm8$; suma soluțiilor este $0$.`, points: 1, why: 'Ambele valori respectă condițiile x ≠ 2, x ≠ 4.' },
        ],
      },
    ],
  }),
  PB({
    id: 's26-III3', nr: 3, chapter: 'functii', type: 'puncte-plan',
    statement: t`În sistemul de axe $xOy$ se consideră punctele $A(2,0)$ și $B(6,3)$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $AB=5$.`, answer: '5',
        steps: [
          { text: t`$AB=\sqrt{(6-2)^2+(3-0)^2}$.`, points: 1, why: 'Formula distanței.' },
          { text: t`$=\sqrt{16+9}=\sqrt{25}=5$.`, points: 1, why: '' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Calculează aria triunghiului $AOB$.`, answer: '3',
        steps: [
          { text: t`Baza $OA$ este pe $Ox$: $OA=2$.`, points: 1, why: '' },
          { text: t`Înălțimea din $B$: $d(B,Ox)=|y_B|=3$.`, points: 1, why: '' },
          { text: t`$\mathcal A_{AOB}=\frac{2\cdot3}{2}=3$.`, points: 1, why: '' },
        ],
      },
    ],
  }),
  PB({
    id: 's26-III4', nr: 4, chapter: 'cercul', type: 'probleme-cerc',
    statement: t`În cercul de centru $O$, $AB$ și $CD$ sunt diametre perpendiculare. $M$ aparține arcului mic $BC$, $DM\cap AB=\{N\}$, $DN=6$ cm, $MN=3$ cm.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $\angle BMN=45^\circ$.`, answer: '45°',
        steps: [
          { text: t`$AB\perp CD$ ⇒ arcul $BD$ are $90^\circ$.`, points: 1, why: 'Unghiul la centru BOD = 90°.' },
          { text: t`$\angle BMN=\angle BMD=\frac{90^\circ}{2}=45^\circ$ (unghi înscris).`, points: 1, why: '' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Calculează aria discului cu centrul $O$ și raza $OD$.`, answer: t`$27\pi\text{ cm}^2$`,
        steps: [
          { text: t`$\angle DMC=90^\circ$ ($DC$ diametru) și $\angle DON=90^\circ$ ⇒ $\triangle DON\sim\triangle DMC$ (unghiul $D$ comun).`, points: 1, why: '' },
          { text: t`$\frac{DO}{DM}=\frac{DN}{DC}$ ⇒ $\frac{r}{9}=\frac{6}{2r}$ ⇒ $r^2=27$.`, points: 1, why: 'DM = DN + NM = 9, DC = 2r.' },
          { text: t`$\mathcal A=\pi r^2=27\pi\text{ cm}^2$.`, points: 1, why: '' },
        ],
      },
    ],
  }),
  PB({
    id: 's26-III5', nr: 5, chapter: 'triunghiul', type: 'asemanare',
    statement: t`Triunghiul $ABC$ este dreptunghic în $A$, $AB=6$ cm, $AC=8$ cm. $Q\in AB$, $BQ=2$ cm. Paralela prin $Q$ la $AC$ intersectează $BC$ în $P$; $G$ este centrul de greutate și $AG\cap BC=\{M\}$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Calculează lungimea segmentului $BC$.`, answer: '10 cm',
        steps: [
          { text: t`Teorema lui Pitagora: $BC^2=AB^2+AC^2=36+64$.`, points: 1, why: '' },
          { text: t`$BC=\sqrt{100}=10$ cm.`, points: 1, why: '' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Determină perimetrul patrulaterului $BQGP$.`, answer: t`$\frac{32}{3}$ cm`,
        steps: [
          { text: t`$QP\parallel AC$ ⇒ $\frac{BP}{BC}=\frac{BQ}{BA}=\frac13$ ⇒ $BP=\frac{10}{3}$ cm.`, points: 1, why: 'Teorema lui Thales.' },
          { text: t`$BM=5$, $MP=5-\frac{10}{3}=\frac53$ ⇒ $\frac{MP}{MB}=\frac13=\frac{MG}{MA}$ ⇒ $GP\parallel AB$, $GP=\frac{AB}{3}=2$ cm.`, points: 1, why: 'G este la 1/3 de bază pe mediană; reciproca lui Thales.' },
          { text: t`$GP\parallel BQ$, $GP=BQ$ ⇒ $BQGP$ paralelogram ⇒ $P_{BQGP}=2\left(2+\frac{10}{3}\right)=\frac{32}{3}$ cm.`, points: 1, why: '' },
        ],
      },
    ],
  }),
  PB({
    id: 's26-III6', nr: 6, chapter: 'spatiu', type: 'distante-spatiu',
    statement: t`Prisma dreaptă $ABCA'B'C'$ are baza triunghiul echilateral $ABC$, $AB=12$ cm, $AA'=3\sqrt3$ cm.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Calculează perimetrul triunghiului $ABC$.`, answer: '36 cm',
        steps: [
          { text: t`Triunghi echilateral: $P=3\cdot AB$.`, points: 1, why: '' },
          { text: t`$P=3\cdot12=36$ cm.`, points: 1, why: '' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Determină tangenta unghiului dintre dreapta $MC'$ și planul $(BB'C)$, unde $M$ este mijlocul lui $AB$.`, answer: t`$\frac12$`,
        steps: [
          { text: t`$MN\perp BC$, $N\in BC$; cum $(ABC)\perp(BB'C)$ ⇒ $MN\perp(BB'C)$, deci unghiul căutat este $\angle MC'N$.`, points: 1, why: 'Proiecția lui M pe plan este N.' },
          { text: t`$MN=MB\sin60^\circ=3\sqrt3$, $BN=3$ ⇒ $NC=9$, $NC'=\sqrt{81+27}=6\sqrt3$ cm.`, points: 1, why: '' },
          { text: t`$\operatorname{tg}\angle MC'N=\frac{MN}{NC'}=\frac{3\sqrt3}{6\sqrt3}=\frac12$.`, points: 1, why: '' },
        ],
      },
    ],
  }),
];

// ───────────────────── EVALUARE NAȚIONALĂ — 24 iunie 2026 ─────────────────────
const en2026 = [
  MC({
    id: 'e26-I1', subject: 'I', nr: 1, chapter: 'naturale', type: 'ordine-operatii',
    statement: t`Rezultatul calculului $12-2\cdot5$ este egal cu:`,
    options: ['50', '22', '2', '0'], correct: 2,
    steps: [
      { ok: t`Întâi înmulțirea: $2\cdot5=10$.`, bad: t`Întâi scăderea: $12-2=10$.`, why: 'Înmulțirea are prioritate.' },
      { ok: t`$12-10=2$.`, bad: t`$10\cdot5=50$.`, why: '' },
    ],
  }),
  MC({
    id: 'e26-I2', subject: 'I', nr: 2, chapter: 'rationale', type: 'procente',
    statement: t`Dintre cei $250$ de elevi participanți la un concurs, $40\%$ sunt băieți. Numărul băieților este:`,
    options: ['150', '125', '100', '90'], correct: 2,
    steps: [
      { ok: t`$40\%$ din $250=\frac{40}{100}\cdot250$.`, bad: t`$40\%$ din $250=250-40$.`, why: 'Procentul se aplică prin înmulțire cu p/100.' },
      { ok: t`$=\frac{10000}{100}=100$.`, bad: t`$=150$.`, why: '150 ar fi numărul fetelor (60%).' },
    ],
  }),
  MC({
    id: 'e26-I3', subject: 'I', nr: 3, chapter: 'reale', type: 'opus-invers',
    statement: t`Suma dintre numărul $10$ și opusul numărului $10$ este egală cu:`,
    options: [t`$\frac{101}{10}$`, t`$\frac{11}{10}$`, '1', '0'], correct: 3,
    steps: [
      { ok: t`Opusul lui $10$ este $-10$.`, bad: t`Opusul lui $10$ este $\frac{1}{10}$.`, why: '1/10 este INVERSUL lui 10, nu opusul.' },
      { ok: t`$10+(-10)=0$.`, bad: t`$10+\frac1{10}=\frac{101}{10}$.`, why: '' },
    ],
  }),
  MC({
    id: 'e26-I4', subject: 'I', nr: 4, chapter: 'rationale', type: 'fractii-zecimale',
    statement: t`Transformând fracția zecimală $1,(2)$ în fracție ordinară se obține:`,
    options: [t`$\frac{11}{10}$`, t`$\frac65$`, t`$\frac{11}{9}$`, t`$\frac43$`], correct: 2,
    steps: [
      { ok: t`Periodică simplă: $\frac{12-1}{9}$.`, bad: t`$1,(2)=1{,}2=\frac{12}{10}$.`, why: '1,(2) = 1,222…, nu 1,2.' },
      { ok: t`$=\frac{11}{9}$.`, bad: t`$=\frac65$.`, why: '' },
    ],
  }),
  MC({
    id: 'e26-I5', subject: 'I', nr: 5, chapter: 'reale', type: 'radicali',
    statement: t`Patru elevi determină numărul real $x$ din proporția $\frac{\sqrt5-1}{2}=\frac{x}{\sqrt5+1}$. Răspunsuri: Ioana $1$, Andreea $2$, Luca $3$, Radu $4$. Răspunsul corect a fost obținut de:`,
    options: ['Ioana', 'Andreea', 'Luca', 'Radu'], correct: 1,
    steps: [
      { ok: t`Produsul mezilor = produsul extremilor: $2x=(\sqrt5-1)(\sqrt5+1)$.`, bad: t`$x=\frac{\sqrt5-1}{2}+(\sqrt5+1)$.`, why: 'Într-o proporție, înmulțim „în cruce”.' },
      { ok: t`$2x=5-1=4$ ⇒ $x=2$ — Andreea.`, bad: t`$2x=5+1=6$ ⇒ $x=3$ — Luca.`, why: '(a − b)(a + b) = a² − b².' },
    ],
  }),
  MC({
    id: 'e26-I6', subject: 'I', nr: 6, chapter: 'date', type: 'diagrame',
    statement: t`Diagrama arată numărul de mașini vândute în primele patru luni ale anului 2026. Afirmația „Cele mai puține mașini au fost vândute în luna martie.” este:`,
    figure: { kind: 'bars', ylabel: 'Număr de mașini', max: 3000, stepY: 500, labels: ['Ian', 'Feb', 'Mar', 'Apr'], values: [1000, 2000, 500, 2500] },
    options: ['adevărată', 'falsă'], correct: 0,
    steps: [
      { ok: 'Citim valorile: 1000, 2000, 500, 2500.', bad: 'Citim valorile: 1000, 2000, 1500, 2500.', why: 'Bara lui martie ajunge doar la 500.' },
      { ok: 'Cea mai mică valoare este 500 (martie) ⇒ adevărată.', bad: 'Cea mai mică valoare este 1000 (ianuarie) ⇒ falsă.', why: '' },
    ],
  }),
  MC({
    id: 'e26-II1', subject: 'II', nr: 1, chapter: 'drepte-unghiuri', type: 'segmente',
    statement: t`Punctele $A, B, C, D$ sunt coliniare, în această ordine, $AB=1$ cm și $AD=6$ cm. $C$ este mijlocul lui $AD$. Lungimea segmentului $BC$ este:`,
    figure: { kind: 'line', points: ['A', 'B', 'C', 'D'], pos: [0, 1, 3, 6] },
    options: ['5 cm', '3 cm', '2 cm', '1 cm'], correct: 2,
    steps: [
      { ok: t`$AC=\frac{AD}{2}=3$ cm.`, bad: t`$AC=AD-AB=5$ cm.`, why: 'C este mijlocul lui AD.' },
      { ok: t`$BC=AC-AB=3-1=2$ cm.`, bad: t`$BC=AC+AB=4$ cm.`, why: 'B se află între A și C.' },
    ],
  }),
  MC({
    id: 'e26-II2', subject: 'II', nr: 2, chapter: 'drepte-unghiuri', type: 'unghiuri-paralele',
    statement: t`Dreptele $AB$ și $CD$ sunt paralele. $E, A, C$ sunt coliniare, în această ordine, iar $B$ și $D$ sunt de o parte și de alta a dreptei $AC$. $\angle DCA=80^\circ$. Măsura unghiului $EAB$ este:`,
    options: [t`$110^\circ$`, t`$100^\circ$`, t`$90^\circ$`, t`$80^\circ$`], correct: 1,
    steps: [
      { ok: t`$\angle BAC$ și $\angle DCA$ sunt alterne interne ⇒ $\angle BAC=80^\circ$.`, bad: t`$\angle EAB$ și $\angle DCA$ sunt corespondente ⇒ $\angle EAB=80^\circ$.`, why: 'B și D sunt de părți diferite ale secantei, deci unghiurile EAB și ACD nu sunt corespondente.' },
      { ok: t`$\angle EAB=180^\circ-\angle BAC=100^\circ$ (adiacente suplementare).`, bad: t`$\angle EAB=90^\circ+\ldots=110^\circ$.`, why: 'E, A, C coliniare ⇒ unghiurile EAB și BAC formează un unghi alungit.' },
    ],
  }),
  MC({
    id: 'e26-II3', subject: 'II', nr: 3, chapter: 'triunghiul', type: 'centru-greutate',
    statement: t`În triunghiul $ABC$, $D$ este mijlocul lui $BC$ și $G$ este centrul de greutate. Aria triunghiului $DGC$ este $15\text{ cm}^2$. Aria triunghiului $ABC$ este:`,
    options: [t`$30\text{ cm}^2$`, t`$45\text{ cm}^2$`, t`$60\text{ cm}^2$`, t`$90\text{ cm}^2$`], correct: 3,
    steps: [
      { ok: t`Cele trei mediane împart triunghiul în $6$ triunghiuri de arii egale.`, bad: t`Mediana împarte triunghiul în $2$ triunghiuri egale, deci $\mathcal A=2\cdot15$.`, why: 'DGC este doar unul dintre cele 6 triunghiuri formate de mediane.' },
      { ok: t`$\mathcal A_{ABC}=6\cdot15=90\text{ cm}^2$.`, bad: t`$\mathcal A_{ABC}=3\cdot15=45\text{ cm}^2$.`, why: '' },
    ],
  }),
  MC({
    id: 'e26-II4', subject: 'II', nr: 4, chapter: 'patrulatere', type: 'arii-patrulatere',
    statement: t`Paralelogramul $ABCD$ are diagonala $BD\perp BC$ și $BD\cdot BC=12\text{ cm}^2$. Aria paralelogramului este:`,
    options: [t`$6\text{ cm}^2$`, t`$12\text{ cm}^2$`, t`$18\text{ cm}^2$`, t`$24\text{ cm}^2$`], correct: 1,
    steps: [
      { ok: t`Diagonala împarte paralelogramul în $2$ triunghiuri congruente: $\mathcal A=2\cdot\mathcal A_{BCD}$.`, bad: t`$\mathcal A=\mathcal A_{BCD}=\frac{BD\cdot BC}{2}$.`, why: 'Paralelogramul are dublul ariei unui triunghi determinat de diagonală.' },
      { ok: t`$\mathcal A=2\cdot\frac{BD\cdot BC}{2}=12\text{ cm}^2$.`, bad: t`$\mathcal A=2\cdot12=24\text{ cm}^2$.`, why: t`Triunghiul BCD dreptunghic în B are aria $\frac{BD\cdot BC}{2}=6$.` },
    ],
  }),
  MC({
    id: 'e26-II5', subject: 'II', nr: 5, chapter: 'cercul', type: 'unghiuri-cerc',
    statement: t`Punctele $A, B, C, D$ sunt pe cercul de centru $O$, în această ordine, $AC$ este diametru și $\angle BDC=40^\circ$. Măsura unghiului $BCA$ este:`,
    options: [t`$40^\circ$`, t`$50^\circ$`, t`$60^\circ$`, t`$80^\circ$`], correct: 1,
    steps: [
      { ok: t`$\angle BAC=\angle BDC=40^\circ$ (subîntind același arc $BC$).`, bad: t`$\angle BCA=\angle BDC=40^\circ$.`, why: 'BCA și BDC nu cuprind același arc.' },
      { ok: t`$AC$ diametru ⇒ $\angle ABC=90^\circ$ ⇒ $\angle BCA=90^\circ-40^\circ=50^\circ$.`, bad: t`$\angle BCA=2\cdot40^\circ=80^\circ$.`, why: 'Unghiul înscris în semicerc este drept.' },
    ],
  }),
  MC({
    id: 'e26-II6', subject: 'II', nr: 6, chapter: 'spatiu', type: 'arii-volume',
    statement: t`Piramida patrulateră regulată $VABCD$ are înălțimea $VO=6$ cm și $AB=4$ cm. Volumul piramidei este:`,
    options: [t`$32\text{ cm}^3$`, t`$48\text{ cm}^3$`, t`$72\text{ cm}^3$`, t`$96\text{ cm}^3$`], correct: 0,
    steps: [
      { ok: t`$\mathcal A_b=AB^2=16\text{ cm}^2$.`, bad: t`$\mathcal A_b=4\cdot AB=16\text{ cm}^2$.`, why: 'Rezultatul coincide aici, dar 4·AB este perimetrul! Aria pătratului este latura la pătrat.' },
      { ok: t`$V=\frac{\mathcal A_b\cdot h}{3}=\frac{16\cdot6}{3}=32\text{ cm}^3$.`, bad: t`$V=\mathcal A_b\cdot h=96\text{ cm}^3$.`, why: 'La piramidă se împarte la 3 (A_b · h este volumul prismei).' },
    ],
  }),
  PB({
    id: 'e26-III1', nr: 1, chapter: 'ecuatii', type: 'probleme-ecuatii',
    statement: t`Mai mulți copii doresc să cumpere împreună o minge. Dacă fiecare copil contribuie cu câte $18$ lei, mai sunt necesari $30$ de lei.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Este posibil ca mingea să coste $153$ de lei? Justifică.`, answer: 'Nu',
        steps: [
          { text: t`Dacă mingea costă $153$ lei, copiii strâng $153-30=123$ lei.`, points: 1, why: '' },
          { text: t`$123=18\cdot6+15$ nu se împarte exact la $18$, deci nu este posibil.`, points: 1, why: 'Suma strânsă trebuie să fie multiplu de 18.' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Dacă fiecare copil contribuie cu câte $24$ de lei, sunt în plus $12$ lei. Determină cât costă mingea.`, answer: '156 lei',
        steps: [
          { text: t`Fie $n$ numărul copiilor: prețul $=18n+30$ și prețul $=24n-12$.`, points: 1, why: '' },
          { text: t`$18n+30=24n-12$ ⇒ $6n=42$ ⇒ $n=7$.`, points: 1, why: '' },
          { text: t`Prețul mingii: $18\cdot7+30=156$ lei.`, points: 1, why: 'Verificare: 24 · 7 − 12 = 156.' },
        ],
      },
    ],
  }),
  PB({
    id: 'e26-III2', nr: 2, chapter: 'algebric', type: 'expresie-aplicatie',
    statement: t`Se consideră $E(x)=\frac{x}{x-3}+\frac{1}{x-2}+\frac{7-3x}{(x-2)(x-3)}$, $x\neq2$, $x\neq3$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $E(x)=\frac{x-2}{x-3}$.`, answer: 'demonstrație',
        steps: [
          { text: t`$E(x)=\frac{x(x-2)+(x-3)+7-3x}{(x-2)(x-3)}=\frac{x^2-4x+4}{(x-2)(x-3)}$.`, points: 1, why: 'Numitor comun (x − 2)(x − 3).' },
          { text: t`$=\frac{(x-2)^2}{(x-2)(x-3)}=\frac{x-2}{x-3}$.`, points: 1, why: 'Pătrat perfect, apoi simplificare.' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Arată că $A=(E(4))^n+(E(4))^{n+3}$ este divizibil cu $18$, pentru orice $n\in\mathbb N^*$.`, answer: 'demonstrație',
        steps: [
          { text: t`$E(4)=\frac{2}{1}=2$.`, points: 1, why: '' },
          { text: t`$A=2^n+2^{n+3}=2^n(1+2^3)=9\cdot2^n$.`, points: 1, why: 'Factor comun 2ⁿ.' },
          { text: t`$n\ge1$ ⇒ $A=9\cdot2\cdot2^{n-1}=18\cdot2^{n-1}$, divizibil cu $18$.`, points: 1, why: '' },
        ],
      },
    ],
  }),
  PB({
    id: 'e26-III3', nr: 3, chapter: 'functii', type: 'grafic-axe',
    statement: t`Se consideră funcția $f:\mathbb R\to\mathbb R$, $f(x)=3x-6$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $f(1)+f(3)=0$.`, answer: '0',
        steps: [
          { text: t`$f(1)=3-6=-3$.`, points: 1, why: '' },
          { text: t`$f(3)=9-6=3$ ⇒ $f(1)+f(3)=0$.`, points: 1, why: '' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Graficul intersectează $Ox$ și $Oy$ în $A$, respectiv $B$. Calculează $OM$, unde $M$ este mijlocul lui $AB$.`, answer: t`$\sqrt{10}$`,
        steps: [
          { text: t`$f(x)=0$ ⇒ $A(2,0)$; $f(0)=-6$ ⇒ $B(0,-6)$.`, points: 1, why: '' },
          { text: t`$AB=\sqrt{2^2+6^2}=\sqrt{40}=2\sqrt{10}$.`, points: 1, why: 'Triunghiul AOB este dreptunghic în O.' },
          { text: t`$OM$ este mediana din unghiul drept ⇒ $OM=\frac{AB}{2}=\sqrt{10}$.`, points: 1, why: 'Sau: M(1, −3), OM = √(1 + 9).' },
        ],
      },
    ],
  }),
  PB({
    id: 'e26-III4', nr: 4, chapter: 'cercul', type: 'probleme-cerc',
    statement: t`Cercul de centru $O$ are raza $6$ cm. $A, B, C, D$ aparțin cercului, iar $AB\perp CD$. $M$ este mijlocul coardei $AB$ și $OM=3$ cm.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $AM=3\sqrt3$ cm.`, answer: t`$3\sqrt3$ cm`,
        steps: [
          { text: t`$M$ mijlocul coardei ⇒ $OM\perp AB$, deci $\triangle OMA$ este dreptunghic în $M$.`, points: 1, why: '' },
          { text: t`$AM=\sqrt{OA^2-OM^2}=\sqrt{36-9}=3\sqrt3$ cm.`, points: 1, why: '' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Demonstrează că $AC^2+BD^2=144\text{ cm}^2$.`, answer: 'demonstrație',
        steps: [
          { text: t`Fie $E$ diametral opus lui $B$: $\angle BAE=90^\circ$ ⇒ $AE\perp AB$; cum $CD\perp AB$ ⇒ $AE\parallel CD$.`, points: 1, why: 'Unghi înscris în semicerc.' },
          { text: t`Coardele paralele $AE$ și $CD$ cuprind arce egale ⇒ $AC=DE$.`, points: 1, why: 'ACDE (sau AEDC) este trapez isoscel.' },
          { text: t`$\angle BDE=90^\circ$ ⇒ $BD^2+DE^2=BE^2=12^2$ ⇒ $AC^2+BD^2=144$.`, points: 1, why: 'Teorema lui Pitagora în triunghiul BDE.' },
        ],
      },
    ],
  }),
  PB({
    id: 'e26-III5', nr: 5, chapter: 'patrulatere', type: 'probleme-patrulatere',
    statement: t`Paralelogramul $ABCD$ are $AB=10$ cm și $AD=8$ cm. $M, N, T$ sunt mijloacele segmentelor $BC$, $CD$, respectiv $AB$, iar $Q=BN\cap AM$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Calculează perimetrul patrulaterului $ATND$.`, answer: '26 cm',
        steps: [
          { text: t`$AT\parallel DN$ și $AT=DN=5$ cm ⇒ $ATND$ paralelogram ⇒ $TN=AD=8$ cm.`, points: 1, why: '' },
          { text: t`$P_{ATND}=2(5+8)=26$ cm.`, points: 1, why: '' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Calculează $\frac{AQ}{QM}$.`, answer: '4',
        steps: [
          { text: t`$AM\cap DC=\{P\}$: $\triangle ABM\equiv\triangle PCM$ ⇒ $CP=AB=10$ cm și $AM=MP$.`, points: 1, why: 'Cazul U.L.U. (M mijlocul lui BC, unghiuri opuse la vârf, alterne interne).' },
          { text: t`$AB\parallel NP$ ⇒ $\triangle QAB\sim\triangle QPN$ ⇒ $\frac{AQ}{QP}=\frac{AB}{NP}=\frac{10}{15}=\frac23$.`, points: 1, why: 'NP = NC + CP = 5 + 10.' },
          { text: t`$AQ=\frac25AP=\frac45AM$, $QM=\frac15AM$ ⇒ $\frac{AQ}{QM}=4$.`, points: 1, why: '' },
        ],
      },
    ],
  }),
  PB({
    id: 'e26-III6', nr: 6, chapter: 'spatiu', type: 'distante-spatiu',
    statement: t`Prisma dreaptă $ABCDA'B'C'D'$ are baza pătratul $ABCD$, $AB=4$ cm și $AA'=4\sqrt2$ cm.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Calculează aria laterală a prismei.`, answer: t`$64\sqrt2\text{ cm}^2$`,
        steps: [
          { text: t`$\mathcal A_\ell=P_b\cdot h$, $P_b=16$ cm.`, points: 1, why: '' },
          { text: t`$\mathcal A_\ell=16\cdot4\sqrt2=64\sqrt2\text{ cm}^2$.`, points: 1, why: '' },
        ],
      },
      {
        label: 'b', points: 3, statement: t`Arată că distanța de la $A'$ la planul $(C'BD)$ este $\frac{8\sqrt{10}}{5}$ cm.`, answer: t`$\frac{8\sqrt{10}}5$ cm`,
        steps: [
          { text: t`$O=AC\cap BD$; $BD\perp AC$, $BD\perp AA'$ ⇒ $BD\perp(ACC')$. Construim $A'P\perp C'O$; cum $BD\perp A'P$ ⇒ $A'P\perp(C'BD)$, deci $d=A'P$.`, points: 1, why: 'Teorema celor trei perpendiculare / criteriul dreaptă-plan.' },
          { text: t`$OC'=\sqrt{OC^2+CC'^2}=\sqrt{8+32}=2\sqrt{10}$ cm.`, points: 1, why: 'OC = AC/2 = 2√2.' },
          { text: t`$\mathcal A_{A'OC'}=\frac{A'C'\cdot AA'}{2}=16$ ⇒ $A'P=\frac{2\cdot16}{2\sqrt{10}}=\frac{8\sqrt{10}}{5}$ cm.`, points: 1, why: 'Aria scrisă în două moduri.' },
        ],
      },
    ],
  }),
];

// Figurile de geometrie (Subiectul III.4–6), cu construcțiile pe pașii barem-ului.
// Subiectul III: fiecare pas primește 3 variante greșite (alts) → elevul alege din 4.
const withAlts = (it) =>
  it.kind !== 'open' || !SUB3_ALTS[it.id]
    ? it
    : {
        ...it,
        parts: it.parts.map((p) => ({
          ...p,
          steps: p.steps.map((st, k) => ({ ...st, alts: (SUB3_ALTS[it.id][p.label]?.[k] || []).map(([text, why]) => ({ text, why })) })),
        })),
      };
const withFigs = (items) => items.map((it0) => {
  const it = withAlts(it0);
  if (GEO_FIGS[it.id]) return { ...it, figure: { kind: 'geo', ...GEO_FIGS[it.id] } };
  return !it.figure && ITEM_FIGS[it.id] ? { ...it, figure: { kind: 'geo', ...ITEM_FIGS[it.id] } } : it;
});

export const EXAMS = [
  { id: 'model2027', title: 'Model EN 2027', subtitle: 'Varianta model publicată de CNCE · cu barem oficial', items: withFigs(model2027) },
  { id: 'sim2026', title: 'Simulare 28 aprilie 2026', subtitle: 'Simularea națională II', items: withFigs(sim2026) },
  { id: 'en2026', title: 'Evaluare Națională 24 iunie 2026', subtitle: 'Varianta 1 · sesiunea iunie', items: withFigs(en2026) },
];
