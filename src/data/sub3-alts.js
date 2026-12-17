// Subiectul III — variantele greșite pentru fiecare pas al barem-ului.
// La fiecare pas elevul alege între 4 variante: pasul corect (din exams.js) + cele 3 de aici.
// Fiecare variantă: [textul pasului greșit, de ce e greșit].
// Structura: SUB3_ALTS[idProblemă][subpunct][indexPas] = [[t, why], [t, why], [t, why]]
const t = String.raw;

export const SUB3_ALTS = {
  // ─────────── MODEL 2027 ───────────
  'm27-III1': {
    a: [
      [
        [t`$26=5\cdot4+6$: restul împărțirii lui $26$ la $5$ este $6$.`, 'Restul trebuie să fie mai mic decât împărțitorul: 6 ≥ 5.'],
        [t`$26=5\cdot5+1$: restul este $5$, iar câtul este $1$.`, 'În 26 = 5 · 5 + 1, câtul este 5 și restul este 1.'],
        [t`$26$ se împarte exact la $2$, deci se împarte exact și la $5$.`, 'Divizibilitatea cu 2 nu spune nimic despre împărțirea la 5.'],
      ],
      [
        [t`Restul $1$ este mai mic decât $4$, deci în cutie pot fi $26$ de pixuri.`, 'Restul trebuie să fie exact 4, nu mai mic.'],
        [t`$26-4=22$ se împarte la $2$, deci este posibil.`, 'Ar trebui ca 26 − 4 să se împartă la 5.'],
        [t`Este posibil, pentru că $26$ este mai mare decât $5$ și decât $6$.`, 'Mărimea numărului nu contează; contează resturile.'],
      ],
    ],
    b: [
      [
        [t`$x=4a+5$ și $x=5b+6$, unde $x$ este numărul de pixuri.`, 'Împărțitorul se înmulțește cu câtul, iar restul se adună: x = 5a + 4.'],
        [t`$x=5a-4$ și $x=6b-5$, unde $x$ este numărul de pixuri.`, 'Restul se adună, nu se scade.'],
        [t`$x=5\cdot6+4+5=39$.`, 'Câturile nu sunt cunoscute: le notăm cu a și b.'],
      ],
      [
        [t`$x-1=5(a-1)$ și $x-1=6(b-1)$, deci $x-1$ este multiplu comun al lui $5$ și $6$.`, '5(a − 1) = 5a − 5 ≠ x − 1. Adunăm 1, nu scădem.'],
        [t`$x-4=5a$ și $x-5=6b$, deci $x$ este multiplu comun al lui $5$ și $6$.`, 'x − 4 și x − 5 sunt numere diferite: nu rezultă nimic despre x.'],
        [t`$x+1=5a+5=5a$ și $x+1=6b+6=6b$.`, '5a + 5 = 5(a + 1), nu 5a.'],
      ],
      [
        [t`$[5,6]=30$, deci $x\in\{30,60,90,\ldots\}$; cum $80<x<100$ ⇒ $x=90$.`, 'Multiplul de 30 este x + 1, nu x.'],
        [t`$[5,6]=11$, deci $x+1\in\{88,99\}$ ⇒ $x=87$ sau $x=98$.`, 'C.m.m.m.c. nu este suma: [5, 6] = 30.'],
        [t`$(5,6)=1$, deci orice număr dintre $80$ și $100$ convine: $x=81$.`, 'Avem nevoie de multiplii comuni (c.m.m.m.c.), nu de c.m.m.d.c.'],
      ],
    ],
  },
  'm27-III2': {
    a: [
      [
        [t`$\frac{x}{x^3-x}=\frac{1}{x^2}$, deci expresia este $\frac{1}{x^2}-\frac{1}{x-1}$.`, 'Nu se simplifică dintr-o diferență: x³ − x = x(x² − 1).'],
        [t`$\frac{x}{x(x^2-1)}-\frac{1}{x-1}=\frac{1}{(x-1)^2}-\frac{1}{x-1}$.`, 'x² − 1 = (x − 1)(x + 1), nu (x − 1)².'],
        [t`$\frac{x}{x(x^2-1)}-\frac{1}{x-1}=\frac{x-1}{x(x^2-1)-(x-1)}$.`, 'Fracțiile nu se scad scăzând separat numărătorii și numitorii.'],
      ],
      [
        [t`$=\frac{1-x+1}{(x-1)(x+1)}=\frac{2-x}{(x-1)(x+1)}$.`, 'Minusul din fața fracției schimbă semnul ambilor termeni: −(x + 1) = −x − 1.'],
        [t`$=\frac{1-x-1}{(x-1)(x+1)}=\frac{x}{(x-1)(x+1)}$.`, '1 − x − 1 = −x: semnul minus nu dispare.'],
        [t`$=\frac{1-(x+1)}{(x-1)(x+1)}=\frac{1}{x-1}$.`, 'Nu putem simplifica (x + 1) dintr-o diferență aflată la numărător.'],
      ],
    ],
    b: [
      [
        [t`$E(x)=\frac{x}{(1-x)(x+1)}\cdot\frac{(x+1)^2}{x}=\frac{1}{1-x}$.`, '(x + 1)² se simplifică o singură dată cu (x + 1): rămâne x + 1.'],
        [t`$E(x)=\frac{x}{(1-x)(x+1)}\cdot\frac{x^2+1}{x}=\frac{x^2+1}{(1-x)(x+1)}$.`, 'x² + 2x + 1 = (x + 1)², nu x² + 1.'],
        [t`$E(x)=\frac{x}{(1-x)(x+1)}+\frac{(x+1)^2}{x}$.`, 'În expresie avem o înmulțire, nu o adunare.'],
      ],
      [
        [t`$A=\frac31\cdot\frac42\cdot\frac53\cdot\frac64$.`, 'Numitorul este 1 − x, negativ pentru x ≥ 2.'],
        [t`$A=\left(-\frac13\right)\cdot\left(-\frac24\right)\cdot\left(-\frac35\right)\cdot\left(-\frac46\right)$.`, 'Numărătorul este x + 1, iar numitorul 1 − x: fracțiile sunt inversate.'],
        [t`$A=E(2+3+4+5)=E(14)=-\frac{15}{13}$.`, 'Produsul valorilor nu este valoarea în suma argumentelor.'],
      ],
      [
        [t`Se simplifică „în lanț”: $A=-\frac{5\cdot6}{1\cdot2}=-15\notin\mathbb N$.`, 'Patru factori negativi dau un produs pozitiv.'],
        [t`Se simplifică „în lanț”: $A=\frac{6}{1}=6\in\mathbb N$.`, 'După simplificare rămân 5 · 6 la numărător și 1 · 2 la numitor.'],
        [t`$A=\frac{3\cdot4\cdot5\cdot6}{1\cdot2\cdot3\cdot4}=\frac{360}{24}=12\in\mathbb N$.`, '360 : 24 = 15.'],
      ],
    ],
  },
  'm27-III3': {
    a: [
      [
        [t`$f(0)=0$.`, 'f(0) = 0 − 2 = −2.'],
        [t`$f(0)=2$.`, 'Termenul −2 își păstrează semnul.'],
        [t`$f(0)=0\cdot(-2)=0$.`, 'f(x) = x − 2 este o scădere, nu un produs.'],
      ],
      [
        [t`$f(2)=4$, deci $f(0)+f(2)=2$.`, 'f(2) = 2 − 2 = 0.'],
        [t`$f(2)=-2$, deci $f(0)+f(2)=-4$.`, 'f(2) = 2 − 2 = 0.'],
        [t`$f(0)+f(2)=f(0+2)=f(2)=0$.`, 'În general, f(a) + f(b) ≠ f(a + b).'],
      ],
    ],
    b: [
      [
        [t`$A(0,-2)$ și $B(2,0)$.`, 'A este pe Ox (y = 0), iar B pe Oy (x = 0).'],
        [t`$A(-2,0)$ și $B(0,2)$.`, 'f(x) = 0 ⇒ x = 2, iar f(0) = −2.'],
        [t`$A(2,0)$ și $B(0,2)$.`, 'f(0) = 0 − 2 = −2.'],
      ],
      [
        [t`$A,B,C$ coliniare ⇒ $f(a)=a-3$ ⇒ $a-2=a-3$, imposibil.`, 'Abscisa lui C este 2a, deci calculăm f(2a).'],
        [t`$A,B,C$ coliniare ⇒ $f(2a)=a-3$ ⇒ $2a-2=a-3$ ⇒ $a=1$, $C(2,-2)$.`, '2a − a = −3 + 2 ⇒ a = −1.'],
        [t`$A,B,C$ coliniare ⇒ $f(a-3)=2a$ ⇒ $a-5=2a$ ⇒ $a=-5$.`, 'f se aplică abscisei și se egalează cu ordonata: f(2a) = a − 3.'],
      ],
      [
        [t`$\mathcal A_{AOB}=OA\cdot OB=4$, $\mathcal A_{AOC}=4\cdot2=8=2\cdot\mathcal A_{AOB}$.`, 'Aria triunghiului are împărțire la 2.'],
        [t`$\mathcal A_{AOB}=2$, $\mathcal A_{AOC}=\frac{2\cdot2}{2}=2$.`, 'Înălțimea din C pe Ox este |y_C| = 4, nu |x_C| = 2.'],
        [t`$\mathcal A_{AOB}=2$, $\mathcal A_{AOC}=\frac{OC\cdot OA}{2}=\frac{2\sqrt5\cdot2}{2}=2\sqrt5$.`, 'OC nu este perpendiculară pe OA: folosim înălțimea din C.'],
      ],
    ],
  },
  'm27-III4': {
    a: [
      [
        [t`În triunghiul $ABC$, $AM$ și $CP$ sunt mediane, deci $G$ este centrul de greutate.`, 'M și P nu sunt mijloacele laturilor triunghiului ABC.'],
        [t`În triunghiul $ADC$, $AM$ și $CP$ sunt înălțimi, deci $G$ este ortocentrul.`, 'M și P sunt mijloace: AM și CP sunt mediane.'],
        [t`În triunghiul $ADC$, $AM$ și $CP$ sunt bisectoare, deci $G$ este centrul cercului înscris.`, 'Segmentele unesc vârfuri cu mijloacele laturilor opuse: sunt mediane.'],
      ],
      [
        [t`$DM=MC$ și $AP=PD$, deci $G$ este mijlocul lui $BD$.`, 'G este centrul de greutate al ΔADC, nu mijlocul lui BD.'],
        [t`$N$ este mijlocul lui $BC$, deci $DN$ trece prin $G$ și $G\in BD$.`, 'DN nu este mediană în triunghiul ADC.'],
        [t`$G$ este centrul de greutate, deci aparține oricărei diagonale.`, 'Trebuie arătat că BD conține a treia mediană, DO.'],
      ],
    ],
    b: [
      [
        [t`$GQ\perp BC$, $Q\in BC$ ⇒ $\triangle BGQ\equiv\triangle BDC$.`, 'Triunghiurile au mărimi diferite: sunt asemenea, nu congruente.'],
        [t`$GQ\perp BC$, $Q\in BC$ ⇒ $\triangle GQN\sim\triangle BDC$: $\frac{GQ}{DC}=\frac{QN}{BC}$.`, 'Asemănarea vine din GQ ∥ DC, cu vârful comun B.'],
        [t`$GN$ este linie mijlocie în $\triangle BCD$, deci $GN=\frac{BD}{2}$.`, 'G nu este mijlocul lui BD.'],
      ],
      [
        [t`$\frac{BG}{BD}=\frac13$ ⇒ $GQ=3$ cm, $BQ=2$ cm, deci $NQ=1$ cm.`, 'G e mai aproape de D: DG = BD/3, deci BG = 2BD/3.'],
        [t`$\frac{BG}{BD}=\frac23$ ⇒ $GQ=4$ cm, $BQ=6$ cm, deci $NQ=3$ cm.`, 'GQ corespunde lui DC = 9, iar BQ lui BC = 6.'],
        [t`$\frac{BG}{BD}=\frac12$ ⇒ $GQ=4{,}5$ cm, $BQ=3$ cm, deci $NQ=0$.`, 'G nu este centrul dreptunghiului.'],
      ],
      [
        [t`$GN=GQ+QN=6+1=7$ cm.`, 'GN este ipotenuză: se aplică teorema lui Pitagora.'],
        [t`În $\triangle NGQ$: $GN=\sqrt{GQ^2-QN^2}=\sqrt{35}$ cm.`, 'GN este ipotenuza, deci pătratele catetelor se adună.'],
        [t`În $\triangle NGQ$: $GN=\sqrt{6^2+4^2}=\sqrt{52}$ cm.`, 'Cateta orizontală este QN = 1, nu BQ = 4.'],
      ],
    ],
  },
  'm27-III5': {
    a: [
      [
        [t`În $\triangle DAM$: $\sin\angle DAM=\frac{AD}{AM}=\frac12$.`, 'AD este cateta alăturată unghiului A: se folosește cosinusul.'],
        [t`În $\triangle DAM$: $\operatorname{tg}\angle DAM=\frac{AD}{AM}=\frac12$.`, 'AM este ipotenuza, nu o catetă.'],
        [t`În $\triangle DAM$: $\cos\angle DAM=\frac{AM}{AD}=2$.`, 'Cosinusul este cateta / ipotenuza, deci cel mult 1.'],
      ],
      [
        [t`$\angle DAB=30^\circ$.`, 'cos 30° = √3/2, iar cos 60° = 1/2.'],
        [t`$\angle DAB=45^\circ$.`, 'cos 45° = √2/2.'],
        [t`$\angle DAB=90^\circ$.`, 'Unghiul drept este ADM, nu DAB.'],
      ],
    ],
    b: [
      [
        [t`$DN\perp AB$: $DN=AD\cos60^\circ=6\cdot\frac12=3$ cm.`, 'DN se opune unghiului de 60°: DN = AD · sin 60°.'],
        [t`$DN\perp AB$: $DN=AD=6$ cm.`, 'AD este oblică; înălțimea este perpendiculara DN.'],
        [t`$DN\perp AB$: $DN=\frac{AD\cdot DM}{AM}=\frac{6\cdot6}{12}=3$ cm.`, 'DM = 6√3 (Pitagora în ΔADM), deci DN = 3√3.'],
      ],
      [
        [t`$(AB+4)\cdot3\sqrt3=\frac{57\sqrt3}{2}$ ⇒ $AB=5{,}5$ cm.`, 'Aria trapezului: (B + b) · h / 2.'],
        [t`$\frac{AB\cdot4\cdot3\sqrt3}{2}=\frac{57\sqrt3}{2}$ ⇒ $AB=4{,}75$ cm.`, 'Bazele se adună, nu se înmulțesc.'],
        [t`$\frac{(AB+4)\cdot3\sqrt3}{2}=\frac{57\sqrt3}{2}$ ⇒ $AB+4=19$ ⇒ $AB=23$ cm.`, '19 − 4 = 15.'],
      ],
      [
        [t`$MB=AB+AM=15+12=27$ cm.`, 'M este pe segmentul AB: MB = AB − AM.'],
        [t`$MB=AB-CD=15-4=11$ cm.`, 'Se scade AM, nu CD.'],
        [t`$MB=AM-AB=12-15=-3$ cm.`, 'O lungime nu poate fi negativă: MB = AB − AM.'],
      ],
    ],
  },
  'm27-III6': {
    a: [
      [
        [t`$AD=DC$ ⇒ $\triangle ADC$ este dreptunghic.`, 'Isoscel cu un unghi de 60° ⇒ echilateral.'],
        [t`$\angle ADC=60^\circ$ ⇒ $\angle DAC=60^\circ$ și $\angle ACD=90^\circ$.`, 'ΔADC e isoscel: unghiurile de la bază sunt egale, (180° − 60°)/2 = 60°.'],
        [t`$ABCD$ romb ⇒ $\triangle ADC$ isoscel cu $AC=AD$.`, 'Laturile egale sunt AD = DC, laturi ale rombului.'],
      ],
      [
        [t`$DO=\frac{12}{2}=6$ cm.`, 'DO este înălțimea triunghiului echilateral, nu jumătatea laturii.'],
        [t`$DO=12\sqrt3$ cm.`, 'Înălțimea triunghiului echilateral este l√3/2.'],
        [t`$DO=\frac{12\sqrt2}{2}=6\sqrt2$ cm.`, 'l√2/2 este jumătatea diagonalei unui pătrat.'],
      ],
    ],
    b: [
      [
        [t`$VD=VO+OD=6+6\sqrt3$ cm; $\frac{VN}{VD}=\frac23$ ⇒ $MN\parallel AD$.`, 'VD se află cu Pitagora în ΔVOD.'],
        [t`$VD=12$ cm, $DN=4$ ⇒ $\frac{VN}{VD}=\frac13\neq\frac{VM}{VA}$ ⇒ $MN\not\parallel AD$.`, 'VN = 12 − 4 = 8, deci VN/VD = 2/3.'],
        [t`$VD=\sqrt{36+108}=12$ cm ⇒ $MN=AD=12$ cm.`, 'MN ∥ AD, dar MN = (2/3) · AD = 8 cm.'],
      ],
      [
        [t`$MN\parallel AD$ ⇒ $(MNP)\parallel(ABC)$.`, 'O singură dreaptă paralelă nu ajunge: trebuie două drepte concurente.'],
        [t`$\frac{VP}{VO}=\frac13$ ⇒ $MP\not\parallel AO$.`, 'PO = VP/2 ⇒ VP = (2/3) · VO.'],
        [t`$P$ este mijlocul lui $VO$ ⇒ $MP\parallel AO$ ⇒ $(MNP)\parallel(ABC)$.`, 'VP = 2 · PO, deci P nu este mijlocul lui VO.'],
      ],
      [
        [t`$d=VP=4$ cm.`, 'Distanța până la (ABC) se măsoară de la P la O.'],
        [t`$d=VO=6$ cm.`, 'VO este distanța de la V, nu de la planul (MNP).'],
        [t`$d=MN=8$ cm.`, 'MN este în planul (MNP); distanța este pe perpendiculara PO.'],
      ],
    ],
  },

  // ─────────── SIMULARE 2026 ───────────
  's26-III1': {
    a: [
      [
        [t`$158=5\cdot31+2$, deci restul împărțirii la $5$ este $2$.`, '5 · 31 = 155, iar 158 − 155 = 3.'],
        [t`$158=5\cdot30+8$, deci restul împărțirii la $5$ este $8$.`, 'Restul trebuie să fie mai mic decât 5.'],
        [t`$158$ se termină în $8$, deci restul împărțirii la $5$ este $8$.`, 'Restul la 5 se află din ultima cifră: 8 − 5 = 3.'],
      ],
      [
        [t`$3>2$, deci numărul poate fi $158$.`, 'Restul trebuie să fie exact 2.'],
        [t`$158=6\cdot26+2$, deci condiția cu $6$ contează mai mult: poate fi $158$.`, 'Ambele condiții trebuie îndeplinite; deja la 5 restul este 3.'],
        [t`Numărul poate fi $158$, deoarece este par.`, 'Paritatea nu decide restul la împărțirea cu 5.'],
      ],
    ],
    b: [
      [
        [t`$n=2a+5$ și $n=3b+6$.`, 'Împărțitorul se înmulțește cu câtul: n = 5a + 2.'],
        [t`$n=5a\cdot2$ și $n=6b\cdot3$.`, 'Restul se adună.'],
        [t`$n=5\cdot6+2+3=35$.`, 'Câturile sunt necunoscute.'],
      ],
      [
        [t`$n+2=5(a+1)$ și $n+2=6(b+1)$ ⇒ $n+2$ multiplu comun al lui $5$ și $6$.`, '5(a + 1) = 5a + 5 = n + 3.'],
        [t`$n-2=5a$ și $n-3=6b$ ⇒ $n$ multiplu comun al lui $5$ și $6$.`, 'n − 2 și n − 3 sunt numere diferite.'],
        [t`$n+1=5(a+1)$ și $n+1=6(b+1)$ ⇒ $n+1$ multiplu comun al lui $5$ și $6$.`, 'Diferența împărțitor − rest este 3 în ambele cazuri.'],
      ],
      [
        [t`Cel mai mic: $n=30$.`, 'Multiplul de 30 este n + 3, nu n.'],
        [t`Cel mai mic: $n+3=11$ ⇒ $n=8$.`, '[5, 6] = 30, nu 5 + 6.'],
        [t`Cel mai mic: $n+3=0$ ⇒ $n=-3$.`, 'n este număr natural; se ia cel mai mic multiplu nenul, 30.'],
      ],
    ],
  },
  's26-III2': {
    a: [
      [
        [t`$x^2-6x+8=x^2-3x-3x+8$.`, 'Termenii se aleg astfel încât să apară factor comun: −2x − 4x.'],
        [t`$x^2-6x+8=x(x-6)+8$.`, 'Corect, dar nu duce la descompunere.'],
        [t`$x^2-6x+8=(x-3)^2$.`, '(x − 3)² = x² − 6x + 9.'],
      ],
      [
        [t`$=x(x-2)-4(x+2)=(x-2)(x+2)$.`, '−4(x − 2) = −4x + 8.'],
        [t`$=x(x-2)-4(x-2)=(x-2)(x+4)$.`, 'Factorul rămas este x − 4.'],
        [t`$=x(x-2)+4(x-2)=(x-2)(x+4)$.`, '−4x + 8 = −4(x − 2).'],
      ],
    ],
    b: [
      [
        [t`Numitor comun $(x-2)(x-4)$: paranteza $=\frac{(x-4)^2-(x-2)^2-2}{(x-2)(x-4)}$.`, 'Termenul −2 se amplifică și el cu (x − 2)(x − 4).'],
        [t`Paranteza $=\frac{x-4-2+x-2}{(x-2)(x-4)}=\frac{2x-8}{(x-2)(x-4)}$.`, 'La numitor comun, fiecare numărător se amplifică.'],
        [t`Paranteza $=\frac{\big((x-4)+(x-2)\big)^2}{(x-2)(x-4)}=\frac{(2x-6)^2}{(x-2)(x-4)}$.`, 'Apare −2(x − 2)(x − 4): este pătratul unei diferențe.'],
      ],
      [
        [t`$E(x)=\frac{4}{(x-2)(x-4)}\cdot\frac{1}{x-2}=\frac{4}{(x-2)^2(x-4)}$.`, 'Împărțirea la 1/(x − 2) înseamnă înmulțirea cu x − 2.'],
        [t`$E(x)=\frac{4}{(x-2)(x-4)}\cdot(x-2)=\frac{4}{x-2}$.`, 'Se simplifică (x − 2); rămâne x − 4.'],
        [t`$E(x)=\frac{4}{(x-2)(x-4)}\cdot(x-2)=4$.`, 'Rămâne factorul x − 4 la numitor.'],
      ],
      [
        [t`$\frac{4}{x-4}=\frac{x+4}{12}$ ⇒ $x+4=48$ ⇒ $x=44$; suma soluțiilor este $44$.`, 'Produsul mezilor: (x − 4)(x + 4) = 48.'],
        [t`$\frac{4}{x-4}=\frac{x+4}{12}$ ⇒ $x^2-16=48$ ⇒ $x=8$; suma soluțiilor este $8$.`, 'x² = 64 are două soluții: ±8.'],
        [t`$\frac{4}{x-4}=\frac{x+4}{12}$ ⇒ $x^2=32$ ⇒ $x=\pm4\sqrt2$; suma soluțiilor este $0$.`, '48 + 16 = 64.'],
      ],
    ],
  },
  's26-III3': {
    a: [
      [
        [t`$AB=(6-2)+(3-0)$.`, 'Distanța se află cu teorema lui Pitagora.'],
        [t`$AB=\sqrt{(6+2)^2+(3+0)^2}$.`, 'Coordonatele se scad.'],
        [t`$AB=\sqrt{(6-3)^2+(2-0)^2}$.`, 'Se scad abscisele între ele și ordonatele între ele.'],
      ],
      [
        [t`$=\sqrt{16+9}=\sqrt{25}=25$.`, '√25 = 5.'],
        [t`$=\sqrt{8+6}=\sqrt{14}$.`, '4² = 16 și 3² = 9.'],
        [t`$=4+3=7$.`, '√(a² + b²) ≠ a + b.'],
      ],
    ],
    b: [
      [
        [t`Baza $OA$ este pe $Ox$: $OA=6$.`, 'A(2, 0), deci OA = 2.'],
        [t`Baza $OA$ este pe $Ox$: $OA=0$, pentru că $y_A=0$.`, 'OA = |x_A| = 2.'],
        [t`Baza $OA$ este pe $Ox$: $OA=6-2=4$.`, 'OA este distanța de la O la A: 2.'],
      ],
      [
        [t`Înălțimea din $B$: $d(B,Ox)=|x_B|=6$.`, 'Distanța la axa Ox este |y_B|.'],
        [t`Înălțimea din $B$: $AB=5$.`, 'AB nu este perpendiculară pe Ox.'],
        [t`Înălțimea din $B$: $d(B,Ox)=6+3=9$.`, 'd(B, Ox) = |y_B| = 3.'],
      ],
      [
        [t`$\mathcal A_{AOB}=2\cdot3=6$.`, 'Aria triunghiului: baza · înălțimea / 2.'],
        [t`$\mathcal A_{AOB}=\frac{2\cdot5}{2}=5$.`, 'Înălțimea este 3, nu AB.'],
        [t`$\mathcal A_{AOB}=\frac{2+3}{2}=\frac52$.`, 'Baza și înălțimea se înmulțesc.'],
      ],
    ],
  },
  's26-III4': {
    a: [
      [
        [t`$AB\perp CD$ ⇒ arcul $BD$ are $180^\circ$.`, '180° are semicercul; arcul BD este un sfert de cerc.'],
        [t`$AB\perp CD$ ⇒ arcul $BD$ are $45^\circ$.`, 'Unghiul la centru BOD are 90°, deci arcul are 90°.'],
        [t`$AB\perp CD$ ⇒ arcul $BM$ are $90^\circ$.`, 'M este un punct oarecare pe arcul BC.'],
      ],
      [
        [t`$\angle BMN=\angle BMD=90^\circ$ (unghi înscris).`, 'Unghiul înscris este jumătate din arcul cuprins.'],
        [t`$\angle BMN=\angle BOD=90^\circ$.`, 'BMD este unghi înscris, nu la centru.'],
        [t`$\angle BMN=180^\circ-90^\circ=90^\circ$.`, 'Unghiul înscris = arcul / 2 = 45°.'],
      ],
    ],
    b: [
      [
        [t`$\angle DMC=90^\circ$ și $\angle DON=90^\circ$ ⇒ $\triangle DON\equiv\triangle DMC$.`, 'Au mărimi diferite: sunt asemenea, nu congruente.'],
        [t`$ON\parallel CM$ ⇒ $\triangle DON\sim\triangle DCM$, cu $\frac{DO}{DC}=\frac{DN}{DM}$.`, 'ON nu este paralelă cu CM; asemănarea vine din unghiul D comun și unghiurile drepte.'],
        [t`$\angle DMC=45^\circ$, deci $\triangle DMC$ este isoscel.`, 'DC este diametru ⇒ ∠DMC = 90°.'],
      ],
      [
        [t`$\frac{DO}{DM}=\frac{DN}{DC}$ ⇒ $\frac{r}{9}=\frac{6}{r}$ ⇒ $r^2=54$.`, 'DC este diametrul: DC = 2r.'],
        [t`$\frac{DO}{DM}=\frac{DN}{DC}$ ⇒ $\frac{r}{3}=\frac{6}{2r}$ ⇒ $r^2=9$.`, 'DM = DN + NM = 9, nu MN = 3.'],
        [t`$\frac{DO}{DM}=\frac{DN}{DC}$ ⇒ $\frac{r}{9}=\frac{6}{2r}$ ⇒ $r=27$.`, '2r² = 54 ⇒ r² = 27.'],
      ],
      [
        [t`$\mathcal A=2\pi r=6\sqrt3\pi\text{ cm}^2$.`, '2πr este lungimea cercului.'],
        [t`$\mathcal A=\pi r^2=729\pi\text{ cm}^2$.`, 'r² = 27, deci aria este 27π.'],
        [t`$\mathcal A=\pi r^2=9\pi\text{ cm}^2$.`, 'r² = 27.'],
      ],
    ],
  },
  's26-III5': {
    a: [
      [
        [t`Teorema lui Pitagora: $BC^2=AC^2-AB^2=64-36$.`, 'BC este ipotenuza: pătratele catetelor se adună.'],
        [t`$BC=AB+AC=6+8$.`, 'Teorema lui Pitagora folosește pătratele.'],
        [t`Teorema lui Pitagora: $BC^2=6+8$.`, 'Se adună pătratele, nu lungimile.'],
      ],
      [
        [t`$BC=\sqrt{28}=2\sqrt7$ cm.`, '36 + 64 = 100.'],
        [t`$BC=100$ cm.`, 'BC = √100.'],
        [t`$BC=50$ cm.`, '√100 = 10.'],
      ],
    ],
    b: [
      [
        [t`$QP\parallel AC$ ⇒ $\frac{BP}{BC}=\frac{BQ}{QA}=\frac24$ ⇒ $BP=5$ cm.`, 'Raportul se face cu întreaga latură BA = 6.'],
        [t`$QP\parallel AC$ ⇒ $\frac{BP}{BC}=\frac{BQ}{AC}=\frac28$ ⇒ $BP=\frac52$ cm.`, 'Teorema lui Thales: segmente de pe aceeași latură, BA.'],
        [t`$QP\parallel AC$ ⇒ $QP=AC$ ⇒ $BP=BC=10$ cm.`, 'QP este paralelă cu AC, dar mai scurtă.'],
      ],
      [
        [t`$G$ este mijlocul lui $AM$ ⇒ $GP\parallel AB$, $GP=\frac{AB}{2}=3$ cm.`, 'G este la 2/3 de vârf pe mediană, nu la mijloc.'],
        [t`$BM=5$, $MP=\frac53$ ⇒ $GP\parallel AB$, $GP=\frac{2AB}{3}=4$ cm.`, 'MP/MB = 1/3 ⇒ GP = AB/3.'],
        [t`$BM=5$, $MP=\frac53$ ⇒ $GP\parallel AC$, $GP=\frac{AC}{3}=\frac83$ cm.`, 'MG/MA = MP/MB dă GP ∥ AB.'],
      ],
      [
        [t`$BQGP$ paralelogram ⇒ $P_{BQGP}=2+2+\frac{10}{3}=\frac{22}{3}$ cm.`, 'Perimetrul are toate cele 4 laturi: 2(BQ + BP).'],
        [t`$BQGP$ pătrat ⇒ $P_{BQGP}=4\cdot2=8$ cm.`, 'BP ≠ BQ, deci nu este pătrat.'],
        [t`$BQGP$ paralelogram ⇒ $P_{BQGP}=2(2+10)=24$ cm.`, 'Latura este BP = 10/3, nu BC.'],
      ],
    ],
  },
  's26-III6': {
    a: [
      [
        [t`$P=AB^2$.`, 'Aceasta ar fi aria unui pătrat.'],
        [t`$P=3\cdot AA'$.`, 'Perimetrul bazei folosește laturile bazei.'],
        [t`$P=\frac{AB^2\sqrt3}{4}$.`, 'Aceasta este aria triunghiului echilateral.'],
      ],
      [
        [t`$P=3\cdot12=24$ cm.`, '3 · 12 = 36.'],
        [t`$P=12+12=24$ cm.`, 'Triunghiul are 3 laturi.'],
        [t`$P=3\cdot3\sqrt3=9\sqrt3$ cm.`, 'Se folosește latura bazei, AB = 12.'],
      ],
    ],
    b: [
      [
        [t`Unghiul căutat este $\angle MC'B$, deoarece $B\in(BB'C)$.`, 'Proiecția lui M pe planul (BB′C) este N, nu B.'],
        [t`Unghiul căutat este $\angle MC'C$.`, 'C nu este proiecția lui M pe planul (BB′C).'],
        [t`$MC\perp(BB'C)$, deci unghiul căutat este $\angle MC'C$.`, 'MC ⟂ AB, dar nu este perpendiculară pe planul lateral.'],
      ],
      [
        [t`$MN=MB\cos60^\circ=3$, $BN=3\sqrt3$ ⇒ $NC=12-3\sqrt3$.`, 'MN se opune unghiului B: MN = MB · sin 60°.'],
        [t`$MN=3\sqrt3$, $NC=12$ ⇒ $NC'=\sqrt{144+27}=3\sqrt{19}$ cm.`, 'NC = BC − BN = 9.'],
        [t`$MN=6$, $BN=3$ ⇒ $NC=9$, $NC'=6\sqrt3$ cm.`, 'MN = 6 · sin 60° = 3√3.'],
      ],
      [
        [t`$\operatorname{tg}\angle MC'N=\frac{NC'}{MN}=2$.`, 'tg = cateta opusă / cateta alăturată = MN / NC′.'],
        [t`$\operatorname{tg}\angle MC'N=\frac{MN}{MC'}$.`, 'MC′ este ipotenuza: acesta ar fi sinusul.'],
        [t`$\operatorname{tg}\angle MC'N=\frac{MN}{NC}=\frac{3\sqrt3}{9}=\frac{\sqrt3}{3}$.`, 'Cateta alăturată este NC′, nu NC.'],
      ],
    ],
  },

  // ─────────── EVALUARE NAȚIONALĂ 2026 ───────────
  'e26-III1': {
    a: [
      [
        [t`Dacă mingea costă $153$ lei, copiii strâng $153+30=183$ lei.`, 'Lipsesc 30 lei, deci au strâns mai puțin decât prețul.'],
        [t`Dacă mingea costă $153$ lei, copiii strâng $153$ lei.`, 'Cu banii strânși mai lipsesc 30 lei.'],
        [t`Dacă mingea costă $153$ lei, fiecare dă $153:18=8{,}5$ lei.`, 'Mai întâi scădem suma care lipsește.'],
      ],
      [
        [t`$123=18\cdot6+15$, deci sunt $6$ copii și este posibil.`, 'Restul trebuie să fie 0.'],
        [t`$123$ se împarte la $3$, deci este posibil.`, 'Suma strânsă trebuie să se împartă la 18.'],
        [t`$153=18\cdot8+9$ nu se împarte la $18$, deci nu este posibil.`, 'Verificăm suma strânsă, 123, nu prețul mingii.'],
      ],
    ],
    b: [
      [
        [t`Fie $n$ numărul copiilor: prețul $=18n-30$ și prețul $=24n+12$.`, 'Când lipsesc bani, prețul e mai mare decât suma strânsă: +30.'],
        [t`Fie $n$ numărul copiilor: prețul $=18n+30$ și prețul $=24n+12$.`, 'Când sunt bani în plus, prețul e mai mic decât suma strânsă: −12.'],
        [t`Fie $n$ numărul copiilor: prețul $=18+30n$ și prețul $=24-12n$.`, 'Suma strânsă este n · (suma dată de fiecare).'],
      ],
      [
        [t`$18n+30=24n-12$ ⇒ $6n=18$ ⇒ $n=3$.`, '30 + 12 = 42.'],
        [t`$18n+30=24n-12$ ⇒ $42n=18$.`, 'Separăm termenii cu n: 24n − 18n = 6n.'],
        [t`$18n+30=24n-12$ ⇒ $6n=42$ ⇒ $n=6$.`, '42 : 6 = 7.'],
      ],
      [
        [t`Prețul mingii: $18\cdot7=126$ lei.`, 'Se adaugă cei 30 lei care lipsesc.'],
        [t`Prețul mingii: $24\cdot7=168$ lei.`, 'Se scad cei 12 lei în plus.'],
        [t`Prețul mingii: $18\cdot7-30=96$ lei.`, 'Cei 30 lei lipsesc, deci se adună.'],
      ],
    ],
  },
  'e26-III2': {
    a: [
      [
        [t`$E(x)=\frac{x+1+7-3x}{(x-2)(x-3)}$.`, 'Fiecare numărător se amplifică cu factorul care îi lipsește.'],
        [t`$E(x)=\frac{x(x-2)+(x-3)+7-3x}{(x-2)(x-3)}=\frac{x^2-4x-4}{(x-2)(x-3)}$.`, '−3 + 7 = +4.'],
        [t`$E(x)=\frac{x(x-3)+(x-2)+7-3x}{(x-2)(x-3)}$.`, 'x/(x − 3) se amplifică cu (x − 2), iar 1/(x − 2) cu (x − 3).'],
      ],
      [
        [t`$=\frac{(x+2)^2}{(x-2)(x-3)}$.`, 'x² − 4x + 4 = (x − 2)².'],
        [t`$=\frac{(x-2)^2}{(x-2)(x-3)}=\frac{1}{x-3}$.`, '(x − 2)² se simplifică o singură dată cu (x − 2).'],
        [t`$=\frac{x^2-4x+4}{x^2-6}$.`, '(x − 2)(x − 3) = x² − 5x + 6; și trebuie descompus pentru simplificare.'],
      ],
    ],
    b: [
      [
        [t`$E(4)=\frac{4-2}{4-3}=\frac12$.`, '2/1 = 2.'],
        [t`$E(4)=\frac{4-3}{4-2}=\frac12$.`, 'Numărătorul este x − 2, numitorul x − 3.'],
        [t`$E(4)=\frac{4}{1}=4$.`, 'Numărătorul este 4 − 2 = 2.'],
      ],
      [
        [t`$A=2^n+2^{n+3}=2^{2n+3}$.`, 'Exponenții se adună doar la înmulțire.'],
        [t`$A=2^n+2^{n+3}=2^n(1+3)=4\cdot2^n$.`, '2ⁿ⁺³ = 2ⁿ · 2³ = 8 · 2ⁿ.'],
        [t`$A=2^n+2^{n+3}=2^n\cdot2^3=8\cdot2^n$.`, 'Factor comun: 2ⁿ(1 + 2³) = 9 · 2ⁿ.'],
      ],
      [
        [t`$A=9\cdot2^n$ se divide cu $9$, deci și cu $18$.`, 'Mai trebuie un factor 2: îl dă 2ⁿ, pentru n ≥ 1.'],
        [t`$A=9\cdot2^n=18^n$, divizibil cu $18$.`, '9 · 2ⁿ ≠ 18ⁿ.'],
        [t`Pentru $n=0$: $A=9\cdot1$, deci $A$ se divide cu $18$.`, 'n ∈ ℕ*, iar 9 nu se divide cu 18.'],
      ],
    ],
  },
  'e26-III3': {
    a: [
      [
        [t`$f(1)=3\cdot1+6=9$.`, 'f(x) = 3x − 6.'],
        [t`$f(1)=1-6=-5$.`, '3 · 1 = 3.'],
        [t`$f(1)=3-6=3$.`, '3 − 6 = −3.'],
      ],
      [
        [t`$f(3)=9-6=3$ ⇒ $f(1)+f(3)=6$.`, '−3 + 3 = 0.'],
        [t`$f(3)=3\cdot3=9$ ⇒ $f(1)+f(3)=6$.`, 'Nu uităm termenul −6.'],
        [t`$f(1)+f(3)=f(4)=6$.`, 'f(a) + f(b) ≠ f(a + b).'],
      ],
    ],
    b: [
      [
        [t`$A(0,-6)$ și $B(2,0)$.`, 'A ∈ Ox (y = 0), B ∈ Oy (x = 0).'],
        [t`$f(x)=0$ ⇒ $A(-2,0)$; $f(0)=6$ ⇒ $B(0,6)$.`, '3x − 6 = 0 ⇒ x = 2; f(0) = −6.'],
        [t`$f(x)=0$ ⇒ $A(2,0)$; $f(0)=6$ ⇒ $B(0,6)$.`, 'f(0) = 3 · 0 − 6 = −6.'],
      ],
      [
        [t`$AB=OA+OB=2+6=8$.`, 'AB este ipotenuza: teorema lui Pitagora.'],
        [t`$AB=\sqrt{6^2-2^2}=\sqrt{32}=4\sqrt2$.`, 'AB este ipotenuza: pătratele se adună.'],
        [t`$AB=\sqrt{2^2+6^2}=\sqrt{40}=4\sqrt{10}$.`, '√40 = √(4 · 10) = 2√10.'],
      ],
      [
        [t`$OM$ este mediană ⇒ $OM=AB=2\sqrt{10}$.`, 'Mediana din unghiul drept este jumătate din ipotenuză.'],
        [t`$OM=\frac{OA+OB}{2}=4$.`, 'Nu se face media catetelor.'],
        [t`$M(1,-3)$ ⇒ $OM=1+3=4$.`, 'OM = √(1² + 3²) = √10.'],
      ],
    ],
  },
  'e26-III4': {
    a: [
      [
        [t`$M$ mijlocul coardei ⇒ $OM=MA$.`, 'Raza prin mijlocul coardei este perpendiculară pe coardă, nu egală cu jumătatea ei.'],
        [t`$M$ mijlocul coardei ⇒ $\triangle OMA$ este echilateral.`, 'OA = 6 și OM = 3: nu este echilateral.'],
        [t`$M$ mijlocul coardei ⇒ $OM\parallel AB$.`, 'OM este perpendiculară pe AB.'],
      ],
      [
        [t`$AM=\sqrt{OA^2+OM^2}=\sqrt{45}=3\sqrt5$ cm.`, 'OA este ipotenuza: pătratele se scad.'],
        [t`$AM=OA-OM=6-3=3$ cm.`, 'Se aplică teorema lui Pitagora.'],
        [t`$AM=\sqrt{36-9}=\sqrt{27}=9\sqrt3$ cm.`, '√27 = 3√3.'],
      ],
    ],
    b: [
      [
        [t`$AB\perp CD$ ⇒ $AC\perp BD$.`, 'Perpendicularitatea lui AB pe CD nu implică AC ⟂ BD.'],
        [t`Fie $E$ diametral opus lui $B$: $\angle BAE=45^\circ$.`, 'Unghiul înscris în semicerc are 90°.'],
        [t`$ABCD$ este pătrat, deci $AC=BD$.`, 'Nimic din enunț nu arată că ABCD e pătrat.'],
      ],
      [
        [t`$AE\parallel CD$ ⇒ $AC=CD$.`, 'Coardele paralele cuprind arce congruente: AC = DE.'],
        [t`$AE\parallel CD$ ⇒ $AE=CD$.`, 'Coardele paralele nu au neapărat lungimi egale.'],
        [t`$AE\parallel CD$ ⇒ $AC\parallel DE$.`, 'AC și DE sunt laturile neparalele (egale) ale unui trapez isoscel.'],
      ],
      [
        [t`$\angle BDE=90^\circ$ ⇒ $BD^2+DE^2=BE^2=6^2=36$.`, 'BE este diametru: BE = 12.'],
        [t`$\angle BDE=90^\circ$ ⇒ $BD+DE=BE=12$.`, 'Teorema lui Pitagora folosește pătratele.'],
        [t`$\angle BDE=90^\circ$ ⇒ $BD^2=DE^2+BE^2$.`, 'BE este ipotenuza (se opune unghiului drept).'],
      ],
    ],
  },
  'e26-III5': {
    a: [
      [
        [t`$ATND$ dreptunghi ⇒ $TN=AB=10$ cm.`, 'TN ∥ AD, deci TN = AD = 8 cm.'],
        [t`$TN$ linie mijlocie ⇒ $TN=\frac{AD}{2}=4$ cm.`, 'T și N sunt pe laturile opuse AB și CD: TN = AD.'],
        [t`$AT=5$ și $DN=4$ ⇒ $ATND$ este trapez.`, 'DN = CD/2 = 5.'],
      ],
      [
        [t`$P_{ATND}=5+8=13$ cm.`, 'Paralelogramul are 4 laturi: 2(5 + 8).'],
        [t`$P_{ATND}=2(10+8)=36$ cm.`, 'AT = 5, nu 10.'],
        [t`$P_{ATND}=5\cdot8=40$ cm.`, 'Perimetrul este o sumă.'],
      ],
    ],
    b: [
      [
        [t`$AM\cap DC=\{P\}$: $\triangle ABM\sim\triangle PCM$ cu raportul $2$ ⇒ $CP=5$ cm.`, 'M este mijlocul lui BC: triunghiurile sunt congruente.'],
        [t`$AM\cap DC=\{P\}$: $CP=CN=5$ cm și $AM=MP$.`, 'ΔABM ≡ ΔPCM ⇒ CP = AB = 10 cm.'],
        [t`$AM=MP$, deci $P$ coincide cu $N$.`, 'P este pe prelungirea lui DC, dincolo de C.'],
      ],
      [
        [t`$\triangle QAB\sim\triangle QPN$ ⇒ $\frac{AQ}{QP}=\frac{AB}{NP}=\frac{10}{5}=2$.`, 'NP = NC + CP = 5 + 10 = 15.'],
        [t`$\triangle QAB\sim\triangle QPN$ ⇒ $\frac{AQ}{QP}=\frac{NP}{AB}=\frac32$.`, 'Laturile corespunzătoare: AQ ↔ QP și AB ↔ PN.'],
        [t`$\triangle QAB\sim\triangle QPD$ ⇒ $\frac{AQ}{QP}=\frac{AB}{DP}=\frac{10}{20}=\frac12$.`, 'Q este pe BN, deci triunghiul asemenea este QPN.'],
      ],
      [
        [t`$AQ=\frac23AM$, $QM=\frac13AM$ ⇒ $\frac{AQ}{QM}=2$.`, 'AQ = (2/5)·AP și AP = 2·AM ⇒ AQ = (4/5)·AM.'],
        [t`$\frac{AQ}{QM}=\frac{AQ}{QP}=\frac23$.`, 'QM ≠ QP.'],
        [t`$AQ=\frac25AM$, $QM=\frac35AM$ ⇒ $\frac{AQ}{QM}=\frac23$.`, 'AQ este 2/5 din AP, nu din AM.'],
      ],
    ],
  },
  'e26-III6': {
    a: [
      [
        [t`$\mathcal A_\ell=\mathcal A_b\cdot h$, $\mathcal A_b=16\text{ cm}^2$.`, 'A_b · h este volumul prismei.'],
        [t`$\mathcal A_\ell=P_b\cdot h$, $P_b=8$ cm.`, 'Perimetrul pătratului: 4 · 4 = 16 cm.'],
        [t`$\mathcal A_\ell=2\mathcal A_b+P_b\cdot h$.`, 'Aceasta este aria totală.'],
      ],
      [
        [t`$\mathcal A_\ell=16\cdot4\sqrt2=20\sqrt2\text{ cm}^2$.`, '16 · 4 = 64.'],
        [t`$\mathcal A_\ell=16+4\sqrt2\text{ cm}^2$.`, 'Perimetrul se înmulțește cu înălțimea.'],
        [t`$\mathcal A_\ell=\frac{16\cdot4\sqrt2}{2}=32\sqrt2\text{ cm}^2$.`, 'Nu se împarte la 2.'],
      ],
    ],
    b: [
      [
        [t`$C'\in(C'BD)$, deci distanța este $A'C'$.`, 'Distanța se ia pe perpendiculara pe plan, nu pe un segment oarecare.'],
        [t`$O=AC\cap BD$; distanța de la $A'$ la plan este $A'O$.`, 'A′O nu este perpendiculară pe planul (C′BD).'],
        [t`Distanța este muchia $AA'$, perpendiculară pe bază.`, 'AA′ ⟂ (ABC), nu pe planul (C′BD).'],
      ],
      [
        [t`$OC'=\sqrt{OC^2+CC'^2}=\sqrt{4+32}=6$ cm.`, 'OC = 2√2, deci OC² = 8.'],
        [t`$OC'=OC+CC'=2\sqrt2+4\sqrt2=6\sqrt2$ cm.`, 'Se aplică teorema lui Pitagora în ΔOCC′.'],
        [t`$OC'=\sqrt{CC'^2-OC^2}=\sqrt{32-8}=2\sqrt6$ cm.`, 'OC′ este ipotenuza: pătratele se adună.'],
      ],
      [
        [t`$\mathcal A_{A'OC'}=16$ ⇒ $A'P=\frac{16}{2\sqrt{10}}=\frac{4\sqrt{10}}{5}$ cm.`, 'A′P = 2 · Aria / OC′.'],
        [t`$A'P=\frac{AA'}{2}=2\sqrt2$ cm.`, 'A′P se află scriind aria lui A′OC′ în două moduri.'],
        [t`$\mathcal A_{A'OC'}=\frac{A'C'\cdot OC'}{2}$ ⇒ $A'P=\frac{A'C'\cdot OC'}{OC'}=4\sqrt2$ cm.`, 'Înălțimea din O pe A′C′ este AA′, nu OC′.'],
      ],
    ],
  },
};
