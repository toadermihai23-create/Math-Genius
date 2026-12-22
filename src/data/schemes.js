// Scheme de înțelegere și de rezolvare pentru problemele de geometrie, pe tipuri.
//
// Fiecare schemă are:
//   fig  – desenul-tip (format GeoFig: P puncte, base forme; vezi geo-figs.js)
//   know – ce caut în enunț (datele)
//   ask  – ce se cere de obicei
//   link – teoremele / formulele care leagă datele de cerință
//   plan – drumul de rezolvare (schema de rezolvare)
//   trap – greșeala frecventă
const t = String.raw;
const s3 = Math.sqrt(3);

const hex = Object.fromEntries(['A', 'B', 'C', 'D', 'E', 'F'].map((n, i) => [n, [3 * Math.cos((i * Math.PI) / 3), 3 * Math.sin((i * Math.PI) / 3)]]));

export const SCHEMES = {
  segmente: {
    fig: { P: { A: [0, 0], M: [3, 0], B: [6, 0], C: [9, 0] }, base: [['s', 'A', 'C'], ['dot', 'M'], ['dot', 'B'], ['lbl', 'A', 'M', 'a'], ['lbl', 'M', 'B', 'a'], ['lbl', 'B', 'C', 'b']] },
    know: ['ordinea punctelor pe dreaptă', 'lungimi sau rapoarte între segmente', 'mijloace, simetrice'],
    ask: 'lungimea unui segment, mijlocul sau simetricul unui punct',
    link: [t`$M$ mijlocul lui $[AB]$ $\iff AM=MB=\frac{AB}{2}$`, t`$B$ simetricul lui $A$ față de $M$ $\iff M$ este mijlocul lui $[AB]$`, t`$AC=AB+BC$ când $B$ este între $A$ și $C$`],
    plan: ['Desenează punctele, în ordinea din enunț, pe o dreaptă.', 'Scrie pe desen lungimile cunoscute (sau o unitate $u$).', 'Exprimă segmentul cerut ca sumă / diferență de segmente cunoscute.', 'Calculează și verifică pe desen.'],
    trap: 'Ordinea punctelor contează: desenează înainte să calculezi.',
  },
  'unghiuri-paralele': {
    fig: {
      P: { _a1: [0, 0], _a2: [8, 0], _b1: [0, 3], _b2: [8, 3], _s1: [2, -1.2], _s2: [6, 4.2], M: [2.889, 0], N: [5.111, 3] },
      lab: { M: 'se', N: 'nw' },
      base: [['s', '_a1', '_a2'], ['s', '_b1', '_b2'], ['s', '_s1', '_s2'], ['ang', '_a2', 'M', 'N'], ['ang', '_b1', 'N', 'M'], ['txt', '_a2', 'a'], ['txt', '_b2', 'b']],
    },
    know: ['două drepte paralele $a\\parallel b$ și o secantă', 'măsura unui unghi (sau o relație între unghiuri)'],
    ask: 'măsura altui unghi format de drepte cu secanta',
    link: [t`alterne interne / alterne externe / corespondente: congruente`, t`interne (externe) de aceeași parte a secantei: suma $180^\circ$`, t`opuse la vârf: congruente; adiacente pe o dreaptă: suma $180^\circ$`],
    plan: ['Marchează pe desen unghiul cunoscut și unghiul cerut.', 'Recunoaște perechea de unghiuri (alterne, corespondente, interne de aceeași parte…).', 'Aplică proprietatea: egalitate sau sumă de $180^\\circ$.', 'Calculează măsura cerută.'],
    trap: 'Unghiurile interne de aceeași parte NU sunt congruente — sunt suplementare.',
  },
  'perimetru-unghiuri': {
    fig: { P: { A: [1.5, 3.2], B: [0, 0], C: [6, 0] }, base: [['s', 'A', 'B', 'C', 'A'], ['ang', 'C', 'B', 'A'], ['ang', 'A', 'C', 'B'], ['ang', 'B', 'A', 'C'], ['lbl', 'B', 'C', 'a'], ['lbl', 'A', 'C', 'b'], ['lbl', 'A', 'B', 'c']] },
    know: ['laturi (sau relații între laturi)', 'unghiuri sau tipul triunghiului (isoscel, echilateral, dreptunghic)'],
    ask: 'perimetrul, o latură sau un unghi',
    link: [t`$m(\hat A)+m(\hat B)+m(\hat C)=180^\circ$`, t`$P=a+b+c$`, t`isoscel: unghiurile de la bază congruente; echilateral: toate de $60^\circ$`, t`unghiul exterior = suma celor două interioare neadiacente`],
    plan: ['Desenează triunghiul și marchează laturile / unghiurile egale.', 'Scrie relația potrivită (suma unghiurilor sau perimetrul).', 'Înlocuiește datele și rezolvă ecuația obținută.', 'Verifică: unghiuri pozitive, inegalitatea triunghiului.'],
    trap: 'La isoscel, verifică dacă unghiul dat este cel din vârf sau unul de la bază.',
  },
  'centru-greutate': {
    fig: {
      P: { A: [2, 4.5], B: [0, 0], C: [7, 0], M: [3.5, 0], N: [4.5, 2.25], P: [1, 2.25], G: [3, 1.5] },
      lab: { G: 'e' },
      base: [['f', 'A', 'B', 'M'], ['s', 'A', 'B', 'C', 'A'], ['s', 'A', 'M'], ['s', 'B', 'N'], ['s', 'C', 'P'], ['dot', 'G']],
    },
    know: ['o mediană / mijlocul unei laturi', 'aria triunghiului sau lungimea medianei'],
    ask: 'aria unei părți, distanța de la $G$ la vârf sau la latură',
    link: [t`$AG=\frac{2}{3}AM$, $\ GM=\frac{1}{3}AM$`, t`mediana împarte triunghiul în două triunghiuri de arii egale`, t`cele trei mediane formează 6 triunghiuri de arii egale ($\frac{\mathcal A}{6}$)`],
    plan: ['Identifică mijloacele laturilor și trasează medianele.', 'Pentru lungimi: folosește raportul $2:1$ de la vârf.', 'Pentru arii: triunghiuri cu aceeași înălțime și baze egale au arii egale.', 'Calculează partea cerută din aria totală.'],
    trap: '$G$ este la $\\frac{2}{3}$ de VÂRF, nu de latură.',
  },
  asemanare: {
    fig: { P: { A: [2, 4], B: [0, 0], C: [6, 0], M: [1.2, 2.4], N: [3.6, 2.4] }, base: [['f', 'A', 'M', 'N'], ['s', 'A', 'B', 'C', 'A'], ['s', 'M', 'N']] },
    know: ['o paralelă la o latură ($MN\\parallel BC$) sau unghiuri congruente', 'lungimi pe laturi'],
    ask: 'o lungime, un raport sau raportul ariilor',
    link: [t`Thales: $\frac{AM}{MB}=\frac{AN}{NC}$`, t`T.F.A.: $\triangle AMN\sim\triangle ABC \Rightarrow \frac{AM}{AB}=\frac{AN}{AC}=\frac{MN}{BC}=k$`, t`raportul ariilor $=k^2$`],
    plan: ['Găsește cele două triunghiuri asemenea (paralelă sau două unghiuri congruente).', 'Scrie vârfurile în ordinea corespunzătoare.', 'Scrie șirul de rapoarte egale și alege raportul care conține necunoscuta.', 'Rezolvă proporția.'],
    trap: 'Laturile omoloage se opun unghiurilor congruente — nu le împerechea după poziție.',
  },
  pitagora: {
    fig: { P: { A: [0, 0], B: [4, 0], C: [0, 3] }, base: [['s', 'A', 'B', 'C', 'A'], ['ra', 'B', 'A', 'C'], ['lbl', 'A', 'B', 'c'], ['lbl', 'A', 'C', 'b'], ['lbl', 'B', 'C', 'a']] },
    know: ['un unghi drept', 'două laturi ale triunghiului dreptunghic'],
    ask: 'a treia latură (sau o diagonală, o înălțime)',
    link: [t`$a^2=b^2+c^2$ (ipotenuza$^2$ = suma pătratelor catetelor)`, t`triplete: $3,4,5$; $\ 5,12,13$; $\ 6,8,10$; $\ 8,15,17$`, t`reciproca: dacă $a^2=b^2+c^2$, triunghiul este dreptunghic`],
    plan: ['Găsește (sau construiește) triunghiul dreptunghic care conține segmentul cerut.', 'Identifică ipotenuza — latura opusă unghiului drept.', 'Scrie teorema lui Pitagora cu datele.', 'Calculează și extrage radicalul.'],
    trap: 'Ipotenuza este cea mai lungă latură; nu aduna pătratul ei cu al unei catete.',
  },
  trigonometrie: {
    fig: { P: { A: [0, 0], B: [4, 0], C: [0, 3] }, base: [['s', 'A', 'B', 'C', 'A'], ['ra', 'B', 'A', 'C'], ['ang', 'C', 'B', 'A'], ['lbl', 'A', 'C', 'opusă'], ['lbl', 'A', 'B', 'alăturată'], ['lbl', 'B', 'C', 'ipotenuză']] },
    know: ['un unghi ascuțit (sau un raport trigonometric)', 'o latură'],
    ask: 'o altă latură sau măsura unui unghi',
    link: [t`$\sin B=\frac{\text{opusă}}{\text{ip}},\ \cos B=\frac{\text{alăturată}}{\text{ip}},\ \operatorname{tg}B=\frac{\text{opusă}}{\text{alăturată}}$`, t`$\sin 30^\circ=\frac12,\ \sin 45^\circ=\frac{\sqrt2}{2},\ \sin 60^\circ=\frac{\sqrt3}{2}$`, t`$\sin^2x+\cos^2x=1$`],
    plan: ['Marchează unghiul și numește laturile: opusă, alăturată, ipotenuză.', 'Alege funcția care leagă latura cunoscută de cea cerută.', 'Înlocuiește valoarea din tabel.', 'Rezolvă ecuația obținută.'],
    trap: '„Opusă” și „alăturată” se schimbă când schimbi unghiul.',
  },
  'relatii-metrice': {
    fig: { P: { B: [0, 0], C: [5, 0], A: [1.8, 2.4], D: [1.8, 0] }, lab: { D: 's' }, base: [['s', 'A', 'B', 'C', 'A'], ['s', 'A', 'D'], ['ra', 'B', 'A', 'C'], ['ra', 'A', 'D', 'C']] },
    know: ['triunghi dreptunghic în $A$ cu înălțimea $AD$', 'proiecțiile $BD$, $DC$ sau catete'],
    ask: 'înălțimea, o catetă sau o proiecție',
    link: [t`teorema înălțimii: $AD^2=BD\cdot DC$`, t`teorema catetei: $AB^2=BD\cdot BC,\ AC^2=DC\cdot BC$`, t`$AD=\frac{AB\cdot AC}{BC}$`],
    plan: ['Marchează unghiul drept și piciorul înălțimii pe ipotenuză.', 'Vezi ce știi: proiecții, catete sau ipotenuză.', 'Alege relația care conține necunoscuta și datele.', 'Calculează; verifică cu Pitagora.'],
    trap: 'Proiecția catetei $AB$ este $BD$ (lângă $B$), nu $DC$.',
  },
  'arii-patrulatere': {
    fig: { P: { A: [0, 0], B: [8, 0], C: [6, 3], D: [2, 3], E: [2, 0] }, lab: { E: 's' }, base: [['s', 'A', 'B', 'C', 'D', 'A'], ['d', 'D', 'E'], ['ra', 'D', 'E', 'B'], ['lbl', 'A', 'B', 'B'], ['lbl', 'D', 'C', 'b'], ['lbl', 'D', 'E', 'h']] },
    know: ['tipul patrulaterului', 'laturi, diagonale sau înălțime'],
    ask: 'aria sau perimetrul',
    link: [t`trapez: $\mathcal A=\frac{(B+b)\cdot h}{2}$`, t`paralelogram: $\mathcal A=b\cdot h$; dreptunghi: $L\cdot l$; pătrat: $l^2=\frac{d^2}{2}$`, t`romb: $\mathcal A=\frac{d_1\cdot d_2}{2}$`],
    plan: ['Recunoaște patrulaterul și formula ariei lui.', 'Dacă lipsește înălțimea, coboar-o și folosește un triunghi dreptunghic.', 'Înlocuiește în formulă.', 'Scrie unitatea de măsură (cm²).'],
    trap: 'Înălțimea trapezului este perpendiculara între baze, nu latura oblică.',
  },
  'probleme-patrulatere': {
    fig: { P: { A: [0, 0], B: [8, 0], C: [8, 5], D: [0, 5], O: [4, 2.5] }, lab: { O: 's' }, base: [['s', 'A', 'B', 'C', 'D', 'A'], ['s', 'A', 'C'], ['s', 'B', 'D'], ['dot', 'O']] },
    know: ['proprietățile patrulaterului (laturi, unghiuri, diagonale)', 'puncte pe laturi (mijloace, rapoarte)'],
    ask: 'o lungime, un raport de arii, coliniaritate sau perpendicularitate',
    link: [t`paralelogram: diagonalele se înjumătățesc`, t`dreptunghi: diagonale congruente; romb: diagonale perpendiculare`, t`linia mijlocie: $MN=\frac{B+b}{2}$ (trapez), $\frac{BC}{2}$ (triunghi)`],
    plan: ['Desenează figura mare și marchează toate datele.', 'Împarte figura în triunghiuri cunoscute (dreptunghice, asemenea).', 'Aplică proprietățile patrulaterului + o teoremă (Pitagora, Thales, asemănare).', 'La „arată că”: pornește de la ce trebuie demonstrat și leagă de date.'],
    trap: 'Nu presupune proprietăți din desen (ex. unghi drept) dacă nu rezultă din date.',
  },
  'unghiuri-cerc': {
    fig: {
      P: { O: [0, 0], A: [-2.598, -1.5], B: [2.598, -1.5], C: [-0.521, 2.954] },
      lab: { O: 'n' },
      base: [['c', 'O', 3], ['s', 'A', 'C', 'B'], ['s', 'A', 'O', 'B'], ['ang', 'A', 'C', 'B'], ['ang', 'A', 'O', 'B']],
    },
    know: ['arce sau unghiuri la centru', 'puncte pe cerc'],
    ask: 'măsura unui unghi înscris, la centru sau a unui arc',
    link: [t`unghi la centru = măsura arcului cuprins`, t`unghi înscris = $\frac{\text{arcul cuprins}}{2}$`, t`unghiul înscris în semicerc are $90^\circ$`, t`patrulater inscriptibil: unghiuri opuse suplementare`],
    plan: ['Identifică vârful unghiului: în centru sau pe cerc.', 'Găsește arcul cuprins între laturile unghiului.', 'Aplică regula (egal cu arcul / jumătate din arc).', 'Folosește suma arcelor: $360^\\circ$.'],
    trap: 'Unghiul înscris este JUMĂTATE din arc, cel la centru este EGAL cu arcul.',
  },
  'probleme-cerc': {
    fig: {
      P: { O: [0, 0], A: [-2.4, -1.8], B: [2.4, -1.8], M: [0, -1.8] },
      lab: { O: 'n', M: 's' },
      base: [['c', 'O', 3], ['s', 'A', 'B'], ['s', 'O', 'A'], ['s', 'O', 'B'], ['d', 'O', 'M'], ['ra', 'O', 'M', 'B'], ['lbl', 'O', 'B', 'R']],
    },
    know: ['raza / diametrul', 'o coardă sau o tangentă'],
    ask: 'lungimea unei coarde, distanța de la centru, aria discului / lungimea cercului',
    link: [t`$OM\perp AB \Rightarrow AM=MB$ și $R^2=OM^2+AM^2$`, t`tangenta este perpendiculară pe rază în punctul de contact`, t`$L=2\pi R,\quad \mathcal A=\pi R^2$`],
    plan: ['Unește centrul cu capetele coardei (raze) — apare un triunghi isoscel.', 'Coboară perpendiculara din centru pe coardă: o împarte în două.', 'Aplică Pitagora în triunghiul dreptunghic format.', 'Calculează lungimea / aria cerută.'],
    trap: 'Raza este din centru până PE cerc — nu jumătate din coardă.',
  },
  'poligoane-regulate': {
    fig: {
      P: { O: [0, 0], ...hex, M: [2.25, 1.299] },
      lab: { O: 'w', M: 'ne' },
      base: [['c', 'O', 3], ['s', 'A', 'B', 'C', 'D', 'E', 'F', 'A'], ['s', 'O', 'A'], ['s', 'O', 'B'], ['d', 'O', 'M'], ['ra', 'O', 'M', 'B'], ['lbl', 'O', 'A', 'R']],
    },
    know: ['numărul de laturi', 'latura, raza sau apotema'],
    ask: 'latura, apotema, perimetrul sau aria',
    link: [t`hexagon: $l_6=R,\ a_6=\frac{R\sqrt3}{2},\ \mathcal A=\frac{3l^2\sqrt3}{2}$`, t`pătrat: $l_4=R\sqrt2,\ a_4=\frac{R\sqrt2}{2}$`, t`triunghi echilateral: $l_3=R\sqrt3,\ a_3=\frac{R}{2}$`],
    plan: ['Unește centrul cu două vârfuri vecine: triunghi isoscel (la hexagon: echilateral).', 'Apotema = înălțimea acestui triunghi.', 'Aplică formula potrivită numărului de laturi.', 'Aria = numărul de laturi × aria unui triunghi.'],
    trap: 'Doar la hexagon latura este egală cu raza.',
  },
  'unghiuri-spatiu': {
    fig: {
      P: { A: [0, 0, 0], B: [4, 0, 0], C: [4, 4, 0], D: [0, 4, 0], "A'": [0, 0, 4], "B'": [4, 0, 4], "C'": [4, 4, 4], "D'": [0, 4, 4] },
      base: [['s', 'A', 'B', 'C'], ['d', 'C', 'D', 'A'], ['d', 'D', "D'"], ['s', 'A', "A'"], ['s', 'B', "B'"], ['s', 'C', "C'"], ['s', "A'", "B'", "C'", "D'", "A'"], ['d', 'A', 'C'], ['s', "A'", "C'"]],
    },
    know: ['corpul (cub, prismă, piramidă) și dreptele sau planele', 'muchii paralele, perpendiculare'],
    ask: 'măsura unghiului dintre două drepte sau dintre o dreaptă și un plan',
    link: [t`drepte necoplanare: înlocuiește una cu o paralelă prin punctul celeilalte`, t`dreaptă–plan: unghiul cu proiecția ei pe plan`, t`în cub: diagonalele fețelor au lungimea $l\sqrt2$`],
    plan: ['Desenează corpul și marchează dreptele.', 'Mută o dreaptă paralel până intersectează cealaltă.', 'Găsește triunghiul care conține unghiul (des: echilateral sau dreptunghic).', 'Calculează unghiul ($60^\\circ$, $45^\\circ$, $90^\\circ$ sau din trigonometrie).'],
    trap: 'Două drepte necoplanare nu se intersectează: unghiul se măsoară după o translație.',
  },
  'arii-volume': {
    fig: {
      P: { A: [-3, -3, 0], B: [3, -3, 0], C: [3, 3, 0], D: [-3, 3, 0], O: [0, 0, 0], V: [0, 0, 5], M: [0, -3, 0] },
      lab: { O: 'e', M: 's' },
      base: [['s', 'A', 'B', 'C'], ['d', 'C', 'D', 'A'], ['s', 'V', 'A'], ['s', 'V', 'B'], ['s', 'V', 'C'], ['d', 'V', 'D'], ['d', 'V', 'O'], ['d', 'O', 'M'], ['s', 'V', 'M'], ['ra', 'V', 'O', 'M']],
    },
    know: ['corpul și baza lui', 'muchia bazei, înălțimea, apotema sau muchia laterală'],
    ask: 'aria laterală, aria totală sau volumul',
    link: [t`prismă: $\mathcal A_l=P_b\cdot h,\ V=\mathcal A_b\cdot h$`, t`piramidă: $\mathcal A_l=\frac{P_b\cdot a_p}{2},\ V=\frac{\mathcal A_b\cdot h}{3}$`, t`$a_p^2=h^2+a_b^2$ (triunghiul $VOM$)`],
    plan: ['Desenează corpul și triunghiul dreptunghic „ascuns” (ex. $VOM$).', 'Calculează ce lipsește (apotema / înălțimea) cu Pitagora.', 'Calculează aria bazei și perimetrul ei.', 'Aplică formula ariei sau a volumului.'],
    trap: 'Apotema piramidei ($VM$) ≠ înălțimea piramidei ($VO$).',
  },
  'distante-spatiu': {
    fig: {
      P: { A: [0, 0, 0], B: [6, 0, 0], C: [6, 4, 0], D: [0, 4, 0], M: [0, 0, 4], E: [1.846, 2.769, 0] },
      lab: { E: 'e' },
      base: [['s', 'A', 'B', 'C', 'D', 'A'], ['s', 'M', 'A'], ['s', 'M', 'B'], ['s', 'M', 'D'], ['d', 'B', 'D'], ['d', 'A', 'E'], ['s', 'M', 'E'], ['ra', 'A', 'E', 'D'], ['ra', 'M', 'A', 'B']],
    },
    know: ['o dreaptă perpendiculară pe un plan', 'o dreaptă din plan'],
    ask: 'distanța de la un punct la o dreaptă / la un plan',
    link: [t`T3⊥: $MA\perp(ABC),\ AE\perp BD \Rightarrow ME\perp BD$`, t`$d(M,BD)=ME=\sqrt{MA^2+AE^2}$`, t`distanța punct–plan = lungimea perpendicularei pe plan`],
    plan: ['Găsește perpendiculara pe plan (aici $MA$).', 'Din piciorul ei, coboară perpendiculara pe dreapta din plan ($AE$).', 'Aplică teorema celor trei perpendiculare: $ME$ este distanța.', 'Calculează $AE$ (arie / înălțime) și apoi $ME$ cu Pitagora.'],
    trap: 'Distanța este pe PERPENDICULARĂ — nu orice segment până la dreaptă.',
  },
};

export const schemeFor = (ex) => SCHEMES[ex.type] || null;

// Pașii exercițiului, pe scurt — schema de rezolvare a problemei concrete
export const planOf = (ex) =>
  ex.kind === 'mc'
    ? ex.steps.map((st) => st.ok)
    : ex.parts.map((p) => ({ label: p.label, steps: p.steps.map((st) => st.text) }));
