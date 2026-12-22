// Împărțirea exercițiilor pe: clasă (V–VIII), capitol de teorie (formularul V–VIII),
// subiect de examen (I, II, III) și nivel de dificultate (ușor, mediu, dificil).
//
// Capitolele de examen (chapters.js) rămân neschimbate — aici doar etichetăm.

// tip de problemă → [clasa în care se învață, capitolul din formular]
export const TYPE_META = {
  // Numere naturale
  'ordine-operatii': ['V', 'f-naturale'],
  'impartire-rest': ['V', 'f-naturale'],
  cmmmc: ['VI', 'f-naturale'],
  puteri: ['V', 'f-naturale'],
  'multimi-divizibilitate': ['VI', 'f-multimi'],
  // Numere raționale
  procente: ['VI', 'f-reale'],
  proportionalitate: ['VI', 'f-reale'],
  'fractii-zecimale': ['V', 'f-rationale'],
  'fractii-ordinare': ['V', 'f-rationale'],
  // Numere reale
  radicali: ['VII', 'f-reale'],
  medii: ['VII', 'f-reale'],
  'opus-invers': ['VI', 'f-intregi'],
  intervale: ['VIII', 'f-reale'],
  // Calcul algebric
  descompunere: ['VII', 'f-reale'],
  'expresie-ex': ['VIII', 'f-reale'],
  'expresie-aplicatie': ['VIII', 'f-reale'],
  'formule-calcul': ['VII', 'f-reale'],
  // Ecuații
  'ecuatie-grad1': ['VII', 'f-ecuatii'],
  'probleme-ecuatii': ['VII', 'f-probleme'],
  'ecuatii-rationale': ['VIII', 'f-ecuatii'],
  sisteme: ['VII', 'f-sisteme'],
  inecuatii: ['VIII', 'f-inecuatii'],
  'ecuatie-grad2': ['VIII', 'f-ecuatii'],
  // Funcții
  'valori-functie': ['VIII', 'f-functii'],
  'grafic-axe': ['VIII', 'f-functii'],
  'puncte-plan': ['VII', 'f-functii'],
  // Organizarea datelor
  diagrame: ['VI', 'f-reale'],
  probabilitati: ['VII', 'f-reale'],
  statistica: ['VIII', 'f-reale'],
  // Geometrie
  segmente: ['V', 'f-unghiul'],
  'unghiuri-paralele': ['VI', 'f-unghiul'],
  'perimetru-unghiuri': ['VI', 'f-triunghiul'],
  'centru-greutate': ['VII', 'f-triunghiul'],
  asemanare: ['VII', 'f-triunghiul'],
  pitagora: ['VII', 'f-triunghiul'],
  trigonometrie: ['VII', 'f-triunghiul'],
  'relatii-metrice': ['VII', 'f-triunghiul'],
  'arii-patrulatere': ['VII', 'f-patrulatere'],
  'probleme-patrulatere': ['VII', 'f-patrulatere'],
  'unghiuri-cerc': ['VII', 'f-cercul'],
  'probleme-cerc': ['VII', 'f-cercul'],
  'poligoane-regulate': ['VII', 'f-cercul'],
  'unghiuri-spatiu': ['VIII', 'f-drepte-spatiu'],
  'arii-volume': ['VIII', 'f-prisma'],
  'distante-spatiu': ['VIII', 'f-perpendicularitate'],
};

export const GRADES = ['V', 'VI', 'VII', 'VIII'];
export const SUBJECTS = ['I', 'II', 'III'];
export const LEVELS = [
  { id: 1, label: 'Ușor', short: '●○○', color: '#7CF29C' },
  { id: 2, label: 'Mediu', short: '●●○', color: '#FFD54F' },
  { id: 3, label: 'Dificil', short: '●●●', color: '#FF6B8B' },
];

// Nivelul: Subiectul I = ușor, II = mediu, III = dificil.
// Excepții: la Subiectul I itemii 5–6 (tabele, diagrame cu capcane) și la Subiectul II
// itemii 1–2 sunt de nivel mediu, respectiv ușor; la manuale, enunțurile scurte de la II sunt ușoare.
const GEO = new Set(['drepte-unghiuri', 'triunghiul', 'dreptunghic', 'patrulatere', 'cercul', 'spatiu']);
export const levelOf = (ex) => {
  if (ex.level) return ex.level;
  if (ex.subject === 'III') return 3;
  if (ex.subject === 'II') return ex.nr && ex.nr <= 2 ? 1 : 2;
  return ex.nr && ex.nr >= 5 ? 2 : 1;
};
export const gradeOf = (ex) => ex.grade || TYPE_META[ex.type]?.[0] || 'VIII';
export const theoryOf = (ex) => TYPE_META[ex.type]?.[1] || null;
export const isGeometry = (ex) => GEO.has(ex.chapter);
export const levelById = (id) => LEVELS.find((l) => l.id === id) || LEVELS[0];
