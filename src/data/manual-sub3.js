// Probleme de tip Subiectul III construite după exercițiile din manualele digitale (cls. VI–VIII),
// pentru capitolele care nu aveau probleme de Subiectul III în subiectele de examen.
// Fiecare problemă: a) 2p, b) 3p; pași pe structura barem-ului (1p/pas), fiecare pas cu
// 3 variante greșite (alts) → elevul alege din 4. La geometrie: figură construită pas cu pas.
const t = String.raw;
const PB = (src, o) => ({ points: 5, kind: 'open', subject: 'III', source: src, ...o });
// pas: [text, why, [[greșit, de ce], ×3]]
const S = (text, why, alts) => ({ text, points: 1, why, alts: alts.map(([a, w]) => ({ text: a, why: w })) });
const M6 = (u) => `Manual cls. a VI-a · Unitatea ${u} · tip Sub. III`;
const M7 = (u) => `Manual cls. a VII-a · Unitatea ${u} · tip Sub. III`;
const M8 = (u) => `Manual cls. a VIII-a · Unitatea ${u} · tip Sub. III`;
const s3 = Math.sqrt(3);

export const MANUAL_III = [
  // ─────────── Fracții, procente, proporții ───────────
  PB(M6(2), {
    id: 'mn3-procente', chapter: 'rationale', type: 'procente',
    statement: t`Prețul unei biciclete s-a mărit cu $20\%$, iar apoi noul preț s-a micșorat cu $20\%$. După cele două modificări, bicicleta costă $576$ de lei.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Este posibil ca prețul inițial să fi fost $500$ de lei? Justifică răspunsul dat.`, answer: 'Nu',
        steps: [
          S(t`După scumpire: $500+\frac{20}{100}\cdot500=600$ lei.`, 'Scumpirea se calculează din prețul inițial.', [
            [t`După scumpire: $500+20=520$ lei.`, '20% din 500 înseamnă 100 lei, nu 20 lei.'],
            [t`După scumpire: $500\cdot20=10\,000$ lei.`, 'p% din N = p/100 · N.'],
            [t`După scumpire și ieftinire prețul rămâne $500$ lei.`, 'Procentele se aplică la sume diferite (500, apoi 600).'],
          ]),
          S(t`După ieftinire: $600-\frac{20}{100}\cdot600=480$ lei $\neq576$ lei, deci nu este posibil.`, 'Ieftinirea se calculează din noul preț, 600 lei.', [
            [t`După ieftinire: $600-100=500$ lei $\neq576$, deci nu este posibil.`, '20% din 600 este 120 lei, nu 100.'],
            [t`După ieftinire: $600-120=480$ lei, deci este posibil.`, '480 ≠ 576: prețul final nu se potrivește.'],
            [t`După ieftinire: $600-20=580$ lei $\approx576$, deci este posibil.`, '20% din 600 este 120 lei.'],
          ]),
        ],
      },
      {
        label: 'b', points: 3, statement: t`Determină prețul inițial al bicicletei.`, answer: '600 lei',
        steps: [
          S(t`Fie $x$ prețul inițial. După scumpire: $x+\frac{20}{100}x=1{,}2x$.`, 'Scumpire cu p%: înmulțim cu 1 + p/100.', [
            [t`Fie $x$ prețul inițial. După scumpire: $x+20$.`, '20% din x este 0,2x, nu 20.'],
            [t`Fie $x$ prețul inițial. După scumpire: $0{,}2x$.`, '0,2x este doar creșterea; prețul nou este x + 0,2x.'],
            [t`Fie $x$ prețul inițial. După scumpire: $20x$.`, '20% = 20/100 = 0,2.'],
          ]),
          S(t`După ieftinire: $1{,}2x-\frac{20}{100}\cdot1{,}2x=0{,}8\cdot1{,}2x=0{,}96x$.`, 'Ieftinirea se aplică noului preț, 1,2x.', [
            [t`După ieftinire: $1{,}2x-0{,}2x=x$.`, 'Se scade 20% din 1,2x, adică 0,24x.'],
            [t`După ieftinire: $1{,}2x\cdot0{,}2=0{,}24x$.`, '0,24x este reducerea; rămâne 0,8 · 1,2x.'],
            [t`După ieftinire: $1{,}2x-20$.`, 'Reducerea este 20% din preț, nu 20 lei.'],
          ]),
          S(t`$0{,}96x=576$ ⇒ $x=576:0{,}96=600$ lei.`, 'Verificare: 600 → 720 → 576.', [
            [t`$0{,}96x=576$ ⇒ $x=576\cdot0{,}96=552{,}96$ lei.`, 'Împărțim la 0,96, nu înmulțim.'],
            [t`$x=576$ lei, deoarece procentele se anulează.`, 'Scumpirea și ieftinirea cu 20% nu se anulează.'],
            [t`$0{,}96x=576$ ⇒ $x=576+4\%=599{,}04$ lei.`, 'Rezolvăm ecuația: x = 576 : 0,96.'],
          ]),
        ],
      },
    ],
  }),

  // ─────────── Numere reale ───────────
  PB(M7(1), {
    id: 'mn3-reale', chapter: 'reale', type: 'medii',
    statement: t`Se consideră numerele reale $a=|\sqrt3-2|+|\sqrt3-1|$ și $b=(\sqrt{12}+\sqrt{27}):\sqrt3$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $a=1$.`, answer: '1',
        steps: [
          S(t`$\sqrt3<2$ ⇒ $|\sqrt3-2|=2-\sqrt3$.`, 'Modulul unui număr negativ este opusul lui.', [
            [t`$|\sqrt3-2|=\sqrt3-2$.`, '√3 − 2 < 0, iar modulul este pozitiv.'],
            [t`$|\sqrt3-2|=\sqrt3+2$.`, 'Modulul schimbă semnul întregii expresii: −(√3 − 2) = 2 − √3.'],
            [t`$|\sqrt3-2|=\sqrt1=1$.`, 'Nu se scade sub radical: √3 − 2 ≠ √(3 − 2).'],
          ]),
          S(t`$\sqrt3>1$ ⇒ $|\sqrt3-1|=\sqrt3-1$, deci $a=2-\sqrt3+\sqrt3-1=1$.`, '√3 ≈ 1,73 > 1.', [
            [t`$|\sqrt3-1|=1-\sqrt3$, deci $a=2-\sqrt3+1-\sqrt3=3-2\sqrt3$.`, '√3 − 1 > 0, deci modulul este chiar √3 − 1.'],
            [t`$|\sqrt3-1|=\sqrt3-1$, deci $a=2-\sqrt3+\sqrt3-1=3$.`, '2 − 1 = 1.'],
            [t`$|\sqrt3-1|=\sqrt2$, deci $a=2-\sqrt3+\sqrt2$.`, '√3 − 1 ≠ √(3 − 1).'],
          ]),
        ],
      },
      {
        label: 'b', points: 3, statement: t`Arată că media aritmetică a numerelor $a$ și $b$ este număr natural, iar media lor geometrică este număr irațional.`, answer: t`$m_a=3$, $m_g=\sqrt5$`,
        steps: [
          S(t`$\sqrt{12}=2\sqrt3$, $\sqrt{27}=3\sqrt3$ ⇒ $b=5\sqrt3:\sqrt3=5$.`, 'Scoatem factorii de sub radical.', [
            [t`$b=\sqrt{12+27}:\sqrt3=\sqrt{39}:\sqrt3=\sqrt{13}$.`, 'Radicalii nu se adună sub un singur radical.'],
            [t`$\sqrt{12}=4\sqrt3$, $\sqrt{27}=9\sqrt3$ ⇒ $b=13$.`, '√12 = √(4·3) = 2√3: scoatem radicalul din 4.'],
            [t`$b=\sqrt{12}:\sqrt3+\sqrt{27}=2+3\sqrt3$.`, 'Împărțirea se aplică întregii paranteze.'],
          ]),
          S(t`$m_a=\frac{a+b}{2}=\frac{1+5}{2}=3\in\mathbb N$.`, '', [
            [t`$m_a=a+b=6\in\mathbb N$.`, 'Media aritmetică a două numere: suma împărțită la 2.'],
            [t`$m_a=\frac{1\cdot5}{2}=2{,}5\notin\mathbb N$.`, 'La media aritmetică se adună numerele.'],
            [t`$m_a=\sqrt{1+5}=\sqrt6$.`, 'Aceasta nu este nicio medie.'],
          ]),
          S(t`$m_g=\sqrt{a\cdot b}=\sqrt5\notin\mathbb Q$, deoarece $5$ nu este pătrat perfect.`, '', [
            [t`$m_g=\frac{a\cdot b}{2}=\frac52\in\mathbb Q$.`, 'Media geometrică este √(a·b).'],
            [t`$m_g=\sqrt{a+b}=\sqrt6\notin\mathbb Q$.`, 'Sub radical este produsul, nu suma.'],
            [t`$m_g=\sqrt{a\cdot b}=\sqrt5=2{,}5$.`, '√5 ≈ 2,236…, un număr irațional.'],
          ]),
        ],
      },
    ],
  }),

  // ─────────── Organizarea datelor ───────────
  PB(M8(3), {
    id: 'mn3-date', chapter: 'date', type: 'statistica',
    statement: t`Tabelul arată notele obținute de elevii unei clase la un test: $\begin{array}{c|ccccccc}\text{Nota}&4&5&6&7&8&9&10\\\hline\text{Nr. elevi}&2&4&5&6&4&3&1\end{array}$`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Câți elevi au obținut cel puțin nota $8$?`, answer: '8 elevi',
        steps: [
          S(t`„Cel puțin $8$” înseamnă notele $8$, $9$ și $10$.`, 'Cel puțin 8 = 8 sau mai mult.', [
            [t`„Cel puțin $8$” înseamnă notele $4,5,6,7,8$.`, 'Acestea sunt notele de cel mult 8.'],
            [t`„Cel puțin $8$” înseamnă notele $9$ și $10$.`, 'Nota 8 este inclusă.'],
            [t`„Cel puțin $8$” înseamnă doar nota $8$.`, 'Sunt incluse și notele mai mari.'],
          ]),
          S(t`$4+3+1=8$ elevi.`, '', [
            [t`$8+9+10=27$ elevi.`, 'Se adună numerele de elevi, nu notele.'],
            [t`$4+3=7$ elevi.`, 'Se adaugă și elevul cu nota 10.'],
            [t`$3$ elevi (trei note).`, 'Se numără elevii, nu notele.'],
          ]),
        ],
      },
      {
        label: 'b', points: 3, statement: t`Se alege la întâmplare un elev. Determină probabilitatea ca nota lui să fie mai mare decât media notelor clasei.`, answer: t`$\frac{14}{25}$`,
        steps: [
          S(t`Clasa are $2+4+5+6+4+3+1=25$ de elevi; media $=\frac{8+20+30+42+32+27+10}{25}=\frac{169}{25}=6{,}76$.`, 'Media ponderată: fiecare notă înmulțită cu numărul de elevi.', [
            [t`Media $=\frac{4+5+6+7+8+9+10}{7}=7$.`, 'Fiecare notă trebuie înmulțită cu frecvența ei.'],
            [t`Clasa are $7$ elevi; media $=\frac{169}{7}$.`, 'Numărul de elevi este suma frecvențelor: 25.'],
            [t`Media $=\frac{169}{25}=7{,}6$.`, '169 : 25 = 6,76.'],
          ]),
          S(t`Note mai mari decât $6{,}76$: $7,8,9,10$ ⇒ $6+4+3+1=14$ elevi (cazuri favorabile).`, '', [
            [t`Note mai mari decât $6{,}76$: $8,9,10$ ⇒ $4+3+1=8$ elevi.`, '7 > 6,76, deci se numără și elevii cu nota 7.'],
            [t`Note mai mari decât $6{,}76$: $7,8,9,10$ ⇒ $4$ cazuri favorabile.`, 'Se numără elevii, nu notele.'],
            [t`Note mai mari decât $6{,}76$: $6,7,8,9,10$ ⇒ $19$ elevi.`, '6 < 6,76.'],
          ]),
          S(t`$P=\frac{\text{cazuri favorabile}}{\text{cazuri posibile}}=\frac{14}{25}$.`, '', [
            [t`$P=\frac{25}{14}$.`, 'Probabilitatea este cel mult 1: favorabile / posibile.'],
            [t`$P=\frac{14}{7}=2$.`, 'Cazurile posibile sunt cei 25 de elevi.'],
            [t`$P=\frac{4}{7}$.`, 'Elevii (nu notele) sunt cazurile.'],
          ]),
        ],
      },
    ],
  }),

  // ─────────── Unghiuri ───────────
  PB(M6(5), {
    id: 'mn3-unghiuri', chapter: 'drepte-unghiuri', type: 'unghiuri-paralele',
    statement: t`Unghiurile $AOB$ și $BOC$ sunt adiacente suplementare, iar $\angle AOB=3\cdot\angle BOC$. Semidreptele $OM$ și $ON$ sunt bisectoarele unghiurilor $AOB$, respectiv $BOC$.`,
    figure: {
      kind: 'geo',
      P: { A: [-5, 0], O: [0, 0], C: [5, 0], B: [3.54, 3.54], M: [-1.91, 4.62], N: [4.62, 1.91], _t1: [2.6, 0.75], _t2: [-0.6, 1.3] },
      lab: { O: 's', A: 's', C: 's' },
      base: [['s', 'A', 'O', 'C'], ['s', 'O', 'B'], ['dot', 'O']],
      steps: {
        a: [[['ang', 'A', 'O', 'B'], ['ang', 'B', 'O', 'C']], [['f', 'O', 'C', 'B'], ['txt', '_t1', '45°']]],
        b: [[['ang', 'A', 'O', 'B'], ['txt', '_t2', '135°']], [['s', 'O', 'M'], ['s', 'O', 'N']], [['ra', 'M', 'O', 'N'], ['f', 'O', 'N', 'M']]],
      },
    },
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $\angle BOC=45^\circ$.`, answer: '45°',
        steps: [
          S(t`Adiacente suplementare: $\angle AOB+\angle BOC=180^\circ$ ⇒ $3x+x=180^\circ$, unde $x=\angle BOC$.`, 'Suma unghiurilor suplementare este 180°.', [
            [t`$\angle AOB+\angle BOC=90^\circ$ ⇒ $3x+x=90^\circ$.`, '90° este suma unghiurilor complementare.'],
            [t`$\angle AOB+\angle BOC=360^\circ$ ⇒ $3x+x=360^\circ$.`, '360° este suma unghiurilor în jurul unui punct.'],
            [t`$\angle AOB+\angle BOC=180^\circ$ ⇒ $3+x=180^\circ$.`, '∠AOB = 3·x, nu 3.'],
          ]),
          S(t`$4x=180^\circ$ ⇒ $x=45^\circ$, deci $\angle BOC=45^\circ$.`, '', [
            [t`$4x=180^\circ$ ⇒ $x=60^\circ$.`, '180 : 4 = 45.'],
            [t`$3x=180^\circ$ ⇒ $x=60^\circ$.`, '3x + x = 4x.'],
            [t`$4x=180^\circ$ ⇒ $x=720^\circ$.`, 'Împărțim la 4, nu înmulțim.'],
          ]),
        ],
      },
      {
        label: 'b', points: 3, statement: t`Arată că dreptele $OM$ și $ON$ sunt perpendiculare.`, answer: 'demonstrație',
        steps: [
          S(t`$\angle AOB=3\cdot45^\circ=135^\circ$.`, '', [
            [t`$\angle AOB=45^\circ$.`, '45° este ∠BOC; ∠AOB este de 3 ori mai mare.'],
            [t`$\angle AOB=180^\circ+45^\circ=225^\circ$.`, '∠AOB = 180° − 45°.'],
            [t`$\angle AOB=90^\circ$.`, '∠AOB = 3 · 45° = 135°.'],
          ]),
          S(t`$\angle MOB=\frac{135^\circ}{2}=67^\circ30'$ și $\angle BON=\frac{45^\circ}{2}=22^\circ30'$.`, 'Bisectoarea împarte unghiul în două unghiuri congruente.', [
            [t`$\angle MOB=135^\circ$ și $\angle BON=45^\circ$.`, 'Bisectoarea ia jumătate din unghi.'],
            [t`$\angle MOB=\frac{135^\circ}{3}=45^\circ$ și $\angle BON=\frac{45^\circ}{3}=15^\circ$.`, 'Bisectoarea împarte în 2, nu în 3.'],
            [t`$\angle MOB=67^\circ30'$ și $\angle BON=45^\circ$.`, 'ON este bisectoarea lui BOC: 45° : 2 = 22°30′.'],
          ]),
          S(t`$\angle MON=\angle MOB+\angle BON=67^\circ30'+22^\circ30'=90^\circ$ ⇒ $OM\perp ON$.`, 'Sau direct: jumătate din 180°.', [
            [t`$\angle MON=67^\circ30'-22^\circ30'=45^\circ$.`, 'OB este între OM și ON: unghiurile se adună.'],
            [t`$\angle MON=67^\circ30'+22^\circ30'=80^\circ$.`, '30′ + 30′ = 60′ = 1°, deci suma este 90°.'],
            [t`$\angle MON=180^\circ$, deci $M, O, N$ coliniare.`, 'Unghiul MON este jumătate din 180°.'],
          ]),
        ],
      },
    ],
  }),

  // ─────────── Triunghiul dreptunghic ───────────
  PB(M7(7), {
    id: 'mn3-dreptunghic', chapter: 'dreptunghic', type: 'relatii-metrice',
    statement: t`Triunghiul $ABC$ este dreptunghic în $A$, iar $AD\perp BC$, $D\in BC$. Se știe că $BD=9$ cm și $DC=16$ cm.`,
    figure: {
      kind: 'geo',
      P: { B: [0, 0], C: [25, 0], D: [9, 0], A: [9, 12] },
      lab: { D: 's' },
      base: [['s', 'A', 'B', 'C', 'A'], ['ra', 'B', 'A', 'C'], ['lbl', 'B', 'D', '9'], ['lbl', 'D', 'C', '16']],
      steps: {
        a: [[['s', 'A', 'D'], ['ra', 'A', 'D', 'C']], [['lbl', 'A', 'D', '12']]],
        b: [[['lbl', 'B', 'C', '25', 0.5]], [['f', 'A', 'B', 'D'], ['f', 'A', 'D', 'C']], [['s', 'A', 'B', 'C', 'A']]],
      },
    },
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $AD=12$ cm.`, answer: '12 cm',
        steps: [
          S(t`Teorema înălțimii: $AD^2=BD\cdot DC=9\cdot16=144$.`, 'Înălțimea din unghiul drept este media geometrică a proiecțiilor.', [
            [t`Teorema lui Pitagora: $AD^2=BD^2+DC^2=81+256$.`, 'BD și DC nu sunt catetele unui triunghi cu ipotenuza AD.'],
            [t`Teorema înălțimii: $AD=BD\cdot DC=144$.`, 'AD apare la pătrat: AD² = BD · DC.'],
            [t`Teorema înălțimii: $AD^2=BD+DC=25$.`, 'Proiecțiile se înmulțesc.'],
          ]),
          S(t`$AD=\sqrt{144}=12$ cm.`, '', [
            [t`$AD=144:2=72$ cm.`, 'Extragem radicalul.'],
            [t`$AD=\sqrt{144}=14$ cm.`, '12² = 144.'],
            [t`$AD=144$ cm.`, 'AD² = 144, deci AD = 12.'],
          ]),
        ],
      },
      {
        label: 'b', points: 3, statement: t`Calculează perimetrul triunghiului $ABC$.`, answer: '60 cm',
        steps: [
          S(t`$BC=BD+DC=9+16=25$ cm.`, 'D este între B și C.', [
            [t`$BC=DC-BD=7$ cm.`, 'D este pe segmentul BC: lungimile se adună.'],
            [t`$BC=\sqrt{9^2+16^2}=\sqrt{337}$ cm.`, 'BD și DC sunt pe aceeași dreaptă: se adună.'],
            [t`$BC=9\cdot16=144$ cm.`, 'BC = BD + DC.'],
          ]),
          S(t`Teorema catetei: $AB^2=BD\cdot BC=225$ ⇒ $AB=15$ cm; $AC^2=DC\cdot BC=400$ ⇒ $AC=20$ cm.`, 'Cateta este media geometrică între ipotenuză și proiecția ei.', [
            [t`Teorema catetei: $AB^2=BD\cdot DC=144$ ⇒ $AB=12$ cm; $AC=12$ cm.`, 'BD · DC dă înălțimea; pentru catetă: proiecția · ipotenuza.'],
            [t`Teorema catetei: $AB^2=DC\cdot BC=400$ ⇒ $AB=20$ cm; $AC=15$ cm.`, 'Proiecția lui AB pe ipotenuză este BD, nu DC.'],
            [t`Teorema catetei: $AB=BD\cdot BC=225$ cm; $AC=400$ cm.`, 'Cateta apare la pătrat: AB² = BD · BC.'],
          ]),
          S(t`$P_{ABC}=AB+AC+BC=15+20+25=60$ cm.`, 'Verificare: 15² + 20² = 25².', [
            [t`$P_{ABC}=15+20=35$ cm.`, 'Perimetrul include și ipotenuza.'],
            [t`$P_{ABC}=\frac{15\cdot20}{2}=150$ cm.`, 'Aceasta este aria, în cm².'],
            [t`$P_{ABC}=15+20+25+12=72$ cm.`, 'Înălțimea AD nu este latură a triunghiului.'],
          ]),
        ],
      },
    ],
  }),

  // ─────────── Ecuații și sisteme ───────────
  PB(M7(2), {
    id: 'mn3-sisteme', chapter: 'ecuatii', type: 'sisteme',
    statement: t`Într-o curte sunt găini și iepuri. În total sunt $30$ de capete și $84$ de picioare.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Este posibil ca în curte să fie $10$ iepuri? Justifică răspunsul dat.`, answer: 'Nu',
        steps: [
          S(t`$10$ iepuri ⇒ $30-10=20$ de găini.`, 'Fiecare animal are un singur cap.', [
            [t`$10$ iepuri ⇒ $30+10=40$ de găini.`, 'Capetele sunt 30 în total: găini = 30 − 10.'],
            [t`$10$ iepuri ⇒ $10$ găini.`, 'În total sunt 30 de capete.'],
            [t`$10$ iepuri au $10\cdot2=20$ de picioare.`, 'Iepurii au câte 4 picioare.'],
          ]),
          S(t`Picioare: $10\cdot4+20\cdot2=80\neq84$, deci nu este posibil.`, 'Iepurele are 4 picioare, găina 2.', [
            [t`Picioare: $10\cdot2+20\cdot4=100\neq84$, deci nu este posibil.`, 'Iepurii au 4 picioare, găinile 2.'],
            [t`Picioare: $10\cdot4+20\cdot2=80$, deci este posibil.`, '80 ≠ 84.'],
            [t`Picioare: $30\cdot4=120\neq84$, deci nu este posibil.`, 'Găinile au doar câte 2 picioare.'],
          ]),
        ],
      },
      {
        label: 'b', points: 3, statement: t`Determină câți iepuri sunt în curte.`, answer: '12 iepuri',
        steps: [
          S(t`Fie $g$ găinile și $i$ iepurii: $\begin{cases}g+i=30\\2g+4i=84\end{cases}$`, 'O ecuație pentru capete, una pentru picioare.', [
            [t`$\begin{cases}g+i=30\\4g+2i=84\end{cases}$`, 'Găinile au 2 picioare, iepurii 4.'],
            [t`$\begin{cases}g+i=84\\2g+4i=30\end{cases}$`, 'Capetele sunt 30, picioarele 84.'],
            [t`$\begin{cases}g+i=30\\g+i=84\end{cases}$`, 'La picioare contează câte picioare are fiecare animal.'],
          ]),
          S(t`Înmulțim prima ecuație cu $2$: $2g+2i=60$; scădem din a doua: $2i=24$.`, 'Metoda reducerii: eliminăm g.', [
            [t`Adunăm ecuațiile: $3g+5i=114$.`, 'Adunarea nu elimină nicio necunoscută.'],
            [t`Scădem ecuațiile: $g+3i=54$, deci $i=18$.`, 'Rămân ambele necunoscute; înmulțim întâi prima ecuație cu 2.'],
            [t`Înmulțim prima cu $2$: $2g+2i=60$; scădem: $2i=144$.`, '84 − 60 = 24.'],
          ]),
          S(t`$i=12$ iepuri (și $g=18$ găini).`, 'Verificare: 18 · 2 + 12 · 4 = 36 + 48 = 84.', [
            [t`$i=24$ iepuri.`, '2i = 24 ⇒ i = 12.'],
            [t`$i=18$ iepuri și $g=12$ găini.`, 'Am aflat i din 2i = 24: i = 12.'],
            [t`$i=48$ iepuri.`, 'Împărțim la 2, nu înmulțim.'],
          ]),
        ],
      },
    ],
  }),

  // ─────────── Triunghiul ───────────
  PB(M6(6), {
    id: 'mn3-triunghi', chapter: 'triunghiul', type: 'perimetru-unghiuri',
    statement: t`Triunghiul $ABC$ este isoscel, cu $AB=AC$ și $\angle BAC=36^\circ$. Punctul $D$ aparține laturii $AC$ astfel încât $BD=BC$.`,
    figure: {
      kind: 'geo',
      P: { A: [0, 3.078], B: [-1, 0], C: [1, 0], D: [0.618, 1.176], _b: [-0.62, 0.32], _d: [0.32, 2.45] },
      lab: { A: 'n', D: 'e' },
      base: [['s', 'A', 'B', 'C', 'A'], ['dot', 'D'], ['ang', 'B', 'A', 'C']],
      steps: {
        a: [[['ang', 'A', 'B', 'C'], ['ang', 'B', 'C', 'A']], [['txt', '_b', '72°']]],
        b: [[['s', 'B', 'D'], ['f', 'B', 'D', 'C']], [['f', 'A', 'B', 'D'], ['ang', 'A', 'B', 'D']], [['s', 'A', 'D'], ['txt', '_d', 'AD = BC']]],
      },
    },
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că $\angle ABC=72^\circ$.`, answer: '72°',
        steps: [
          S(t`$AB=AC$ ⇒ unghiurile de la bază sunt congruente: $\angle ABC=\angle ACB$.`, 'În triunghiul isoscel unghiurile alăturate bazei sunt egale.', [
            [t`$AB=AC$ ⇒ $\angle ABC=\angle BAC=36^\circ$.`, 'Unghiul A este unghiul din vârf, opus bazei.'],
            [t`$AB=AC$ ⇒ triunghiul este echilateral, deci $\angle ABC=60^\circ$.`, 'Isoscel nu înseamnă echilateral: ∠A = 36°.'],
            [t`$AB=AC$ ⇒ $\angle ABC=90^\circ$.`, 'Nimic nu indică un unghi drept.'],
          ]),
          S(t`$\angle ABC=\frac{180^\circ-36^\circ}{2}=72^\circ$.`, '', [
            [t`$\angle ABC=180^\circ-36^\circ=144^\circ$.`, 'Cele 144° se împart la cele două unghiuri de la bază.'],
            [t`$\angle ABC=\frac{180^\circ}{2}-36^\circ=54^\circ$.`, 'Scădem întâi 36° din 180°, apoi împărțim la 2.'],
            [t`$\angle ABC=\frac{180^\circ+36^\circ}{2}=108^\circ$.`, 'Unghiul A se scade din 180°.'],
          ]),
        ],
      },
      {
        label: 'b', points: 3, statement: t`Arată că $AD=BC$.`, answer: 'demonstrație',
        steps: [
          S(t`$BD=BC$ ⇒ $\angle BDC=\angle BCD=72^\circ$ ⇒ $\angle DBC=180^\circ-144^\circ=36^\circ$.`, 'Triunghiul BDC este isoscel cu baza DC.', [
            [t`$BD=BC$ ⇒ $\angle DBC=\angle BCD=72^\circ$.`, 'Unghiurile egale sunt cele opuse laturilor egale: D și C.'],
            [t`$BD=BC$ ⇒ $\triangle BDC$ echilateral ⇒ $\angle DBC=60^\circ$.`, 'DC ≠ BC, deci nu este echilateral.'],
            [t`$BD=BC$ ⇒ $\angle BDC=\angle BCD=72^\circ$ ⇒ $\angle DBC=72^\circ$.`, '180° − 72° − 72° = 36°.'],
          ]),
          S(t`$\angle ABD=\angle ABC-\angle DBC=72^\circ-36^\circ=36^\circ=\angle BAD$.`, 'BD este între BA și BC.', [
            [t`$\angle ABD=\angle ABC+\angle DBC=108^\circ$.`, 'BD este în interiorul unghiului ABC: se scade.'],
            [t`$\angle ABD=72^\circ-36^\circ=36^\circ\neq\angle BAD$.`, '∠BAD = ∠BAC = 36°.'],
            [t`$\angle ABD=\angle ADB=72^\circ$.`, '∠ADB = 180° − 72° = 108°.'],
          ]),
          S(t`$\triangle ABD$ isoscel (unghiuri egale la $A$ și $B$) ⇒ $AD=BD=BC$.`, 'Laturile opuse unghiurilor congruente sunt congruente.', [
            [t`$\triangle ABD$ isoscel ⇒ $AB=BD$ ⇒ $AD=BC$.`, 'Unghiurile egale sunt în A și B, deci laturile egale sunt DB și DA.'],
            [t`$\triangle ABD\equiv\triangle BDC$ ⇒ $AD=DC$.`, 'Triunghiurile au mărimi diferite.'],
            [t`$\triangle ABD$ isoscel ⇒ $AD=AB=BC$.`, 'Laturile egale sunt cele opuse unghiurilor egale: AD și BD.'],
          ]),
        ],
      },
    ],
  }),

  // ─────────── Cercul — poligoane regulate ───────────
  PB(M7(5), {
    id: 'mn3-hexagon', chapter: 'cercul', type: 'poligoane-regulate',
    statement: t`Hexagonul regulat $ABCDEF$ este înscris în cercul de centru $O$ și rază $6$ cm.`,
    figure: {
      kind: 'geo',
      P: { O: [0, 0], A: [0, 6], B: [6 * s3 / 2, 3], C: [6 * s3 / 2, -3], D: [0, -6], E: [-6 * s3 / 2, -3], F: [-6 * s3 / 2, 3] },
      lab: { A: 'n', D: 's', O: 'w' },
      base: [['c', 'O', 6], ['dot', 'O'], ['dot', 'A'], ['dot', 'B'], ['dot', 'C'], ['dot', 'D'], ['dot', 'E'], ['dot', 'F']],
      steps: {
        a: [[['s', 'O', 'A'], ['s', 'O', 'B'], ['f', 'O', 'A', 'B']], [['s', 'A', 'B', 'C', 'D', 'E', 'F', 'A']]],
        b: [[['s', 'A', 'C'], ['ang', 'A', 'B', 'C']], [['s', 'A', 'C', 'E', 'A']], [['f', 'A', 'C', 'E']]],
      },
    },
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că perimetrul hexagonului este $36$ cm.`, answer: '36 cm',
        steps: [
          S(t`$\angle AOB=\frac{360^\circ}{6}=60^\circ$ și $OA=OB$ ⇒ $\triangle AOB$ echilateral ⇒ $AB=R=6$ cm.`, 'Latura hexagonului regulat este egală cu raza: l₆ = R.', [
            [t`$AB=R\sqrt3=6\sqrt3$ cm.`, 'R√3 este latura triunghiului echilateral înscris.'],
            [t`$AB=R\sqrt2=6\sqrt2$ cm.`, 'R√2 este latura pătratului înscris.'],
            [t`$AB=2R=12$ cm.`, '2R este diametrul.'],
          ]),
          S(t`$P=6\cdot AB=6\cdot6=36$ cm.`, '', [
            [t`$P=6\cdot6\sqrt3=36\sqrt3$ cm.`, 'Latura este 6 cm.'],
            [t`$P=2\pi\cdot6=12\pi$ cm.`, 'Aceasta este lungimea cercului.'],
            [t`$P=4\cdot6=24$ cm.`, 'Hexagonul are 6 laturi.'],
          ]),
        ],
      },
      {
        label: 'b', points: 3, statement: t`Calculează aria triunghiului $ACE$.`, answer: t`$27\sqrt3\text{ cm}^2$`,
        steps: [
          S(t`$\angle ABC=120^\circ$, $AB=BC=6$ ⇒ $AC=R\sqrt3=6\sqrt3$ cm.`, 'AC este latura triunghiului echilateral înscris: l₃ = R√3.', [
            [t`$AC=AB+BC=12$ cm.`, 'A, B, C nu sunt coliniare.'],
            [t`$AC=6\sqrt2$ cm.`, 'Unghiul ABC are 120°, nu 90°.'],
            [t`$AC=R=6$ cm.`, 'AC unește vârfuri din două în două: AC = R√3.'],
          ]),
          S(t`La fel $CE=EA=6\sqrt3$ cm ⇒ $\triangle ACE$ este echilateral.`, 'Vârfurile A, C, E împart cercul în 3 arce egale.', [
            [t`$CE=6$ cm, $EA=6\sqrt3$ cm ⇒ $\triangle ACE$ isoscel.`, 'CE unește tot vârfuri din două în două.'],
            [t`$\triangle ACE$ este dreptunghic în $C$.`, 'Arcele AC, CE, EA sunt egale (120°).'],
            [t`$\triangle ACE$ este echilateral cu latura $6$ cm.`, 'Latura este AC = 6√3 cm.'],
          ]),
          S(t`$\mathcal A_{ACE}=\frac{l^2\sqrt3}{4}=\frac{108\sqrt3}{4}=27\sqrt3\text{ cm}^2$.`, '(6√3)² = 36 · 3 = 108.', [
            [t`$\mathcal A_{ACE}=\frac{l^2\sqrt3}{4}=\frac{36\sqrt3}{4}=9\sqrt3\text{ cm}^2$.`, 'l = 6√3, deci l² = 108.'],
            [t`$\mathcal A_{ACE}=\frac{l^2}{2}=54\text{ cm}^2$.`, 'Aria triunghiului echilateral: l²√3/4.'],
            [t`$\mathcal A_{ACE}=l^2\sqrt3=108\sqrt3\text{ cm}^2$.`, 'Se împarte la 4.'],
          ]),
        ],
      },
    ],
  }),

  // ─────────── Geometrie în spațiu — conul ───────────
  PB(M8(5), {
    id: 'mn3-con', chapter: 'spatiu', type: 'arii-volume',
    statement: t`Un con circular drept are raza bazei $R=6$ cm și generatoarea $G=10$ cm. Figura arată secțiunea axială $VAB$, unde $O$ este centrul bazei.`,
    figure: {
      kind: 'geo',
      P: { A: [-6, 0], B: [6, 0], V: [0, 8], O: [0, 0] },
      lab: { O: 's', V: 'n' },
      base: [['s', 'A', 'B', 'V', 'A'], ['d', 'V', 'O'], ['dot', 'O'], ['lbl', 'V', 'B', '10']],
      steps: {
        a: [[['ra', 'V', 'O', 'B'], ['f', 'V', 'O', 'B'], ['lbl', 'O', 'B', '6']], [['s', 'V', 'O'], ['lbl', 'V', 'O', '8']]],
        b: [[['s', 'A', 'B']], [['f', 'V', 'A', 'B']], [['s', 'V', 'O']]],
      },
    },
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că înălțimea conului este $8$ cm.`, answer: '8 cm',
        steps: [
          S(t`În $\triangle VOB$ dreptunghic în $O$: $VO^2=VB^2-OB^2=100-36=64$.`, 'Generatoarea este ipotenuza triunghiului VOB.', [
            [t`$VO^2=VB^2+OB^2=100+36=136$.`, 'VB este ipotenuza: pătratele se scad.'],
            [t`$VO=VB-OB=10-6=4$.`, 'Se aplică teorema lui Pitagora.'],
            [t`$VO^2=VB^2-AB^2=100-144<0$.`, 'Cateta orizontală este raza OB = 6, nu diametrul.'],
          ]),
          S(t`$h=VO=\sqrt{64}=8$ cm.`, '', [
            [t`$h=64$ cm.`, 'h² = 64 ⇒ h = 8.'],
            [t`$h=32$ cm.`, '√64 = 8.'],
            [t`$h=\sqrt{64}=6$ cm.`, '8² = 64.'],
          ]),
        ],
      },
      {
        label: 'b', points: 3, statement: t`Calculează volumul conului.`, answer: t`$96\pi\text{ cm}^3$`,
        steps: [
          S(t`$\mathcal A_b=\pi R^2=36\pi\text{ cm}^2$.`, 'Baza conului este un disc.', [
            [t`$\mathcal A_b=2\pi R=12\pi\text{ cm}^2$.`, '2πR este lungimea cercului bazei.'],
            [t`$\mathcal A_b=\pi R G=60\pi\text{ cm}^2$.`, 'πRG este aria laterală.'],
            [t`$\mathcal A_b=R^2=36\text{ cm}^2$.`, 'Aria discului este πR².'],
          ]),
          S(t`$V=\frac{\mathcal A_b\cdot h}{3}$.`, 'Volumul conului este o treime din cel al cilindrului cu aceeași bază și înălțime.', [
            [t`$V=\mathcal A_b\cdot h$.`, 'Aceasta este formula pentru cilindru.'],
            [t`$V=\frac{\mathcal A_b\cdot G}{3}$.`, 'În formulă apare înălțimea, nu generatoarea.'],
            [t`$V=\frac{4\pi R^3}{3}$.`, 'Aceasta este formula pentru sferă.'],
          ]),
          S(t`$V=\frac{36\pi\cdot8}{3}=96\pi\text{ cm}^3$.`, '', [
            [t`$V=36\pi\cdot8=288\pi\text{ cm}^3$.`, 'Se împarte la 3.'],
            [t`$V=\frac{36\pi\cdot10}{3}=120\pi\text{ cm}^3$.`, 'Înălțimea este 8, nu 10.'],
            [t`$V=\frac{36\pi\cdot8}{3}=86\pi\text{ cm}^3$.`, '288 : 3 = 96.'],
          ]),
        ],
      },
    ],
  }),

  // ─────────── Funcții ───────────
  PB(M8(3), {
    id: 'mn3-functii', chapter: 'functii', type: 'grafic-axe',
    statement: t`Se consideră funcțiile $f:\mathbb R\to\mathbb R$, $f(x)=2x-4$ și $g:\mathbb R\to\mathbb R$, $g(x)=-x+5$.`,
    parts: [
      {
        label: 'a', points: 2, statement: t`Arată că punctul $A(3,2)$ aparține graficelor ambelor funcții.`, answer: 'demonstrație',
        steps: [
          S(t`$f(3)=2\cdot3-4=2$ ⇒ $A\in G_f$.`, 'A ∈ G_f ⇔ f(abscisa) = ordonata.', [
            [t`$f(2)=0\neq3$ ⇒ $A\notin G_f$.`, 'Se calculează f în abscisa 3, nu în ordonata 2.'],
            [t`$f(3)=2\cdot3+4=10$ ⇒ $A\notin G_f$.`, 'f(x) = 2x − 4.'],
            [t`$f(3)=3$ ⇒ $A\in G_f$.`, 'f(3) = 6 − 4 = 2.'],
          ]),
          S(t`$g(3)=-3+5=2$ ⇒ $A\in G_g$.`, '', [
            [t`$g(3)=3+5=8$ ⇒ $A\notin G_g$.`, 'g(3) = −3 + 5.'],
            [t`$g(3)=-3-5=-8$ ⇒ $A\notin G_g$.`, 'Termenul +5 își păstrează semnul.'],
            [t`$g(2)=3$ ⇒ $A\in G_g$.`, 'Se calculează g(3), nu g(2).'],
          ]),
        ],
      },
      {
        label: 'b', points: 3, statement: t`Calculează aria triunghiului determinat de graficele celor două funcții și axa $Ox$.`, answer: '3',
        steps: [
          S(t`$G_f\cap Ox$: $2x-4=0$ ⇒ $B(2,0)$; $G_g\cap Ox$: $-x+5=0$ ⇒ $C(5,0)$.`, 'Pe Ox: y = 0.', [
            [t`$G_f\cap Ox$: $B(0,-4)$; $G_g\cap Ox$: $C(0,5)$.`, 'Acestea sunt intersecțiile cu Oy.'],
            [t`$G_f\cap Ox$: $B(-2,0)$; $G_g\cap Ox$: $C(-5,0)$.`, '2x − 4 = 0 ⇒ x = 2; −x + 5 = 0 ⇒ x = 5.'],
            [t`$G_f\cap Ox$: $B(2,0)$; $G_g\cap Ox$: $C(-5,0)$.`, '−x + 5 = 0 ⇒ x = 5.'],
          ]),
          S(t`Baza $BC=5-2=3$; înălțimea din $A$ este $d(A,Ox)=|y_A|=2$.`, 'Graficele se intersectează în A(3, 2), vârful triunghiului.', [
            [t`Baza $BC=5+2=7$; înălțimea este $2$.`, 'B și C sunt de aceeași parte a lui O: BC = 5 − 2.'],
            [t`Baza $BC=3$; înălțimea din $A$ este $x_A=3$.`, 'Distanța la Ox este |y_A| = 2.'],
            [t`Baza $BC=3$; înălțimea este $AB=\sqrt5$.`, 'AB nu este perpendiculară pe Ox.'],
          ]),
          S(t`$\mathcal A_{ABC}=\frac{BC\cdot d(A,Ox)}{2}=\frac{3\cdot2}{2}=3$.`, '', [
            [t`$\mathcal A_{ABC}=3\cdot2=6$.`, 'Aria triunghiului: baza · înălțimea / 2.'],
            [t`$\mathcal A_{ABC}=\frac{3+2}{2}=\frac52$.`, 'Se înmulțesc baza și înălțimea.'],
            [t`$\mathcal A_{ABC}=\frac{7\cdot2}{2}=7$.`, 'Baza este BC = 3.'],
          ]),
        ],
      },
    ],
  }),
];
