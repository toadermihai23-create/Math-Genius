// Exerciții suplimentare (tip examen) pentru tipurile de probleme care nu apar
// în subiectele oficiale încărcate. Același format ca în exams.js.
const t = String.raw;
const MC = (o) => ({ points: 5, kind: 'mc', source: 'Exercițiu tip', ...o });

export const PRACTICE = [
  MC({
    id: 'p-cmmmc-1', subject: 'I', chapter: 'naturale', type: 'cmmmc',
    statement: t`Cel mai mic multiplu comun al numerelor $12$ și $18$ este:`,
    options: ['6', '36', '72', '216'], correct: 1,
    steps: [
      { ok: t`$12=2^2\cdot3$, $18=2\cdot3^2$.`, bad: t`$12=2\cdot6$, $18=2\cdot9$, deci factorul comun e $2$.`, why: 'Descompunem complet în factori PRIMI.' },
      { ok: t`Factorii comuni și necomuni la puterea cea mai mare: $2^2\cdot3^2=36$.`, bad: t`Factorii comuni la puterea cea mai mică: $2\cdot3=6$.`, why: 'Aceea este regula pentru c.m.m.d.c., nu pentru c.m.m.m.c.' },
    ],
  }),
  MC({
    id: 'p-cmmmc-2', subject: 'I', chapter: 'naturale', type: 'cmmmc',
    statement: t`Cel mai mare divizor comun al numerelor $24$ și $36$ este:`,
    options: ['6', '12', '72', '4'], correct: 1,
    steps: [
      { ok: t`$24=2^3\cdot3$, $36=2^2\cdot3^2$.`, bad: t`$24=4\cdot6$, $36=6\cdot6$ ⇒ divizorul comun e $6$.`, why: 'Descompunem în factori primi.' },
      { ok: t`Factorii comuni la puterea cea mai mică: $2^2\cdot3=12$.`, bad: t`Toți factorii la puterea cea mai mare: $2^3\cdot3^2=72$.`, why: '72 este c.m.m.m.c.' },
    ],
  }),
  MC({
    id: 'p-puteri-1', subject: 'I', chapter: 'naturale', type: 'puteri',
    statement: t`Rezultatul calculului $2^5\cdot2^3:2^6$ este:`,
    options: ['2', '4', '8', '16'], correct: 1,
    steps: [
      { ok: t`$2^5\cdot2^3=2^{5+3}=2^8$.`, bad: t`$2^5\cdot2^3=2^{5\cdot3}=2^{15}$.`, why: 'La înmulțirea puterilor cu aceeași bază, exponenții se ADUNĂ.' },
      { ok: t`$2^8:2^6=2^{2}=4$.`, bad: t`$2^8:2^6=2^{8:6}$.`, why: 'La împărțire, exponenții se SCAD.' },
    ],
  }),
  MC({
    id: 'p-desc-1', subject: 'I', chapter: 'algebric', type: 'descompunere',
    statement: t`Forma descompusă a expresiei $x^2-9$ este:`,
    options: [t`$(x-3)^2$`, t`$(x-9)(x+1)$`, t`$(x-3)(x+3)$`, t`$x(x-9)$`], correct: 2,
    steps: [
      { ok: t`$x^2-9=x^2-3^2$ (diferență de pătrate).`, bad: t`$x^2-9$ este pătratul unei diferențe.`, why: '(x − 3)² = x² − 6x + 9, are și termenul −6x.' },
      { ok: t`$a^2-b^2=(a-b)(a+b)$ ⇒ $(x-3)(x+3)$.`, bad: t`$a^2-b^2=(a-b)^2$ ⇒ $(x-3)^2$.`, why: '' },
    ],
  }),
  MC({
    id: 'p-desc-2', subject: 'I', chapter: 'algebric', type: 'descompunere',
    statement: t`Expresia $x^2+6x+9$ este egală cu:`,
    options: [t`$(x+9)^2$`, t`$(x+3)^2$`, t`$(x-3)(x+3)$`, t`$(x+3)(x+6)$`], correct: 1,
    steps: [
      { ok: t`$x^2+6x+9=x^2+2\cdot x\cdot3+3^2$.`, bad: t`$x^2+6x+9=x^2+9+6x$, termenii nu se pot grupa.`, why: 'Recunoaștem formula a² + 2ab + b².' },
      { ok: t`$=(x+3)^2$.`, bad: t`$=(x+9)^2$.`, why: 'b² = 9 ⇒ b = 3.' },
    ],
  }),
  MC({
    id: 'p-ecrat-1', subject: 'I', chapter: 'ecuatii', type: 'ecuatii-rationale',
    statement: t`Știind că $E(x)=\frac{4}{x-4}$, soluția ecuației $E(x)=2$ este:`,
    options: ['2', '4', '6', '8'], correct: 2,
    steps: [
      { ok: t`$\frac{4}{x-4}=2$ ⇒ $2(x-4)=4$.`, bad: t`$\frac{4}{x-4}=2$ ⇒ $x-4=8$.`, why: 'Înmulțim în cruce: 4 = 2(x − 4).' },
      { ok: t`$x-4=2$ ⇒ $x=6$ (diferit de $4$, convine).`, bad: t`$x=12$.`, why: 'Verificare: 4/(6 − 4) = 2.' },
    ],
  }),
  MC({
    id: 'p-func-1', subject: 'I', chapter: 'functii', type: 'valori-functie',
    statement: t`Fie $f:\mathbb R\to\mathbb R$, $f(x)=2x-3$. Valoarea $f(2)+f(0)$ este:`,
    options: ['−2', '1', '−3', '4'], correct: 0,
    steps: [
      { ok: t`$f(2)=2\cdot2-3=1$.`, bad: t`$f(2)=2\cdot2+3=7$.`, why: 'Înlocuim exact x = 2 în formulă.' },
      { ok: t`$f(0)=-3$ ⇒ $f(2)+f(0)=1-3=-2$.`, bad: t`$f(0)=0$ ⇒ suma este $1$.`, why: 'f(0) = b = −3, nu 0.' },
    ],
  }),
  MC({
    id: 'p-func-2', subject: 'I', chapter: 'functii', type: 'valori-functie',
    statement: t`Punctul $A(a,\,5)$ aparține graficului funcției $f(x)=x+2$. Valoarea lui $a$ este:`,
    options: ['7', '3', '5', '−3'], correct: 1,
    steps: [
      { ok: t`$A\in G_f$ ⇒ $f(a)=5$.`, bad: t`$A\in G_f$ ⇒ $f(5)=a$.`, why: 'Prima coordonată este x, a doua este f(x).' },
      { ok: t`$a+2=5$ ⇒ $a=3$.`, bad: t`$a=5+2=7$.`, why: '' },
    ],
  }),
  MC({
    id: 'p-prob-1', subject: 'I', chapter: 'date', type: 'probabilitati',
    statement: t`Se alege la întâmplare un număr din mulțimea $\{1,2,3,\ldots,10\}$. Probabilitatea ca numărul să fie divizibil cu $3$ este:`,
    options: [t`$\frac{1}{10}$`, t`$\frac{3}{10}$`, t`$\frac{1}{3}$`, t`$\frac{4}{10}$`], correct: 1,
    steps: [
      { ok: t`Cazuri favorabile: $3, 6, 9$ — adică $3$ cazuri.`, bad: t`Cazuri favorabile: $3, 6, 9, 10$ — adică $4$ cazuri.`, why: '10 nu se divide cu 3 (1 + 0 = 1).' },
      { ok: t`$P=\frac{3}{10}$.`, bad: t`$P=\frac{1}{3}$, pentru că e „unul din trei”.`, why: 'P = favorabile / posibile = 3/10.' },
    ],
  }),
  MC({
    id: 'p-pit-1', subject: 'II', chapter: 'dreptunghic', type: 'pitagora',
    statement: t`Triunghiul $ABC$ este dreptunghic în $A$, cu $AB=6$ cm și $AC=8$ cm. Lungimea ipotenuzei $BC$ este:`,
    options: ['14 cm', '10 cm', '7 cm', '48 cm'], correct: 1,
    steps: [
      { ok: t`$BC^2=AB^2+AC^2=36+64=100$.`, bad: t`$BC=AB+AC=14$.`, why: 'Teorema lui Pitagora lucrează cu PĂTRATELE laturilor.' },
      { ok: t`$BC=\sqrt{100}=10$ cm.`, bad: t`$BC=100:2=50$ cm.`, why: '' },
    ],
  }),
  MC({
    id: 'p-pit-2', subject: 'II', chapter: 'dreptunghic', type: 'pitagora',
    statement: t`Triunghiul $ABC$ este dreptunghic în $A$, $AB=6$ cm, $AC=8$ cm, $AD\perp BC$. Lungimea înălțimii $AD$ este:`,
    options: ['4,8 cm', '5 cm', '24 cm', '7 cm'], correct: 0,
    steps: [
      { ok: t`$BC=10$ cm și $AD=\frac{AB\cdot AC}{BC}$.`, bad: t`$AD=\frac{BC}{2}$.`, why: 'BC/2 este mediana din unghiul drept, nu înălțimea.' },
      { ok: t`$AD=\frac{6\cdot8}{10}=4{,}8$ cm.`, bad: t`$AD=\frac{6\cdot8}{2}=24$ cm.`, why: '24 este aria triunghiului, nu înălțimea.' },
    ],
  }),
  MC({
    id: 'p-trig-1', subject: 'II', chapter: 'dreptunghic', type: 'trigonometrie',
    statement: t`Triunghiul $ABC$ este dreptunghic în $A$, $BC=10$ cm și $\angle B=30^\circ$. Lungimea catetei $AC$ este:`,
    options: ['5 cm', t`$5\sqrt3$ cm`, '10 cm', '20 cm'], correct: 0,
    steps: [
      { ok: t`$AC$ este cateta opusă unghiului de $30^\circ$.`, bad: t`$AC$ este cateta alăturată unghiului $B$.`, why: 'Unghiul B „privește” latura AC.' },
      { ok: t`Cateta opusă unghiului de $30^\circ$ este jumătate din ipotenuză: $AC=5$ cm.`, bad: t`$AC=BC\cdot\cos30^\circ=5\sqrt3$ cm.`, why: 'Cosinusul se folosește pentru cateta alăturată (aceea ar fi AB).' },
    ],
  }),
  MC({
    id: 'p-trig-2', subject: 'II', chapter: 'dreptunghic', type: 'trigonometrie',
    statement: t`În triunghiul $ABC$ dreptunghic în $A$, $AB=3$ cm și $AC=4$ cm. Valoarea lui $\operatorname{tg} B$ este:`,
    options: [t`$\frac34$`, t`$\frac43$`, t`$\frac35$`, t`$\frac45$`], correct: 1,
    steps: [
      { ok: t`$\operatorname{tg}B=\frac{\text{cateta opusă}}{\text{cateta alăturată}}=\frac{AC}{AB}$.`, bad: t`$\operatorname{tg}B=\frac{AB}{AC}$.`, why: 'Pentru unghiul B, cateta opusă este AC.' },
      { ok: t`$\operatorname{tg}B=\frac43$.`, bad: t`$\operatorname{tg}B=\frac{4}{5}$.`, why: '4/5 ar fi sin B.' },
    ],
  }),
];
