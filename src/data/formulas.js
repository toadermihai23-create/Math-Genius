// FORMULAR COMPLET — clasele V–VIII
// După „Matematică – formule și noțiuni generale, clasele V–VIII”
// (structura pe capitole a culegerii: Algebră I–X, Geometrie I–XII).
//
// Capitolele examenului (chapters.js) rămân neschimbate; fiecare capitol de
// formular indică prin `related` capitolele de examen în care se folosește.
//
//   sections[].items[] = { f: formulă LaTeX (bloc, opțională), d: explicație (poate conține $...$) }
//   examples[]         = { title, problem, steps[], answer }  — rezolvări simple cu formula
const t = String.raw;

export const FORMULARY = [
  // ══════════════════════════════ ALGEBRĂ ══════════════════════════════
  {
    id: 'f-naturale',
    domain: 'Algebră',
    nr: 'I',
    title: 'Mulțimea numerelor naturale',
    related: ['naturale'],
    sections: [
      {
        title: 'Operații cu numere naturale',
        items: [
          { f: t`\mathbb{N}=\{0,1,2,3,\dots\},\qquad \mathbb{N}^*=\{1,2,3,\dots\}`, d: 'Mulțimea numerelor naturale; $\\mathbb{N}^*$ = fără zero.' },
          { f: t`a+b=s`, d: 'Adunarea: $a, b$ = termeni, $s$ = sumă.' },
          { f: t`a+b=b+a,\quad (a+b)+c=a+(b+c),\quad a+0=a`, d: 'Adunarea este comutativă, asociativă, iar 0 este element neutru.' },
          { f: t`a-b=d\ \ (a\ge b),\qquad d+b=a`, d: 'Scăderea: $a$ = descăzut, $b$ = scăzător, $d$ = diferență. Proba: diferența + scăzătorul = descăzutul.' },
          { f: t`a\cdot b=p`, d: 'Înmulțirea: $a, b$ = factori, $p$ = produs.' },
          { f: t`a\cdot b=b\cdot a,\quad (ab)c=a(bc),\quad a\cdot 1=a,\quad a\cdot 0=0`, d: 'Înmulțirea este comutativă, asociativă, 1 este element neutru.' },
          { f: t`a(b+c)=ab+ac,\qquad a(b-c)=ab-ac`, d: 'Distributivitatea înmulțirii față de adunare și scădere.' },
          { f: t`a:b=c \iff a=b\cdot c\quad (b\neq 0)`, d: 'Împărțirea exactă: $a$ = deîmpărțit, $b$ = împărțitor, $c$ = cât. Nu se împarte la 0.' },
          { f: t`a=b\cdot c+r,\qquad 0\le r<b`, d: 'Teorema împărțirii cu rest: restul este mereu mai mic decât împărțitorul.' },
        ],
      },
      {
        title: 'Compararea și ordonarea numerelor naturale',
        items: [
          { f: t`a<b,\quad a=b,\quad a>b`, d: 'Pentru oricare două numere naturale are loc exact una dintre relații.' },
          { f: t`a<b \text{ și } b<c \Rightarrow a<c`, d: 'Tranzitivitate. Dintre două numere cu număr diferit de cifre, mai mare este cel cu mai multe cifre; la același număr de cifre se compară cifră cu cifră, de la stânga.' },
        ],
      },
      {
        title: 'Factor comun',
        items: [
          { f: t`a\cdot b+a\cdot c=a(b+c)`, d: 'Scoaterea factorului comun (distributivitatea citită invers).' },
          { f: t`a\cdot b-a\cdot c=a(b-c)`, d: 'Ex.: $7\\cdot 23+7\\cdot 77=7(23+77)=700$.' },
        ],
      },
      {
        title: 'Puterea unui număr natural',
        items: [
          { f: t`a^n=\underbrace{a\cdot a\cdots a}_{n\text{ factori}}`, d: '$a$ = baza, $n$ = exponentul.' },
          { f: t`a^1=a,\quad a^0=1\ (a\neq 0),\quad 1^n=1,\quad 0^n=0\ (n\neq 0)`, d: '' },
          { f: t`a^m\cdot a^n=a^{m+n}`, d: '1. Produsul puterilor cu aceeași bază.' },
          { f: t`a^m:a^n=a^{m-n}`, d: '2. Câtul puterilor cu aceeași bază ($m\\ge n$).' },
          { f: t`(a^m)^n=a^{m\cdot n}`, d: '3. Puterea unei puteri.' },
          { f: t`(a\cdot b)^n=a^n\cdot b^n`, d: '4. Puterea unui produs.' },
          { f: t`(a:b)^n=a^n:b^n`, d: '5. Puterea unui cât.' },
          { f: t`a^{-n}=\frac{1}{a^n}\quad (a\neq 0)`, d: '6. Putere cu exponent negativ.' },
          { f: t`a^m<a^n \iff m<n\quad (a>1)`, d: '7. Comparare cu aceeași bază: mai mare este puterea cu exponentul mai mare.' },
          { f: t`a^n<b^n \iff a<b\quad (n\neq 0)`, d: '8. Comparare cu același exponent: mai mare este puterea cu baza mai mare.' },
          { f: t`n^2,\ n^3`, d: 'Pătrat perfect / cub perfect. Un pătrat perfect se termină doar în 0, 1, 4, 5, 6, 9.' },
        ],
      },
      {
        title: 'Ordinea efectuării operațiilor',
        items: [
          { f: t`\text{puteri}\ \to\ \cdot,\ :\ \to\ +,\ -`, d: 'Întâi ridicările la putere, apoi înmulțirile și împărțirile (în ordinea scrierii), la final adunările și scăderile.' },
          { f: t`(\ )\ \to\ [\ ]\ \to\ \{\ \}`, d: 'Se rezolvă întâi parantezele rotunde, apoi cele pătrate, apoi acoladele.' },
        ],
      },
      {
        title: 'Descompunerea numerelor naturale în baza 10',
        items: [
          { f: t`\overline{ab}=10a+b`, d: '' },
          { f: t`\overline{abc}=100a+10b+c`, d: '' },
          { f: t`\overline{abcd}=1000a+100b+10c+d`, d: 'Prima cifră nu poate fi 0.' },
          { f: t`\overline{ab}+\overline{ba}=11(a+b),\qquad \overline{ab}-\overline{ba}=9(a-b)`, d: 'Consecințe utile în probleme cu cifre.' },
        ],
      },
      {
        title: 'Divizibilitate',
        items: [
          { f: t`a\mid b \iff b=a\cdot k,\ k\in\mathbb{N}`, d: '$a$ divide $b$ ($a$ este divizor al lui $b$, $b$ este multiplu al lui $a$).' },
          { f: t`1\mid a,\quad a\mid a,\quad a\mid 0`, d: '1–3. 1 și $a$ sunt divizorii improprii ai lui $a$.' },
          { f: t`a\mid b,\ b\mid c \Rightarrow a\mid c`, d: '4. Tranzitivitate.' },
          { f: t`a\mid b,\ b\mid a \Rightarrow a=b`, d: '5. Antisimetrie.' },
          { f: t`a\mid b \Rightarrow a\mid b\cdot c`, d: '6.' },
          { f: t`a\mid b,\ a\mid c \Rightarrow a\mid (b\pm c)`, d: '7. Divide suma și diferența.' },
          { f: t`a\mid b,\ c\mid b,\ (a,c)=1 \Rightarrow a\cdot c\mid b`, d: '8. Ex.: 2 | n și 3 | n ⇒ 6 | n.' },
          { f: t`2\mid n`, d: 'Criteriul cu 2: ultima cifră pară (0, 2, 4, 6, 8).' },
          { f: t`5\mid n`, d: 'Criteriul cu 5: ultima cifră 0 sau 5.' },
          { f: t`10\mid n`, d: 'Criteriul cu 10: ultima cifră 0 (cu $10^k$: ultimele $k$ cifre 0).' },
          { f: t`3\mid n`, d: 'Criteriul cu 3: suma cifrelor se divide cu 3.' },
          { f: t`9\mid n`, d: 'Criteriul cu 9: suma cifrelor se divide cu 9.' },
        ],
      },
      {
        title: 'Numere prime și compuse',
        items: [
          { f: t`p \text{ prim} \iff D_p=\{1,p\}`, d: 'Un număr prim are exact doi divizori. 0 și 1 nu sunt nici prime, nici compuse; 2 este singurul număr prim par.' },
          { f: t`2,3,5,7,11,13,17,19,23,29,\dots`, d: 'Numerele compuse au cel puțin un divizor propriu.' },
          { f: t`360=2^3\cdot 3^2\cdot 5`, d: 'Orice număr compus se descompune (unic) în produs de puteri de numere prime.' },
          { f: t`(a,b)=1`, d: 'Numere prime între ele: singurul divizor comun este 1.' },
        ],
      },
      {
        title: 'C.m.m.d.c. și c.m.m.m.c.',
        items: [
          { f: t`(a,b)`, d: 'Cel mai mare divizor comun: produsul factorilor primi COMUNI, luați o singură dată, la puterea cea MAI MICĂ.' },
          { f: t`300=2^2\cdot 3\cdot 5^2,\ 225=3^2\cdot 5^2 \Rightarrow (300,225)=3\cdot 5^2=75`, d: 'Exemplu c.m.m.d.c.' },
          { f: t`[a,b]`, d: 'Cel mai mic multiplu comun: produsul factorilor primi COMUNI și NECOMUNI, luați o singură dată, la puterea cea MAI MARE.' },
          { f: t`320=2^6\cdot 5,\ 165=3\cdot 5\cdot 11 \Rightarrow [320,165]=2^6\cdot 3\cdot 5\cdot 11=10560`, d: 'Exemplu c.m.m.m.c.' },
          { f: t`(a,b)\cdot[a,b]=a\cdot b`, d: 'Legătura dintre c.m.m.d.c. și c.m.m.m.c. (pentru două numere).' },
        ],
      },
    ],
    examples: [
      {
        title: 'Factor comun',
        problem: t`Calculează $13\cdot 47+13\cdot 53$.`,
        steps: [t`Factorul comun este $13$: $13(47+53)$.`, t`$47+53=100$, deci $13\cdot 100=1300$.`],
        answer: t`$1300$`,
      },
      {
        title: 'Reguli cu puteri',
        problem: t`Scrie ca o singură putere: $2^5\cdot 2^3:2^6$.`,
        steps: [t`Înmulțire cu aceeași bază: $2^{5+3}=2^8$.`, t`Împărțire: $2^{8-6}=2^2$.`],
        answer: t`$2^2=4$`,
      },
      {
        title: 'Criteriul cu 9',
        problem: t`Determină cifra $x$ astfel încât $\overline{4x7}$ să fie divizibil cu $9$.`,
        steps: [t`Suma cifrelor: $4+x+7=11+x$.`, t`Trebuie $9\mid 11+x$, cu $x\in\{0,\dots,9\}$ ⇒ $11+x=18$.`],
        answer: t`$x=7$`,
      },
    ],
  },

  {
    id: 'f-multimi',
    domain: 'Algebră',
    nr: 'II',
    title: 'Propoziții și mulțimi',
    related: ['naturale', 'reale', 'date'],
    sections: [
      {
        title: 'Propoziții',
        items: [
          { f: '', d: 'Propoziția este un enunț despre care se poate spune cu certitudine că este adevărat (A) sau fals (F).' },
          { f: t`\begin{array}{c|c}p & \overline{p}\ (\text{non } p)\\\hline A & F\\ F & A\end{array}`, d: 'Negația: schimbă valoarea de adevăr.' },
          { f: t`\begin{array}{c|c|c|c}p & q & p\text{ și }q & p\text{ sau }q\\\hline A&A&A&A\\ A&F&F&A\\ F&A&F&A\\ F&F&F&F\end{array}`, d: 'Conjuncția („și”) e adevărată doar când ambele sunt adevărate; disjuncția („sau”) e falsă doar când ambele sunt false.' },
        ],
      },
      {
        title: 'Mulțimi',
        items: [
          { f: t`A=\{1,2,3\},\qquad x\in A,\quad y\notin A`, d: 'O mulțime se dă prin enumerarea elementelor sau printr-o proprietate caracteristică: $A=\\{x\\in\\mathbb{N}\\mid x<4\\}$.' },
          { f: t`\varnothing`, d: 'Mulțimea vidă — nu are niciun element.' },
          { f: t`|A|=\text{card}\,A`, d: 'Cardinalul = numărul de elemente al unei mulțimi finite.' },
          { f: t`A=B`, d: 'Mulțimi egale: au exact aceleași elemente.' },
          { f: t`A\subset B \iff (\forall x\in A \Rightarrow x\in B)`, d: 'Incluziune: $A$ este submulțime a lui $B$. O mulțime cu $n$ elemente are $2^n$ submulțimi.' },
          { f: t`A\cup B=\{x\mid x\in A \text{ sau } x\in B\}`, d: 'Reuniunea.' },
          { f: t`A\cap B=\{x\mid x\in A \text{ și } x\in B\}`, d: 'Intersecția. Dacă $A\\cap B=\\varnothing$, mulțimile sunt disjuncte.' },
          { f: t`A\setminus B=\{x\mid x\in A \text{ și } x\notin B\}`, d: 'Diferența.' },
          { f: t`A\times B=\{(a,b)\mid a\in A,\ b\in B\},\qquad |A\times B|=|A|\cdot|B|`, d: 'Produsul cartezian: perechi ordonate.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Operații cu mulțimi',
        problem: t`$A=\{1,2,3,4\}$, $B=\{3,4,5\}$. Află $A\cup B$, $A\cap B$, $A\setminus B$.`,
        steps: [t`Reuniunea: toate elementele, o singură dată: $\{1,2,3,4,5\}$.`, t`Intersecția: elementele comune: $\{3,4\}$.`, t`Diferența: din $A$ scoatem ce e și în $B$: $\{1,2\}$.`],
        answer: t`$\{1,2,3,4,5\},\ \{3,4\},\ \{1,2\}$`,
      },
    ],
  },

  {
    id: 'f-intregi',
    domain: 'Algebră',
    nr: 'III',
    title: 'Mulțimea numerelor întregi',
    related: ['reale'],
    sections: [
      {
        title: 'Noțiuni generale',
        items: [
          { f: t`\mathbb{Z}=\{\dots,-3,-2,-1,0,1,2,3,\dots\},\qquad \mathbb{N}\subset\mathbb{Z}`, d: '' },
          { f: t`\text{opusul lui } a \text{ este } -a,\qquad a+(-a)=0`, d: '' },
          { f: t`|a|=\begin{cases}a, & a\ge 0\\ -a, & a<0\end{cases}`, d: 'Modulul (valoarea absolută) = distanța de la origine la punctul de pe axă.' },
          { f: t`|a|\ge 0,\quad |a|=0\iff a=0,\quad |-a|=|a|`, d: 'Proprietăți 1–3.' },
          { f: t`|a\cdot b|=|a|\cdot|b|,\qquad \left|\frac{a}{b}\right|=\frac{|a|}{|b|}`, d: 'Proprietăți 4–5.' },
          { f: t`|x|=a\ (a\ge 0) \iff x=\pm a`, d: '6.' },
          { f: t`|x|\le a \iff -a\le x\le a`, d: '7.' },
          { f: t`|x|\ge a \iff x\le -a \text{ sau } x\ge a`, d: '8.' },
          { f: t`|a|-|b|\le |a+b|\le |a|+|b|`, d: 'Inegalitatea modulului.' },
        ],
      },
      {
        title: 'Operații cu numere întregi',
        items: [
          { f: t`(+5)+(+3)=+8,\qquad (-5)+(-3)=-8`, d: 'Adunare, semne la fel: se adună modulele și se păstrează semnul.' },
          { f: t`(+5)+(-3)=+2,\qquad (-5)+(+3)=-2`, d: 'Semne diferite: se scad modulele; semnul este al numărului cu modulul mai mare.' },
          { f: t`a-b=a+(-b)`, d: 'Scăderea = adunarea cu opusul.' },
          { f: t`(+)\cdot(+)=+,\quad (-)\cdot(-)=+,\quad (+)\cdot(-)=-,\quad (-)\cdot(+)=-`, d: 'Regula semnelor la înmulțire și împărțire.' },
          { f: t`(-a)^{2k}=a^{2k},\qquad (-a)^{2k+1}=-a^{2k+1}`, d: 'Un număr negativ la putere pară dă rezultat pozitiv, la putere impară rămâne negativ.' },
          { f: t`a<b \iff -a>-b`, d: 'Orice număr negativ este mai mic decât orice număr pozitiv.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Ecuație cu modul',
        problem: t`Rezolvă în $\mathbb{Z}$: $|x-2|=5$.`,
        steps: [t`$|y|=a \iff y=\pm a$, deci $x-2=5$ sau $x-2=-5$.`, t`$x=7$ sau $x=-3$.`],
        answer: t`$x\in\{-3,7\}$`,
      },
      {
        title: 'Inecuație cu modul',
        problem: t`Câte numere întregi verifică $|x|\le 3$?`,
        steps: [t`$|x|\le 3 \iff -3\le x\le 3$.`, t`$x\in\{-3,-2,-1,0,1,2,3\}$.`],
        answer: t`$7$ numere`,
      },
    ],
  },

  {
    id: 'f-rationale',
    domain: 'Algebră',
    nr: 'IV',
    title: 'Mulțimea numerelor raționale',
    related: ['rationale'],
    sections: [
      {
        title: 'Fracții',
        items: [
          { f: t`\mathbb{Q}=\left\{\frac{a}{b}\ \middle|\ a,b\in\mathbb{Z},\ b\neq 0\right\}`, d: '$a$ = numărător, $b$ = numitor.' },
          { f: t`\frac{a}{b}<1\ (a<b),\qquad \frac{a}{b}=1\ (a=b),\qquad \frac{a}{b}>1\ (a>b)`, d: 'Fracții subunitare, echiunitare, supraunitare ($a, b>0$).' },
          { f: t`\frac{a}{b}=\frac{c}{d} \iff a\cdot d=b\cdot c`, d: 'Fracții echivalente.' },
          { f: t`\frac{a}{b}=\frac{a\cdot k}{b\cdot k}\qquad \frac{a}{b}=\frac{a:k}{b:k}`, d: 'Amplificarea și simplificarea cu $k\\neq 0$. Fracția este ireductibilă dacă $(a,b)=1$.' },
          { f: t`\frac{3}{25},\ \frac{7}{18},\ \frac{1}{75}\ \to\ [25,18,75]=450\ \to\ \frac{54}{450},\ \frac{175}{450},\ \frac{6}{450}`, d: 'Aducerea la același numitor: numitorul comun este c.m.m.m.c. al numitorilor; fiecare fracție se amplifică cu câtul dintre numitorul comun și numitorul ei.' },
          { f: t`\frac{a}{b}<\frac{c}{b}\iff a<c;\qquad \frac{a}{b}<\frac{a}{c}\iff b>c`, d: 'Compararea: la același numitor, mai mare e cea cu numărătorul mai mare; la același numărător, mai mare e cea cu numitorul mai mic.' },
          { f: t`-\frac{a}{b}`, d: 'Opusul fracției $\\frac{a}{b}$.' },
        ],
      },
      {
        title: 'Operații cu fracții',
        items: [
          { f: t`\frac{a}{b}\pm\frac{c}{b}=\frac{a\pm c}{b}`, d: 'Adunare/scădere, același numitor.' },
          { f: t`\frac{a}{b}\pm\frac{c}{d}=\frac{ad\pm bc}{bd}`, d: 'Numitori diferiți: aducem la numitor comun.' },
          { f: t`\frac{a}{b}\cdot\frac{c}{d}=\frac{a\cdot c}{b\cdot d}`, d: 'Înmulțirea: numărător cu numărător, numitor cu numitor.' },
          { f: t`\left(\frac{a}{b}\right)^{-1}=\frac{b}{a}\quad (a\neq 0)`, d: 'Inversul unei fracții.' },
          { f: t`\frac{a}{b}:\frac{c}{d}=\frac{a}{b}\cdot\frac{d}{c}`, d: 'Împărțirea = înmulțirea cu inversa.' },
          { f: t`\left(\frac{a}{b}\right)^n=\frac{a^n}{b^n},\qquad \left(\frac{a}{b}\right)^{-n}=\left(\frac{b}{a}\right)^n`, d: 'Puterea unei fracții.' },
        ],
      },
      {
        title: 'Fracții ordinare și fracții zecimale',
        items: [
          { f: t`\frac{a}{b}=a:b`, d: 'O fracție ordinară se transformă în fracție zecimală prin împărțirea numărătorului la numitor: rezultă o fracție zecimală finită sau periodică.' },
          { f: t`2{,}267=\frac{2267}{1000}`, d: 'I. Fracție zecimală finită: numărul fără virgulă, supra $10^k$ ($k$ = numărul zecimalelor).' },
          { f: t`a{,}(bc)=a\frac{\overline{bc}}{99},\qquad 7{,}(123)=7\frac{123}{999}`, d: 'II. Periodică simplă: perioada supra atâția de 9 câte cifre are perioada.' },
          { f: t`a{,}b(cd)=a\frac{\overline{bcd}-b}{990},\qquad 4{,}12(13)=4\frac{1213-12}{9900}=4\frac{1201}{9900}`, d: 'III. Periodică mixtă: (partea neperiodică + perioada) − partea neperiodică, supra atâția de 9 câte cifre are perioada, urmați de atâția de 0 câte cifre are partea neperiodică.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Adunarea fracțiilor',
        problem: t`Calculează $\frac{5}{6}+\frac{3}{4}$.`,
        steps: [t`$[6,4]=12$: $\frac{5}{6}=\frac{10}{12}$, $\frac{3}{4}=\frac{9}{12}$.`, t`$\frac{10+9}{12}=\frac{19}{12}$.`],
        answer: t`$\frac{19}{12}$`,
      },
      {
        title: 'Fracție periodică',
        problem: t`Scrie ca fracție ordinară $0{,}(3)+0{,}1(6)$.`,
        steps: [t`$0{,}(3)=\frac{3}{9}=\frac{1}{3}$.`, t`$0{,}1(6)=\frac{16-1}{90}=\frac{15}{90}=\frac{1}{6}$.`, t`$\frac{1}{3}+\frac{1}{6}=\frac{2+1}{6}=\frac{1}{2}$.`],
        answer: t`$\frac{1}{2}$`,
      },
    ],
  },

  {
    id: 'f-reale',
    domain: 'Algebră',
    nr: 'V',
    title: 'Mulțimea numerelor reale',
    related: ['reale', 'rationale', 'algebric', 'date'],
    sections: [
      {
        title: 'Noțiuni generale',
        items: [
          { f: t`\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R},\qquad \mathbb{Q}\cup\mathbb{I}=\mathbb{R}`, d: 'Numerele iraționale ($\\mathbb{I}=\\mathbb{R}\\setminus\\mathbb{Q}$) au o infinitate de zecimale neperiodice: $\\sqrt{2}$, $\\sqrt{3}$, $\\pi$.' },
        ],
      },
      {
        title: 'Radicali',
        items: [
          { f: t`\sqrt{a}=b \iff b^2=a\quad (a\ge 0,\ b\ge 0)`, d: 'Rădăcina pătrată.' },
          { f: t`\sqrt{a^2}=|a|`, d: '1.' },
          { f: t`\sqrt{a\cdot b}=\sqrt{a}\cdot\sqrt{b}`, d: '2. Produsul radicalilor ($a, b\\ge 0$).' },
          { f: t`\sqrt{\frac{a}{b}}=\frac{\sqrt{a}}{\sqrt{b}}`, d: '3. Câtul radicalilor ($a\\ge 0$, $b>0$).' },
          { f: t`a\sqrt{b}=\sqrt{a^2 b}\quad (a\ge 0),\qquad \sqrt{a^2 b}=a\sqrt{b}`, d: '4. Introducerea / scoaterea factorilor de sub radical. Ex.: $\\sqrt{72}=\\sqrt{36\\cdot 2}=6\\sqrt{2}$.' },
          { f: t`\frac{b}{\sqrt{a}}=\frac{b\sqrt{a}}{a}`, d: '5. Raționalizarea numitorului (amplificăm cu $\\sqrt{a}$).' },
          { f: t`\frac{c}{a\pm\sqrt{b}}=\frac{c(a\mp\sqrt{b})}{a^2-b}`, d: '6. Amplificăm cu conjugata.' },
          { f: t`\frac{c}{\sqrt{a}\pm\sqrt{b}}=\frac{c(\sqrt{a}\mp\sqrt{b})}{a-b}`, d: '7. Amplificăm cu conjugata.' },
          { f: t`a\sqrt{x}\pm b\sqrt{x}=(a\pm b)\sqrt{x}`, d: 'Se adună/scad doar radicalii „asemenea” (același număr sub radical).' },
        ],
      },
      {
        title: 'Intervale de numere reale',
        items: [
          { f: t`(a,b)=\{x\in\mathbb{R}\mid a<x<b\}`, d: 'Interval deschis (mărginit).' },
          { f: t`[a,b]=\{x\in\mathbb{R}\mid a\le x\le b\}`, d: 'Interval închis.' },
          { f: t`(a,b]=\{x\mid a<x\le b\},\qquad [a,b)=\{x\mid a\le x<b\}`, d: 'Intervale semideschise.' },
          { f: t`(a,\infty),\ [a,\infty),\ (-\infty,a),\ (-\infty,a]`, d: 'Intervale nemărginite: $x>a$, $x\\ge a$, $x<a$, $x\\le a$. La $\\pm\\infty$ paranteza este mereu rotundă.' },
          { f: t`\mathbb{R}=(-\infty,\infty)`, d: 'Reuniunea, intersecția și diferența intervalelor se citesc pe axa numerelor.' },
        ],
      },
      {
        title: 'Rapoarte, procente, probabilități',
        items: [
          { f: t`\frac{a}{b}\quad (b\neq 0)`, d: 'Raportul numerelor $a$ și $b$.' },
          { f: t`p\%\text{ din } a=\frac{p}{100}\cdot a`, d: 'Procentul dintr-un număr.' },
          { f: t`p\%\cdot x=b \Rightarrow x=\frac{100\cdot b}{p}`, d: 'Aflarea numărului când știm cât reprezintă $p\\%$ din el.' },
          { f: t`a\left(1+\frac{p}{100}\right),\qquad a\left(1-\frac{p}{100}\right)`, d: 'Prețul după o scumpire, respectiv o ieftinire cu $p\\%$.' },
          { f: t`P=\frac{\text{nr. cazuri favorabile}}{\text{nr. cazuri posibile}},\qquad 0\le P\le 1`, d: 'Probabilitatea realizării unui eveniment.' },
        ],
      },
      {
        title: 'Proporții',
        items: [
          { f: t`\frac{a}{b}=\frac{c}{d} \iff a\cdot d=b\cdot c`, d: 'Proprietatea fundamentală: produsul extremilor ($a$, $d$) = produsul mezilor ($b$, $c$).' },
          { f: t`\frac{x}{b}=\frac{c}{d}\Rightarrow x=\frac{b\cdot c}{d}`, d: 'Aflarea unui termen necunoscut.' },
          { f: t`\frac{b}{a}=\frac{d}{c},\quad \frac{a}{c}=\frac{b}{d},\quad \frac{d}{b}=\frac{c}{a}`, d: 'Proporții derivate 1–3 (inversare, schimbarea mezilor, a extremilor).' },
          { f: t`\frac{a\pm b}{b}=\frac{c\pm d}{d},\qquad \frac{a}{a\pm b}=\frac{c}{c\pm d}`, d: 'Proporții derivate 4–7.' },
          { f: t`\frac{a\pm c}{b\pm d}=\frac{a}{b},\qquad \frac{m\cdot a}{n\cdot b}=\frac{m\cdot c}{n\cdot d}`, d: 'Proporții derivate 8–9.' },
          { f: t`\frac{a_1}{b_1}=\frac{a_2}{b_2}=\dots=\frac{a_n}{b_n}=k \Rightarrow \frac{a_1+a_2+\dots+a_n}{b_1+b_2+\dots+b_n}=k`, d: 'Șir de rapoarte egale.' },
        ],
      },
      {
        title: 'Medii',
        items: [
          { f: t`m_a=\frac{x_1+x_2+\dots+x_n}{n}`, d: 'Media aritmetică.' },
          { f: t`m_g=\sqrt{x_1\cdot x_2}`, d: 'Media geometrică (proporțională) a două numere pozitive.' },
          { f: t`m_p=\frac{x_1p_1+x_2p_2+\dots+x_np_n}{p_1+p_2+\dots+p_n}`, d: 'Media ponderată ($p_i$ = ponderi, ex. câți elevi au luat nota $x_i$).' },
          { f: t`m_h=\frac{2x_1x_2}{x_1+x_2}`, d: 'Media armonică a două numere.' },
          { f: t`m_h\le m_g\le m_a`, d: 'Inegalitatea mediilor (egalitate doar când numerele sunt egale).' },
        ],
      },
      {
        title: 'Mărimi proporționale',
        items: [
          { f: t`\{a_1,a_2,\dots\}\ \text{d.p.}\ \{b_1,b_2,\dots\}\iff \frac{a_1}{b_1}=\frac{a_2}{b_2}=\dots=k`, d: 'Direct proporționale: dacă una crește de câteva ori, și cealaltă crește de același număr de ori.' },
          { f: t`\{a_1,a_2,\dots\}\ \text{i.p.}\ \{b_1,b_2,\dots\}\iff a_1b_1=a_2b_2=\dots=k`, d: 'Invers proporționale: dacă una crește de câteva ori, cealaltă scade de același număr de ori.' },
          { f: t`\begin{array}{l}3\text{ kg}\ \dots\ 4\text{ pâini}\\ 15\text{ kg}\ \dots\ x\end{array}\ \ \Rightarrow\ x=\frac{15\cdot 4}{3}=20`, d: 'Regula de trei simplă, mărimi d.p.' },
          { f: t`\begin{array}{l}3\text{ robinete}\ \dots\ 12\text{ h}\\ 4\text{ robinete}\ \dots\ x\end{array}\ \ \Rightarrow\ x=\frac{3\cdot 12}{4}=9\text{ h}`, d: 'Regula de trei simplă, mărimi i.p.' },
          { f: t`x=\frac{1500\cdot 15\cdot 6\cdot 12}{10\cdot 8\cdot 15}=1350\text{ ha}`, d: 'Regula de trei compusă: 10 țărani lucrează 1500 ha în 15 zile, câte 8 h/zi. Câte ha lucrează 15 țărani în 12 zile, câte 6 h/zi? Ha sunt d.p. cu numărul de țărani, de zile și de ore.' },
        ],
      },
      {
        title: 'Calcul algebric',
        items: [
          { f: t`3x^2+5x^2=8x^2`, d: 'Se adună/scad doar termenii asemenea (aceeași parte literală): se adună coeficienții.' },
          { f: t`a(b+c)=ab+ac`, d: 'Înmulțirea unui monom cu o sumă.' },
          { f: t`(a+b)(c+d)=ac+ad+bc+bd`, d: 'Produsul a două sume: fiecare termen cu fiecare termen.' },
          { f: t`(a+b)(a-b)=a^2-b^2`, d: 'Formule de calcul prescurtat.' },
          { f: t`(a+b)^2=a^2+2ab+b^2`, d: '' },
          { f: t`(a-b)^2=a^2-2ab+b^2`, d: '' },
          { f: t`(a+b+c)^2=a^2+b^2+c^2+2ab+2ac+2bc`, d: '' },
          { f: t`(a+b)^3=a^3+3a^2b+3ab^2+b^3`, d: '' },
          { f: t`(a-b)^3=a^3-3a^2b+3ab^2-b^3`, d: '' },
          { f: t`a^3-b^3=(a-b)(a^2+ab+b^2)`, d: '' },
          { f: t`a^3+b^3=(a+b)(a^2-ab+b^2)`, d: '' },
        ],
      },
      {
        title: 'Descompunerea în factori',
        items: [
          { f: t`ab+ac=a(b+c)`, d: '1. Factor comun. Ex.: $12a^3b^2+18a^2b^3=6a^2b^2(2a+3b)$.' },
          { f: t`ax+ay+bx+by=(x+y)(a+b)`, d: '2. Gruparea termenilor.' },
          { f: t`a^2+2ab+b^2=(a+b)^2`, d: '3. Pătrat perfect. Ex.: $9a^2+6a+1=(3a+1)^2$.' },
          { f: t`a^2-2ab+b^2=(a-b)^2`, d: '4.' },
          { f: t`a^2-b^2=(a-b)(a+b)`, d: '5. Diferența de pătrate. Ex.: $16a^2-9b^2=(4a-3b)(4a+3b)$.' },
          { f: t`9a^2-12ab+4b^2-25=(3a-2b)^2-5^2=(3a-2b-5)(3a-2b+5)`, d: '6. Combinarea metodelor.' },
          { f: t`x^2+(m+n)x+mn=(x+m)(x+n)`, d: 'Trinomul de gradul II: căutăm două numere cu suma $m+n$ și produsul $mn$. Ex.: $x^2+5x+6=(x+2)(x+3)$.' },
        ],
      },
      {
        title: 'Inegalități remarcabile',
        items: [
          { f: t`a^2+b^2\ge 2ab`, d: 'Provine din $(a-b)^2\\ge 0$.' },
          { f: t`a+b\ge 2\sqrt{ab}\quad (a,b\ge 0)`, d: '' },
          { f: t`a+\frac{1}{a}\ge 2\quad (a>0)`, d: '' },
          { f: t`a^2+b^2+c^2\ge ab+ac+bc`, d: '' },
        ],
      },
    ],
    examples: [
      {
        title: 'Raționalizare',
        problem: t`Raționalizează $\frac{4}{\sqrt{5}-1}$.`,
        steps: [t`Amplificăm cu conjugata $\sqrt{5}+1$: $\frac{4(\sqrt{5}+1)}{(\sqrt{5})^2-1^2}$.`, t`$\frac{4(\sqrt{5}+1)}{4}=\sqrt{5}+1$.`],
        answer: t`$\sqrt{5}+1$`,
      },
      {
        title: 'Regula de trei, mărimi i.p.',
        problem: t`6 muncitori termină o lucrare în 10 zile. În câte zile o termină 4 muncitori?`,
        steps: [t`Mai puțini muncitori ⇒ mai multe zile: mărimi invers proporționale.`, t`$6\cdot 10=4\cdot x \Rightarrow x=\frac{60}{4}=15$.`],
        answer: t`$15$ zile`,
      },
      {
        title: 'Media ponderată',
        problem: t`5 elevi au nota 8, 3 elevi au nota 10 și 2 elevi au nota 6. Află media clasei.`,
        steps: [t`$m_p=\frac{5\cdot 8+3\cdot 10+2\cdot 6}{5+3+2}$.`, t`$=\frac{40+30+12}{10}=\frac{82}{10}=8{,}2$.`],
        answer: t`$8{,}2$`,
      },
    ],
  },

  {
    id: 'f-ecuatii',
    domain: 'Algebră',
    nr: 'VI',
    title: 'Ecuații',
    related: ['ecuatii'],
    sections: [
      {
        title: 'Ecuația de gradul I cu o necunoscută',
        items: [
          { f: t`ax+b=0,\ a\neq 0 \Rightarrow x=-\frac{b}{a}`, d: 'Termenii cu $x$ trec într-un membru, numerele în celălalt (cu semn schimbat), apoi împărțim la coeficientul lui $x$.' },
          { f: t`0\cdot x=b`, d: 'Dacă $b\\neq 0$, ecuația nu are soluții; dacă $b=0$, orice număr este soluție.' },
        ],
      },
      {
        title: 'Ecuația de gradul al doilea cu o necunoscută',
        items: [
          { f: t`ax^2+bx+c=0,\ a\neq 0,\qquad \Delta=b^2-4ac`, d: '$\\Delta$ = discriminantul.' },
          { f: t`\Delta<0 \Rightarrow S=\varnothing`, d: 'Ecuația nu are soluții reale.' },
          { f: t`\Delta=0 \Rightarrow x_1=x_2=-\frac{b}{2a}`, d: 'O soluție dublă.' },
          { f: t`\Delta>0 \Rightarrow x_{1,2}=\frac{-b\pm\sqrt{\Delta}}{2a}`, d: 'Două soluții reale distincte.' },
          { f: t`x^2=a\ (a\ge 0)\Rightarrow x=\pm\sqrt{a}`, d: 'Caz particular ($b=0$).' },
          { f: t`x(ax+b)=0 \Rightarrow x=0 \text{ sau } x=-\frac{b}{a}`, d: 'Caz particular ($c=0$): produsul e zero dacă un factor e zero.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Formula lui Δ',
        problem: t`Rezolvă $x^2-3x+2=0$.`,
        steps: [t`$a=1,\ b=-3,\ c=2$; $\Delta=9-8=1$.`, t`$x_{1,2}=\frac{3\pm 1}{2}$, deci $x_1=1$, $x_2=2$.`],
        answer: t`$S=\{1,2\}$`,
      },
      {
        title: 'Ecuație de gradul I',
        problem: t`Rezolvă $3(x-2)=x+4$.`,
        steps: [t`$3x-6=x+4$.`, t`$3x-x=4+6 \Rightarrow 2x=10$.`],
        answer: t`$x=5$`,
      },
    ],
  },

  {
    id: 'f-inecuatii',
    domain: 'Algebră',
    nr: 'VII',
    title: 'Inecuații de gradul întâi cu o necunoscută',
    related: ['ecuatii', 'reale'],
    sections: [
      {
        title: 'Rezolvarea inecuațiilor',
        items: [
          { f: t`ax+b>0,\ \ ax+b\ge 0,\ \ ax+b<0,\ \ ax+b\le 0`, d: 'Forme ale inecuației de gradul I. Soluția se scrie ca interval.' },
          { f: t`a>0:\quad ax+b\ge 0 \iff x\ge -\frac{b}{a} \Rightarrow x\in\left[-\frac{b}{a},\infty\right)`, d: 'Împărțind la un număr pozitiv, sensul inegalității se păstrează.' },
          { f: t`a<0:\quad ax+b\ge 0 \iff x\le -\frac{b}{a} \Rightarrow x\in\left(-\infty,-\frac{b}{a}\right]`, d: 'Împărțind la un număr negativ, sensul inegalității SE SCHIMBĂ.' },
          { f: t`a>0:\ ax+b\le 0 \iff x\in\left(-\infty,-\frac{b}{a}\right];\qquad a<0:\ ax+b\le 0 \iff x\in\left[-\frac{b}{a},\infty\right)`, d: '' },
        ],
      },
    ],
    examples: [
      {
        title: 'Sensul inegalității',
        problem: t`Rezolvă în $\mathbb{R}$: $5-2x\ge 1$.`,
        steps: [t`$-2x\ge 1-5 \Rightarrow -2x\ge -4$.`, t`Împărțim la $-2$ (negativ) și schimbăm sensul: $x\le 2$.`],
        answer: t`$x\in(-\infty,2]$`,
      },
    ],
  },

  {
    id: 'f-sisteme',
    domain: 'Algebră',
    nr: 'VIII',
    title: 'Ecuații și sisteme de ecuații de gradul întâi cu două necunoscute',
    related: ['ecuatii', 'functii'],
    sections: [
      {
        title: 'Ecuația de gradul I cu două necunoscute',
        items: [
          { f: t`ax+by+c=0\quad (a\neq 0 \text{ sau } b\neq 0)`, d: 'Are o infinitate de soluții (perechi $(x,y)$); reprezentate în plan, ele formează o dreaptă.' },
        ],
      },
      {
        title: 'Sisteme de două ecuații',
        items: [
          { f: t`\begin{cases}ax+by=c\\ a'x+b'y=c'\end{cases}`, d: 'Soluția este perechea $(x_0,y_0)$ care verifică ambele ecuații.' },
          { f: t`x_0=\frac{cb'-c'b}{ab'-a'b},\qquad y_0=\frac{ac'-a'c}{ab'-a'b}`, d: 'Formula soluției (când $ab\'-a\'b\\neq 0$).' },
          { f: t`\begin{cases}3x+2y=7\ \ |\cdot 3\\ 2x+3y=8\ \ |\cdot(-2)\end{cases}\Rightarrow 5x=5 \Rightarrow (1,2)`, d: 'Metoda reducerii: înmulțim ecuațiile astfel încât, adunându-le, o necunoscută să dispară.' },
          { f: t`\begin{cases}x-3y=1\\ 2x+y=9\end{cases}\Rightarrow x=1+3y \Rightarrow 2(1+3y)+y=9 \Rightarrow (4,1)`, d: 'Metoda substituției: scoatem o necunoscută dintr-o ecuație și o înlocuim în cealaltă.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Metoda reducerii',
        problem: t`Rezolvă $\begin{cases}x+y=10\\ x-y=4\end{cases}$`,
        steps: [t`Adunăm ecuațiile: $2x=14 \Rightarrow x=7$.`, t`Înlocuim: $7+y=10 \Rightarrow y=3$.`],
        answer: t`$(7,3)$`,
      },
    ],
  },

  {
    id: 'f-probleme',
    domain: 'Algebră',
    nr: 'IX',
    title: 'Rezolvarea problemelor cu ajutorul ecuațiilor',
    related: ['ecuatii'],
    sections: [
      {
        title: 'Etapele rezolvării',
        items: [
          { f: '', d: '1. Stabilirea necunoscutei (necunoscutelor): notăm cu $x$ (și $y$) mărimea cerută.' },
          { f: '', d: '2. Scrierea ecuației (sistemului) folosind datele problemei.' },
          { f: '', d: '3. Rezolvarea ecuației (sistemului).' },
          { f: '', d: '4. Verificarea soluției în enunț și formularea răspunsului.' },
          { f: t`\begin{cases}x+y=7\\ 3x-2y=6\end{cases}\Rightarrow x=4,\ y=3`, d: 'Ex.: suma a două numere este 7, iar triplul primului minus dublul celui de-al doilea este 6.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Problemă cu o ecuație',
        problem: t`Un tată are 40 de ani, iar fiul 10. Peste câți ani vârsta tatălui va fi dublul vârstei fiului?`,
        steps: [t`Notăm cu $x$ numărul de ani: $40+x=2(10+x)$.`, t`$40+x=20+2x \Rightarrow x=20$.`, t`Verificare: $60=2\cdot 30$ ✓.`],
        answer: t`peste $20$ de ani`,
      },
    ],
  },

  {
    id: 'f-functii',
    domain: 'Algebră',
    nr: 'X',
    title: 'Funcții',
    related: ['functii'],
    sections: [
      {
        title: 'Noțiuni generale',
        items: [
          { f: t`f:A\to B`, d: 'Funcția asociază FIECĂRUI element din $A$ (domeniul) UN SINGUR element din $B$ (codomeniul).' },
          { f: t`G_f=\{(x,f(x))\mid x\in A\}`, d: 'Graficul funcției.' },
          { f: t`M(a,b)\in G_f \iff f(a)=b`, d: 'Un punct aparține graficului dacă coordonatele lui verifică legea funcției.' },
        ],
      },
      {
        title: 'Funcția liniară',
        items: [
          { f: t`f:\mathbb{R}\to\mathbb{R},\quad f(x)=ax+b`, d: 'Graficul este o dreaptă.' },
          { f: t`a>0 \Rightarrow f \text{ crescătoare};\qquad a<0 \Rightarrow f \text{ descrescătoare}`, d: 'Monotonia; pentru $a=0$ funcția este constantă.' },
          { f: t`\begin{array}{c|ccc}x & -\infty & -\frac{b}{a} & +\infty\\\hline f(x) & \text{semn contrar lui } a & 0 & \text{semnul lui } a\end{array}`, d: 'Semnul funcției liniare.' },
          { f: t`G_f\cap Ox:\ f(x)=0 \Rightarrow A\left(-\frac{b}{a},0\right)`, d: 'Intersecția cu axa $Ox$: $y=0$.' },
          { f: t`G_f\cap Oy:\ x=0 \Rightarrow B(0,b)`, d: 'Intersecția cu axa $Oy$: $x=0$.' },
          { f: t`D=\mathbb{R}\ \to\ \text{dreaptă}`, d: 'Graficul depinde de domeniu: pe $\\mathbb{R}$ este o dreaptă (determinată de 2 puncte).' },
          { f: t`D=(-\infty,m]\ \to\ \text{semidreaptă};\quad f(x)=2x+1,\ x\le 2:\ \text{capăt } (2,5)`, d: 'Pe un interval nemărginit: semidreaptă.' },
          { f: t`D=[m,n]\ \to\ \text{segment};\quad f(x)=x+1,\ x\in[-2,3]:\ (-2,-1)\text{ și }(3,4)`, d: 'Pe un interval mărginit: segment.' },
          { f: t`D=\{-1,0,1,2\},\ f(x)=x+2\ \to\ (-1,1),(0,2),(1,3),(2,4)`, d: 'Pe o mulțime finită: puncte izolate.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Intersecții cu axele',
        problem: t`Fie $f(x)=2x-6$. Află punctele de intersecție ale graficului cu axele.`,
        steps: [t`Cu $Ox$: $2x-6=0 \Rightarrow x=3$, deci $A(3,0)$.`, t`Cu $Oy$: $f(0)=-6$, deci $B(0,-6)$.`],
        answer: t`$A(3,0)$, $B(0,-6)$`,
      },
    ],
  },

  // ══════════════════════════════ GEOMETRIE ══════════════════════════════
  {
    id: 'f-unghiul',
    domain: 'Geometrie',
    nr: 'I',
    title: 'Unghiul',
    related: ['drepte-unghiuri'],
    sections: [
      {
        title: 'Noțiuni generale',
        items: [
          { f: t`1^\circ=60',\qquad 1'=60''`, d: 'Gradul, minutul, secunda.' },
          { f: t`\widehat{AOB}\equiv\widehat{COD}\iff m(\widehat{AOB})=m(\widehat{COD})`, d: 'Unghiuri congruente: au aceeași măsură.' },
          { f: t`m(\widehat{AOM})=m(\widehat{MOB})=\frac{m(\widehat{AOB})}{2}`, d: 'Bisectoarea împarte unghiul în două unghiuri congruente.' },
        ],
      },
      {
        title: 'Clasificarea unghiurilor',
        items: [
          { f: t`0^\circ\ (\text{nul}),\quad 180^\circ\ (\text{alungit})`, d: '' },
          { f: t`<90^\circ\ \text{ascuțit},\quad =90^\circ\ \text{drept},\quad >90^\circ\ \text{obtuz}`, d: '' },
          { f: t`\hat{A}+\hat{B}=90^\circ`, d: 'Unghiuri complementare.' },
          { f: t`\hat{A}+\hat{B}=180^\circ`, d: 'Unghiuri suplementare.' },
          { f: '', d: 'Unghiuri adiacente: au vârful comun, o latură comună, iar celelalte laturi în semiplane opuse.' },
          { f: t`\widehat{AOB}\equiv\widehat{COD}`, d: 'Unghiurile opuse la vârf sunt congruente.' },
          { f: t`\hat{1}+\hat{2}+\dots+\hat{n}=360^\circ`, d: 'Unghiurile în jurul unui punct au suma $360^\\circ$; unghiurile adiacente formate pe o dreaptă au suma $180^\\circ$.' },
        ],
      },
      {
        title: 'Unghiuri formate de două drepte cu o secantă',
        items: [
          { f: '', d: 'Perechi: alterne interne, alterne externe, interne de aceeași parte a secantei, externe de aceeași parte a secantei, corespondente.' },
          { f: t`a\parallel b \iff \text{alterne interne (externe) congruente}`, d: 'T1: două drepte sunt paralele dacă și numai dacă formează cu o secantă unghiuri alterne interne (alterne externe sau corespondente) congruente.' },
          { f: t`a\parallel b \iff \hat{1}+\hat{2}=180^\circ`, d: 'T2: … dacă și numai dacă unghiurile interne (externe) de aceeași parte a secantei sunt suplementare.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Complement și suplement',
        problem: t`Un unghi are $35^\circ$. Află complementul și suplementul său.`,
        steps: [t`Complementul: $90^\circ-35^\circ=55^\circ$.`, t`Suplementul: $180^\circ-35^\circ=145^\circ$.`],
        answer: t`$55^\circ$ și $145^\circ$`,
      },
    ],
  },

  {
    id: 'f-triunghiul',
    domain: 'Geometrie',
    nr: 'II',
    title: 'Triunghiul',
    related: ['triunghiul', 'dreptunghic'],
    sections: [
      {
        title: 'Noțiuni generale, construcție, clasificare',
        items: [
          { f: t`P_{\triangle ABC}=AB+BC+CA`, d: 'Elementele: vârfuri, laturi, unghiuri. Construcția: LUL, ULU, LLL.' },
          { f: '', d: 'După unghiuri: ascuțitunghic (toate ascuțite), dreptunghic (un unghi drept), obtuzunghic (un unghi obtuz).' },
          { f: '', d: 'După laturi: oarecare (scalen), isoscel (două laturi congruente), echilateral (toate laturile congruente).' },
        ],
      },
      {
        title: 'Construcția triunghiurilor',
        items: [
          { f: t`\text{L.U.L.}`, d: 'Se dau două laturi și unghiul dintre ele: construim unghiul cu raportorul, pe laturile lui măsurăm cele două lungimi, apoi unim capetele.' },
          { f: t`\text{U.L.U.}`, d: 'Se dau două unghiuri și latura dintre ele: construim segmentul, în capetele lui construim cele două unghiuri, de aceeași parte; intersecția laturilor este al treilea vârf.' },
          { f: t`\text{L.L.L.}`, d: 'Se dau cele trei laturi: construim o latură, din capetele ei trasăm arce de cerc cu razele egale cu celelalte două laturi; intersecția arcelor este al treilea vârf (este nevoie de $a<b+c$).' },
          { f: t`\hat A\equiv\hat A',\ \hat B\equiv\hat B',\ \hat C\equiv\hat C'`, d: 'În triunghiuri congruente / asemenea: laturile care se opun unghiurilor congruente se numesc laturi omoloage (corespondente); scriem vârfurile în aceeași ordine.' },
        ],
      },
      {
        title: 'Linii importante în triunghi',
        items: [
          { f: t`AD\perp BC,\quad AD\cap BE\cap CF=\{H\}`, d: 'Înălțimile se intersectează în ortocentrul $H$.' },
          { f: t`\text{bisectoarele} \cap = \{I\}`, d: 'Bisectoarele se intersectează în $I$, centrul cercului înscris (egal depărtat de laturi).' },
          { f: t`AG=\frac{2}{3}AA',\qquad GA'=\frac{1}{3}AA'`, d: 'Medianele se intersectează în centrul de greutate $G$, situat la 2/3 de vârf și 1/3 de bază.' },
          { f: t`\text{mediatoarele} \cap = \{O\},\quad OA=OB=OC`, d: 'Mediatoarele se intersectează în $O$, centrul cercului circumscris: în interior (triunghi ascuțitunghic), la mijlocul ipotenuzei (dreptunghic), în exterior (obtuzunghic).' },
        ],
      },
      {
        title: 'Proprietăți ale triunghiurilor',
        items: [
          { f: t`AB=AC \iff \hat{B}\equiv\hat{C}`, d: 'Triunghiul isoscel: unghiurile de la bază sunt congruente (și reciproc).' },
          { f: '', d: 'În triunghiul isoscel, mediana, înălțimea, bisectoarea din vârf și mediatoarea bazei coincid (și reciproc).' },
          { f: t`\hat{A}=\hat{B}=\hat{C}=60^\circ`, d: 'Triunghiul echilateral; toate liniile importante din același vârf coincid, $H=I=G=O$.' },
          { f: t`m(\hat{A})=90^\circ \iff AM=\frac{BC}{2}`, d: 'Mediana corespunzătoare ipotenuzei este jumătate din ipotenuză (și reciproc).' },
          { f: t`m(\hat{C})=30^\circ \Rightarrow AB=\frac{BC}{2}`, d: 'Teorema unghiului de $30^\\circ$: cateta opusă unghiului de $30^\\circ$ este jumătate din ipotenuză (și reciproc).' },
        ],
      },
      {
        title: 'Congruența și asemănarea triunghiurilor',
        items: [
          { f: t`\triangle ABC\equiv\triangle A'B'C'`, d: 'Cazuri de congruență: LUL, ULU, LLL; pentru triunghiuri dreptunghice: CC, CU, IC, IU.' },
          { f: t`\triangle ABC\sim\triangle A'B'C' \iff \frac{AB}{A'B'}=\frac{BC}{B'C'}=\frac{AC}{A'C'}=k`, d: 'Triunghiuri asemenea: unghiuri congruente și laturi proporționale. Cazuri: LUL, UU, LLL.' },
          { f: t`MN\parallel BC \Rightarrow \triangle AMN\sim\triangle ABC`, d: 'Teorema fundamentală a asemănării.' },
          { f: t`\frac{h}{h'}=\frac{b}{b'}=\frac{m}{m'}=\frac{P}{P'}=k,\qquad \frac{\mathcal{A}}{\mathcal{A}'}=k^2`, d: 'Raportul înălțimilor, bisectoarelor, medianelor, perimetrelor este $k$; raportul ariilor este $k^2$.' },
        ],
      },
      {
        title: 'Teoreme în triunghiul oarecare',
        items: [
          { f: t`m(\hat{A})+m(\hat{B})+m(\hat{C})=180^\circ`, d: 'T1. Suma unghiurilor unui triunghi.' },
          { f: t`m(\widehat{ACD})=m(\hat{A})+m(\hat{B})`, d: 'T2. Unghiul exterior este egal cu suma unghiurilor interioare neadiacente.' },
          { f: t`BC>AC \iff \hat{A}>\hat{B}`, d: 'T3–T4. Laturii mai mari i se opune unghiul mai mare (și reciproc).' },
          { f: t`|b-c|<a<b+c`, d: 'T5. Inegalitatea triunghiului.' },
          { f: t`MN\parallel BC \Rightarrow \frac{AM}{MB}=\frac{AN}{NC}`, d: 'T6. Teorema lui Thales (și $\\frac{AM}{AB}=\\frac{AN}{AC}$).' },
          { f: t`\frac{AM}{MB}=\frac{AN}{NC} \Rightarrow MN\parallel BC`, d: 'T7. Reciproca teoremei lui Thales.' },
          { f: t`AD \text{ bisectoare} \Rightarrow \frac{BD}{DC}=\frac{AB}{AC}`, d: 'T8. Teorema bisectoarei.' },
          { f: t`AA'\cdot BC=BB'\cdot AC=CC'\cdot AB=2\mathcal{A}`, d: 'T9. Produsul dintre o înălțime și latura corespunzătoare este dublul ariei.' },
        ],
      },
      {
        title: 'Teoreme în triunghiul dreptunghic',
        items: [
          { f: t`BC^2=AB^2+AC^2`, d: 'Teorema lui Pitagora ($\\hat{A}=90^\\circ$): pătratul ipotenuzei = suma pătratelor catetelor. Reciproca: dacă relația are loc, triunghiul este dreptunghic în $A$.' },
          { f: t`AD^2=BD\cdot DC`, d: 'Teorema înălțimii ($AD\\perp BC$) și reciproca ei.' },
          { f: t`AB^2=BC\cdot BD,\qquad AC^2=BC\cdot CD`, d: 'Teorema catetei și reciproca ei.' },
          { f: t`AD=\frac{AB\cdot AC}{BC}`, d: 'Înălțimea din unghiul drept = produsul catetelor / ipotenuză.' },
        ],
      },
      {
        title: 'Elemente de trigonometrie',
        items: [
          { f: t`\sin B=\frac{AC}{BC},\quad \cos B=\frac{AB}{BC},\quad \operatorname{tg} B=\frac{AC}{AB},\quad \operatorname{ctg} B=\frac{AB}{AC}`, d: 'sin = cateta opusă / ipotenuză; cos = cateta alăturată / ipotenuză; tg = opusă / alăturată; ctg = alăturată / opusă.' },
          { f: t`\sin^2x+\cos^2x=1`, d: '' },
          { f: t`\sin x=\cos(90^\circ-x),\qquad \operatorname{tg}x=\operatorname{ctg}(90^\circ-x)`, d: 'Pentru unghiuri complementare.' },
          { f: t`\operatorname{tg}x=\frac{\sin x}{\cos x},\qquad \operatorname{ctg}x=\frac{\cos x}{\sin x}=\frac{1}{\operatorname{tg}x}`, d: '' },
          { f: t`\begin{array}{c|ccccc} & 0^\circ & 30^\circ & 45^\circ & 60^\circ & 90^\circ\\\hline \sin & 0 & \frac12 & \frac{\sqrt2}{2} & \frac{\sqrt3}{2} & 1\\ \cos & 1 & \frac{\sqrt3}{2} & \frac{\sqrt2}{2} & \frac12 & 0\\ \operatorname{tg} & 0 & \frac{\sqrt3}{3} & 1 & \sqrt3 & -\\ \operatorname{ctg} & - & \sqrt3 & 1 & \frac{\sqrt3}{3} & 0\end{array}`, d: 'Valori particulare ($\\operatorname{tg}90^\\circ$ și $\\operatorname{ctg}0^\\circ$ nu există).' },
        ],
      },
      {
        title: 'Formule pentru aria triunghiului',
        items: [
          { f: t`\mathcal{A}=\frac{b\cdot h}{2}`, d: 'Baza ori înălțimea pe 2.' },
          { f: t`\mathcal{A}=\frac{AB\cdot AC\cdot\sin A}{2}`, d: 'Cu două laturi și unghiul dintre ele; pentru unghi obtuz, $\\sin A=\\sin(180^\\circ-A)$.' },
          { f: t`\mathcal{A}=\sqrt{p(p-a)(p-b)(p-c)},\quad p=\frac{a+b+c}{2}`, d: 'Formula lui Heron ($p$ = semiperimetrul).' },
          { f: t`\mathcal{A}=\frac{a\cdot b\cdot c}{4R},\qquad \mathcal{A}=p\cdot r`, d: '$R$ = raza cercului circumscris, $r$ = raza cercului înscris.' },
          { f: t`\mathcal{A}=\frac{c_1\cdot c_2}{2}=\frac{ip\cdot h}{2}`, d: 'Triunghiul dreptunghic.' },
          { f: t`\mathcal{A}=\frac{l^2\sqrt3}{4},\qquad h=\frac{l\sqrt3}{2}`, d: 'Triunghiul echilateral.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Teorema înălțimii',
        problem: t`În $\triangle ABC$, $\hat{A}=90^\circ$, $AD\perp BC$, $BD=4$ cm, $DC=9$ cm. Află $AD$.`,
        steps: [t`$AD^2=BD\cdot DC=4\cdot 9=36$.`, t`$AD=6$ cm.`],
        answer: t`$6$ cm`,
      },
      {
        title: 'Formula lui Heron',
        problem: t`Află aria triunghiului cu laturile $13$, $14$, $15$.`,
        steps: [t`$p=\frac{13+14+15}{2}=21$.`, t`$\mathcal{A}=\sqrt{21\cdot 8\cdot 7\cdot 6}=\sqrt{7056}=84$.`],
        answer: t`$84$`,
      },
      {
        title: 'Teorema bisectoarei',
        problem: t`În $\triangle ABC$, $AB=6$, $AC=9$, $BC=10$, $AD$ bisectoare. Află $BD$.`,
        steps: [t`$\frac{BD}{DC}=\frac{6}{9}=\frac{2}{3}$, deci $BD=\frac{2}{5}\cdot BC$.`, t`$BD=\frac{2}{5}\cdot 10=4$.`],
        answer: t`$BD=4$`,
      },
    ],
  },

  {
    id: 'f-patrulatere',
    domain: 'Geometrie',
    nr: 'III',
    title: 'Patrulatere',
    related: ['patrulatere'],
    sections: [
      {
        title: 'Noțiuni generale',
        items: [
          { f: t`\hat{A}+\hat{B}+\hat{C}+\hat{D}=360^\circ`, d: 'Suma unghiurilor unui patrulater convex.' },
        ],
      },
      {
        title: 'Paralelogramul și paralelogramele particulare',
        items: [
          { f: t`AB\parallel CD,\ AD\parallel BC`, d: 'Paralelogramul: laturile opuse paralele două câte două. Proprietăți (și criterii): laturile opuse congruente; unghiurile opuse congruente, cele alăturate suplementare; diagonalele se înjumătățesc; două laturi opuse paralele și congruente.' },
          { f: t`AC=BD`, d: 'Dreptunghiul: paralelogram cu un unghi drept; diagonalele sunt congruente.' },
          { f: t`AC\perp BD`, d: 'Rombul: paralelogram cu două laturi alăturate congruente; diagonalele sunt perpendiculare, sunt bisectoare ale unghiurilor și axe de simetrie.' },
          { f: '', d: 'Pătratul: dreptunghi și romb în același timp (are toate proprietățile lor).' },
        ],
      },
      {
        title: 'Trapezul',
        items: [
          { f: t`AB\parallel CD,\ AD\nparallel BC`, d: 'Trapezul: două laturi paralele (bazele) și două neparalele.' },
          { f: t`AD=BC \iff AC=BD \iff \hat{A}\equiv\hat{B}`, d: 'Trapezul isoscel: laturi neparalele congruente, diagonale congruente, unghiurile de la bază congruente.' },
          { f: '', d: 'Trapezul dreptunghic: o latură neparalelă este perpendiculară pe baze.' },
        ],
      },
      {
        title: 'Perimetrul și aria patrulaterelor',
        items: [
          { f: t`P=2(L+l),\qquad \mathcal{A}=L\cdot h_L=l\cdot h_l=L\cdot l\cdot\sin\alpha=\frac{d_1d_2\sin u}{2}`, d: 'Paralelogramul ($u$ = unghiul diagonalelor).' },
          { f: t`P=2(L+l),\qquad \mathcal{A}=L\cdot l=\frac{d^2\sin u}{2},\qquad d=\sqrt{L^2+l^2}`, d: 'Dreptunghiul.' },
          { f: t`P=4l,\qquad \mathcal{A}=l\cdot h=l^2\sin\alpha=\frac{d_1\cdot d_2}{2}`, d: 'Rombul.' },
          { f: t`P=4l,\qquad \mathcal{A}=l^2=\frac{d^2}{2},\qquad d=l\sqrt2`, d: 'Pătratul.' },
          { f: t`P=B+b+l_1+l_2,\qquad \mathcal{A}=\frac{(B+b)\cdot h}{2}`, d: 'Trapezul.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Aria rombului',
        problem: t`Diagonalele unui romb au $10$ cm și $24$ cm. Află aria și latura.`,
        steps: [t`$\mathcal{A}=\frac{10\cdot 24}{2}=120\ \text{cm}^2$.`, t`Diagonalele se înjumătățesc și sunt perpendiculare: $l=\sqrt{5^2+12^2}=13$ cm.`],
        answer: t`$120\ \text{cm}^2$, $l=13$ cm`,
      },
    ],
  },

  {
    id: 'f-linia-mijlocie',
    domain: 'Geometrie',
    nr: 'IV',
    title: 'Linia mijlocie în triunghi și trapez',
    related: ['triunghiul', 'patrulatere'],
    sections: [
      {
        title: 'Linia mijlocie',
        items: [
          { f: t`MN\parallel BC,\qquad MN=\frac{BC}{2}`, d: 'În triunghi: segmentul care unește mijloacele a două laturi este paralel cu a treia latură și are jumătate din lungimea ei.' },
          { f: t`MN\parallel AB\parallel CD,\qquad MN=\frac{AB+CD}{2}`, d: 'În trapez: unește mijloacele laturilor neparalele; este semisuma bazelor.' },
          { f: t`PQ=\frac{B-b}{2}`, d: 'Segmentul determinat de diagonale pe linia mijlocie a trapezului este semidiferența bazelor.' },
          { f: '', d: 'Consecință: paralela dusă prin mijlocul unei laturi la o altă latură trece prin mijlocul celei de-a treia laturi.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Linia mijlocie în trapez',
        problem: t`Un trapez are bazele de $14$ cm și $6$ cm. Află linia mijlocie.`,
        steps: [t`$MN=\frac{B+b}{2}=\frac{14+6}{2}$.`],
        answer: t`$10$ cm`,
      },
    ],
  },

  {
    id: 'f-cercul',
    domain: 'Geometrie',
    nr: 'V',
    title: 'Cercul',
    related: ['cercul'],
    sections: [
      {
        title: 'Noțiuni generale',
        items: [
          { f: t`\mathcal{C}(O,r)=\{M\mid OM=r\}`, d: 'Cercul = mulțimea punctelor din plan aflate la aceeași distanță ($r$) de un punct fix ($O$). Locul geometric al punctelor egal depărtate de un punct fix.' },
          { f: t`AB=2r`, d: 'Coarda unește două puncte ale cercului; diametrul este coarda care trece prin centru (cea mai mare coardă). Arcul este porțiunea de cerc dintre două puncte; semicercul este determinat de un diametru.' },
          { f: t`\text{Int}\,\mathcal{C}(O,r)=\{P\mid OP<r\},\qquad \text{Ext}\,\mathcal{C}(O,r)=\{N\mid ON>r\}`, d: 'Interiorul și exteriorul cercului. Discul = cercul reunit cu interiorul său.' },
        ],
      },
      {
        title: 'Pozițiile unei drepte față de un cerc',
        items: [
          { f: t`d=OM,\ OM\perp a`, d: 'Distanța de la centru la dreaptă = lungimea perpendicularei din centru pe dreaptă.' },
          { f: t`d>r \Rightarrow a\cap\mathcal{C}=\varnothing`, d: 'Dreapta este exterioară cercului.' },
          { f: t`d=r \Rightarrow a\cap\mathcal{C}=\{M\}`, d: 'Dreapta este tangentă cercului (tangenta este perpendiculară pe rază în punctul de tangență).' },
          { f: t`d<r \Rightarrow a\cap\mathcal{C}=\{A,B\}`, d: 'Dreapta este secantă.' },
        ],
      },
      {
        title: 'Pozițiile relative a două cercuri',
        items: [
          { f: t`O_1O_2>r_1+r_2`, d: 'Cercuri exterioare (nu au puncte comune).' },
          { f: t`O_1O_2=r_1+r_2`, d: 'Cercuri tangente exterioare (un punct comun $T$).' },
          { f: t`|r_1-r_2|<O_1O_2<r_1+r_2`, d: 'Cercuri secante (două puncte comune $A$, $B$; coarda comună $AB\\perp O_1O_2$).' },
          { f: t`O_1O_2=|r_1-r_2|`, d: 'Cercuri tangente interioare.' },
          { f: t`O_1O_2<|r_1-r_2|`, d: 'Cercuri interioare (unul în interiorul celuilalt).' },
          { f: t`O_1O_2=0`, d: 'Cercuri concentrice (același centru).' },
        ],
      },
      {
        title: 'Unghiuri construite relativ la cerc',
        items: [
          { f: t`m(\widehat{AOB})=m(\overset{\frown}{AB})`, d: 'Unghiul la centru: măsura sa = măsura arcului cuprins între laturi.' },
          { f: t`m(\widehat{AMB})=\frac{m(\overset{\frown}{AB})}{2}`, d: 'Unghiul înscris în cerc (vârful pe cerc, laturile coarde): jumătate din arcul cuprins între laturi. Unghiul înscris într-un semicerc este drept.' },
          { f: t`m(\widehat{AMB})=\frac{m(\overset{\frown}{AB})+m(\overset{\frown}{CD})}{2}`, d: 'Unghiul cu vârful în interiorul cercului: semisuma arcelor cuprinse între laturi și prelungirile lor.' },
          { f: t`m(\widehat{AMB})=\frac{m(\overset{\frown}{AB})-m(\overset{\frown}{CD})}{2}`, d: 'Unghiul cu vârful în exteriorul cercului: semidiferența arcelor cuprinse între laturi.' },
          { f: t`m(\widehat{ATS})=\frac{m(\overset{\frown}{AT})}{2}`, d: 'Unghiul cu vârful pe cerc format de o secantă și o tangentă: jumătate din arcul cuprins între laturi.' },
        ],
      },
      {
        title: 'Teoreme referitoare la arce și coarde',
        items: [
          { f: t`\overset{\frown}{AB}\equiv\overset{\frown}{CD}\iff [AB]\equiv[CD]`, d: 'T1. În același cerc (sau în cercuri congruente), arcelor congruente le corespund coarde congruente și reciproc.' },
          { f: t`MN\perp AB \Rightarrow [AP]\equiv[PB],\ \overset{\frown}{AM}\equiv\overset{\frown}{MB}`, d: 'T2. Diametrul perpendicular pe o coardă împarte coarda și arcele determinate de ea în părți congruente.' },
          { f: t`AB\parallel CD \Rightarrow \overset{\frown}{AC}\equiv\overset{\frown}{BD}`, d: 'T3. Arcele cuprinse între două coarde paralele sunt congruente.' },
          { f: t`d(O,AB)=d(O,CD)\iff [AB]\equiv[CD]`, d: 'T4. Coardele egal depărtate de centru sunt congruente și reciproc.' },
        ],
      },
      {
        title: 'Figuri înscrise în cerc',
        items: [
          { f: '', d: 'Orice triunghi se poate înscrie într-un cerc (cercul circumscris, cu centrul în intersecția mediatoarelor).' },
          { f: t`R=\frac{ip}{2}`, d: 'În triunghiul dreptunghic, centrul cercului circumscris este mijlocul ipotenuzei.' },
          { f: t`m(\hat{A})+m(\hat{C})=180^\circ \iff ABCD \text{ inscriptibil}`, d: 'Un patrulater convex este inscriptibil dacă și numai dacă două unghiuri opuse sunt suplementare (sau unghiurile dintre o diagonală și două laturi opuse sunt congruente: $\\widehat{DAC}\\equiv\\widehat{CBD}$). Dintre patrulaterele studiate, sunt inscriptibile doar pătratul, dreptunghiul și trapezul isoscel.' },
        ],
      },
      {
        title: 'Poligoane regulate',
        items: [
          { f: '', d: 'Poligon regulat = poligon convex cu toate laturile și toate unghiurile congruente. Orice poligon regulat se poate înscrie într-un cerc.' },
          { f: t`l_n=2R\sin\frac{180^\circ}{n},\qquad a_n=R\cos\frac{180^\circ}{n}`, d: 'Latura și apotema (perpendiculara din centru pe latură).' },
          { f: t`u=\frac{360^\circ}{n}`, d: 'Unghiul la centru corespunzător unei laturi.' },
          { f: t`P=n\cdot l_n,\qquad \mathcal{A}=n\cdot\frac{l_n\cdot a_n}{2}=n\cdot R^2\sin\frac{180^\circ}{n}\cos\frac{180^\circ}{n}`, d: 'Perimetrul și aria poligonului regulat.' },
          { f: t`l_3=R\sqrt3,\quad a_3=\frac{R}{2},\quad P_3=3R\sqrt3,\quad \mathcal{A}_3=\frac{3R^2\sqrt3}{4}`, d: 'Triunghiul echilateral înscris.' },
          { f: t`l_4=R\sqrt2,\quad a_4=\frac{R\sqrt2}{2},\quad P_4=4R\sqrt2,\quad \mathcal{A}_4=2R^2`, d: 'Pătratul înscris.' },
          { f: t`l_6=R,\quad a_6=\frac{R\sqrt3}{2},\quad P_6=6R,\quad \mathcal{A}_6=\frac{3R^2\sqrt3}{2}`, d: 'Hexagonul regulat înscris. Dreptunghiul și rombul NU sunt poligoane regulate.' },
        ],
      },
      {
        title: 'Lungimi și arii în cerc',
        items: [
          { f: t`L_{cerc}=2\pi R,\qquad \pi\approx 3{,}14`, d: 'Lungimea cercului.' },
          { f: t`L_{arc}=\frac{2\pi R\cdot n^\circ}{360^\circ}=\frac{\pi R n^\circ}{180^\circ}`, d: 'Lungimea arcului corespunzător unui unghi la centru de $n^\\circ$.' },
          { f: t`\mathcal{A}_{disc}=\pi R^2`, d: 'Aria discului.' },
          { f: t`\mathcal{A}_{sector}=\frac{\pi R^2\cdot n^\circ}{360^\circ}`, d: 'Aria sectorului de cerc cu unghiul la centru de $n^\\circ$.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Unghi înscris',
        problem: t`Un unghi înscris subîntinde un arc de $110^\circ$. Află măsura unghiului.`,
        steps: [t`$m(\widehat{AMB})=\frac{110^\circ}{2}$.`],
        answer: t`$55^\circ$`,
      },
      {
        title: 'Hexagon regulat',
        problem: t`Un hexagon regulat are latura de $4$ cm. Află raza cercului circumscris și aria.`,
        steps: [t`$l_6=R \Rightarrow R=4$ cm.`, t`$\mathcal{A}_6=\frac{3R^2\sqrt3}{2}=\frac{3\cdot 16\sqrt3}{2}=24\sqrt3\ \text{cm}^2$.`],
        answer: t`$R=4$ cm, $\mathcal{A}=24\sqrt3\ \text{cm}^2$`,
      },
      {
        title: 'Sector de cerc',
        problem: t`Află aria sectorului de cerc cu $R=6$ cm și unghiul la centru de $60^\circ$.`,
        steps: [t`$\mathcal{A}=\frac{\pi\cdot 36\cdot 60^\circ}{360^\circ}=\frac{36\pi}{6}$.`],
        answer: t`$6\pi\ \text{cm}^2$`,
      },
    ],
  },

  {
    id: 'f-drepte-spatiu',
    domain: 'Geometrie',
    nr: 'VI',
    title: 'Unghiul a două drepte în plan și spațiu',
    related: ['spatiu', 'drepte-unghiuri'],
    sections: [
      {
        title: 'În plan',
        items: [
          { f: t`d_1=d_2`, d: 'Drepte confundate: unghi nul.' },
          { f: t`d_1\parallel d_2`, d: 'Drepte paralele: nu formează unghi.' },
          { f: t`d_1\cap d_2=\{M\}`, d: 'Drepte concurente: formează 4 unghiuri, două câte două opuse la vârf; unghiul dreptelor este cel ascuțit (sau drept).' },
        ],
      },
      {
        title: 'În spațiu',
        items: [
          { f: '', d: 'Două drepte coplanare: se regăsesc cele trei situații din plan.' },
          { f: t`M\in d_1,\ d_2'\parallel d_2,\ M\in d_2' \Rightarrow m(\widehat{d_1,d_2})=m(\widehat{d_1,d_2'})`, d: 'Drepte necoplanare: printr-un punct al uneia ducem o paralelă la cealaltă; unghiul format este unghiul căutat.' },
          { f: t`m(\widehat{d_1,d_2})=90^\circ \Rightarrow d_1\perp d_2`, d: 'Drepte perpendiculare (pot fi și necoplanare).' },
          { f: '', d: 'Două unghiuri cu laturile respectiv paralele sunt congruente (dacă sunt ambele ascuțite sau ambele obtuze) sau suplementare (dacă unul este ascuțit și celălalt obtuz).' },
        ],
      },
    ],
    examples: [
      {
        title: 'Unghiul a două drepte necoplanare',
        problem: t`În cubul $ABCDA'B'C'D'$ află $m(\widehat{AB,\,B'C'})$.`,
        steps: [t`$B'C'\parallel BC$, deci unghiul este $m(\widehat{AB,BC})=m(\widehat{ABC})$.`, t`$ABCD$ este pătrat ⇒ $90^\circ$.`],
        answer: t`$90^\circ$`,
      },
    ],
  },

  {
    id: 'f-perpendicularitate',
    domain: 'Geometrie',
    nr: 'VII',
    title: 'Perpendicularitate în plan și spațiu',
    related: ['spatiu'],
    sections: [
      {
        title: 'Noțiuni și teoreme',
        items: [
          { f: t`a\perp d \iff m(\widehat{a,d})=90^\circ`, d: 'În plan: două drepte sunt perpendiculare dacă formează un unghi drept.' },
          { f: t`d_1,d_2\subset\alpha,\ d_1\cap d_2=\{M\},\ a\perp d_1,\ a\perp d_2 \Rightarrow a\perp\alpha`, d: 'O dreaptă este perpendiculară pe un plan dacă este perpendiculară pe două drepte concurente din acel plan.' },
          { f: t`a\perp\alpha \Rightarrow a\perp d,\ \forall d\subset\alpha`, d: 'Dacă o dreaptă este perpendiculară pe un plan, atunci este perpendiculară pe orice dreaptă din plan.' },
          { f: '', d: 'Dintr-un punct exterior unei drepte se poate duce o singură perpendiculară pe ea; dintr-un punct exterior unui plan se poate duce o singură perpendiculară pe plan.' },
        ],
      },
      {
        title: 'Proiecții de puncte, segmente și drepte',
        items: [
          { f: t`pr_d A=A'`, d: 'Proiecția unui punct pe o dreaptă (pe un plan) este piciorul perpendicularei duse din punct pe dreaptă (pe plan). Dacă punctul este pe dreaptă (în plan), proiecția este chiar punctul.' },
          { f: t`[AB]\subset\alpha \Rightarrow pr_\alpha[AB]=[AB]`, d: 'Segment conținut în plan.' },
          { f: t`[AB]\parallel\alpha \Rightarrow pr_\alpha[AB]=[A'B'],\ A'B'=AB`, d: 'Segment paralel cu planul: proiecția are aceeași lungime.' },
          { f: t`[AB]\perp\alpha \Rightarrow pr_\alpha[AB]=\{P\}`, d: 'Segment perpendicular pe plan: proiecția este un punct.' },
          { f: t`[AB]\not\perp\alpha,\ AB\cap\alpha=\{P\} \Rightarrow AB>A'B'`, d: 'Segment oblic: proiecția este mai scurtă.' },
          { f: t`m(\widehat{AB,\alpha})=m(\widehat{AB,A'B'})`, d: 'Unghiul unei drepte cu un plan = unghiul format de dreaptă cu proiecția ei pe plan.' },
        ],
      },
      {
        title: 'Unghi diedru; unghiul a două plane',
        items: [
          { f: '', d: 'Diedrul este figura formată din două semiplane cu aceeași dreaptă $d$ (muchia diedrului).' },
          { f: t`\alpha\cap\beta=d,\ M\in d,\ AM\perp d\ (A\in\alpha),\ BM\perp d\ (B\in\beta) \Rightarrow \widehat{AMB}`, d: 'Unghiul plan al diedrului: perpendicularele duse în cele două semiplane, în același punct al muchiei.' },
          { f: t`m(\widehat{\alpha,\beta})=m(\widehat{AMB})\ (\le 90^\circ)\quad\text{sau}\quad 180^\circ-m(\widehat{AMB})\ (>90^\circ)`, d: 'Unghiul a două plane secante este cea mai mică dintre măsurile unghiurilor diedre determinate.' },
        ],
      },
      {
        title: 'Teorema celor trei perpendiculare',
        items: [
          { f: t`d\perp\alpha,\ a\perp b,\ a,b\subset\alpha \Rightarrow c\perp b`, d: 'T3⊥: dacă $d\\perp\\alpha$ și din piciorul ei $O$ ducem $a\\perp b$ (cu $b$ în plan, $a\\cap b=\\{A\\}$), atunci dreapta $c=MA$ (cu $M\\in d$) este perpendiculară pe $b$.' },
          { f: t`d(M,b)=MA`, d: 'Aplicație: distanța de la un punct la o dreaptă din plan.' },
          { f: t`d\perp\alpha,\ c\perp b,\ a,b\subset\alpha \Rightarrow a\perp b`, d: 'Reciproca 1.' },
          { f: t`c\perp b,\ a\perp b,\ d\perp a,\ a,b\subset\alpha \Rightarrow d\perp\alpha`, d: 'Reciproca 2.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Distanța de la un punct la o dreaptă (T3⊥)',
        problem: t`$MA\perp(ABC)$, $MA=4$ cm, $AD\perp BC$, $AD=3$ cm. Află $d(M,BC)$.`,
        steps: [t`$MA\perp(ABC)$, $AD\perp BC$ ⇒ (T3⊥) $MD\perp BC$, deci $d(M,BC)=MD$.`, t`$MD=\sqrt{MA^2+AD^2}=\sqrt{16+9}=5$.`],
        answer: t`$5$ cm`,
      },
    ],
  },

  {
    id: 'f-prisma',
    domain: 'Geometrie',
    nr: 'VIII',
    title: 'Prisma',
    related: ['spatiu'],
    sections: [
      {
        title: 'Noțiuni generale; prisma dreaptă',
        items: [
          { f: '', d: 'Prisma: două poligoane identice în plane paralele (bazele) și muchii laterale paralele și congruente. Se numește după poligonul bazei: triunghiulară, patrulateră, hexagonală.' },
          { f: '', d: 'Prisma dreaptă: muchiile laterale sunt perpendiculare pe baze; orice muchie laterală este înălțime; fețele laterale sunt dreptunghiuri. Prisma regulată: prismă dreaptă cu baza poligon regulat.' },
          { f: t`\mathcal{A}_l=P_b\cdot h,\qquad \mathcal{A}_t=\mathcal{A}_l+2\mathcal{A}_b,\qquad V=\mathcal{A}_b\cdot h`, d: '$P_b$ = perimetrul bazei, $\\mathcal{A}_b$ = aria bazei, $h$ = înălțimea.' },
        ],
      },
      {
        title: 'Cazuri particulare',
        items: [
          { f: t`\mathcal{A}_l=2(Lh+lh),\quad \mathcal{A}_t=2(Lh+lh+Ll),\quad V=L\cdot l\cdot h,\quad d=\sqrt{L^2+l^2+h^2}`, d: 'Paralelipipedul dreptunghic (baza dreptunghi).' },
          { f: t`\mathcal{A}_l=4l^2,\quad \mathcal{A}_t=6l^2,\quad V=l^3,\quad d=l\sqrt3`, d: 'Cubul (toate fețele pătrate).' },
          { f: t`\mathcal{A}_l=3lh,\quad \mathcal{A}_t=3lh+\frac{l^2\sqrt3}{2},\quad V=\frac{l^2\sqrt3}{4}\cdot h`, d: 'Prisma triunghiulară regulată (baza triunghi echilateral).' },
          { f: t`\mathcal{A}_l=4lh,\quad \mathcal{A}_t=4lh+2l^2,\quad V=l^2\cdot h`, d: 'Prisma patrulateră regulată (baza pătrat).' },
          { f: t`\mathcal{A}_l=6lh,\quad \mathcal{A}_t=6lh+3l^2\sqrt3,\quad V=\frac{3l^2\sqrt3}{2}\cdot h`, d: 'Prisma hexagonală regulată (baza hexagon regulat).' },
        ],
      },
    ],
    examples: [
      {
        title: 'Paralelipiped',
        problem: t`Un paralelipiped dreptunghic are $L=4$, $l=3$, $h=12$ (cm). Află diagonala și volumul.`,
        steps: [t`$d=\sqrt{16+9+144}=\sqrt{169}=13$ cm.`, t`$V=4\cdot 3\cdot 12=144\ \text{cm}^3$.`],
        answer: t`$d=13$ cm, $V=144\ \text{cm}^3$`,
      },
      {
        title: 'Cub',
        problem: t`Un cub are diagonala $6\sqrt3$ cm. Află aria totală.`,
        steps: [t`$d=l\sqrt3 \Rightarrow l=6$ cm.`, t`$\mathcal{A}_t=6l^2=6\cdot 36=216\ \text{cm}^2$.`],
        answer: t`$216\ \text{cm}^2$`,
      },
    ],
  },

  {
    id: 'f-piramida',
    domain: 'Geometrie',
    nr: 'IX',
    title: 'Piramida',
    related: ['spatiu'],
    sections: [
      {
        title: 'Noțiuni generale; piramida regulată',
        items: [
          { f: '', d: 'Piramida: o bază (poligon) și un vârf exterior planului bazei. Înălțimea = perpendiculara din vârf pe bază.' },
          { f: '', d: 'Piramida regulată: baza poligon regulat, iar piciorul înălțimii este centrul bazei. Muchiile laterale sunt congruente; fețele laterale sunt triunghiuri isoscele congruente. Apotema piramidei ($a_p$) = înălțimea unei fețe laterale.' },
          { f: t`\mathcal{A}_l=\frac{P_b\cdot a_p}{2},\qquad \mathcal{A}_t=\mathcal{A}_l+\mathcal{A}_b,\qquad V=\frac{\mathcal{A}_b\cdot h}{3}`, d: '' },
          { f: t`m^2=h^2+R^2,\qquad a_p^2=h^2+a_b^2`, d: 'Triunghiuri dreptunghice în piramida regulată ($m$ = muchia laterală, $R$ = raza cercului circumscris bazei, $a_b$ = apotema bazei). Și: $m^2=a_p^2+(l/2)^2$.' },
        ],
      },
      {
        title: 'Cazuri particulare',
        items: [
          { f: t`a_b=\frac13\cdot\frac{l\sqrt3}{2},\quad \mathcal{A}_l=\frac{3l\cdot a_p}{2},\quad \mathcal{A}_t=\frac{3l\cdot a_p}{2}+\frac{l^2\sqrt3}{4},\quad V=\frac{l^2h\sqrt3}{12}`, d: 'Piramida triunghiulară regulată (baza triunghi echilateral).' },
          { f: t`a_b=\frac{l}{2},\quad \mathcal{A}_l=\frac{4l\cdot a_p}{2},\quad \mathcal{A}_t=2l\cdot a_p+l^2,\quad V=\frac{l^2h}{3}`, d: 'Piramida patrulateră regulată (baza pătrat).' },
          { f: t`a_b=\frac{l\sqrt3}{2},\quad \mathcal{A}_l=\frac{6l\cdot a_p}{2},\quad \mathcal{A}_t=3l\cdot a_p+\frac{3l^2\sqrt3}{2},\quad V=\frac{l^2h\sqrt3}{2}`, d: 'Piramida hexagonală regulată.' },
          { f: t`\mathcal{A}_l=\frac{3l^2\sqrt3}{4},\quad \mathcal{A}_t=l^2\sqrt3,\quad h=\frac{l\sqrt6}{3},\quad V=\frac{l^3\sqrt2}{12}`, d: 'Tetraedrul regulat: toate muchiile congruente, toate fețele triunghiuri echilaterale.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Piramida patrulateră regulată',
        problem: t`O piramidă patrulateră regulată are latura bazei $l=6$ cm și înălțimea $h=4$ cm. Află apotema, aria laterală și volumul.`,
        steps: [t`$a_b=\frac{l}{2}=3$; $a_p=\sqrt{h^2+a_b^2}=\sqrt{16+9}=5$ cm.`, t`$\mathcal{A}_l=\frac{4\cdot 6\cdot 5}{2}=60\ \text{cm}^2$.`, t`$V=\frac{36\cdot 4}{3}=48\ \text{cm}^3$.`],
        answer: t`$a_p=5$ cm, $\mathcal{A}_l=60\ \text{cm}^2$, $V=48\ \text{cm}^3$`,
      },
    ],
  },

  {
    id: 'f-trunchi',
    domain: 'Geometrie',
    nr: 'X',
    title: 'Trunchiul de piramidă regulată',
    related: ['spatiu'],
    sections: [
      {
        title: 'Aria și volumul',
        items: [
          { f: '', d: 'Trunchiul de piramidă regulată se obține secționând o piramidă regulată cu un plan paralel cu baza și îndepărtând partea de sus. Fețele laterale sunt trapeze isoscele congruente; înălțimea = distanța dintre baze; apotema trunchiului ($a_t$) = înălțimea unei fețe laterale.' },
          { f: t`\mathcal{A}_l=\frac{(P_B+P_b)\cdot a_t}{2},\qquad \mathcal{A}_t=\mathcal{A}_l+\mathcal{A}_B+\mathcal{A}_b`, d: '$B$ = baza mare, $b$ = baza mică.' },
          { f: t`V=\frac{h}{3}\left(\mathcal{A}_B+\mathcal{A}_b+\sqrt{\mathcal{A}_B\cdot\mathcal{A}_b}\right)`, d: '' },
          { f: t`a_t^2=h^2+(a_B-a_b)^2,\qquad m^2=a_t^2+\left(\frac{L-l}{2}\right)^2`, d: 'Relații în trunchi ($L$, $l$ = laturile bazelor; $a_B$, $a_b$ = apotemele bazelor).' },
        ],
      },
      {
        title: 'Cazuri particulare',
        items: [
          { f: t`\mathcal{A}_l=\frac{3(L+l)a_t}{2},\quad \mathcal{A}_t=\mathcal{A}_l+\frac{L^2\sqrt3}{4}+\frac{l^2\sqrt3}{4},\quad V=\frac{h}{3}\cdot\frac{(L^2+l^2+Ll)\sqrt3}{4}`, d: 'Trunchiul de piramidă triunghiulară regulată.' },
          { f: t`\mathcal{A}_l=2(L+l)a_t,\quad \mathcal{A}_t=\mathcal{A}_l+L^2+l^2,\quad V=\frac{h}{3}(L^2+l^2+Ll)`, d: 'Trunchiul de piramidă patrulateră regulată.' },
          { f: t`\mathcal{A}_l=3(L+l)a_t,\quad \mathcal{A}_t=\mathcal{A}_l+\frac{3L^2\sqrt3}{2}+\frac{3l^2\sqrt3}{2},\quad V=h\cdot\frac{(L^2+l^2+Ll)\sqrt3}{2}`, d: 'Trunchiul de piramidă hexagonală regulată.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Trunchi patrulater regulat',
        problem: t`Un trunchi de piramidă patrulateră regulată are $L=8$ cm, $l=2$ cm și $h=4$ cm. Află apotema și volumul.`,
        steps: [t`$a_B=4$, $a_b=1$ ⇒ $a_t=\sqrt{4^2+3^2}=5$ cm.`, t`$V=\frac{4}{3}(64+4+16)=\frac{4\cdot 84}{3}=112\ \text{cm}^3$.`],
        answer: t`$a_t=5$ cm, $V=112\ \text{cm}^3$`,
      },
    ],
  },

  {
    id: 'f-rotunde',
    domain: 'Geometrie',
    nr: 'XI',
    title: 'Ariile și volumele corpurilor rotunde',
    related: ['spatiu'],
    sections: [
      {
        title: 'Cilindrul circular drept',
        items: [
          { f: t`G=h`, d: 'Generatoarea este egală cu înălțimea.' },
          { f: t`\mathcal{A}_l=2\pi RG,\qquad \mathcal{A}_t=2\pi R(G+R),\qquad V=\pi R^2h`, d: '' },
        ],
      },
      {
        title: 'Conul circular drept',
        items: [
          { f: t`G^2=h^2+R^2`, d: 'Generatoarea, înălțimea și raza formează un triunghi dreptunghic.' },
          { f: t`\mathcal{A}_l=\pi RG,\qquad \mathcal{A}_t=\pi R(G+R),\qquad V=\frac{\pi R^2h}{3}`, d: '' },
        ],
      },
      {
        title: 'Trunchiul de con circular drept',
        items: [
          { f: t`G^2=h^2+(R-r)^2`, d: '' },
          { f: t`\mathcal{A}_l=\pi G(R+r),\qquad \mathcal{A}_t=\pi G(R+r)+\pi R^2+\pi r^2`, d: '' },
          { f: t`V=\frac{\pi h}{3}(R^2+r^2+Rr)`, d: '' },
        ],
      },
      {
        title: 'Sfera',
        items: [
          { f: t`\mathcal{A}=4\pi R^2,\qquad V=\frac{4\pi R^3}{3}`, d: '' },
        ],
      },
    ],
    examples: [
      {
        title: 'Conul',
        problem: t`Un con are $R=6$ cm și $h=8$ cm. Află generatoarea, aria laterală și volumul.`,
        steps: [t`$G=\sqrt{64+36}=10$ cm.`, t`$\mathcal{A}_l=\pi\cdot 6\cdot 10=60\pi\ \text{cm}^2$.`, t`$V=\frac{\pi\cdot 36\cdot 8}{3}=96\pi\ \text{cm}^3$.`],
        answer: t`$G=10$ cm, $60\pi\ \text{cm}^2$, $96\pi\ \text{cm}^3$`,
      },
      {
        title: 'Sfera',
        problem: t`Află volumul sferei cu raza $3$ cm.`,
        steps: [t`$V=\frac{4\pi\cdot 27}{3}=36\pi$.`],
        answer: t`$36\pi\ \text{cm}^3$`,
      },
    ],
  },

  {
    id: 'f-unitati',
    domain: 'Geometrie',
    nr: 'XII',
    title: 'Unități de măsură',
    related: ['spatiu', 'patrulatere'],
    sections: [
      {
        title: 'Lungime',
        items: [
          { f: t`\text{mm}\xleftarrow{\cdot 10}\text{cm}\xleftarrow{\cdot 10}\text{dm}\xleftarrow{\cdot 10}\text{m}\xleftarrow{\cdot 10}\text{dam}\xleftarrow{\cdot 10}\text{hm}\xleftarrow{\cdot 10}\text{km}`, d: 'Unitatea principală: metrul (m). Din unitate mai mare în una mai mică înmulțim cu 10, 100, 1000…; invers împărțim.' },
        ],
      },
      {
        title: 'Arie',
        items: [
          { f: t`1\ \text{m}^2=100\ \text{dm}^2=10\,000\ \text{cm}^2=1\,000\,000\ \text{mm}^2`, d: 'Unitatea principală: metrul pătrat. Între unități vecine factorul este $10^2=100$.' },
          { f: t`1\ \text{ar}=1\ \text{dam}^2=100\ \text{m}^2,\qquad 1\ \text{ha}=1\ \text{hm}^2=10\,000\ \text{m}^2`, d: 'Unități agrare.' },
        ],
      },
      {
        title: 'Volum',
        items: [
          { f: t`1\ \text{m}^3=1000\ \text{dm}^3=1\,000\,000\ \text{cm}^3`, d: 'Unitatea principală: metrul cub. Între unități vecine factorul este $10^3=1000$.' },
          { f: t`1\ \text{dm}^3=1\ \text{L},\qquad 1\ \text{cm}^3=1\ \text{mL},\qquad 1\ \text{m}^3=1000\ \text{L}`, d: 'Litrul; multiplii și submultiplii lui (mL, cL, dL, L, daL, hL, kL) cresc din 10 în 10.' },
        ],
      },
      {
        title: 'Masă și timp',
        items: [
          { f: t`\text{mg},\ \text{cg},\ \text{dg},\ \text{g},\ \text{dag},\ \text{hg},\ \text{kg}`, d: 'Unitatea principală: gramul; unitățile cresc din 10 în 10.' },
          { f: t`1\ \text{q}=100\ \text{kg},\qquad 1\ \text{t}=10\ \text{q}=1000\ \text{kg}`, d: 'Chintalul și tona.' },
          { f: t`1\ \text{min}=60\ \text{s},\quad 1\ \text{h}=60\ \text{min}=3600\ \text{s},\quad 1\ \text{zi}=24\ \text{h}`, d: 'Unitatea principală pentru timp: secunda.' },
        ],
      },
    ],
    examples: [
      {
        title: 'Volum în litri',
        problem: t`Un acvariu are dimensiunile $80$ cm, $40$ cm, $50$ cm. Câți litri de apă încap?`,
        steps: [t`$V=80\cdot 40\cdot 50=160\,000\ \text{cm}^3$.`, t`$1\ \text{L}=1\ \text{dm}^3=1000\ \text{cm}^3$ ⇒ $160\,000:1000=160$.`],
        answer: t`$160$ L`,
      },
    ],
  },
];

export const formulaById = (id) => FORMULARY.find((x) => x.id === id);
export const formulasFor = (chapterId) => FORMULARY.filter((x) => x.related.includes(chapterId));
export const formulaCount = (fc) => fc.sections.reduce((a, s) => a + s.items.length, 0);
