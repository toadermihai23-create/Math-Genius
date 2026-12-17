// Capitolele programei de Evaluare Națională (clasele V–VIII).
// Fiecare capitol are:
//   theory   – teorie + formule (Modul 3)
//   examples – rezolvări simple, aplicând direct o formulă (Modul 3)
//   types    – tipuri de probleme; exercițiile din exams.js / practice.js
//              sunt etichetate cu chapter + type (Modul 2 și bifele de progres)
// Textul matematic se scrie între $...$ (KaTeX).
const t = String.raw;

export const CHAPTERS = [
  // ───────────────────────────── ALGEBRĂ ─────────────────────────────
  {
    id: 'naturale',
    nr: 1,
    domain: 'Algebră',
    title: 'Numere naturale și divizibilitate',
    short: 'Operații, puteri, împărțirea cu rest, c.m.m.d.c., c.m.m.m.c.',
    color: '#7B6CF6',
    icon: 'ℕ',
    theory: [
      {
        title: 'Ordinea efectuării operațiilor',
        items: [
          { f: t`\text{I: } +,-\quad \text{II: } \cdot, :\quad \text{III: puteri}`, d: 'Se efectuează întâi puterile, apoi înmulțirile și împărțirile, la final adunările și scăderile. Parantezele se rezolvă primele: ( ), apoi [ ], apoi { }.' },
        ],
      },
      {
        title: 'Reguli de calcul cu puteri',
        items: [
          { f: t`a^m\cdot a^n=a^{m+n}`, d: 'La înmulțire cu aceeași bază, exponenții se adună.' },
          { f: t`a^m : a^n=a^{m-n}`, d: 'La împărțire cu aceeași bază, exponenții se scad.' },
          { f: t`(a^m)^n=a^{m\cdot n}`, d: 'Puterea unei puteri.' },
          { f: t`(a\cdot b)^n=a^n\cdot b^n`, d: 'Puterea unui produs.' },
          { f: t`a^1=a,\quad a^0=1\ (a\neq 0)`, d: '' },
        ],
      },
      {
        title: 'Teorema împărțirii cu rest',
        items: [
          { f: t`a=b\cdot q+r,\quad 0\le r<b`, d: 'a = deîmpărțit, b = împărțitor, q = cât, r = rest. Restul este întotdeauna mai mic decât împărțitorul.' },
          { f: t`x=5a+4 \Rightarrow x+1=5(a+1)`, d: 'Truc de examen: dacă restul este cu 1 mai mic decât împărțitorul, x+1 se împarte exact.' },
        ],
      },
      {
        title: 'Criterii de divizibilitate',
        items: [
          { f: t`2 \mid n`, d: 'ultima cifră pară (0, 2, 4, 6, 8)' },
          { f: t`5 \mid n`, d: 'ultima cifră 0 sau 5' },
          { f: t`10 \mid n`, d: 'ultima cifră 0' },
          { f: t`3 \mid n,\ 9\mid n`, d: 'suma cifrelor se divide cu 3, respectiv 9' },
        ],
      },
      {
        title: 'C.m.m.d.c. și c.m.m.m.c.',
        items: [
          { f: t`(a,b)`, d: 'c.m.m.d.c.: descompunem în factori primi și luăm factorii COMUNI, o singură dată, la puterea cea MAI MICĂ.' },
          { f: t`[a,b]`, d: 'c.m.m.m.c.: luăm factorii comuni și necomuni, o singură dată, la puterea cea MAI MARE.' },
          { f: t`(a,b)\cdot[a,b]=a\cdot b`, d: '' },
        ],
      },
    ],
    examples: [
      {
        title: 'Ordinea operațiilor',
        problem: t`Calculează $20-4\cdot 3$.`,
        steps: [t`Înmulțirea are prioritate: $4\cdot 3=12$.`, t`Apoi scăderea: $20-12=8$.`],
        answer: '8',
      },
      {
        title: 'Puteri cu aceeași bază',
        problem: t`Calculează $2^3\cdot 2^4 : 2^5$.`,
        steps: [t`Adunăm exponenții la înmulțire: $2^{3+4}=2^7$.`, t`Scădem la împărțire: $2^{7-5}=2^2=4$.`],
        answer: '4',
      },
      {
        title: 'Teorema împărțirii cu rest',
        problem: t`Ce rest dă $47$ la împărțirea cu $6$?`,
        steps: [t`$47=6\cdot 7+5$.`, t`$5<6$, deci restul este $5$.`],
        answer: '5',
      },
      {
        title: 'C.m.m.m.c.',
        problem: t`Calculează $[12, 18]$.`,
        steps: [t`$12=2^2\cdot 3$, $18=2\cdot 3^2$.`, t`Luăm toți factorii la puterea cea mai mare: $2^2\cdot 3^2=36$.`],
        answer: '36',
      },
    ],
    types: [
      { id: 'ordine-operatii', title: 'Ordinea efectuării operațiilor', desc: 'Calcule directe cu numere naturale (Subiectul I.1).' },
      { id: 'impartire-rest', title: 'Probleme cu resturi (împărțirea cu rest)', desc: 'Numărul care dă resturi date la împărțirea cu doi împărțitori (Subiectul III.1).' },
      { id: 'cmmmc', title: 'C.m.m.d.c. și c.m.m.m.c.', desc: 'Determinarea divizorilor/multiplilor comuni.' },
      { id: 'puteri', title: 'Calcul cu puteri', desc: 'Reguli de calcul cu puteri.' },
      { id: 'multimi-divizibilitate', title: 'Mulțimi și divizibilitate', desc: 'Operații cu mulțimi, cardinal, divizori, numere prime (manualele V–VI).' },
    ],
  },
  {
    id: 'rationale',
    nr: 2,
    domain: 'Algebră',
    title: 'Fracții, procente și proporții',
    short: 'Fracții ordinare și zecimale, procente, rapoarte, regula de trei simplă.',
    color: '#C6F432',
    icon: '%',
    theory: [
      {
        title: 'Fracții',
        items: [
          { f: t`\frac{a}{b}<1 \iff a<b`, d: 'Fracție subunitară: numărătorul mai mic decât numitorul. Supraunitară: a > b. Echiunitară: a = b.' },
          { f: t`\frac{a}{b}+\frac{c}{d}=\frac{ad+bc}{bd}`, d: 'Aducem la același numitor.' },
          { f: t`\frac{a}{b}\cdot\frac{c}{d}=\frac{ac}{bd},\qquad \frac{a}{b}:\frac{c}{d}=\frac{a}{b}\cdot\frac{d}{c}`, d: '' },
        ],
      },
      {
        title: 'Transformarea fracțiilor zecimale',
        items: [
          { f: t`0{,}25=\frac{25}{100}`, d: 'Finită: atâtea zerouri la numitor câte zecimale.' },
          { f: t`1,(2)=\frac{12-1}{9}=\frac{11}{9}`, d: 'Periodică simplă: numărul fără virgulă minus partea întreagă, supra atâția de 9 câte cifre are perioada.' },
          { f: t`3,5(1)=\frac{351-35}{90}`, d: 'Periodică mixtă: numărul minus ce e înainte de perioadă, supra: câte un 9 pentru perioadă, câte un 0 pentru partea neperiodică.' },
          { f: t`3,(51)=3{,}515151\ldots`, d: 'Pentru comparare, scrie zecimalele pe larg și compară cifră cu cifră.' },
        ],
      },
      {
        title: 'Procente',
        items: [
          { f: t`p\%\text{ din }N=\frac{p}{100}\cdot N`, d: 'Aflarea unui procent dintr-un număr.' },
          { f: t`x+\frac{p}{100}x=\left(1+\frac{p}{100}\right)x`, d: 'Scumpire cu p%. La ieftinire: (1 − p/100)·x.' },
        ],
      },
      {
        title: 'Rapoarte și proporții',
        items: [
          { f: t`\frac{a}{b}=\frac{c}{d}\iff a\cdot d=b\cdot c`, d: 'Proprietatea fundamentală a proporției: produsul mezilor = produsul extremilor.' },
          { f: t`\text{Regula de trei simplă: } \frac{6\text{ kg}}{2\text{ kg}}=\frac{18\text{ lei}}{x}`, d: 'Mărimi direct proporționale: când una crește de k ori, și cealaltă crește de k ori.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Procent dintr-un număr',
        problem: t`Cât reprezintă $40\%$ din $250$?`,
        steps: [t`$\frac{40}{100}\cdot 250$`, t`$=\frac{10000}{100}=100$.`],
        answer: '100',
      },
      {
        title: 'Fracție periodică simplă',
        problem: t`Transformă $0,(3)$ în fracție ordinară.`,
        steps: [t`$0,(3)=\frac{3-0}{9}=\frac{3}{9}$.`, t`Simplificăm cu 3: $\frac{1}{3}$.`],
        answer: t`$\frac13$`,
      },
      {
        title: 'Regula de trei simplă',
        problem: t`3 caiete costă 15 lei. Cât costă 7 caiete?`,
        steps: [t`Un caiet: $15:3=5$ lei.`, t`7 caiete: $7\cdot 5=35$ lei.`],
        answer: '35 lei',
      },
    ],
    types: [
      { id: 'procente', title: 'Procente și scumpiri/ieftiniri', desc: 'p% dintr-un număr, preț inițial/final.' },
      { id: 'proportionalitate', title: 'Mărimi direct proporționale', desc: 'Regula de trei simplă, prețuri.' },
      { id: 'fractii-zecimale', title: 'Fracții zecimale și periodice', desc: 'Transformări și comparări.' },
      { id: 'fractii-ordinare', title: 'Fracții ordinare', desc: 'Subunitare, supraunitare, operații.' },
    ],
  },
  {
    id: 'reale',
    nr: 3,
    domain: 'Algebră',
    title: 'Numere reale și radicali',
    short: 'Radicali, medii, opusul, modulul, intervale.',
    color: '#FF8A3D',
    icon: '√',
    theory: [
      {
        title: 'Reguli de calcul cu radicali',
        items: [
          { f: t`\sqrt{a}\cdot\sqrt{b}=\sqrt{ab}`, d: '' },
          { f: t`\sqrt{a}:\sqrt{b}=\sqrt{\tfrac{a}{b}}`, d: '' },
          { f: t`\sqrt{a^2 b}=a\sqrt{b}`, d: 'Scoaterea factorilor de sub radical, ex. √8 = 2√2.' },
          { f: t`\sqrt{a^2}=|a|`, d: '' },
          { f: t`\frac{a}{\sqrt b}=\frac{a\sqrt b}{b}`, d: 'Raționalizarea numitorului.' },
          { f: t`(\sqrt5-1)(\sqrt5+1)=5-1=4`, d: 'Conjugatele: (√a − b)(√a + b) = a − b².' },
        ],
      },
      {
        title: 'Medii',
        items: [
          { f: t`m_a=\frac{a+b}{2}`, d: 'Media aritmetică.' },
          { f: t`m_g=\sqrt{a\cdot b}`, d: 'Media geometrică (a, b ≥ 0).' },
          { f: t`m_p=\frac{a\cdot p_a+b\cdot p_b}{p_a+p_b}`, d: 'Media ponderată.' },
        ],
      },
      {
        title: 'Opus, invers, modul, intervale',
        items: [
          { f: t`\text{opusul lui } a \text{ este } -a`, d: 'a + (−a) = 0.' },
          { f: t`\text{inversul lui } a \text{ este } \frac1a`, d: 'a · (1/a) = 1.' },
          { f: t`|a|=\begin{cases}a, & a\ge 0\\ -a, & a<0\end{cases}`, d: 'Modulul este distanța până la 0.' },
          { f: t`(a,b)=\{x\in\mathbb R \mid a<x<b\}`, d: 'Interval deschis — capetele NU aparțin. [a, b] — capetele aparțin.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Media geometrică',
        problem: t`Calculează media geometrică a numerelor $2$ și $8$.`,
        steps: [t`$m_g=\sqrt{2\cdot 8}=\sqrt{16}$.`, t`$=4$.`],
        answer: '4',
      },
      {
        title: 'Scoaterea factorilor de sub radical',
        problem: t`Scrie mai simplu $\sqrt{50}$.`,
        steps: [t`$50=25\cdot 2=5^2\cdot 2$.`, t`$\sqrt{50}=5\sqrt2$.`],
        answer: t`$5\sqrt2$`,
      },
      {
        title: 'Raționalizare',
        problem: t`Raționalizează $\frac{10}{\sqrt5}$.`,
        steps: [t`Amplificăm cu $\sqrt5$: $\frac{10\sqrt5}{5}$.`, t`$=2\sqrt5$.`],
        answer: t`$2\sqrt5$`,
      },
    ],
    types: [
      { id: 'radicali', title: 'Calcul cu radicali', desc: 'Sume, produse, raționalizări.' },
      { id: 'medii', title: 'Media aritmetică și geometrică', desc: 'Subiectul I.5 — tabelul cu elevi.' },
      { id: 'opus-invers', title: 'Opus, invers, modul', desc: 'Proprietăți ale numerelor reale.' },
      { id: 'intervale', title: 'Intervale', desc: 'Elemente ale unui interval.' },
    ],
  },
  {
    id: 'algebric',
    nr: 4,
    domain: 'Algebră',
    title: 'Calcul algebric și rapoarte algebrice',
    short: 'Formule de calcul prescurtat, descompuneri, expresia E(x).',
    color: '#5EE6C9',
    icon: 'x²',
    theory: [
      {
        title: 'Formule de calcul prescurtat',
        items: [
          { f: t`(a+b)^2=a^2+2ab+b^2`, d: '' },
          { f: t`(a-b)^2=a^2-2ab+b^2`, d: '' },
          { f: t`(a-b)(a+b)=a^2-b^2`, d: 'Diferența de pătrate.' },
          { f: t`(a+b+c)^2=a^2+b^2+c^2+2ab+2ac+2bc`, d: '' },
        ],
      },
      {
        title: 'Metode de descompunere în factori',
        items: [
          { f: t`ab+ac=a(b+c)`, d: 'Factor comun.' },
          { f: t`x^3-x=x(x-1)(x+1)`, d: 'Factor comun, apoi diferență de pătrate.' },
          { f: t`x^2+2x+1=(x+1)^2`, d: 'Pătrat perfect.' },
          { f: t`x^2+sx+p=(x+a)(x+b),\ a+b=s,\ ab=p`, d: 'Trinom: căutăm două numere cu suma s și produsul p. Ex: x² − 6x + 8 = (x − 2)(x − 4).' },
        ],
      },
      {
        title: 'Rapoarte algebrice',
        items: [
          { f: t`\frac{A\cdot C}{B\cdot C}=\frac{A}{B}`, d: 'Simplificare: descompunem întâi numărătorul și numitorul.' },
          { f: t`\frac{A}{B}+\frac{C}{D}=\frac{AD+BC}{BD}`, d: 'Aducem la numitor comun (cel mai mic multiplu comun al numitorilor).' },
          { f: t`\frac{1}{1-x}=-\frac{1}{x-1}`, d: 'Atenție la semne: 1 − x = −(x − 1).' },
        ],
      },
    ],
    examples: [
      {
        title: 'Pătratul unei sume',
        problem: t`Calculează $(x+3)^2$.`,
        steps: [t`$(a+b)^2=a^2+2ab+b^2$ cu $a=x,\ b=3$.`, t`$x^2+6x+9$.`],
        answer: t`$x^2+6x+9$`,
      },
      {
        title: 'Diferență de pătrate',
        problem: t`Descompune $x^2-25$.`,
        steps: [t`$x^2-5^2$.`, t`$=(x-5)(x+5)$.`],
        answer: t`$(x-5)(x+5)$`,
      },
      {
        title: 'Simplificare',
        problem: t`Simplifică $\frac{x^2-1}{x+1}$, $x\neq -1$.`,
        steps: [t`$x^2-1=(x-1)(x+1)$.`, t`Simplificăm cu $x+1$: $x-1$.`],
        answer: t`$x-1$`,
      },
    ],
    types: [
      { id: 'descompunere', title: 'Descompunere în factori', desc: 'Factor comun, formule, trinom.' },
      { id: 'expresie-ex', title: 'Expresia E(x) — aducere la forma simplă', desc: 'Subiectul III.2 a): „Arată că E(x) = …”.' },
      { id: 'expresie-aplicatie', title: 'Aplicații cu E(x)', desc: 'Subiectul III.2 b): produse, divizibilitate, ecuații cu E(x).' },
      { id: 'formule-calcul', title: 'Formule de calcul prescurtat', desc: 'Pătratul binomului, diferența de pătrate, înmulțiri de paranteze (manual cls. a VIII-a).' },
    ],
  },
  {
    id: 'ecuatii',
    nr: 5,
    domain: 'Algebră',
    title: 'Ecuații, inecuații și probleme',
    short: 'Ecuații de gradul I, sisteme, probleme care se rezolvă cu ecuații.',
    color: '#FF6B8B',
    icon: '=',
    theory: [
      {
        title: 'Ecuația de gradul I',
        items: [
          { f: t`ax+b=0,\ a\neq0 \Rightarrow x=-\frac ba`, d: 'Trecem termenii cu x într-o parte și numerele în cealaltă, schimbând semnul.' },
          { f: t`2-x=8\Rightarrow -x=6\Rightarrow x=-6`, d: 'Atenție la semnul lui x.' },
        ],
      },
      {
        title: 'Inecuații',
        items: [
          { f: t`-2x<6 \Rightarrow x>-3`, d: 'La împărțirea cu un număr NEGATIV, sensul inegalității se schimbă.' },
        ],
      },
      {
        title: 'Sisteme de ecuații',
        items: [
          { f: t`\begin{cases}x+y=s\\x-y=d\end{cases}\Rightarrow x=\frac{s+d}{2}`, d: 'Metoda reducerii: adunăm ecuațiile. Metoda substituției: scoatem o necunoscută și o înlocuim.' },
        ],
      },
      {
        title: 'Probleme „cu contribuții” (diferența de sume)',
        items: [
          { f: t`18n+30=24n-12`, d: 'Mingea costă la fel în ambele situații: egalăm cele două expresii ale prețului (n = numărul de copii).' },
        ],
      },
    ],
    examples: [
      {
        title: 'Ecuație simplă',
        problem: t`Rezolvă $3x-5=10$.`,
        steps: [t`$3x=15$.`, t`$x=5$.`],
        answer: '5',
      },
      {
        title: 'Sistem prin reducere',
        problem: t`Rezolvă $x+y=10,\ x-y=4$.`,
        steps: [t`Adunăm: $2x=14$, $x=7$.`, t`$y=10-7=3$.`],
        answer: t`$x=7,\ y=3$`,
      },
    ],
    types: [
      { id: 'ecuatie-grad1', title: 'Ecuații de gradul I', desc: 'Subiectul I.3.' },
      { id: 'probleme-ecuatii', title: 'Probleme rezolvate cu ecuații', desc: 'Subiectul III.1: copii, bani, obiecte.' },
      { id: 'ecuatii-rationale', title: 'Ecuații cu E(x)', desc: 'Ecuații în care apare o expresie algebrică.' },
      { id: 'sisteme', title: 'Sisteme de ecuații', desc: 'Metoda reducerii și a substituției (manual cls. a VII-a).' },
      { id: 'inecuatii', title: 'Inecuații', desc: 'Soluții ca intervale; inecuații cu modul (manual cls. a VIII-a).' },
      { id: 'ecuatie-grad2', title: 'Ecuații de gradul al II-lea', desc: 'x² = a, descompunere în factori, Δ (manualele VII–VIII).' },
    ],
  },
  {
    id: 'functii',
    nr: 6,
    domain: 'Algebră',
    title: 'Funcții și sistemul de axe',
    short: 'f(x) = ax + b, grafic, intersecția cu axele, distanțe și arii în plan.',
    color: '#4FC3F7',
    icon: 'f',
    theory: [
      {
        title: 'Funcția liniară $f(x)=ax+b$',
        items: [
          { f: t`f(0)=b`, d: 'Valoarea în 0.' },
          { f: t`G_f\cap Oy:\ x=0\Rightarrow B(0,\ b)`, d: 'Intersecția cu axa Oy.' },
          { f: t`G_f\cap Ox:\ f(x)=0\Rightarrow A\left(-\tfrac ba,\ 0\right)`, d: 'Intersecția cu axa Ox.' },
          { f: t`M(x_0,y_0)\in G_f \iff f(x_0)=y_0`, d: 'Un punct e pe grafic dacă își verifică ecuația. Puncte coliniare cu A și B ⇒ punctul este pe grafic.' },
        ],
      },
      {
        title: 'Geometrie în sistemul de axe',
        items: [
          { f: t`AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}`, d: 'Distanța dintre două puncte.' },
          { f: t`M\left(\tfrac{x_A+x_B}{2},\ \tfrac{y_A+y_B}{2}\right)`, d: 'Mijlocul segmentului AB.' },
          { f: t`d(P,Ox)=|y_P|,\quad d(P,Oy)=|x_P|`, d: 'Distanța de la un punct la axe.' },
          { f: t`\mathcal A_{\triangle AOB}=\frac{OA\cdot OB}{2}`, d: 'Triunghi dreptunghic în origine. În general: (bază × înălțime)/2, înălțimea fiind distanța la axă.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Valoarea funcției',
        problem: t`$f(x)=2x+1$. Calculează $f(3)$.`,
        steps: [t`Înlocuim $x=3$: $2\cdot3+1$.`, t`$=7$.`],
        answer: '7',
      },
      {
        title: 'Intersecția cu Ox',
        problem: t`$f(x)=x-2$. Unde intersectează graficul axa Ox?`,
        steps: [t`$f(x)=0\Rightarrow x-2=0\Rightarrow x=2$.`, t`$A(2,\,0)$.`],
        answer: 'A(2, 0)',
      },
      {
        title: 'Distanța dintre două puncte',
        problem: t`$A(2,0)$, $B(6,3)$. Calculează $AB$.`,
        steps: [t`$AB=\sqrt{(6-2)^2+(3-0)^2}=\sqrt{16+9}$.`, t`$=\sqrt{25}=5$.`],
        answer: '5',
      },
    ],
    types: [
      { id: 'valori-functie', title: 'Valori ale funcției', desc: 'Subiectul III.3 a): f(0) + f(2) = …' },
      { id: 'grafic-axe', title: 'Graficul și axele de coordonate', desc: 'Subiectul III.3 b): intersecții, coliniaritate, arii, distanțe.' },
      { id: 'puncte-plan', title: 'Distanțe și arii în plan', desc: 'Lungimea unui segment, aria unui triunghi cu vârfurile date.' },
    ],
  },
  {
    id: 'date',
    nr: 7,
    domain: 'Algebră',
    title: 'Organizarea datelor și probabilități',
    short: 'Citirea diagramelor, tabele, probabilitatea unui eveniment.',
    color: '#FFD54F',
    icon: '▥',
    theory: [
      {
        title: 'Diagrame și tabele',
        items: [
          { f: t`\text{citire: înălțimea barei} \to \text{valoarea}`, d: 'Citește atent gradația axei verticale. Pentru comparații (jumătate, sfert, dublu), calculează efectiv.' },
          { f: t`\text{un sfert din } N=\frac N4`, d: '' },
        ],
      },
      {
        title: 'Probabilități',
        items: [
          { f: t`P=\frac{\text{nr. cazuri favorabile}}{\text{nr. cazuri posibile}}`, d: 'Probabilitatea este un număr între 0 și 1.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Probabilitate',
        problem: t`Într-o urnă sunt 3 bile roșii și 7 albe. Care e probabilitatea să extragem o bilă roșie?`,
        steps: [t`Cazuri posibile: $3+7=10$. Favorabile: $3$.`, t`$P=\frac{3}{10}$.`],
        answer: t`$\frac{3}{10}$`,
      },
    ],
    types: [
      { id: 'diagrame', title: 'Citirea diagramelor', desc: 'Subiectul I.6 — adevărat/fals.' },
      { id: 'probabilitati', title: 'Probabilități', desc: 'Cazuri favorabile / cazuri posibile.' },
      { id: 'statistica', title: 'Medie, mediană, frecvențe', desc: 'Indicatori statistici dintr-un tabel de frecvențe (manual cls. a VIII-a).' },
    ],
  },

  // ───────────────────────────── GEOMETRIE ─────────────────────────────
  {
    id: 'drepte-unghiuri',
    nr: 8,
    domain: 'Geometrie',
    title: 'Puncte, segmente, drepte și unghiuri',
    short: 'Mijlocul și simetricul, unghiuri formate de paralele cu o secantă.',
    color: '#B39DFF',
    icon: '∠',
    theory: [
      {
        title: 'Segmente',
        items: [
          { f: t`M \text{ mijlocul lui } AB \iff AM=MB=\tfrac{AB}{2}`, d: '' },
          { f: t`B \text{ simetricul lui } A \text{ față de } O \iff O \text{ mijlocul lui } AB`, d: '' },
        ],
      },
      {
        title: 'Unghiuri',
        items: [
          { f: t`\alpha+\beta=90^\circ`, d: 'Unghiuri complementare.' },
          { f: t`\alpha+\beta=180^\circ`, d: 'Unghiuri suplementare; unghiurile adiacente suplementare formează un unghi alungit.' },
          { f: t`\text{opuse la vârf} \Rightarrow \text{congruente}`, d: '' },
        ],
      },
      {
        title: 'Drepte paralele tăiate de o secantă',
        items: [
          { f: t`\text{alterne interne: congruente}`, d: 'De o parte și de alta a secantei, între paralele.' },
          { f: t`\text{corespondente: congruente}`, d: '' },
          { f: t`\text{interne de aceeași parte: suplementare}`, d: 'Suma lor este 180°.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Unghi suplementar',
        problem: t`Un unghi are $80^\circ$. Cât are suplementul său?`,
        steps: [t`$180^\circ-80^\circ$.`, t`$=100^\circ$.`],
        answer: t`$100^\circ$`,
      },
    ],
    types: [
      { id: 'segmente', title: 'Segmente, mijloc, simetric', desc: 'Subiectul II.1.' },
      { id: 'unghiuri-paralele', title: 'Unghiuri și drepte paralele', desc: 'Subiectul II.2.' },
    ],
  },
  {
    id: 'triunghiul',
    nr: 9,
    domain: 'Geometrie',
    title: 'Triunghiul',
    short: 'Perimetru, arii, linii importante, centrul de greutate, asemănare.',
    color: '#FF8A65',
    icon: '△',
    theory: [
      {
        title: 'Generalități',
        items: [
          { f: t`\hat A+\hat B+\hat C=180^\circ`, d: 'Suma unghiurilor unui triunghi.' },
          { f: t`P=AB+BC+CA`, d: 'Perimetrul.' },
          { f: t`AB=AC\Rightarrow \hat B=\hat C`, d: 'Triunghiul isoscel are unghiurile de la bază congruente.' },
          { f: t`\text{unghi exterior}=\text{suma celor 2 neadiacente}`, d: '' },
        ],
      },
      {
        title: 'Arii',
        items: [
          { f: t`\mathcal A=\frac{b\cdot h}{2}`, d: 'Baza × înălțimea / 2.' },
          { f: t`\mathcal A=\frac{AB\cdot AC\cdot\sin A}{2}`, d: 'Cu sinusul unghiului cuprins.' },
          { f: t`\mathcal A_{echilateral}=\frac{\ell^2\sqrt3}{4},\quad h=\frac{\ell\sqrt3}{2}`, d: '' },
          { f: t`\text{mediana împarte triunghiul în 2 triunghiuri echivalente}`, d: 'Medianele împart triunghiul în 6 triunghiuri de arii egale (fiecare = A/6).' },
        ],
      },
      {
        title: 'Centrul de greutate',
        items: [
          { f: t`AG=\frac23 AM,\quad GM=\frac13 AM`, d: 'G se află la 2/3 de vârf și 1/3 de bază pe fiecare mediană.' },
        ],
      },
      {
        title: 'Teorema lui Thales și asemănare',
        items: [
          { f: t`MN\parallel BC\Rightarrow \frac{AM}{AB}=\frac{AN}{AC}=\frac{MN}{BC}`, d: 'Teorema fundamentală a asemănării.' },
          { f: t`\frac{\mathcal A_1}{\mathcal A_2}=k^2`, d: 'Raportul ariilor = pătratul raportului de asemănare.' },
          { f: t`MN \text{ linie mijlocie} \Rightarrow MN=\frac{BC}{2}`, d: '' },
        ],
      },
    ],
    examples: [
      {
        title: 'Perimetrul triunghiului isoscel',
        problem: t`$AB=AC$, $BC=12$ cm, $P=32$ cm. Află $AB$.`,
        steps: [t`$2AB+12=32$.`, t`$2AB=20 \Rightarrow AB=10$ cm.`],
        answer: '10 cm',
      },
      {
        title: 'Aria triunghiului',
        problem: t`Baza $8$ cm, înălțimea $5$ cm. Aria?`,
        steps: [t`$\mathcal A=\frac{8\cdot5}{2}$.`, t`$=20\text{ cm}^2$.`],
        answer: t`$20\text{ cm}^2$`,
      },
    ],
    types: [
      { id: 'perimetru-unghiuri', title: 'Perimetre și unghiuri în triunghi', desc: 'Subiectul II.3.' },
      { id: 'centru-greutate', title: 'Mediane și centrul de greutate', desc: 'Arii cu mediane, poziția lui G.' },
      { id: 'asemanare', title: 'Thales și asemănare', desc: 'Rapoarte de segmente.' },
    ],
  },
  {
    id: 'dreptunghic',
    nr: 10,
    domain: 'Geometrie',
    title: 'Triunghiul dreptunghic',
    short: 'Teorema lui Pitagora, înălțimea, catetă/ipotenuză, trigonometrie.',
    color: '#7CF29C',
    icon: '⊿',
    theory: [
      {
        title: 'Relații metrice (∢A = 90°)',
        items: [
          { f: t`BC^2=AB^2+AC^2`, d: 'Teorema lui Pitagora.' },
          { f: t`AD=\frac{AB\cdot AC}{BC}`, d: 'Înălțimea din unghiul drept.' },
          { f: t`AD^2=BD\cdot DC`, d: 'Teorema înălțimii.' },
          { f: t`AB^2=BD\cdot BC`, d: 'Teorema catetei.' },
          { f: t`AM=\frac{BC}{2}`, d: 'Mediana din unghiul drept este jumătate din ipotenuză.' },
          { f: t`\hat B=30^\circ \Rightarrow AC=\frac{BC}{2}`, d: 'Cateta opusă unghiului de 30° este jumătate din ipotenuză.' },
        ],
      },
      {
        title: 'Trigonometrie',
        items: [
          { f: t`\sin B=\frac{\text{cateta opusă}}{\text{ipotenuză}},\ \cos B=\frac{\text{cateta alăturată}}{\text{ipotenuză}}`, d: '' },
          { f: t`\operatorname{tg} B=\frac{\text{cateta opusă}}{\text{cateta alăturată}}`, d: '' },
          { f: t`\begin{array}{c|ccc} & 30^\circ & 45^\circ & 60^\circ\\\hline \sin & \frac12 & \frac{\sqrt2}2 & \frac{\sqrt3}2\\ \cos & \frac{\sqrt3}2 & \frac{\sqrt2}2 & \frac12\\ \operatorname{tg} & \frac{\sqrt3}3 & 1 & \sqrt3\end{array}`, d: 'Tabelul valorilor remarcabile.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Teorema lui Pitagora',
        problem: t`Catetele au $6$ cm și $8$ cm. Află ipotenuza.`,
        steps: [t`$BC^2=36+64=100$.`, t`$BC=10$ cm.`],
        answer: '10 cm',
      },
      {
        title: 'Cosinus',
        problem: t`$\cos A=\frac12$. Cât este $\hat A$ (ascuțit)?`,
        steps: [t`Din tabel: $\cos 60^\circ=\frac12$.`, t`$\hat A=60^\circ$.`],
        answer: t`$60^\circ$`,
      },
    ],
    types: [
      { id: 'pitagora', title: 'Teorema lui Pitagora', desc: 'Lungimi în triunghiul dreptunghic.' },
      { id: 'trigonometrie', title: 'Sinus, cosinus, tangentă', desc: 'Determinarea unghiurilor și a lungimilor.' },
      { id: 'relatii-metrice', title: 'Teorema înălțimii și a catetei', desc: 'Proiecții pe ipotenuză (manual cls. a VII-a).' },
    ],
  },
  {
    id: 'patrulatere',
    nr: 11,
    domain: 'Geometrie',
    title: 'Patrulatere',
    short: 'Paralelogram, dreptunghi, romb, pătrat, trapez — proprietăți și arii.',
    color: '#FFB74D',
    icon: '▱',
    theory: [
      {
        title: 'Paralelogramul',
        items: [
          { f: t`AB\parallel CD,\ AD\parallel BC`, d: 'Laturile opuse paralele și congruente; diagonalele se înjumătățesc.' },
          { f: t`\mathcal A=b\cdot h=AB\cdot AD\cdot\sin A`, d: '' },
        ],
      },
      {
        title: 'Dreptunghi, romb, pătrat',
        items: [
          { f: t`\mathcal A_{dreptunghi}=L\cdot l,\quad d=\sqrt{L^2+l^2}`, d: 'Diagonalele dreptunghiului sunt congruente.' },
          { f: t`\mathcal A_{romb}=\frac{d_1\cdot d_2}{2}`, d: 'Diagonalele rombului sunt perpendiculare și bisectoare.' },
          { f: t`\mathcal A_{pătrat}=\ell^2,\quad d=\ell\sqrt2`, d: '' },
        ],
      },
      {
        title: 'Trapezul',
        items: [
          { f: t`\mathcal A=\frac{(B+b)\cdot h}{2}`, d: 'B = baza mare, b = baza mică, h = înălțimea.' },
          { f: t`\text{linia mijlocie}=\frac{B+b}{2}`, d: '' },
        ],
      },
    ],
    examples: [
      {
        title: 'Aria paralelogramului',
        problem: t`$AB=20$, $AD=10$, $\hat A=45^\circ$. Aria?`,
        steps: [t`$\mathcal A=20\cdot10\cdot\sin45^\circ=200\cdot\frac{\sqrt2}{2}$.`, t`$=100\sqrt2\text{ cm}^2$.`],
        answer: t`$100\sqrt2\text{ cm}^2$`,
      },
      {
        title: 'Aria trapezului',
        problem: t`$B=8$, $b=4$, $h=3$. Aria?`,
        steps: [t`$\frac{(8+4)\cdot3}{2}$.`, t`$=18$.`],
        answer: '18',
      },
    ],
    types: [
      { id: 'arii-patrulatere', title: 'Arii de patrulatere', desc: 'Subiectul II.4.' },
      { id: 'probleme-patrulatere', title: 'Probleme cu patrulatere', desc: 'Subiectul III.4–5: rapoarte, puncte coliniare, lungimi.' },
    ],
  },
  {
    id: 'cercul',
    nr: 12,
    domain: 'Geometrie',
    title: 'Cercul',
    short: 'Unghi la centru, unghi înscris, coarde, lungimea cercului, aria discului.',
    color: '#64B5F6',
    icon: '◯',
    theory: [
      {
        title: 'Unghiuri în cerc',
        items: [
          { f: t`\hat{AOB}=m(\overset{\frown}{AB})`, d: 'Unghiul la centru are măsura arcului cuprins.' },
          { f: t`\hat{ACB}=\frac{m(\overset{\frown}{AB})}{2}`, d: 'Unghiul înscris are jumătate din măsura arcului cuprins.' },
          { f: t`AB \text{ diametru}\Rightarrow \hat{ACB}=90^\circ`, d: 'Unghiul înscris într-un semicerc este drept.' },
          { f: t`\text{Unghiuri înscrise care subîntind același arc sunt congruente.}`, d: '' },
        ],
      },
      {
        title: 'Coarde, lungimi și arii',
        items: [
          { f: t`OM\perp AB \Rightarrow M \text{ mijlocul lui } AB`, d: 'Perpendiculara din centru pe coardă o înjumătățește.' },
          { f: t`L=2\pi r,\quad \mathcal A_{disc}=\pi r^2`, d: '' },
        ],
      },
    ],
    examples: [
      {
        title: 'Unghi înscris',
        problem: t`Arcul $AB$ are $120^\circ$. Cât are unghiul înscris $ACB$?`,
        steps: [t`Unghiul înscris = jumătate din arc.`, t`$\frac{120^\circ}{2}=60^\circ$.`],
        answer: t`$60^\circ$`,
      },
      {
        title: 'Aria discului',
        problem: t`$r=6$ cm. Aria discului?`,
        steps: [t`$\pi r^2=\pi\cdot 36$.`, t`$=36\pi\text{ cm}^2$.`],
        answer: t`$36\pi\text{ cm}^2$`,
      },
    ],
    types: [
      { id: 'unghiuri-cerc', title: 'Unghiuri în cerc', desc: 'Subiectul II.5.' },
      { id: 'probleme-cerc', title: 'Probleme cu cercul', desc: 'Coarde, raze, arii de disc (Subiectul III.4).' },
      { id: 'poligoane-regulate', title: 'Poligoane regulate', desc: 'Latură, apotemă, arie; triunghi, pătrat, hexagon înscrise (manual cls. a VII-a).' },
    ],
  },
  {
    id: 'spatiu',
    nr: 13,
    domain: 'Geometrie',
    title: 'Geometrie în spațiu',
    short: 'Cub, prismă, piramidă: unghiuri, distanțe, arii, volume.',
    color: '#F06292',
    icon: '⬡',
    theory: [
      {
        title: 'Unghiuri și distanțe în spațiu',
        items: [
          { f: t`\angle(a,b)`, d: 'Unghiul a două drepte necoplanare: ducem o paralelă la una dintre ele printr-un punct al celeilalte.' },
          { f: t`d\perp \alpha \iff d \perp \text{două drepte concurente din }\alpha`, d: 'Criteriul de perpendicularitate dreaptă-plan. O dreaptă perpendiculară pe un plan este perpendiculară pe orice dreaptă din plan.' },
          { f: t`\alpha\parallel\beta`, d: 'Două plane sunt paralele dacă unul conține două drepte concurente paralele cu celălalt plan.' },
          { f: t`\operatorname{tg}\angle(d,\alpha)=\frac{\text{distanța de la punct la plan}}{\text{proiecția}}`, d: 'Unghiul dreaptă-plan = unghiul dintre dreaptă și proiecția ei pe plan.' },
        ],
      },
      {
        title: 'Cubul și prisma',
        items: [
          { f: t`V_{cub}=\ell^3,\quad \mathcal A_t=6\ell^2,\quad d=\ell\sqrt3`, d: '' },
          { f: t`V_{prismă}=\mathcal A_b\cdot h,\quad \mathcal A_\ell=P_b\cdot h`, d: '' },
          { f: t`\mathcal A_t=\mathcal A_\ell+2\mathcal A_b`, d: '' },
        ],
      },
      {
        title: 'Piramida',
        items: [
          { f: t`V=\frac{\mathcal A_b\cdot h}{3}`, d: '' },
          { f: t`\mathcal A_\ell=\frac{P_b\cdot a_p}{2}`, d: 'a_p = apotema piramidei (piramidă regulată).' },
          { f: t`a_p^2=h^2+a_b^2`, d: 'Apotema piramidei, înălțimea și apotema bazei formează un triunghi dreptunghic.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Volumul piramidei',
        problem: t`Piramidă patrulateră regulată, $AB=4$, $h=6$. Volumul?`,
        steps: [t`$\mathcal A_b=4^2=16$.`, t`$V=\frac{16\cdot6}{3}=32\text{ cm}^3$.`],
        answer: t`$32\text{ cm}^3$`,
      },
      {
        title: 'Aria laterală a prismei',
        problem: t`Prismă patrulateră regulată, $AB=4$, $h=5$.`,
        steps: [t`$P_b=4\cdot4=16$.`, t`$\mathcal A_\ell=16\cdot5=80\text{ cm}^2$.`],
        answer: t`$80\text{ cm}^2$`,
      },
    ],
    types: [
      { id: 'unghiuri-spatiu', title: 'Unghiuri în spațiu', desc: 'Subiectul II.6 — cub.' },
      { id: 'arii-volume', title: 'Arii și volume', desc: 'Prismă, piramidă, cub.' },
      { id: 'distante-spatiu', title: 'Distanțe în spațiu', desc: 'Subiectul III.6 b): distanța punct-plan, plan-plan, unghiuri dreaptă-plan.' },
    ],
  },
];

export const chapterById = (id) => CHAPTERS.find((c) => c.id === id);
