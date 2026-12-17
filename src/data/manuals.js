// Exerciții din manualele digitale (Ed. Booklet, clasele a VI-a – a VIII-a),
// din paginile „Evaluare”, „Îmi încerc puterile” și „Exerciții recapitulative” ale fiecărei unități.
// Transformate în format tip Subiectul I/II: pași cu două variante (una corectă), răspuns final A–D.
const t = String.raw;
const MC = (src, o) => ({ points: 5, kind: 'mc', source: src, ...o });

const M6 = (u) => `Manual cls. a VI-a · Unitatea ${u}`;
const M7 = (u) => `Manual cls. a VII-a · Unitatea ${u}`;
const M8 = (u) => `Manual cls. a VIII-a · Unitatea ${u}`;

export const MANUAL = [
  // ═══════════════ NUMERE NATURALE, MULȚIMI, DIVIZIBILITATE ═══════════════
  MC(M6(1), {
    id: 'mn-multimi-1', subject: 'I', chapter: 'naturale', type: 'multimi-divizibilitate',
    statement: t`Fie $A$ mulțimea cifrelor numărului $110\,221$. Cardinalul mulțimii $A$ este:`,
    options: ['6', '3', '1', '2'], correct: 1,
    steps: [
      { ok: t`$A=\{0,1,2\}$: fiecare cifră se scrie o singură dată.`, bad: t`$A$ are câte un element pentru fiecare cifră scrisă: $1,1,0,2,2,1$.`, why: 'Într-o mulțime elementele nu se repetă.' },
      { ok: t`$\text{card}\,A=3$.`, bad: t`$0$ nu se numără, deci $\text{card}\,A=2$.`, why: '0 este cifră și aparține mulțimii.' },
    ],
  }),
  MC(M6(1), {
    id: 'mn-multimi-2', subject: 'I', chapter: 'naturale', type: 'multimi-divizibilitate',
    statement: t`Dacă $A=\{1,3,8,9\}$ și $B=\{0,2,4,6,8\}$, atunci mulțimea $A\setminus B$ este:`,
    options: [t`$\{1,3,9\}$`, t`$\{8\}$`, t`$\{1,2,4,6\}$`, t`$\{1,3\}$`], correct: 0,
    steps: [
      { ok: t`$A\setminus B$ = elementele lui $A$ care NU sunt în $B$.`, bad: t`$A\setminus B$ = elementele comune ale lui $A$ și $B$.`, why: 'Elementele comune formează intersecția A ∩ B.' },
      { ok: t`Din $A$ eliminăm $8$ (care e și în $B$): $\{1,3,9\}$.`, bad: t`Eliminăm și $9$, fiind cel mai mare: $\{1,3\}$.`, why: '9 nu aparține lui B, deci rămâne.' },
    ],
  }),
  MC(M7(3), {
    id: 'mn-multimi-3', subject: 'I', chapter: 'naturale', type: 'multimi-divizibilitate',
    statement: t`Fie mulțimile $A=\{-1,0,5\}$ și $B=\{0,5\}$. Atunci $\text{card}(A\times B)$ este:`,
    options: ['2', '3', '4', '6'], correct: 3,
    steps: [
      { ok: t`$|A\times B|=|A|\cdot|B|$.`, bad: t`$|A\times B|=|A|+|B|$.`, why: 'Fiecare element din A se pune în pereche cu fiecare element din B.' },
      { ok: t`$3\cdot2=6$ perechi.`, bad: t`$3+2=5$, dar $0$ și $5$ se repetă, deci $3$.`, why: 'Perechile (0, 0), (0, 5), (5, 0), (5, 5) sunt toate distincte.' },
    ],
  }),
  MC(M6(1), {
    id: 'mn-cmmdc-1', subject: 'I', chapter: 'naturale', type: 'cmmmc',
    statement: t`Dacă $x=(28,35)$ și $y=[28,35]$, atunci $y:x$ este egal cu:`,
    options: ['940', '140', '7', '20'], correct: 3,
    steps: [
      { ok: t`$28=2^2\cdot7$, $35=5\cdot7$ ⇒ $x=(28,35)=7$.`, bad: t`$28$ și $35$ nu au divizori comuni ⇒ $x=1$.`, why: 'Ambele se divid cu 7.' },
      { ok: t`$y=[28,35]=2^2\cdot5\cdot7=140$ ⇒ $y:x=140:7=20$.`, bad: t`$y=28\cdot35=980$ ⇒ $y:x=140$.`, why: 'Produsul este c.m.m.m.c. doar pentru numere prime între ele.' },
    ],
  }),
  MC(M6(1), {
    id: 'mn-div-1', subject: 'I', chapter: 'naturale', type: 'multimi-divizibilitate',
    statement: t`Cel mai mic număr natural care are exact $3$ divizori este:`,
    options: ['4', '6', '9', '3'], correct: 0,
    steps: [
      { ok: t`Un număr cu exact 3 divizori este pătratul unui număr prim: $p^2$ are divizorii $1,\ p,\ p^2$.`, bad: t`Numerele prime au 3 divizori: $0$, $1$ și $p$.`, why: 'Un număr prim are exact doi divizori: 1 și el însuși.' },
      { ok: t`Cel mai mic este $2^2=4$, cu divizorii $1, 2, 4$.`, bad: t`$6$ are divizorii $1, 2, 3$ ⇒ răspunsul este $6$.`, why: '6 are patru divizori: 1, 2, 3, 6.' },
    ],
  }),
  MC(M6(1), {
    id: 'mn-div-2', subject: 'I', chapter: 'naturale', type: 'multimi-divizibilitate',
    statement: t`Descompunerea în produs de puteri de numere prime a numărului $72$ este:`,
    options: [t`$2^3\cdot3^2$`, t`$2^2\cdot3^3$`, t`$8\cdot9$`, t`$2\cdot36$`], correct: 0,
    steps: [
      { ok: t`$72=2\cdot36=2\cdot2\cdot18=2\cdot2\cdot2\cdot9$.`, bad: t`$72=8\cdot9$ și ne oprim aici.`, why: '8 și 9 nu sunt numere prime: descompunem până la factori primi.' },
      { ok: t`$72=2^3\cdot3^2$.`, bad: t`$72=2^2\cdot3^3$.`, why: '2² · 3³ = 4 · 27 = 108.' },
    ],
  }),
  MC(M6(1), {
    id: 'mn-div-3', subject: 'I', chapter: 'naturale', type: 'multimi-divizibilitate',
    statement: t`Numerele naturale $n$ care verifică relația $n\mid(2n+16)$ sunt:`,
    options: [t`$\{1,2,4,8,16\}$`, t`$\{2,4,8\}$`, t`$\{1,2,4,8\}$`, t`$\{16\}$`], correct: 0,
    steps: [
      { ok: t`$n\mid 2n$ și $n\mid(2n+16)$ ⇒ $n\mid 16$.`, bad: t`$n\mid(2n+16)$ ⇒ $n\mid 2$.`, why: 'Dacă n divide doi termeni, divide și diferența lor: (2n + 16) − 2n = 16.' },
      { ok: t`$D_{16}=\{1,2,4,8,16\}$.`, bad: t`Divizorii proprii ai lui 16: $\{2,4,8\}$.`, why: 'Se cer toți divizorii, inclusiv 1 și 16.' },
    ],
  }),
  MC(M6(1), {
    id: 'mn-rest-1', subject: 'I', chapter: 'naturale', type: 'impartire-rest',
    statement: t`Prin împărțirea numerelor $118$, $178$ și $148$ la un număr natural nenul $n$ se obține de fiecare dată restul $28$. Numărul $n$ este:`,
    options: ['30', '15', '10', '90'], correct: 0,
    steps: [
      { ok: t`$118-28=90$, $178-28=150$, $148-28=120$ se divid exact cu $n$.`, bad: t`$n$ divide numerele $118$, $178$ și $148$.`, why: 'Scădem restul: a = n·q + r ⇒ a − r se divide cu n.' },
      { ok: t`$n\mid(90,150,120)=30$ și $n>28$ ⇒ $n=30$.`, bad: t`$n=10$, un divizor comun al lui $90$, $150$, $120$.`, why: 'Restul (28) trebuie să fie mai mic decât împărțitorul.' },
    ],
  }),

  // ═══════════════ RAPOARTE, PROPORȚII, PROCENTE, FRACȚII ═══════════════
  MC(M6(2), {
    id: 'mn-proc-1', subject: 'I', chapter: 'rationale', type: 'procente',
    statement: t`$12\%$ din $60$ este:`,
    options: ['72', '12', '7,2', '720'], correct: 2,
    steps: [
      { ok: t`$12\%\text{ din }60=\frac{12}{100}\cdot60$.`, bad: t`$12\%\text{ din }60=12\cdot60$.`, why: 'p% înseamnă p/100.' },
      { ok: t`$=\frac{720}{100}=7{,}2$.`, bad: t`$=\frac{720}{10}=72$.`, why: 'Împărțim la 100, nu la 10.' },
    ],
  }),
  MC(M6(2), {
    id: 'mn-proc-2', subject: 'I', chapter: 'rationale', type: 'procente',
    statement: t`Prețul unei rochii este $650$ de lei. După o majorare cu $20\%$, urmată de o reducere cu $20\%$, prețul devine:`,
    options: ['650 lei', '624 lei', '676 lei', '520 lei'], correct: 1,
    steps: [
      { ok: t`După majorare: $650\cdot1{,}2=780$ lei.`, bad: t`Majorarea și reducerea cu același procent se anulează: $650$ lei.`, why: 'Procentele se aplică la sume diferite (650, apoi 780).' },
      { ok: t`După reducere: $780\cdot0{,}8=624$ lei.`, bad: t`După reducere: $780-130=650$ lei.`, why: 'Reducerea este 20% din 780 = 156 lei, nu 130.' },
    ],
  }),
  MC(M6(4), {
    id: 'mn-proc-3', subject: 'I', chapter: 'rationale', type: 'procente',
    statement: t`Un produs s-a ieftinit cu $20\%$, adică cu $12{,}5$ lei. Prețul produsului înainte de ieftinire era:`,
    options: ['62,5 lei', '50 lei', '60 lei', '15 lei'], correct: 0,
    steps: [
      { ok: t`$20\%\cdot x=12{,}5$ ⇒ $\frac{20}{100}x=12{,}5$.`, bad: t`$x=20\%\cdot12{,}5=2{,}5$.`, why: '12,5 lei reprezintă 20% din prețul necunoscut.' },
      { ok: t`$x=\frac{12{,}5\cdot100}{20}=62{,}5$ lei.`, bad: t`$x=12{,}5\cdot4=50$ lei.`, why: '20% = 1/5 din preț, deci prețul este de 5 ori 12,5.' },
    ],
  }),
  MC(M6(2), {
    id: 'mn-prop-1', subject: 'I', chapter: 'rationale', type: 'proportionalitate',
    statement: t`Dacă $\frac{x}{12}=\frac34$, atunci $x$ este egal cu:`,
    options: ['9', '6', '8', '10'], correct: 0,
    steps: [
      { ok: t`Produsul extremilor = produsul mezilor: $4x=12\cdot3$.`, bad: t`$x=12\cdot4:3$.`, why: 'În proporție a/b = c/d ⇔ a·d = b·c.' },
      { ok: t`$4x=36$ ⇒ $x=9$.`, bad: t`$4x=36$ ⇒ $x=32$.`, why: 'Împărțim, nu scădem.' },
    ],
  }),
  MC(M6(2), {
    id: 'mn-prop-2', subject: 'I', chapter: 'rationale', type: 'proportionalitate',
    statement: t`Dacă $\frac{x}{y}=\frac53$, atunci $\frac{x+y}{y}$ este egal cu:`,
    options: [t`$\frac83$`, '4', t`$\frac{10}{3}$`, t`$\frac{10}{6}$`], correct: 0,
    steps: [
      { ok: t`$\frac{x+y}{y}=\frac{x}{y}+\frac{y}{y}=\frac{x}{y}+1$.`, bad: t`$\frac{x+y}{y}=\frac{x}{y}+y$.`, why: 'Împărțim fiecare termen la y: y/y = 1.' },
      { ok: t`$\frac53+1=\frac83$.`, bad: t`$\frac53+1=\frac63$.`, why: '1 = 3/3, deci 5/3 + 3/3 = 8/3.' },
    ],
  }),
  MC(M6(2), {
    id: 'mn-prop-3', subject: 'I', chapter: 'rationale', type: 'proportionalitate',
    statement: t`Dacă $8$ robinete umplu un bazin în $12$ ore, atunci $6$ robinete, cu același debit, umplu bazinul în:`,
    options: ['9 ore', '16 ore', '12 ore', '18 ore'], correct: 1,
    steps: [
      { ok: t`Mai puține robinete ⇒ mai multe ore: mărimi invers proporționale.`, bad: t`Mai puține robinete ⇒ mai puține ore: mărimi direct proporționale.`, why: 'Cu mai puține robinete, bazinul se umple mai greu.' },
      { ok: t`$8\cdot12=6\cdot x$ ⇒ $x=16$ ore.`, bad: t`$\frac{8}{12}=\frac{6}{x}$ ⇒ $x=9$ ore.`, why: 'La mărimi i.p. produsele sunt egale.' },
    ],
  }),
  MC(M6(2), {
    id: 'mn-prop-4', subject: 'I', chapter: 'rationale', type: 'proportionalitate',
    statement: t`Dacă $28$ de pixuri costă $98$ de lei, atunci cu $210$ lei se pot cumpăra (pixuri de același fel):`,
    options: ['60', '70', '56', '42'], correct: 0,
    steps: [
      { ok: t`Un pix costă $98:28=3{,}5$ lei.`, bad: t`Un pix costă $28:98$ lei.`, why: 'Prețul unitar = cost total : număr de bucăți.' },
      { ok: t`$210:3{,}5=60$ de pixuri.`, bad: t`$210:3{,}5=6$ pixuri.`, why: '3,5 · 60 = 210.' },
    ],
  }),
  MC(M6(4), {
    id: 'mn-frac-1', subject: 'I', chapter: 'rationale', type: 'fractii-ordinare',
    statement: t`Suma numerelor raționale $-\frac15$ și $\frac32$ este:`,
    options: [t`$\frac27$`, t`$-\frac47$`, t`$-\frac{17}{10}$`, t`$\frac{13}{10}$`], correct: 3,
    steps: [
      { ok: t`Numitorul comun $[5,2]=10$: $-\frac{2}{10}+\frac{15}{10}$.`, bad: t`Adunăm numărătorii și numitorii: $\frac{-1+3}{5+2}$.`, why: 'Numitorii nu se adună: aducem la același numitor.' },
      { ok: t`$\frac{-2+15}{10}=\frac{13}{10}$.`, bad: t`$\frac{-2-15}{10}=-\frac{17}{10}$.`, why: '3/2 este pozitiv: −2 + 15 = 13.' },
    ],
  }),
  MC(M6(4), {
    id: 'mn-frac-2', subject: 'I', chapter: 'rationale', type: 'fractii-zecimale',
    statement: t`Dintre numerele $1{,}(21)$; $1{,}212$; $1{,}2(1)$; $1{,}21$, cel mai mare este:`,
    options: [t`$1{,}(21)$`, t`$1{,}212$`, t`$1{,}2(1)$`, t`$1{,}21$`], correct: 0,
    steps: [
      { ok: t`Scriem mai multe zecimale: $1{,}(21)=1{,}21212\ldots$, $1{,}2(1)=1{,}21111\ldots$`, bad: t`Numerele periodice sunt mai mici, pentru că „nu se termină”.`, why: 'Comparăm cifră cu cifră, după ce scriem zecimalele.' },
      { ok: t`$1{,}21212\ldots>1{,}2120>1{,}2111\ldots>1{,}2100$ ⇒ cel mai mare: $1{,}(21)$.`, bad: t`$1{,}212$ are cele mai multe zecimale scrise, deci e cel mai mare.`, why: 'La a cincea zecimală: 1,21212… > 1,21200.' },
    ],
  }),

  // ═══════════════ NUMERE REALE, RADICALI, INTERVALE ═══════════════
  MC(M8(1), {
    id: 'mn-int-1', subject: 'I', chapter: 'reale', type: 'intervale',
    statement: t`Numărul real $8$ aparține intervalului de numere reale:`,
    options: [t`$[4\sqrt3,\,2\sqrt{15}]$`, t`$[3\sqrt7,\,6\sqrt2]$`, t`$(8,9)$`, t`$(5,\,4\sqrt3)$`], correct: 1,
    steps: [
      { ok: t`Introducem factorii sub radical: $8=\sqrt{64}$, $3\sqrt7=\sqrt{63}$, $6\sqrt2=\sqrt{72}$.`, bad: t`$8=\sqrt8$, $3\sqrt7=\sqrt{21}$.`, why: 'a√b = √(a²·b): 3√7 = √(9·7) = √63.' },
      { ok: t`$\sqrt{63}\le\sqrt{64}\le\sqrt{72}$ ⇒ $8\in[3\sqrt7,\,6\sqrt2]$.`, bad: t`$4\sqrt3=\sqrt{48}$, $2\sqrt{15}=\sqrt{60}$ ⇒ $8\in[4\sqrt3,\,2\sqrt{15}]$.`, why: '√64 > √60, deci 8 este în afara acestui interval.' },
    ],
  }),
  MC(M8(1), {
    id: 'mn-int-2', subject: 'I', chapter: 'reale', type: 'intervale',
    statement: t`Scrisă sub formă de interval, mulțimea $A=\{x\mid x\in\mathbb R \text{ și } -3<x\le3\}$ este:`,
    options: [t`$(-3,3)$`, t`$[-3,3]$`, t`$(-3,3]$`, t`$[-3,3)$`], correct: 2,
    steps: [
      { ok: t`$-3<x$: $-3$ NU aparține ⇒ paranteză rotundă la stânga.`, bad: t`$-3<x$: $-3$ aparține ⇒ paranteză pătrată la stânga.`, why: 'Inegalitatea strictă exclude capătul.' },
      { ok: t`$x\le3$: $3$ aparține ⇒ paranteză pătrată: $(-3,3]$.`, bad: t`$x\le3$ ⇒ $(-3,3)$.`, why: '„≤” include capătul.' },
    ],
  }),
  MC(M8(1), {
    id: 'mn-int-3', subject: 'I', chapter: 'reale', type: 'intervale',
    statement: t`Media aritmetică a numerelor întregi din intervalul $(-3,2]$ este egală cu:`,
    options: ['0', '−0,5', '1', '−1'], correct: 0,
    steps: [
      { ok: t`Numerele întregi din $(-3,2]$: $-2,-1,0,1,2$.`, bad: t`Numerele întregi din $(-3,2]$: $-3,-2,-1,0,1$.`, why: '−3 este exclus (paranteză rotundă), 2 este inclus.' },
      { ok: t`$m_a=\frac{-2-1+0+1+2}{5}=0$.`, bad: t`$m_a=\frac{-2-1+0+1+2}{4}$.`, why: 'Împărțim la numărul de termeni: 5.' },
    ],
  }),
  MC(M7(1), {
    id: 'mn-rad-1', subject: 'I', chapter: 'reale', type: 'radicali',
    statement: t`Ordinea crescătoare a numerelor reale $7$, $3\sqrt5$, $5\sqrt2$, $4\sqrt3$ este:`,
    options: [t`$3\sqrt5,\,7,\,5\sqrt2,\,4\sqrt3$`, t`$3\sqrt5,\,4\sqrt3,\,7,\,5\sqrt2$`, t`$4\sqrt3,\,7,\,3\sqrt5,\,5\sqrt2$`, t`$5\sqrt2,\,3\sqrt5,\,7,\,4\sqrt3$`], correct: 1,
    steps: [
      { ok: t`$7=\sqrt{49}$, $3\sqrt5=\sqrt{45}$, $5\sqrt2=\sqrt{50}$, $4\sqrt3=\sqrt{48}$.`, bad: t`Comparăm coeficienții din fața radicalilor: $3<4<5<7$.`, why: 'Radicalii sunt diferiți: introducem factorii sub radical.' },
      { ok: t`$\sqrt{45}<\sqrt{48}<\sqrt{49}<\sqrt{50}$.`, bad: t`$\sqrt{45}<\sqrt{49}<\sqrt{50}<\sqrt{48}$.`, why: '48 < 49 < 50.' },
    ],
  }),
  MC(M7(1), {
    id: 'mn-rad-2', subject: 'I', chapter: 'reale', type: 'radicali',
    statement: t`Rezultatul calculului $\sqrt{300}-2\sqrt3-\sqrt{48}$ este:`,
    options: [t`$4\sqrt3$`, t`$6\sqrt3$`, '0', t`$2\sqrt3$`], correct: 0,
    steps: [
      { ok: t`$\sqrt{300}=10\sqrt3$, $\sqrt{48}=4\sqrt3$.`, bad: t`$\sqrt{300}-\sqrt{48}=\sqrt{252}$.`, why: 'Radicalii nu se scad între ei: scoatem factorii de sub radical.' },
      { ok: t`$10\sqrt3-2\sqrt3-4\sqrt3=4\sqrt3$.`, bad: t`$10\sqrt3-2\sqrt3-4\sqrt3=6\sqrt3$.`, why: '10 − 2 − 4 = 4.' },
    ],
  }),
  MC(M7(1), {
    id: 'mn-rad-3', subject: 'I', chapter: 'reale', type: 'radicali',
    statement: t`Prin raționalizarea fracției $\frac{15}{\sqrt{27}}$ se obține:`,
    options: [t`$\frac{5\sqrt3}{3}$`, t`$5\sqrt3$`, t`$\frac{15\sqrt3}{27}$`, t`$\frac{\sqrt3}{5}$`], correct: 1,
    steps: [
      { ok: t`$\sqrt{27}=3\sqrt3$ ⇒ $\frac{15}{3\sqrt3}=\frac{5}{\sqrt3}$.`, bad: t`$\frac{15}{\sqrt{27}}=\frac{15\sqrt{27}}{27}$ și ne oprim.`, why: 'Simplificăm întâi: rezultatul trebuie adus la forma cea mai simplă.' },
      { ok: t`$\frac{5}{\sqrt3}=\frac{5\sqrt3}{3}$.`, bad: t`$\frac{5}{\sqrt3}=5\sqrt3$.`, why: 'Amplificăm cu √3: numitorul devine (√3)² = 3.' },
    ],
  }),
  MC(M7(1), {
    id: 'mn-med-1', subject: 'I', chapter: 'reale', type: 'medii',
    statement: t`Media geometrică a numerelor reale $2\sqrt7$ și $7\sqrt{28}$ este:`,
    options: [t`$14\sqrt7$`, t`$7\sqrt{14}$`, '14', '98'], correct: 2,
    steps: [
      { ok: t`$m_g=\sqrt{2\sqrt7\cdot7\sqrt{28}}=\sqrt{14\sqrt{196}}$.`, bad: t`$m_g=\frac{2\sqrt7+7\sqrt{28}}{2}$.`, why: 'Aceea este media aritmetică.' },
      { ok: t`$\sqrt{196}=14$ ⇒ $m_g=\sqrt{14\cdot14}=14$.`, bad: t`$m_g=14\cdot14=196$.`, why: 'Nu uităm radicalul exterior.' },
    ],
  }),
  MC(M8(2), {
    id: 'mn-med-2', subject: 'I', chapter: 'reale', type: 'medii',
    statement: t`Media geometrică a numerelor reale $a=3\sqrt3-\sqrt2$ și $b=3\sqrt3+\sqrt2$ este egală cu:`,
    options: ['5', '25', t`$3\sqrt3$`, t`$\sqrt{29}$`], correct: 0,
    steps: [
      { ok: t`$a\cdot b=(3\sqrt3)^2-(\sqrt2)^2=27-2=25$.`, bad: t`$a\cdot b=9\cdot3+2=29$.`, why: '(x − y)(x + y) = x² − y²: semnul minus rămâne.' },
      { ok: t`$m_g=\sqrt{25}=5$.`, bad: t`$m_g=25$.`, why: 'm_g = √(a·b).' },
    ],
  }),
  MC(M6(4), {
    id: 'mn-opus-1', subject: 'I', chapter: 'reale', type: 'opus-invers',
    statement: t`Dacă $a=-\frac25$, atunci suma dintre $|a|$ și opusul numărului $a$ este egală cu:`,
    options: [t`$\frac45$`, '0', t`$-\frac45$`, t`$\frac25$`], correct: 0,
    steps: [
      { ok: t`$|a|=\frac25$ și opusul lui $a$ este $-a=\frac25$.`, bad: t`Opusul lui $a$ este inversul: $-\frac52$.`, why: 'Opusul schimbă semnul; inversul răstoarnă fracția.' },
      { ok: t`$\frac25+\frac25=\frac45$.`, bad: t`$|a|+(-a)=0$.`, why: 'a este negativ, deci −a este pozitiv, la fel ca |a|.' },
    ],
  }),
  MC(M6(4), {
    id: 'mn-opus-2', subject: 'I', chapter: 'reale', type: 'opus-invers',
    statement: t`Inversul numărului rațional $-\frac54$ este:`,
    options: [t`$-\frac45$`, t`$\frac45$`, t`$\frac54$`, t`$-\frac54$`], correct: 0,
    steps: [
      { ok: t`Inversul lui $x$ este $\frac1x$: produsul lor este $1$.`, bad: t`Inversul lui $x$ este $-x$.`, why: 'Acela este opusul (suma lor este 0).' },
      { ok: t`$-\frac54\cdot\left(-\frac45\right)=1$ ⇒ inversul este $-\frac45$.`, bad: t`$-\frac54\cdot\frac45=1$ ⇒ inversul este $\frac45$.`, why: 'Produsul ar fi −1: inversul păstrează semnul.' },
    ],
  }),

  // ═══════════════ CALCUL ALGEBRIC ═══════════════
  MC(M8(2), {
    id: 'mn-alg-1', subject: 'I', chapter: 'algebric', type: 'formule-calcul',
    statement: t`Dacă $x\in\mathbb R$, atunci expresia $(x-2)(x+3)$ este egală cu:`,
    options: [t`$x^2+x-6$`, t`$x^2-x-6$`, t`$x^2+x+6$`, t`$x^2-x+6$`], correct: 0,
    steps: [
      { ok: t`$(x-2)(x+3)=x^2+3x-2x-6$.`, bad: t`$(x-2)(x+3)=x^2-6$.`, why: 'Fiecare termen din prima paranteză se înmulțește cu fiecare termen din a doua.' },
      { ok: t`$=x^2+x-6$.`, bad: t`$=x^2-x-6$.`, why: '3x − 2x = +x.' },
    ],
  }),
  MC(M8(2), {
    id: 'mn-alg-2', subject: 'I', chapter: 'algebric', type: 'formule-calcul',
    statement: t`Dacă $x, y\in\mathbb R$, $x^2-2y=5$ și $x^2+2y=3$, atunci $x^4-4y^2$ are valoarea:`,
    options: ['15', '8', '2', '−15'], correct: 0,
    steps: [
      { ok: t`$x^4-4y^2=(x^2)^2-(2y)^2=(x^2-2y)(x^2+2y)$.`, bad: t`$x^4-4y^2=(x^2-2y)^2$.`, why: 'Diferența de pătrate: a² − b² = (a − b)(a + b).' },
      { ok: t`$=5\cdot3=15$.`, bad: t`$=5-3=2$.`, why: 'Este un produs.' },
    ],
  }),
  MC(M8(2), {
    id: 'mn-alg-3', subject: 'I', chapter: 'algebric', type: 'formule-calcul',
    statement: t`Dacă $x,y\in\mathbb R$, $x^2-y^2=-12$ și $x+y=3$, atunci $x-y$ este egal cu:`,
    options: ['−4', '4', '−9', '−36'], correct: 0,
    steps: [
      { ok: t`$x^2-y^2=(x-y)(x+y)$ ⇒ $(x-y)\cdot3=-12$.`, bad: t`$x^2-y^2=(x-y)^2$ ⇒ $(x-y)^2=-12$.`, why: 'Diferența de pătrate, nu pătratul diferenței.' },
      { ok: t`$x-y=-12:3=-4$.`, bad: t`$x-y=-12\cdot3=-36$.`, why: 'Împărțim la 3.' },
    ],
  }),
  MC(M8(2), {
    id: 'mn-alg-4', subject: 'I', chapter: 'algebric', type: 'formule-calcul',
    statement: t`Pătratul numărului real $a=\sqrt2-1$ este:`,
    options: [t`$3-2\sqrt2$`, '1', '3', t`$1-2\sqrt2$`], correct: 0,
    steps: [
      { ok: t`$(\sqrt2-1)^2=(\sqrt2)^2-2\cdot\sqrt2\cdot1+1^2$.`, bad: t`$(\sqrt2-1)^2=(\sqrt2)^2-1^2$.`, why: '(a − b)² = a² − 2ab + b²: nu uităm termenul din mijloc.' },
      { ok: t`$=2-2\sqrt2+1=3-2\sqrt2$.`, bad: t`$=2-2\sqrt2-1=1-2\sqrt2$.`, why: 'b² = 1² = +1.' },
    ],
  }),
  MC(M8(2), {
    id: 'mn-alg-5', subject: 'I', chapter: 'algebric', type: 'formule-calcul',
    statement: t`Prin reducerea termenilor asemenea ai expresiei $x(2x-1)-x^2(2+x)$, $x\in\mathbb R$, obținem:`,
    options: [t`$-x^3-x$`, t`$x^3-x$`, t`$-x^3+4x^2-x$`, t`$-x$`], correct: 0,
    steps: [
      { ok: t`$x(2x-1)=2x^2-x$ și $x^2(2+x)=2x^2+x^3$.`, bad: t`$x^2(2+x)=2x^2+x^2$.`, why: 'x² · x = x³.' },
      { ok: t`$2x^2-x-2x^2-x^3=-x^3-x$.`, bad: t`$2x^2-x+2x^2-x^3=-x^3+4x^2-x$.`, why: 'Minusul din fața parantezei schimbă semnul fiecărui termen.' },
    ],
  }),
  MC(M7(2), {
    id: 'mn-alg-6', subject: 'I', chapter: 'algebric', type: 'formule-calcul',
    statement: t`Dacă $x,y\in\mathbb R$ și $x+2y=-1$, atunci $-3x-6y$ este egal cu:`,
    options: ['3', '−3', '6', '−1'], correct: 0,
    steps: [
      { ok: t`$-3x-6y=-3(x+2y)$.`, bad: t`$-3x-6y=-3(x-2y)$.`, why: '−3 · 2y = −6y.' },
      { ok: t`$=-3\cdot(-1)=3$.`, bad: t`$=-3\cdot(-1)=-3$.`, why: 'Minus ori minus dă plus.' },
    ],
  }),
  MC(M8(2), {
    id: 'mn-alg-7', subject: 'I', chapter: 'algebric', type: 'expresie-ex',
    statement: t`Dacă $E(x)=x(x-1)-10x+9$, $x\in\mathbb R$, atunci $E(0)$ are valoarea:`,
    options: ['−1', '−2', '9', '0'], correct: 2,
    steps: [
      { ok: t`$E(0)=0\cdot(0-1)-10\cdot0+9$.`, bad: t`$E(0)=0-1-10+9$.`, why: 'Înlocuim x cu 0 peste tot: 0·(0 − 1) = 0.' },
      { ok: t`$E(0)=0-0+9=9$.`, bad: t`$E(0)=-2$.`, why: '' },
    ],
  }),
  MC(M8(2), {
    id: 'mn-alg-8', subject: 'I', chapter: 'algebric', type: 'expresie-ex',
    statement: t`Prin amplificare cu $3$ a fracției algebrice $\frac{4}{x-1}$, $x\in\mathbb R\setminus\{1\}$, se obține:`,
    options: [t`$\frac{12}{x-1}$`, t`$\frac{12}{3x-1}$`, t`$\frac{12}{3x-3}$`, t`$\frac{12}{x-3}$`], correct: 2,
    steps: [
      { ok: t`Amplificăm și numărătorul, și numitorul: $\frac{4\cdot3}{(x-1)\cdot3}$.`, bad: t`Amplificăm doar numărătorul: $\frac{12}{x-1}$.`, why: 'Altfel valoarea fracției se schimbă.' },
      { ok: t`$(x-1)\cdot3=3x-3$ ⇒ $\frac{12}{3x-3}$.`, bad: t`$(x-1)\cdot3=3x-1$.`, why: 'Se înmulțește fiecare termen: 3·x − 3·1.' },
    ],
  }),
  MC(M8(2), {
    id: 'mn-alg-9', subject: 'I', chapter: 'algebric', type: 'expresie-ex',
    statement: t`Prin simplificarea fracției algebrice $\frac{2x-2}{x^2-1}$, $x\in\mathbb R\setminus\{-1,1\}$, se obține:`,
    options: [t`$\frac{2}{x+1}$`, t`$\frac{2}{x-1}$`, '2', t`$\frac{2}{x}$`], correct: 0,
    steps: [
      { ok: t`$2x-2=2(x-1)$ și $x^2-1=(x-1)(x+1)$.`, bad: t`Simplificăm $x$ cu $x^2$: $\frac{2-2}{x-1}$.`, why: 'Se simplifică doar factori, după descompunere.' },
      { ok: t`$\frac{2(x-1)}{(x-1)(x+1)}=\frac{2}{x+1}$.`, bad: t`$\frac{2(x-1)}{(x-1)(x+1)}=\frac{2}{x-1}$.`, why: 'Factorul comun simplificat este (x − 1).' },
    ],
  }),
  MC(M8(2), {
    id: 'mn-desc-1', subject: 'I', chapter: 'algebric', type: 'descompunere',
    statement: t`Descompunerea în factori a expresiei algebrice $x^2+x-12$, $x\in\mathbb R$, este:`,
    options: [t`$(x+4)(x-3)$`, t`$(x-4)(x+3)$`, t`$(x+6)(x-2)$`, t`$(x+12)(x-1)$`], correct: 0,
    steps: [
      { ok: t`Căutăm două numere cu produsul $-12$ și suma $1$: $4$ și $-3$.`, bad: t`Căutăm două numere cu produsul $-12$ și suma $-1$: $-4$ și $3$.`, why: 'Coeficientul lui x este +1.' },
      { ok: t`$x^2+x-12=(x+4)(x-3)$.`, bad: t`$x^2+x-12=(x+6)(x-2)$.`, why: '6 + (−2) = 4 ≠ 1.' },
    ],
  }),
  MC(M8(2), {
    id: 'mn-desc-2', subject: 'I', chapter: 'algebric', type: 'descompunere',
    statement: t`Descompunerea în factori a expresiei $9x^2+24x+16$, $x\in\mathbb R$, este:`,
    options: [t`$(3x+4)^2$`, t`$(9x+4)^2$`, t`$(3x+8)(3x+2)$`, t`$(3x-4)(3x+4)$`], correct: 0,
    steps: [
      { ok: t`$9x^2=(3x)^2$, $16=4^2$, $24x=2\cdot3x\cdot4$.`, bad: t`$9x^2=(9x)^2$.`, why: '(9x)² = 81x².' },
      { ok: t`Pătrat perfect: $(3x+4)^2$.`, bad: t`Diferență de pătrate: $(3x-4)(3x+4)$.`, why: 'Toți termenii sunt cu „+”: este pătratul unei sume.' },
    ],
  }),

  // ═══════════════ ECUAȚII, SISTEME, INECUAȚII ═══════════════
  MC(M7(2), {
    id: 'mn-ec-1', subject: 'I', chapter: 'ecuatii', type: 'ecuatie-grad1',
    statement: t`Soluția ecuației $2-3x=-4$, $x\in\mathbb R$, este:`,
    options: ['−2', '2', '6', '1'], correct: 1,
    steps: [
      { ok: t`$-3x=-4-2=-6$.`, bad: t`$-3x=-4+2=-2$.`, why: 'Termenul 2 trece în membrul drept cu semn schimbat: −2.' },
      { ok: t`$x=\frac{-6}{-3}=2$.`, bad: t`$x=\frac{-6}{3}=-2$.`, why: 'Împărțim la −3: minus pe minus dă plus.' },
    ],
  }),
  MC(M7(2), {
    id: 'mn-ec-2', subject: 'I', chapter: 'ecuatii', type: 'ecuatie-grad1',
    statement: t`Numărul real $a$ pentru care ecuația $3x-2a+1=0$ are soluția $x=3$ este:`,
    options: ['−5', '4', '3', '5'], correct: 3,
    steps: [
      { ok: t`Înlocuim $x=3$: $9-2a+1=0$.`, bad: t`Înlocuim $a=3$: $3x-6+1=0$.`, why: '3 este valoarea lui x (soluția), nu a lui a.' },
      { ok: t`$10=2a$ ⇒ $a=5$.`, bad: t`$-2a=10$ ⇒ $a=-5$.`, why: '10 − 2a = 0 ⇒ 2a = 10.' },
    ],
  }),
  MC(M7(2), {
    id: 'mn-ec-3', subject: 'I', chapter: 'ecuatii', type: 'ecuatie-grad1',
    statement: t`Soluția ecuației $9\sqrt2-2x=-\sqrt2$, $x\in\mathbb R$, este:`,
    options: ['5', t`$-5\sqrt2$`, t`$4\sqrt2$`, t`$5\sqrt2$`], correct: 3,
    steps: [
      { ok: t`$-2x=-\sqrt2-9\sqrt2=-10\sqrt2$.`, bad: t`$-2x=-\sqrt2+9\sqrt2=8\sqrt2$.`, why: '9√2 trece în dreapta cu semn schimbat.' },
      { ok: t`$x=\frac{-10\sqrt2}{-2}=5\sqrt2$.`, bad: t`$x=-5\sqrt2$.`, why: 'Minus împărțit la minus dă plus.' },
    ],
  }),
  MC(M7(2), {
    id: 'mn-sis-1', subject: 'I', chapter: 'ecuatii', type: 'sisteme',
    statement: t`Soluția sistemului de ecuații $\begin{cases}2x+y=19\\3x-y=11\end{cases}$, $x,y\in\mathbb R$, este:`,
    options: [t`$(7,6)$`, t`$(6,7)$`, t`$(6,6)$`, t`$(-8,3)$`], correct: 1,
    steps: [
      { ok: t`Adunăm ecuațiile ($y$ se reduce): $5x=30$ ⇒ $x=6$.`, bad: t`Scădem ecuațiile: $-x+2y=8$.`, why: 'Coeficienții lui y sunt opuși (+1 și −1): la adunare dispare y.' },
      { ok: t`$2\cdot6+y=19$ ⇒ $y=7$ ⇒ $(6,7)$.`, bad: t`$y=19-6=13$.`, why: 'În prima ecuație x are coeficientul 2.' },
    ],
  }),
  MC(M7(2), {
    id: 'mn-sis-2', subject: 'I', chapter: 'ecuatii', type: 'sisteme',
    statement: t`Soluția sistemului de ecuații $\begin{cases}x+y=-3\\x-y=9\end{cases}$, $x,y\in\mathbb R$, este:`,
    options: [t`$(3,-6)$`, t`$(-6,3)$`, t`$(-6,-3)$`, t`$(-3,-6)$`], correct: 0,
    steps: [
      { ok: t`Adunăm: $2x=6$ ⇒ $x=3$.`, bad: t`Adunăm: $2x=12$ ⇒ $x=6$.`, why: '−3 + 9 = 6.' },
      { ok: t`$3+y=-3$ ⇒ $y=-6$ ⇒ $(3,-6)$.`, bad: t`$y=-3+3=0$.`, why: 'y = −3 − 3 = −6.' },
    ],
  }),
  MC(M7(2), {
    id: 'mn-sis-3', subject: 'I', chapter: 'ecuatii', type: 'sisteme',
    statement: t`Dacă $x,y\in\mathbb R$ și $4x+2y=18$, atunci $6x+3y$ este egal cu:`,
    options: ['27', '36', '18', '9'], correct: 0,
    steps: [
      { ok: t`$4x+2y=2(2x+y)=18$ ⇒ $2x+y=9$.`, bad: t`Trebuie aflate separat $x$ și $y$.`, why: 'Nu e nevoie: expresia se scrie cu 2x + y.' },
      { ok: t`$6x+3y=3(2x+y)=27$.`, bad: t`$6x+3y=18+2=20$.`, why: '6x + 3y = 3 · 9.' },
    ],
  }),
  MC(M7(2), {
    id: 'mn-pb-1', subject: 'I', chapter: 'ecuatii', type: 'probleme-ecuatii',
    statement: t`Suma dintre un număr natural și jumătatea sa este $96$. Numărul este:`,
    options: ['64', '48', '32', '192'], correct: 0,
    steps: [
      { ok: t`$x+\frac{x}{2}=96$ ⇒ $\frac{3x}{2}=96$.`, bad: t`$x+2x=96$ ⇒ $3x=96$.`, why: 'Jumătatea lui x este x/2, nu 2x.' },
      { ok: t`$x=\frac{96\cdot2}{3}=64$.`, bad: t`$x=\frac{96}{2}=48$.`, why: 'Verificare: 64 + 32 = 96.' },
    ],
  }),
  MC(M7(2), {
    id: 'mn-pb-2', subject: 'I', chapter: 'ecuatii', type: 'probleme-ecuatii',
    statement: t`Diferența dintre un număr natural și treimea sa este $12$. Numărul este:`,
    options: ['18', '36', '9', '4'], correct: 0,
    steps: [
      { ok: t`$x-\frac{x}{3}=12$ ⇒ $\frac{2x}{3}=12$.`, bad: t`$x-3x=12$.`, why: 'Treimea lui x este x/3.' },
      { ok: t`$x=\frac{12\cdot3}{2}=18$.`, bad: t`$x=12\cdot3=36$.`, why: 'Verificare: 18 − 6 = 12.' },
    ],
  }),
  MC(M7(2), {
    id: 'mn-pb-3', subject: 'I', chapter: 'ecuatii', type: 'probleme-ecuatii',
    statement: t`Vârsta Aurei este de trei ori mai mică decât vârsta mamei sale. În urmă cu cinci ani, vârsta mamei era de patru ori mai mare decât vârsta Aurei. Câți ani are Aura acum?`,
    options: ['15', '12', '20', '45'], correct: 0,
    steps: [
      { ok: t`Aura: $a$, mama: $3a$. Acum 5 ani: $3a-5=4(a-5)$.`, bad: t`Acum 5 ani: $3a=4a-5$.`, why: 'Cu 5 ani în urmă, ambele vârste erau cu 5 mai mici.' },
      { ok: t`$3a-5=4a-20$ ⇒ $a=15$ (mama are $45$).`, bad: t`$3a-5=4a-5$ ⇒ $a=0$.`, why: '4(a − 5) = 4a − 20. Verificare: 40 = 4 · 10.' },
    ],
  }),
  MC(M8(1), {
    id: 'mn-inec-1', subject: 'I', chapter: 'ecuatii', type: 'inecuatii',
    statement: t`Mulțimea soluțiilor inecuației $2x-1\le5$, $x\in\mathbb R$, este:`,
    options: [t`$(-\infty,3)$`, t`$(-\infty,2]$`, t`$(0,2)$`, t`$(-\infty,3]$`], correct: 3,
    steps: [
      { ok: t`$2x\le6$ ⇒ $x\le3$.`, bad: t`$2x\le4$ ⇒ $x\le2$.`, why: '−1 trece în dreapta ca +1: 5 + 1 = 6.' },
      { ok: t`$x\le3$ ⇒ $x\in(-\infty,3]$.`, bad: t`$x\le3$ ⇒ $x\in(-\infty,3)$.`, why: '„≤” include capătul 3.' },
    ],
  }),
  MC(M8(1), {
    id: 'mn-inec-2', subject: 'I', chapter: 'ecuatii', type: 'inecuatii',
    statement: t`Mulțimea soluțiilor inecuației $-6x+10<-8x+15$, $x\in\mathbb R$, este:`,
    options: [t`$\left(-\infty,\frac52\right)$`, t`$\left(\frac52,\infty\right)$`, t`$\left(-\infty,-\frac52\right)$`, t`$\left(-\infty,\frac52\right]$`], correct: 0,
    steps: [
      { ok: t`$-6x+8x<15-10$ ⇒ $2x<5$.`, bad: t`$-6x-8x<15-10$ ⇒ $-14x<5$.`, why: '−8x trece în stânga ca +8x.' },
      { ok: t`$x<\frac52$ ⇒ $x\in\left(-\infty,\frac52\right)$.`, bad: t`$x>\frac52$.`, why: 'Împărțim la 2 (pozitiv): sensul se păstrează.' },
    ],
  }),
  MC(M8(1), {
    id: 'mn-inec-3', subject: 'I', chapter: 'ecuatii', type: 'inecuatii',
    statement: t`Mulțimea $A=\{x\in\mathbb R \mid |2x-1|\le3\}$, scrisă ca interval, este:`,
    options: [t`$[-1,2]$`, t`$(-1,2)$`, t`$[-2,1]$`, t`$(-\infty,2]$`], correct: 0,
    steps: [
      { ok: t`$|y|\le3 \iff -3\le 2x-1\le3$.`, bad: t`$|2x-1|\le3 \iff 2x-1\le3$.`, why: 'Modulul cere și condiția de jos: −3 ≤ 2x − 1.' },
      { ok: t`$-2\le2x\le4$ ⇒ $-1\le x\le2$ ⇒ $[-1,2]$.`, bad: t`$-4\le2x\le2$ ⇒ $[-2,1]$.`, why: 'Adunăm 1 la toți membrii.' },
    ],
  }),
  MC(M8(2), {
    id: 'mn-ec2-1', subject: 'I', chapter: 'ecuatii', type: 'ecuatie-grad2',
    statement: t`O soluție a ecuației $x^2-x-12=0$, $x\in\mathbb R$, este:`,
    options: ['−4', '−3', '1', '12'], correct: 1,
    steps: [
      { ok: t`$\Delta=1+48=49$ ⇒ $x_{1,2}=\frac{1\pm7}{2}$.`, bad: t`$\Delta=1-48<0$ ⇒ nu are soluții.`, why: 'Δ = b² − 4ac = 1 − 4·1·(−12) = 1 + 48.' },
      { ok: t`$x_1=4$, $x_2=-3$ ⇒ dintre variante: $-3$.`, bad: t`$x_1=-4$, $x_2=3$.`, why: '(1 + 7)/2 = 4, (1 − 7)/2 = −3.' },
    ],
  }),
  MC(M8(2), {
    id: 'mn-ec2-2', subject: 'I', chapter: 'ecuatii', type: 'ecuatie-grad2',
    statement: t`Mulțimea soluțiilor ecuației $2x^2-4x=0$, $x\in\mathbb R$, este:`,
    options: [t`$\{0,2\}$`, t`$\{2\}$`, t`$\{-2,0\}$`, t`$\{0,4\}$`], correct: 0,
    steps: [
      { ok: t`$2x(x-2)=0$.`, bad: t`Împărțim la $x$: $2x-4=0$.`, why: 'Împărțind la x pierdem soluția x = 0.' },
      { ok: t`$x=0$ sau $x=2$.`, bad: t`$x=0$ sau $x=-2$.`, why: 'x − 2 = 0 ⇒ x = 2.' },
    ],
  }),
  MC(M7(1), {
    id: 'mn-ec2-3', subject: 'I', chapter: 'ecuatii', type: 'ecuatie-grad2',
    statement: t`Mulțimea soluțiilor reale ale ecuației $2x^2-1=49$ este:`,
    options: [t`$\{-5,5\}$`, t`$\{-5\sqrt2,\,5\sqrt2\}$`, t`$\{-7,7\}$`, t`$\{1-\sqrt7,\,1+\sqrt7\}$`], correct: 0,
    steps: [
      { ok: t`$2x^2=50$ ⇒ $x^2=25$.`, bad: t`$2x^2=48$ ⇒ $x^2=24$.`, why: '49 + 1 = 50.' },
      { ok: t`$x=\pm5$.`, bad: t`$x=5$.`, why: 'x² = a are două soluții: ±√a.' },
    ],
  }),

  // ═══════════════ FUNCȚII ═══════════════
  MC(M8(3), {
    id: 'mn-f-1', subject: 'I', chapter: 'functii', type: 'grafic-axe',
    statement: t`Punctul care aparține reprezentării geometrice a graficului funcției $f:\{-2,0,1\}\to\mathbb R$, $f(x)=3x-2$, este:`,
    options: [t`$A(-1,5)$`, t`$B(1,1)$`, t`$C(2,4)$`, t`$D(-2,-5)$`], correct: 1,
    steps: [
      { ok: t`Abscisa trebuie să fie în domeniul $\{-2,0,1\}$: rămân $B$ și $D$.`, bad: t`Verificăm doar dacă $y=3x-2$, fără domeniu.`, why: 'Pentru x în afara domeniului, f nu este definită.' },
      { ok: t`$f(1)=1$ ✓, $f(-2)=-8\neq-5$ ⇒ $B(1,1)$.`, bad: t`$f(-2)=-5$ ⇒ $D$.`, why: '3·(−2) − 2 = −8.' },
    ],
  }),
  MC(M8(3), {
    id: 'mn-f-2', subject: 'I', chapter: 'functii', type: 'valori-functie',
    statement: t`Se consideră funcția $f:\mathbb R\to\mathbb R$, $f(x)=-2x+1$. Rezultatul calculului $2\cdot f(-1)-f(-2)$ este:`,
    options: ['−7', '0', '1', '3'], correct: 2,
    steps: [
      { ok: t`$f(-1)=2+1=3$, $f(-2)=4+1=5$.`, bad: t`$f(-1)=-2+1=-1$.`, why: '−2 · (−1) = +2.' },
      { ok: t`$2\cdot3-5=1$.`, bad: t`$2\cdot3+5=11$.`, why: 'Se scade f(−2).' },
    ],
  }),
  MC(M8(3), {
    id: 'mn-f-3', subject: 'I', chapter: 'functii', type: 'grafic-axe',
    statement: t`Se consideră funcția $f:\mathbb R\to\mathbb R$, $f(x)=2x+4$. Coordonatele punctului de intersecție a graficului cu axa $Ox$ sunt:`,
    options: [t`$(0,4)$`, t`$(2,0)$`, t`$(-2,0)$`, t`$(0,6)$`], correct: 2,
    steps: [
      { ok: t`Pe axa $Ox$: $y=0$ ⇒ $2x+4=0$.`, bad: t`Pe axa $Ox$: $x=0$ ⇒ $f(0)=4$.`, why: 'x = 0 dă intersecția cu Oy.' },
      { ok: t`$x=-2$ ⇒ $(-2,0)$.`, bad: t`$x=2$ ⇒ $(2,0)$.`, why: '2x = −4.' },
    ],
  }),
  MC(M8(3), {
    id: 'mn-f-4', subject: 'I', chapter: 'functii', type: 'valori-functie',
    statement: t`Se consideră funcția $f:\mathbb R\to\mathbb R$, $f(x)=4x-7$. Valoarea expresiei $f(2)-f(-2)$ este:`,
    options: ['16', '0', '−14', '8'], correct: 0,
    steps: [
      { ok: t`$f(2)=1$, $f(-2)=-15$.`, bad: t`$f(-2)=-f(2)=-1$.`, why: 'f(−x) = −f(x) doar pentru funcții de forma ax.' },
      { ok: t`$1-(-15)=16$.`, bad: t`$1-15=-14$.`, why: 'Minus minus dă plus.' },
    ],
  }),
  MC(M8(3), {
    id: 'mn-f-5', subject: 'I', chapter: 'functii', type: 'grafic-axe',
    statement: t`Aria suprafeței delimitate de graficul funcției $f:\mathbb R\to\mathbb R$, $f(x)=3x+6$, și axele de coordonate este egală cu:`,
    options: ['6', '12', '18', '3'], correct: 0,
    steps: [
      { ok: t`Intersecțiile: cu $Ox$ în $A(-2,0)$, cu $Oy$ în $B(0,6)$.`, bad: t`Intersecțiile: $A(2,0)$ și $B(0,3)$.`, why: '3x + 6 = 0 ⇒ x = −2; f(0) = 6.' },
      { ok: t`$\mathcal A_{AOB}=\frac{OA\cdot OB}{2}=\frac{2\cdot6}{2}=6$.`, bad: t`$\mathcal A=OA\cdot OB=12$.`, why: 'Triunghi dreptunghic: catetele înmulțite, împărțit la 2.' },
    ],
  }),
  MC(M8(3), {
    id: 'mn-f-6', subject: 'I', chapter: 'functii', type: 'grafic-axe',
    statement: t`Numărul real $a$ pentru care punctul $A(a,\,1-a)$ aparține graficului funcției $f:\mathbb R\to\mathbb R$, $f(x)=3x+6$, este:`,
    options: [t`$-\frac54$`, t`$\frac54$`, t`$-\frac74$`, '2'], correct: 0,
    steps: [
      { ok: t`$A\in G_f \iff f(a)=1-a$ ⇒ $3a+6=1-a$.`, bad: t`$A\in G_f \iff f(1-a)=a$.`, why: 'f(abscisă) = ordonată.' },
      { ok: t`$4a=-5$ ⇒ $a=-\frac54$.`, bad: t`$4a=5$ ⇒ $a=\frac54$.`, why: '1 − 6 = −5.' },
    ],
  }),
  MC(M7(3), {
    id: 'mn-pl-1', subject: 'I', chapter: 'functii', type: 'puncte-plan',
    statement: t`Distanța dintre punctele $A(-1,1)$ și $B(1,3)$ este:`,
    options: [t`$2\sqrt2$`, '4', '2', '8'], correct: 0,
    steps: [
      { ok: t`$AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}=\sqrt{2^2+2^2}$.`, bad: t`$AB=(x_B-x_A)+(y_B-y_A)=2+2$.`, why: 'Distanța se află cu teorema lui Pitagora.' },
      { ok: t`$AB=\sqrt8=2\sqrt2$.`, bad: t`$AB=8$.`, why: 'Nu uităm radicalul.' },
    ],
  }),
  MC(M7(3), {
    id: 'mn-pl-2', subject: 'I', chapter: 'functii', type: 'puncte-plan',
    statement: t`Se consideră punctul $A(2,\,x^2-7)$, unde $x$ este număr real. Punctul $A$ are coordonatele egale pentru $x\in$:`,
    options: [t`$\{-3,3\}$`, t`$\{3\}$`, t`$\{-\sqrt5,\sqrt5\}$`, t`$\{-3\}$`], correct: 0,
    steps: [
      { ok: t`Coordonate egale: $x^2-7=2$ ⇒ $x^2=9$.`, bad: t`Coordonate egale: $x^2-7=0$.`, why: 'Abscisa este 2, deci ordonata trebuie să fie 2.' },
      { ok: t`$x=\pm3$.`, bad: t`$x=3$.`, why: 'x² = 9 are două soluții.' },
    ],
  }),

  // ═══════════════ ORGANIZAREA DATELOR, PROBABILITĂȚI ═══════════════
  MC(M7(3), {
    id: 'mn-dat-1', subject: 'I', chapter: 'date', type: 'diagrame',
    statement: t`Diagrama arată frecvențele notelor obținute de elevii unei clase la un test. Numărul elevilor care au participat la test este:`,
    figure: { kind: 'bars', ylabel: 'Frecvența', max: 8, stepY: 1, labels: ['4', '5', '6', '7', '8', '9', '10'], values: [1, 3, 3, 6, 7, 3, 2] },
    options: ['15', '20', '25', '3'], correct: 2,
    steps: [
      { ok: t`Citim frecvența fiecărei note: $1, 3, 3, 6, 7, 3, 2$.`, bad: t`Numărăm notele diferite: $4, 5, \ldots, 10$ ⇒ 7.`, why: 'Frecvența = câți elevi au luat nota respectivă.' },
      { ok: t`$1+3+3+6+7+3+2=25$ elevi.`, bad: t`$1+3+3+6+7+3+2=20$.`, why: 'Adunăm cu atenție: 1+3+3 = 7, +6 = 13, +7 = 20, +3 = 23, +2 = 25.' },
    ],
  }),
  MC(M8(3), {
    id: 'mn-dat-2', subject: 'I', chapter: 'date', type: 'diagrame',
    statement: t`Un magazin vinde cașcaval ambalat în pachete de $100$ g, $150$ g, $300$ g, $500$ g și $1000$ g. Diagrama arată numărul de pachete vândute într-o lună. Câte kilograme de cașcaval s-au vândut în total?`,
    figure: { kind: 'bars', ylabel: 'Nr. de pachete', max: 450, stepY: 50, labels: ['100 g', '150 g', '300 g', '500 g', '1000 g'], values: [300, 400, 350, 200, 100] },
    options: ['395 kg', '1350 kg', '39,5 kg', '2050 kg'], correct: 0,
    steps: [
      { ok: t`Masa pe fiecare tip: $300\cdot0{,}1=30$; $400\cdot0{,}15=60$; $350\cdot0{,}3=105$; $200\cdot0{,}5=100$; $100\cdot1=100$ kg.`, bad: t`Adunăm numărul de pachete: $300+400+350+200+100=1350$.`, why: 'Se cere masa, nu numărul de pachete.' },
      { ok: t`$30+60+105+100+100=395$ kg.`, bad: t`$30+60+105+100+100=39{,}5$ kg.`, why: 'Rezultatul este deja în kilograme.' },
    ],
  }),
  MC(M8(3), {
    id: 'mn-stat-1', subject: 'I', chapter: 'date', type: 'statistica',
    statement: t`Tabelul notelor obținute de elevii unei clase la un test: $\begin{array}{c|ccccccc}\text{Nota}&4&5&6&7&8&9&10\\\hline\text{Nr. elevi}&2&4&5&6&4&3&1\end{array}$ Media notelor este:`,
    options: ['6,76', '7', '6,5', '7,6'], correct: 0,
    steps: [
      { ok: t`Media ponderată: $\frac{4\cdot2+5\cdot4+6\cdot5+7\cdot6+8\cdot4+9\cdot3+10\cdot1}{25}$.`, bad: t`Media notelor distincte: $\frac{4+5+6+7+8+9+10}{7}=7$.`, why: 'Fiecare notă contează de câte ori a fost obținută.' },
      { ok: t`$=\frac{169}{25}=6{,}76$.`, bad: t`$=\frac{169}{7}$.`, why: 'Împărțim la numărul de elevi (25).' },
    ],
  }),
  MC(M8(3), {
    id: 'mn-stat-2', subject: 'I', chapter: 'date', type: 'statistica',
    statement: t`Tabelul notelor obținute de elevii unei clase la un test: $\begin{array}{c|ccccccc}\text{Nota}&4&5&6&7&8&9&10\\\hline\text{Nr. elevi}&2&4&5&6&4&3&1\end{array}$ Mediana setului de note este:`,
    options: ['7', '6', '8', '6,5'], correct: 0,
    steps: [
      { ok: t`Sunt $25$ de note ordonate: mediana este nota de pe locul $13$.`, bad: t`Mediana este nota din mijlocul listei $4,5,\ldots,10$: $7$, fără calcul.`, why: 'Mediana se caută în lista tuturor celor 25 de note, ordonate.' },
      { ok: t`Frecvențe cumulate: $2, 6, 11, 17$ ⇒ locul $13$ este nota $7$.`, bad: t`Frecvențe cumulate: $2, 6, 11$ ⇒ locul $13$ este nota $6$.`, why: 'Nota 6 ocupă locurile 7–11; nota 7 locurile 12–17.' },
    ],
  }),
  MC(M6(2), {
    id: 'mn-prob-1', subject: 'I', chapter: 'date', type: 'probabilitati',
    statement: t`Probabilitatea ca, alegând un număr natural de o cifră, acesta să fie divizor al lui $15$ este:`,
    options: [t`$\frac{3}{10}$`, t`$\frac13$`, t`$\frac{4}{10}$`, t`$\frac{2}{9}$`], correct: 0,
    steps: [
      { ok: t`Cazuri posibile: $0,1,\ldots,9$ ⇒ $10$.`, bad: t`Cazuri posibile: $1,\ldots,9$ ⇒ $9$.`, why: '0 este număr natural de o cifră.' },
      { ok: t`Divizorii lui $15$ de o cifră: $1,3,5$ ⇒ $P=\frac{3}{10}$.`, bad: t`Divizorii: $1,3,5,15$ ⇒ $P=\frac{4}{10}$.`, why: '15 are două cifre.' },
    ],
  }),
  MC(M6(2), {
    id: 'mn-prob-2', subject: 'I', chapter: 'date', type: 'probabilitati',
    statement: t`Probabilitatea ca, alegând la întâmplare un număr natural de trei cifre, acesta să aibă suma cifrelor mai mică decât $3$ este:`,
    options: [t`$\frac{1}{225}$`, t`$\frac{4}{999}$`, t`$\frac{1}{300}$`, t`$\frac{1}{100}$`], correct: 0,
    steps: [
      { ok: t`Numere de trei cifre: $100,\ldots,999$ ⇒ $900$ cazuri posibile.`, bad: t`Numere de trei cifre: $999$ cazuri posibile.`, why: '999 − 100 + 1 = 900.' },
      { ok: t`Suma cifrelor $1$ sau $2$: $100, 101, 110, 200$ ⇒ $P=\frac{4}{900}=\frac{1}{225}$.`, bad: t`Doar $100, 101, 110$ ⇒ $P=\frac{3}{900}$.`, why: '200 are suma cifrelor 2 < 3.' },
    ],
  }),

  // ═══════════════ UNGHIURI ȘI DREPTE ═══════════════
  MC(M6(5), {
    id: 'mn-ung-1', subject: 'II', chapter: 'drepte-unghiuri', type: 'unghiuri-paralele',
    statement: t`Dacă $\angle AOB=81^\circ$, atunci măsura complementului unghiului $AOB$ este egală cu:`,
    options: [t`$99^\circ$`, t`$81^\circ$`, t`$9^\circ$`, t`$90^\circ$`], correct: 2,
    steps: [
      { ok: t`Unghiuri complementare: suma lor este $90^\circ$.`, bad: t`Unghiuri complementare: suma lor este $180^\circ$.`, why: '180° este pentru unghiuri suplementare.' },
      { ok: t`$90^\circ-81^\circ=9^\circ$.`, bad: t`$180^\circ-81^\circ=99^\circ$.`, why: '' },
    ],
  }),
  MC(M6(5), {
    id: 'mn-ung-2', subject: 'II', chapter: 'drepte-unghiuri', type: 'unghiuri-paralele',
    statement: t`În jurul unui punct s-au format cinci unghiuri congruente. Măsura unuia dintre acestea este egală cu:`,
    options: [t`$360^\circ$`, t`$36^\circ$`, t`$60^\circ$`, t`$72^\circ$`], correct: 3,
    steps: [
      { ok: t`Suma unghiurilor în jurul unui punct este $360^\circ$.`, bad: t`Suma unghiurilor în jurul unui punct este $180^\circ$.`, why: '180° este suma unghiurilor formate de o parte a unei drepte.' },
      { ok: t`$360^\circ:5=72^\circ$.`, bad: t`$180^\circ:5=36^\circ$.`, why: '' },
    ],
  }),
  MC(M6(5), {
    id: 'mn-ung-3', subject: 'II', chapter: 'drepte-unghiuri', type: 'unghiuri-paralele',
    statement: t`Dacă $\angle AOB=44^\circ$, $\angle AOC=63^\circ$, iar unghiurile $AOB$ și $BOC$ sunt adiacente, atunci măsura unghiului $BOC$ este egală cu:`,
    options: [t`$19^\circ$`, t`$107^\circ$`, t`$44^\circ$`, t`$63^\circ$`], correct: 0,
    steps: [
      { ok: t`$AOB$ și $BOC$ adiacente ⇒ $\angle AOC=\angle AOB+\angle BOC$.`, bad: t`$\angle BOC=\angle AOB+\angle AOC$.`, why: 'Semidreapta OB este între OA și OC.' },
      { ok: t`$\angle BOC=63^\circ-44^\circ=19^\circ$.`, bad: t`$\angle BOC=63^\circ+44^\circ=107^\circ$.`, why: '' },
    ],
  }),
  MC(M6(5), {
    id: 'mn-ung-4', subject: 'II', chapter: 'drepte-unghiuri', type: 'unghiuri-paralele',
    statement: t`Unghiurile $AOB$ și $BOC$ sunt adiacente suplementare, iar semidreapta $OM$ este bisectoarea unghiului $AOB$. Dacă $\angle AOM=27^\circ$, atunci $\angle BOC$ este:`,
    options: [t`$126^\circ$`, t`$54^\circ$`, t`$153^\circ$`, t`$63^\circ$`], correct: 0,
    steps: [
      { ok: t`$OM$ bisectoare ⇒ $\angle AOB=2\cdot27^\circ=54^\circ$.`, bad: t`$\angle AOB=27^\circ$.`, why: 'Bisectoarea împarte unghiul în două părți egale.' },
      { ok: t`Suplementare: $\angle BOC=180^\circ-54^\circ=126^\circ$.`, bad: t`$\angle BOC=180^\circ-27^\circ=153^\circ$.`, why: 'Suplementul se calculează pentru întregul unghi AOB.' },
    ],
  }),
  MC(M6(5), {
    id: 'mn-ung-5', subject: 'II', chapter: 'drepte-unghiuri', type: 'unghiuri-paralele',
    statement: t`Măsurile a patru unghiuri formate în jurul unui punct sunt direct proporționale cu $2$, $3$, $4$ și $6$. Măsura celui mai mare unghi este:`,
    options: [t`$144^\circ$`, t`$96^\circ$`, t`$120^\circ$`, t`$180^\circ$`], correct: 0,
    steps: [
      { ok: t`$2k+3k+4k+6k=360^\circ$ ⇒ $15k=360^\circ$ ⇒ $k=24^\circ$.`, bad: t`$15k=180^\circ$ ⇒ $k=12^\circ$.`, why: 'Unghiurile în jurul unui punct au suma 360°.' },
      { ok: t`Cel mai mare: $6k=144^\circ$.`, bad: t`Cel mai mare: $4k=96^\circ$.`, why: 'Cel mai mare coeficient este 6.' },
    ],
  }),
  MC(M6(5), {
    id: 'mn-seg-1', subject: 'II', chapter: 'drepte-unghiuri', type: 'segmente',
    statement: t`Punctele $A$, $O$ și $B$ sunt coliniare, iar $A$ și $B$ aparțin cercului de centru $O$ și rază $5$ cm. Lungimea segmentului $AB$ este:`,
    options: ['5 cm', '10 cm', '2,5 cm', '25 cm'], correct: 1,
    steps: [
      { ok: t`$A, O, B$ coliniare, cu $A, B$ pe cerc ⇒ $AB$ este diametru.`, bad: t`$AB$ este o rază.`, why: 'O este între A și B: OA + OB = AB.' },
      { ok: t`$AB=2r=10$ cm.`, bad: t`$AB=r=5$ cm.`, why: '' },
    ],
  }),

  // ═══════════════ TRIUNGHIUL ═══════════════
  MC(M6(6), {
    id: 'mn-tr-1', subject: 'II', chapter: 'triunghiul', type: 'perimetru-unghiuri',
    statement: t`Dacă $\triangle ABC\equiv\triangle MNP$, $\angle A=55^\circ$ și $\angle P=70^\circ$, atunci:`,
    options: [t`$\angle A+\angle B=105^\circ$`, t`$\triangle MNP$ este isoscel`, t`$\triangle ABC$ este dreptunghic în $A$`, t`$\angle N=60^\circ$`], correct: 1,
    steps: [
      { ok: t`Unghiurile corespunzătoare sunt congruente: $\angle M=\angle A=55^\circ$.`, bad: t`$\angle P=\angle A=55^\circ$.`, why: 'La ΔABC ≡ ΔMNP corespund A↔M, B↔N, C↔P.' },
      { ok: t`$\angle N=180^\circ-55^\circ-70^\circ=55^\circ=\angle M$ ⇒ $\triangle MNP$ isoscel.`, bad: t`$\angle N=180^\circ-125^\circ=60^\circ$.`, why: '180 − 125 = 55.' },
    ],
  }),
  MC(M6(6), {
    id: 'mn-tr-2', subject: 'II', chapter: 'triunghiul', type: 'perimetru-unghiuri',
    statement: t`Dacă punctul $M$ este mijlocul laturii $AB$ a triunghiului echilateral $ABC$, atunci măsura unghiului $AMC$ este:`,
    options: [t`$180^\circ$`, t`$60^\circ$`, t`$90^\circ$`, t`$30^\circ$`], correct: 2,
    steps: [
      { ok: t`În triunghiul echilateral, mediana $CM$ este și înălțime.`, bad: t`$CM$ este bisectoare, deci $\angle AMC=30^\circ$.`, why: 'Bisectoarea împarte unghiul C, nu formează unghiul AMC.' },
      { ok: t`$CM\perp AB$ ⇒ $\angle AMC=90^\circ$.`, bad: t`$\angle AMC=60^\circ$, ca unghiurile triunghiului.`, why: '' },
    ],
  }),
  MC(M6(6), {
    id: 'mn-tr-3', subject: 'II', chapter: 'triunghiul', type: 'perimetru-unghiuri',
    statement: t`Unul dintre unghiurile unui triunghi isoscel are $110^\circ$. Celelalte unghiuri au măsura de:`,
    options: [t`$35^\circ$`, t`$70^\circ$`, t`$110^\circ$`, t`$55^\circ$`], correct: 0,
    steps: [
      { ok: t`Unghiul de $110^\circ$ (obtuz) nu poate fi la bază ⇒ este unghiul din vârf.`, bad: t`$110^\circ$ este unghi de la bază, deci și celălalt are $110^\circ$.`, why: 'Două unghiuri de 110° ar depăși 180°.' },
      { ok: t`$\frac{180^\circ-110^\circ}{2}=35^\circ$.`, bad: t`$180^\circ-110^\circ=70^\circ$.`, why: 'Cele 70° se împart egal la cele două unghiuri de la bază.' },
    ],
  }),
  MC(M6(6), {
    id: 'mn-tr-4', subject: 'II', chapter: 'triunghiul', type: 'perimetru-unghiuri',
    statement: t`Măsurile unghiurilor unui triunghi sunt direct proporționale cu $3$, $4$ și $5$. Cel mai mare unghi are:`,
    options: [t`$75^\circ$`, t`$60^\circ$`, t`$90^\circ$`, t`$45^\circ$`], correct: 0,
    steps: [
      { ok: t`$3k+4k+5k=180^\circ$ ⇒ $k=15^\circ$.`, bad: t`$3k+4k+5k=360^\circ$ ⇒ $k=30^\circ$.`, why: 'Suma unghiurilor unui triunghi este 180°.' },
      { ok: t`Cel mai mare: $5k=75^\circ$.`, bad: t`Cel mai mare: $5k=90^\circ$.`, why: '5 · 15 = 75.' },
    ],
  }),
  MC(M7(4), {
    id: 'mn-tr-5', subject: 'II', chapter: 'triunghiul', type: 'centru-greutate',
    statement: t`Fie $ABC$ un triunghi cu $AB=8$ cm, $BC=10$ cm și $AC=12$ cm. Dacă $M$ și $N$ sunt mijloacele laturilor $AB$, respectiv $BC$, atunci perimetrul triunghiului $BMN$ este:`,
    options: ['29 cm', '26 cm', '21 cm', '15 cm'], correct: 3,
    steps: [
      { ok: t`$BM=4$, $BN=5$, iar $MN$ este linie mijlocie: $MN=\frac{AC}{2}=6$ cm.`, bad: t`$MN=AC=12$ cm.`, why: 'Linia mijlocie este jumătate din latura paralelă cu ea.' },
      { ok: t`$P_{BMN}=4+5+6=15$ cm.`, bad: t`$P_{BMN}=4+5+12=21$ cm.`, why: '' },
    ],
  }),
  MC(M7(6), {
    id: 'mn-as-1', subject: 'II', chapter: 'triunghiul', type: 'asemanare',
    statement: t`Fie $ABC$ un triunghi cu $\angle A=105^\circ$ și $\angle B=35^\circ$. Dacă $\triangle ABC\sim\triangle MNP$, atunci măsura unghiului $P$ este:`,
    options: [t`$105^\circ$`, t`$35^\circ$`, t`$140^\circ$`, t`$40^\circ$`], correct: 3,
    steps: [
      { ok: t`Unghiul $P$ corespunde unghiului $C$: $\angle P=\angle C$.`, bad: t`$\angle P=\angle A+\angle B=140^\circ$.`, why: 'Triunghiurile asemenea au unghiurile corespunzătoare congruente.' },
      { ok: t`$\angle C=180^\circ-105^\circ-35^\circ=40^\circ$.`, bad: t`$\angle C=180^\circ-105^\circ=75^\circ$.`, why: 'Scădem ambele unghiuri cunoscute.' },
    ],
  }),
  MC(M7(6), {
    id: 'mn-as-2', subject: 'II', chapter: 'triunghiul', type: 'asemanare',
    statement: t`Fie $ABC$ un triunghi cu $AB=7$ cm și $AC=21$ cm. Punctele $D$ și $E$ aparțin segmentelor $AB$, respectiv $AC$, astfel încât $AD=2$ cm și $DE\parallel BC$. Lungimea segmentului $EC$ este:`,
    options: ['7 cm', '6 cm', '15 cm', '2 cm'], correct: 2,
    steps: [
      { ok: t`$DE\parallel BC$ ⇒ (Thales) $\frac{AD}{AB}=\frac{AE}{AC}$ ⇒ $\frac27=\frac{AE}{21}$ ⇒ $AE=6$.`, bad: t`$\frac{AD}{AB}=\frac{EC}{AC}$ ⇒ $EC=6$.`, why: 'Rapoartele se formează de la același vârf A.' },
      { ok: t`$EC=AC-AE=21-6=15$ cm.`, bad: t`$EC=AE=6$ cm.`, why: 'Se cere segmentul rămas.' },
    ],
  }),
  MC(M7(6), {
    id: 'mn-as-3', subject: 'II', chapter: 'triunghiul', type: 'asemanare',
    statement: t`Fie $ABC$ și $DEF$ două triunghiuri. Dacă $AB=8$ cm, $BC=10$ cm, $AC=12$ cm, $DE=12$ cm, $EF=18$ cm și $DF=15$ cm, atunci:`,
    options: [t`$\angle A\equiv\angle D$`, t`$\angle B\equiv\angle D$`, t`$\angle C\equiv\angle E$`, t`$\angle B\equiv\angle E$`], correct: 1,
    steps: [
      { ok: t`Ordonăm laturile: $8,10,12$ și $12,15,18$ ⇒ $\frac{AB}{DE}=\frac{BC}{DF}=\frac{AC}{EF}=\frac23$ (cazul L.L.L.).`, bad: t`Asociem laturile în ordinea scrierii: $\frac{AB}{DE},\frac{BC}{EF},\frac{AC}{DF}$.`, why: 'Asociem cea mai mică cu cea mai mică, cea mai mare cu cea mai mare.' },
      { ok: t`$B$ este între $AB$ și $BC$, iar $D$ între $DE$ și $DF$ ⇒ $\angle B\equiv\angle D$.`, bad: t`Literele de pe aceeași poziție corespund: $\angle A\equiv\angle D$.`, why: 'Unghiul corespunzător este cel cuprins între laturile corespunzătoare.' },
    ],
  }),
  MC(M7(6), {
    id: 'mn-as-4', subject: 'II', chapter: 'triunghiul', type: 'asemanare',
    statement: t`Fie $ABC$ un triunghi cu $AC=12$ cm. Punctele $D$ și $E$ aparțin segmentelor $AC$, respectiv $BC$, astfel încât $CD=9$ cm și $DE\parallel AB$. Raportul $\frac{\mathcal A_{ABC}}{\mathcal A_{DEC}}$ este:`,
    options: [t`$\frac{16}{9}$`, t`$\frac43$`, t`$\frac{9}{16}$`, t`$\frac34$`], correct: 0,
    steps: [
      { ok: t`$DE\parallel AB$ ⇒ $\triangle CDE\sim\triangle CAB$, cu raportul $k=\frac{CA}{CD}=\frac{12}{9}=\frac43$.`, bad: t`Raportul de asemănare este $\frac{CD}{DA}=\frac93$.`, why: 'Comparăm laturi corespunzătoare: CA și CD.' },
      { ok: t`Raportul ariilor este $k^2=\frac{16}{9}$.`, bad: t`Raportul ariilor este $k=\frac43$.`, why: 'Ariile se raportează ca pătratul raportului de asemănare.' },
    ],
  }),

  // ═══════════════ TRIUNGHIUL DREPTUNGHIC ═══════════════
  MC(M7(7), {
    id: 'mn-dr-1', subject: 'II', chapter: 'dreptunghic', type: 'relatii-metrice',
    statement: t`Într-un triunghi dreptunghic, proiecțiile catetelor pe ipotenuză au lungimile $3$ cm și $12$ cm. Lungimea înălțimii corespunzătoare ipotenuzei este:`,
    options: [t`$6\sqrt3$ cm`, '8 cm', '10 cm', '6 cm'], correct: 3,
    steps: [
      { ok: t`Teorema înălțimii: $h^2=3\cdot12=36$.`, bad: t`Teorema lui Pitagora: $h^2=3^2+12^2$.`, why: 'Proiecțiile nu sunt catetele triunghiului cu ipotenuza h.' },
      { ok: t`$h=6$ cm.`, bad: t`$h=36$ cm.`, why: '' },
    ],
  }),
  MC(M7(7), {
    id: 'mn-dr-2', subject: 'II', chapter: 'dreptunghic', type: 'relatii-metrice',
    statement: t`Ipotenuza unui triunghi dreptunghic are lungimea $12$ cm. Dacă o catetă are $6$ cm, atunci proiecția ei pe ipotenuză are:`,
    options: ['3 cm', '6 cm', '9 cm', '2 cm'], correct: 0,
    steps: [
      { ok: t`Teorema catetei: $c^2=ip\cdot pr$ ⇒ $36=12\cdot pr$.`, bad: t`Teorema catetei: $c=ip\cdot pr$.`, why: 'Cateta apare la pătrat.' },
      { ok: t`$pr=3$ cm.`, bad: t`$pr=12-6=6$ cm.`, why: '' },
    ],
  }),
  MC(M7(7), {
    id: 'mn-dr-3', subject: 'II', chapter: 'dreptunghic', type: 'trigonometrie',
    statement: t`În triunghiul $ABC$, $\angle A=90^\circ$, $AB=12$ cm și $BC=13$ cm. Atunci:`,
    options: [t`$\operatorname{tg}C=\sqrt3$`, t`$\operatorname{tg}C=2{,}4$`, t`$\operatorname{tg}C=\frac{\sqrt3}{3}$`, t`$\operatorname{tg}C=1$`], correct: 1,
    steps: [
      { ok: t`Pitagora: $AC=\sqrt{169-144}=5$ cm.`, bad: t`$AC=13-12=1$ cm.`, why: 'Laturile nu se scad: folosim teorema lui Pitagora.' },
      { ok: t`$\operatorname{tg}C=\frac{AB}{AC}=\frac{12}{5}=2{,}4$.`, bad: t`$\operatorname{tg}C=\frac{AC}{AB}=\frac{5}{12}$.`, why: 'tg = cateta opusă / cateta alăturată; opusă lui C este AB.' },
    ],
  }),
  MC(M6(6), {
    id: 'mn-dr-4', subject: 'II', chapter: 'dreptunghic', type: 'trigonometrie',
    statement: t`În triunghiul $ABC$, $\angle A=90^\circ$, $\angle B=60^\circ$ și $BC=12$ cm. Lungimea segmentului $AB$ este:`,
    options: ['6 cm', t`$6\sqrt3$ cm`, '24 cm', '4 cm'], correct: 0,
    steps: [
      { ok: t`$\angle C=180^\circ-90^\circ-60^\circ=30^\circ$.`, bad: t`$\angle C=60^\circ$, deci triunghiul este echilateral.`, why: 'Triunghiul are deja un unghi drept.' },
      { ok: t`Cateta opusă unghiului de $30^\circ$ este $AB=\frac{BC}{2}=6$ cm.`, bad: t`$AB=\frac{BC\sqrt3}{2}=6\sqrt3$ cm.`, why: 'AB se opune unghiului C de 30°.' },
    ],
  }),
  MC(M6(6), {
    id: 'mn-dr-5', subject: 'II', chapter: 'dreptunghic', type: 'pitagora',
    statement: t`Lungimea ipotenuzei unui triunghi dreptunghic cu catetele de $12$ cm și $9$ cm este:`,
    options: ['15 cm', '21 cm', t`$3\sqrt7$ cm`, '225 cm'], correct: 0,
    steps: [
      { ok: t`$ip^2=12^2+9^2=144+81=225$.`, bad: t`$ip=12+9=21$.`, why: 'Se adună pătratele catetelor.' },
      { ok: t`$ip=\sqrt{225}=15$ cm.`, bad: t`$ip=225$ cm.`, why: '' },
    ],
  }),
  MC(M6(6), {
    id: 'mn-dr-6', subject: 'II', chapter: 'dreptunghic', type: 'pitagora',
    statement: t`Într-un triunghi dreptunghic, lungimea medianei corespunzătoare ipotenuzei este $10$ cm. Lungimea ipotenuzei este:`,
    options: ['10 cm', '5 cm', '20 cm', '15 cm'], correct: 2,
    steps: [
      { ok: t`Mediana corespunzătoare ipotenuzei este jumătate din ipotenuză.`, bad: t`Mediana este egală cu ipotenuza.`, why: 'Mijlocul ipotenuzei este centrul cercului circumscris.' },
      { ok: t`$ip=2\cdot10=20$ cm.`, bad: t`$ip=\frac{10}{2}=5$ cm.`, why: '' },
    ],
  }),
  MC(M7(4), {
    id: 'mn-dr-7', subject: 'II', chapter: 'dreptunghic', type: 'pitagora',
    statement: t`Aria triunghiului dreptunghic $ABC$ cu $AB=AC=8$ cm este:`,
    options: [t`$32\ \text{cm}^2$`, t`$64\ \text{cm}^2$`, t`$16\ \text{cm}^2$`, t`$16\sqrt2\ \text{cm}^2$`], correct: 0,
    steps: [
      { ok: t`$AB=AC$ sunt catetele (unghiul drept este în $A$).`, bad: t`Calculăm ipotenuza $8\sqrt2$ și o înmulțim cu o catetă.`, why: 'Într-un triunghi dreptunghic aria = produsul catetelor / 2.' },
      { ok: t`$\mathcal A=\frac{8\cdot8}{2}=32\ \text{cm}^2$.`, bad: t`$\mathcal A=8\cdot8=64\ \text{cm}^2$.`, why: 'Nu uităm împărțirea la 2.' },
    ],
  }),

  // ═══════════════ PATRULATERE ═══════════════
  MC(M7(4), {
    id: 'mn-pa-1', subject: 'II', chapter: 'patrulatere', type: 'arii-patrulatere',
    statement: t`Aria rombului $ABCD$ cu $AC=12$ cm și $BD=16$ cm este:`,
    options: [t`$192\ \text{cm}^2$`, t`$96\ \text{cm}^2$`, t`$56\ \text{cm}^2$`, t`$28\ \text{cm}^2$`], correct: 1,
    steps: [
      { ok: t`Aria rombului: $\mathcal A=\frac{d_1\cdot d_2}{2}$.`, bad: t`Aria rombului: $\mathcal A=d_1\cdot d_2$.`, why: 'Diagonalele împart rombul în 4 triunghiuri dreptunghice.' },
      { ok: t`$\mathcal A=\frac{12\cdot16}{2}=96\ \text{cm}^2$.`, bad: t`$\mathcal A=12\cdot16=192\ \text{cm}^2$.`, why: '' },
    ],
  }),
  MC(M7(4), {
    id: 'mn-pa-2', subject: 'II', chapter: 'patrulatere', type: 'probleme-patrulatere',
    statement: t`Dacă patrulaterul $ABCD$ este pătrat, atunci măsura unghiului $DAC$ este egală cu:`,
    options: [t`$45^\circ$`, t`$60^\circ$`, t`$90^\circ$`, t`$30^\circ$`], correct: 0,
    steps: [
      { ok: t`Diagonala unui pătrat este bisectoarea unghiului drept.`, bad: t`$AC$ este perpendiculară pe $AD$.`, why: 'Diagonala AC este perpendiculară pe cealaltă diagonală, BD.' },
      { ok: t`$\angle DAC=\frac{90^\circ}{2}=45^\circ$.`, bad: t`$\angle DAC=90^\circ$.`, why: '' },
    ],
  }),
  MC(M7(4), {
    id: 'mn-pa-3', subject: 'II', chapter: 'patrulatere', type: 'probleme-patrulatere',
    statement: t`Fie $ABCD$ un paralelogram. Dacă $\angle ABC=105^\circ$, atunci $\angle BAD$ este:`,
    options: [t`$75^\circ$`, t`$105^\circ$`, t`$95^\circ$`, t`$85^\circ$`], correct: 0,
    steps: [
      { ok: t`În paralelogram, unghiurile alăturate sunt suplementare: $\angle A+\angle B=180^\circ$.`, bad: t`Unghiurile alăturate sunt congruente.`, why: 'Congruente sunt unghiurile OPUSE.' },
      { ok: t`$\angle BAD=180^\circ-105^\circ=75^\circ$.`, bad: t`$\angle BAD=105^\circ$.`, why: '' },
    ],
  }),
  MC(M7(4), {
    id: 'mn-pa-4', subject: 'II', chapter: 'patrulatere', type: 'arii-patrulatere',
    statement: t`Aria unui trapez cu înălțimea de $5$ cm și lungimea liniei mijlocii de $12$ cm este:`,
    options: [t`$60\ \text{cm}^2$`, t`$30\ \text{cm}^2$`, t`$120\ \text{cm}^2$`, t`$17\ \text{cm}^2$`], correct: 0,
    steps: [
      { ok: t`$\mathcal A=\frac{(B+b)\cdot h}{2}$ și linia mijlocie $m=\frac{B+b}{2}$ ⇒ $\mathcal A=m\cdot h$.`, bad: t`$\mathcal A=\frac{m\cdot h}{2}$.`, why: 'Linia mijlocie este deja semisuma bazelor.' },
      { ok: t`$\mathcal A=12\cdot5=60\ \text{cm}^2$.`, bad: t`$\mathcal A=\frac{12\cdot5}{2}=30\ \text{cm}^2$.`, why: '' },
    ],
  }),
  MC(M7(4), {
    id: 'mn-pa-5', subject: 'II', chapter: 'patrulatere', type: 'arii-patrulatere',
    statement: t`Fie $ABCD$ un trapez cu $AB\parallel CD$, $AB=20$ cm, $CD=14$ cm și aria $170\ \text{cm}^2$. Înălțimea trapezului este:`,
    options: ['10 cm', '5 cm', '17 cm', '8,5 cm'], correct: 0,
    steps: [
      { ok: t`$\frac{(20+14)\cdot h}{2}=170$ ⇒ $17h=170$.`, bad: t`$(20+14)\cdot h=170$ ⇒ $34h=170$.`, why: 'Formula ariei trapezului are împărțire la 2.' },
      { ok: t`$h=10$ cm.`, bad: t`$h=5$ cm.`, why: '' },
    ],
  }),
  MC(M7(4), {
    id: 'mn-pa-6', subject: 'II', chapter: 'patrulatere', type: 'probleme-patrulatere',
    statement: t`Perimetrul unui romb cu lungimea laturii egală cu $6$ cm este:`,
    options: ['24 cm', '36 cm', '12 cm', '18 cm'], correct: 0,
    steps: [
      { ok: t`Rombul are toate cele 4 laturi congruente.`, bad: t`Rombul are două perechi de laturi diferite.`, why: 'Asta este proprietatea paralelogramului oarecare.' },
      { ok: t`$P=4\cdot6=24$ cm.`, bad: t`$P=6^2=36$ cm.`, why: '6² ar fi aria pătratului.' },
    ],
  }),

  // ═══════════════ CERCUL ═══════════════
  MC(M7(5), {
    id: 'mn-c-1', subject: 'II', chapter: 'cercul', type: 'probleme-cerc',
    statement: t`Lungimea cercului cu raza $r=3$ cm este egală cu:`,
    options: ['6 cm', t`$3\pi$ cm`, t`$6\pi$ cm`, t`$9\pi$ cm`], correct: 2,
    steps: [
      { ok: t`$L=2\pi r$.`, bad: t`$L=\pi r^2$.`, why: 'πr² este aria discului.' },
      { ok: t`$L=2\pi\cdot3=6\pi$ cm.`, bad: t`$L=\pi\cdot9=9\pi$ cm.`, why: '' },
    ],
  }),
  MC(M7(5), {
    id: 'mn-c-2', subject: 'II', chapter: 'cercul', type: 'unghiuri-cerc',
    statement: t`Punctele $A$ și $B$ sunt diametral opuse în cercul de centru $O$, iar dreapta $TA$ este tangentă la cerc. Măsura unghiului $TAB$ este:`,
    options: [t`$120^\circ$`, t`$100^\circ$`, t`$90^\circ$`, t`$180^\circ$`], correct: 2,
    steps: [
      { ok: t`$AB$ este diametru, deci trece prin $O$: $AB$ conține raza $OA$.`, bad: t`$AB$ este o coardă oarecare.`, why: 'Diametral opuse ⇒ AB este diametru.' },
      { ok: t`Tangenta este perpendiculară pe rază în punctul de tangență ⇒ $\angle TAB=90^\circ$.`, bad: t`$\angle TAB=180^\circ$, fiind pe aceeași dreaptă.`, why: '' },
    ],
  }),
  MC(M7(5), {
    id: 'mn-c-3', subject: 'II', chapter: 'cercul', type: 'unghiuri-cerc',
    statement: t`Punctele $A$, $B$ și $C$ aparțin cercului cu centrul $O$, astfel încât $\angle ABC=72^\circ$. Măsura unghiului $AOC$ este:`,
    options: [t`$72^\circ$`, t`$120^\circ$`, t`$150^\circ$`, t`$144^\circ$`], correct: 3,
    steps: [
      { ok: t`$\angle ABC$ este înscris: arcul $AC$ are $2\cdot72^\circ=144^\circ$.`, bad: t`Arcul $AC$ are $72^\circ$, cât unghiul înscris.`, why: 'Unghiul înscris este jumătate din arcul cuprins.' },
      { ok: t`$\angle AOC$ este unghi la centru ⇒ $\angle AOC=144^\circ$.`, bad: t`$\angle AOC=72^\circ:2=36^\circ$.`, why: 'Unghiul la centru = măsura arcului.' },
    ],
  }),
  MC(M7(5), {
    id: 'mn-c-4', subject: 'II', chapter: 'cercul', type: 'unghiuri-cerc',
    statement: t`Punctele $M$, $N$ și $P$ aparțin unui cerc cu centrul $O$, iar punctele $M$, $O$ și $N$ sunt coliniare. Măsura unghiului $MPN$ este:`,
    options: [t`$90^\circ$`, t`$180^\circ$`, t`$45^\circ$`, t`$60^\circ$`], correct: 0,
    steps: [
      { ok: t`$M, O, N$ coliniare ⇒ $MN$ este diametru, arcul $MN$ are $180^\circ$.`, bad: t`Arcul $MN$ are $90^\circ$.`, why: 'Un diametru determină un semicerc.' },
      { ok: t`$\angle MPN$ înscris în semicerc ⇒ $\frac{180^\circ}{2}=90^\circ$.`, bad: t`$\angle MPN=180^\circ$.`, why: '' },
    ],
  }),
  MC(M6(5), {
    id: 'mn-c-5', subject: 'II', chapter: 'cercul', type: 'unghiuri-cerc',
    statement: t`Punctele $M$ și $N$ aparțin unui cerc cu centrul $O$, astfel încât $\angle MON=35^\circ$. Măsura arcului mare $MN$ este:`,
    options: [t`$325^\circ$`, t`$35^\circ$`, t`$145^\circ$`, t`$70^\circ$`], correct: 0,
    steps: [
      { ok: t`Arcul mic $MN$ = unghiul la centru = $35^\circ$.`, bad: t`Arcul mic $MN$ = $2\cdot35^\circ=70^\circ$.`, why: 'Doar unghiul înscris este jumătate din arc.' },
      { ok: t`Arcul mare: $360^\circ-35^\circ=325^\circ$.`, bad: t`Arcul mare: $180^\circ-35^\circ=145^\circ$.`, why: 'Cercul întreg are 360°.' },
    ],
  }),
  MC(M7(5), {
    id: 'mn-c-6', subject: 'II', chapter: 'cercul', type: 'probleme-cerc',
    statement: t`Dacă aria discului cu raza $r$ este $121\pi\ \text{cm}^2$, atunci $r$ este:`,
    options: ['11 cm', '121 cm', t`$11\pi$ cm`, '60,5 cm'], correct: 0,
    steps: [
      { ok: t`$\pi r^2=121\pi$ ⇒ $r^2=121$.`, bad: t`$2\pi r=121\pi$.`, why: '2πr este lungimea cercului.' },
      { ok: t`$r=11$ cm.`, bad: t`$r=\frac{121}{2}=60{,}5$ cm.`, why: '' },
    ],
  }),
  MC(M7(5), {
    id: 'mn-pr-1', subject: 'II', chapter: 'cercul', type: 'poligoane-regulate',
    statement: t`Măsura unui unghi al unui hexagon regulat este egală cu:`,
    options: [t`$120^\circ$`, t`$60^\circ$`, t`$135^\circ$`, t`$108^\circ$`], correct: 0,
    steps: [
      { ok: t`Suma unghiurilor unui poligon cu $n$ laturi: $(n-2)\cdot180^\circ=4\cdot180^\circ=720^\circ$.`, bad: t`Hexagonul are $6$ triunghiuri echilaterale ⇒ unghiul este $60^\circ$.`, why: '60° este unghiul la centru, nu unghiul hexagonului.' },
      { ok: t`$720^\circ:6=120^\circ$.`, bad: t`$360^\circ:6=60^\circ$.`, why: '' },
    ],
  }),
  MC(M7(7), {
    id: 'mn-pr-2', subject: 'II', chapter: 'cercul', type: 'poligoane-regulate',
    statement: t`Dacă raza cercului circumscris unui triunghi echilateral este $6\sqrt3$ cm, atunci latura triunghiului are lungimea:`,
    options: ['18 cm', t`$12\sqrt3$ cm`, t`$12\sqrt2$ cm`, t`$6\sqrt6$ cm`], correct: 0,
    steps: [
      { ok: t`Pentru triunghiul echilateral înscris: $l_3=R\sqrt3$.`, bad: t`$l_3=2R=12\sqrt3$.`, why: '2R este diametrul, nu latura.' },
      { ok: t`$l_3=6\sqrt3\cdot\sqrt3=18$ cm.`, bad: t`$l_3=6\sqrt3\cdot\sqrt2=6\sqrt6$ cm.`, why: 'R√2 este latura pătratului înscris.' },
    ],
  }),
  MC(M7(7), {
    id: 'mn-pr-3', subject: 'II', chapter: 'cercul', type: 'poligoane-regulate',
    statement: t`Aria unui hexagon regulat a cărui apotemă are lungimea $4\sqrt3$ cm este:`,
    options: [t`$96\sqrt3\ \text{cm}^2$`, t`$48\sqrt3\ \text{cm}^2$`, t`$24\sqrt3\ \text{cm}^2$`, t`$192\ \text{cm}^2$`], correct: 0,
    steps: [
      { ok: t`$a_6=\frac{l\sqrt3}{2}=4\sqrt3$ ⇒ $l=8$ cm.`, bad: t`$a_6=l$ ⇒ $l=4\sqrt3$ cm.`, why: 'La hexagon, latura este egală cu raza, nu cu apotema.' },
      { ok: t`$\mathcal A=6\cdot\frac{l^2\sqrt3}{4}=6\cdot16\sqrt3=96\sqrt3\ \text{cm}^2$.`, bad: t`$\mathcal A=\frac{l^2\sqrt3}{4}=16\sqrt3$.`, why: 'Hexagonul are 6 triunghiuri echilaterale.' },
    ],
  }),
  MC(M7(7), {
    id: 'mn-pr-4', subject: 'II', chapter: 'cercul', type: 'poligoane-regulate',
    statement: t`Apotema unui pătrat a cărui diagonală are lungimea $12\sqrt2$ cm este:`,
    options: ['6 cm', t`$6\sqrt2$ cm`, '12 cm', t`$3\sqrt2$ cm`], correct: 0,
    steps: [
      { ok: t`$d=l\sqrt2=12\sqrt2$ ⇒ $l=12$ cm.`, bad: t`$d=l$ ⇒ $l=12\sqrt2$ cm.`, why: 'Diagonala pătratului este l√2.' },
      { ok: t`Apotema = jumătate din latură: $\frac{12}{2}=6$ cm.`, bad: t`Apotema = jumătate din diagonală: $6\sqrt2$ cm.`, why: 'Jumătatea diagonalei este raza cercului circumscris.' },
    ],
  }),

  // ═══════════════ GEOMETRIE ÎN SPAȚIU ═══════════════
  MC(M8(4), {
    id: 'mn-s-1', subject: 'II', chapter: 'spatiu', type: 'arii-volume',
    statement: t`Dacă lungimea muchiei unui tetraedru regulat este egală cu $10$ cm, atunci suma lungimilor muchiilor tetraedrului este:`,
    options: ['40 cm', '60 cm', '30 cm', '50 cm'], correct: 1,
    steps: [
      { ok: t`Tetraedrul are $6$ muchii ($3$ la bază și $3$ laterale).`, bad: t`Tetraedrul are $4$ muchii (câte fețe are).`, why: 'Tetraedrul are 4 fețe și 4 vârfuri, dar 6 muchii.' },
      { ok: t`$6\cdot10=60$ cm.`, bad: t`$4\cdot10=40$ cm.`, why: '' },
    ],
  }),
  MC(M8(4), {
    id: 'mn-s-2', subject: 'II', chapter: 'spatiu', type: 'unghiuri-spatiu',
    statement: t`Dacă $ABCDA'B'C'D'$ este un cub, atunci:`,
    options: [t`$AB\parallel(B'C'C)$`, t`$A'C'\parallel(ABD)$`, t`$BC\parallel(D'C'D)$`, t`$B'D'\parallel(ACA')$`], correct: 1,
    steps: [
      { ok: t`O dreaptă este paralelă cu un plan dacă este paralelă cu o dreaptă din acel plan (și nu e conținută în el).`, bad: t`O dreaptă e paralelă cu un plan dacă nu are puncte comune cu vreo dreaptă a planului.`, why: 'Criteriul de paralelism dreaptă–plan.' },
      { ok: t`$A'C'\parallel AC$ și $AC\subset(ABD)$ ⇒ $A'C'\parallel(ABD)$.`, bad: t`$AB\parallel(B'C'C)$, pentru că $AB\parallel A'B'$.`, why: 'B ∈ (BCC′B′): AB intersectează planul.' },
    ],
  }),
  MC(M8(4), {
    id: 'mn-s-3', subject: 'II', chapter: 'spatiu', type: 'unghiuri-spatiu',
    statement: t`Dacă $ABCDA'B'C'D'$ este un cub, atunci măsura unghiului dreptelor $AA'$ și $BC$ este:`,
    options: [t`$90^\circ$`, t`$45^\circ$`, t`$60^\circ$`, t`$0^\circ$`], correct: 0,
    steps: [
      { ok: t`$AA'\parallel BB'$ ⇒ $\angle(AA',BC)=\angle(BB',BC)$.`, bad: t`$AA'$ și $BC$ nu se intersectează, deci unghiul este $0^\circ$.`, why: 'Dreptele necoplanare au unghi: ducem o paralelă.' },
      { ok: t`$BB'\perp BC$ (fața $BCC'B'$ este pătrat) ⇒ $90^\circ$.`, bad: t`$\angle B'BC=45^\circ$.`, why: '45° este unghiul cu diagonala BC′.' },
    ],
  }),
  MC(M8(4), {
    id: 'mn-s-4', subject: 'II', chapter: 'spatiu', type: 'arii-volume',
    statement: t`Aria bazei piramidei patrulatere regulate $VABCD$ cu $AB=10$ cm și $VA=12$ cm este:`,
    options: [t`$144\ \text{cm}^2$`, t`$25\sqrt3\ \text{cm}^2$`, t`$40\ \text{cm}^2$`, t`$100\ \text{cm}^2$`], correct: 3,
    steps: [
      { ok: t`Piramida patrulateră regulată are baza pătrat cu latura $AB=10$ cm.`, bad: t`Baza este un triunghi echilateral cu latura $10$ cm.`, why: 'Patrulateră ⇒ baza are 4 laturi; regulată ⇒ pătrat.' },
      { ok: t`$\mathcal A_b=10^2=100\ \text{cm}^2$.`, bad: t`$\mathcal A_b=12^2=144\ \text{cm}^2$.`, why: 'VA este muchie laterală, nu latura bazei.' },
    ],
  }),
  MC(M8(4), {
    id: 'mn-s-5', subject: 'II', chapter: 'spatiu', type: 'arii-volume',
    statement: t`Aria bazei unui con circular drept este egală cu $16\pi\ \text{cm}^2$. Raza bazei conului este:`,
    options: ['4 cm', '8 cm', '16 cm', '2 cm'], correct: 0,
    steps: [
      { ok: t`Baza este un disc: $\pi R^2=16\pi$.`, bad: t`$2\pi R=16\pi$.`, why: '2πR este lungimea cercului bazei.' },
      { ok: t`$R^2=16$ ⇒ $R=4$ cm.`, bad: t`$R=8$ cm.`, why: '' },
    ],
  }),
  MC(M8(5), {
    id: 'mn-s-6', subject: 'II', chapter: 'spatiu', type: 'arii-volume',
    statement: t`Lungimea diagonalei cubului $ABCDA'B'C'D'$ este egală cu $3\sqrt3$ cm. Volumul cubului este:`,
    options: [t`$54\sqrt2\ \text{cm}^3$`, t`$27\ \text{cm}^3$`, t`$108\ \text{cm}^3$`, t`$54\sqrt3\ \text{cm}^3$`], correct: 1,
    steps: [
      { ok: t`$d=l\sqrt3=3\sqrt3$ ⇒ $l=3$ cm.`, bad: t`$d=l\sqrt2$ ⇒ $l=\frac{3\sqrt6}{2}$.`, why: 'l√2 este diagonala unei fețe; diagonala cubului este l√3.' },
      { ok: t`$V=l^3=27\ \text{cm}^3$.`, bad: t`$V=6l^2=54\ \text{cm}^3$.`, why: '6l² este aria totală.' },
    ],
  }),
  MC(M8(5), {
    id: 'mn-s-7', subject: 'II', chapter: 'spatiu', type: 'arii-volume',
    statement: t`Dacă aria unei sfere este egală cu $144\pi\ \text{cm}^2$, atunci volumul sferei este:`,
    options: [t`$288\pi\ \text{cm}^3$`, t`$144\pi\ \text{cm}^3$`, t`$54\pi\sqrt3\ \text{cm}^3$`, t`$576\pi\ \text{cm}^3$`], correct: 0,
    steps: [
      { ok: t`$4\pi R^2=144\pi$ ⇒ $R^2=36$ ⇒ $R=6$ cm.`, bad: t`$\pi R^2=144\pi$ ⇒ $R=12$ cm.`, why: 'Aria sferei are factorul 4.' },
      { ok: t`$V=\frac{4\pi R^3}{3}=\frac{4\pi\cdot216}{3}=288\pi\ \text{cm}^3$.`, bad: t`$V=4\pi R^3:3=\frac{4\pi\cdot36}{3}$.`, why: 'R³ = 6³ = 216.' },
    ],
  }),
  MC(M8(5), {
    id: 'mn-s-8', subject: 'II', chapter: 'spatiu', type: 'arii-volume',
    statement: t`Aria laterală a piramidei patrulatere regulate $VABCD$ cu $VA=AB=2$ cm este egală cu:`,
    options: [t`$16\ \text{cm}^2$`, t`$4(\sqrt2+4)\ \text{cm}^2$`, t`$8\sqrt3\ \text{cm}^2$`, t`$4\sqrt3\ \text{cm}^2$`], correct: 3,
    steps: [
      { ok: t`$VA=VB=AB=2$ ⇒ fețele laterale sunt triunghiuri echilaterale cu latura $2$.`, bad: t`Fețele laterale sunt pătrate cu latura $2$.`, why: 'Fețele laterale ale unei piramide sunt triunghiuri.' },
      { ok: t`$\mathcal A_\ell=4\cdot\frac{2^2\sqrt3}{4}=4\sqrt3\ \text{cm}^2$.`, bad: t`$\mathcal A_\ell=4\cdot2^2\sqrt3:2=8\sqrt3$.`, why: 'Aria triunghiului echilateral: l²√3/4.' },
    ],
  }),
  MC(M8(5), {
    id: 'mn-s-9', subject: 'II', chapter: 'spatiu', type: 'arii-volume',
    statement: t`Un cilindru circular drept are aria laterală egală cu $108\pi\ \text{cm}^2$. Dacă raza și generatoarea cilindrului sunt direct proporționale cu $2$ și $3$, atunci volumul cilindrului este:`,
    options: [t`$216\pi\ \text{cm}^3$`, t`$144\sqrt3\pi\ \text{cm}^3$`, t`$540\pi\ \text{cm}^3$`, t`$324\pi\ \text{cm}^3$`], correct: 3,
    steps: [
      { ok: t`$R=2k$, $G=3k$; $2\pi RG=108\pi$ ⇒ $12k^2=108$ ⇒ $k=3$ ⇒ $R=6$, $G=9$.`, bad: t`$\pi RG=108\pi$ ⇒ $6k^2=108$ ⇒ $k=3\sqrt2$.`, why: 'Aria laterală a cilindrului este 2πRG (πRG este la con).' },
      { ok: t`$V=\pi R^2G=\pi\cdot36\cdot9=324\pi\ \text{cm}^3$.`, bad: t`$V=\frac{\pi R^2G}{3}=108\pi$.`, why: 'Împărțirea la 3 apare la con, nu la cilindru.' },
    ],
  }),
  MC(M8(4), {
    id: 'mn-s-10', subject: 'II', chapter: 'spatiu', type: 'distante-spatiu',
    statement: t`Se consideră cubul $ABCDA'B'C'D'$ cu $AB=10$ cm. Lungimea proiecției segmentului $AC$ pe planul $(AA'D)$ este:`,
    options: ['10 cm', t`$5\sqrt3$ cm`, t`$5\sqrt2$ cm`, t`$10\sqrt2$ cm`], correct: 0,
    steps: [
      { ok: t`$A\in(AA'D)$, iar $CD\perp(AA'D)$ ⇒ proiecția lui $C$ este $D$.`, bad: t`Proiecția lui $C$ pe plan este $A'$.`, why: 'CD este perpendiculară pe AD și pe DD′.' },
      { ok: t`$pr_{(AA'D)}AC=AD=10$ cm.`, bad: t`$pr\,AC=AC=10\sqrt2$ cm.`, why: 'AC nu este paralelă cu planul: proiecția e mai scurtă.' },
    ],
  }),
  MC(M8(4), {
    id: 'mn-s-11', subject: 'II', chapter: 'spatiu', type: 'unghiuri-spatiu',
    statement: t`Se consideră cubul $ABCDA'B'C'D'$. Măsura unghiului diedru determinat de planele $(BB'C)$ și $(AA'C)$ este:`,
    options: [t`$90^\circ$`, t`$60^\circ$`, t`$30^\circ$`, t`$45^\circ$`], correct: 3,
    steps: [
      { ok: t`Muchia comună este $CC'$; $BC\perp CC'$ și $AC\perp CC'$ ⇒ unghiul plan al diedrului este $\angle BCA$.`, bad: t`Unghiul diedru este unghiul dintre $BB'$ și $AA'$.`, why: 'Se iau perpendiculare pe muchie, în același punct al muchiei.' },
      { ok: t`$\angle BCA=45^\circ$ (diagonala pătratului $ABCD$).`, bad: t`$\angle BCA=90^\circ$.`, why: 'Unghiul drept este BCD; AC este bisectoarea lui.' },
    ],
  }),
  MC(M8(4), {
    id: 'mn-s-12', subject: 'II', chapter: 'spatiu', type: 'distante-spatiu',
    statement: t`Se consideră piramida patrulateră regulată $VABCD$ cu $AB=VA=6$ cm. Distanța de la punctul $V$ la dreapta $BC$ este:`,
    options: [t`$3\sqrt3$ cm`, '6 cm', t`$3\sqrt2$ cm`, '3 cm'], correct: 0,
    steps: [
      { ok: t`Distanța de la $V$ la $BC$ este apotema piramidei $VM$, $M$ mijlocul lui $BC$.`, bad: t`Distanța de la $V$ la $BC$ este muchia $VB$.`, why: 'Distanța este pe perpendiculară: în ΔVBC isoscel, mediana VM este înălțime.' },
      { ok: t`$VM=\sqrt{VB^2-BM^2}=\sqrt{36-9}=3\sqrt3$ cm.`, bad: t`$VM=\sqrt{36-18}=3\sqrt2$ cm.`, why: '3√2 este înălțimea piramidei (VO).' },
    ],
  }),
  MC(M8(4), {
    id: 'mn-s-13', subject: 'II', chapter: 'spatiu', type: 'unghiuri-spatiu',
    statement: t`Se consideră piramida patrulateră regulată $VABCD$ cu $AB=VA=6$ cm. Măsura unghiului format de dreapta $VA$ cu planul $(ABC)$ este:`,
    options: [t`$45^\circ$`, t`$60^\circ$`, t`$30^\circ$`, t`$90^\circ$`], correct: 0,
    steps: [
      { ok: t`Proiecția lui $VA$ pe bază este $OA$ ⇒ unghiul căutat este $\angle VAO$; $OA=\frac{6\sqrt2}{2}=3\sqrt2$.`, bad: t`Unghiul căutat este $\angle VAB$.`, why: 'Unghiul dreaptă–plan este unghiul cu proiecția pe plan.' },
      { ok: t`$\cos\angle VAO=\frac{OA}{VA}=\frac{3\sqrt2}{6}=\frac{\sqrt2}{2}$ ⇒ $45^\circ$.`, bad: t`$\triangle VAB$ echilateral ⇒ $60^\circ$.`, why: '60° este unghiul dintre VA și AB.' },
    ],
  }),
];
