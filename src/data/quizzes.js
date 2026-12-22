// Chestionare:
//  • „tip școala de șoferi” — 26 de probleme grilă din toată materia, admis cu minimum 22 corecte
//    (pragul se poate schimba de profesor: 21 sau 22);
//  • din formule — 18–26 de întrebări din toată materia sau pe un capitol de teorie, admis cu 90%.
//
// O întrebare se poate reconstrui exact din id-ul ei (variantele și ordinea lor sunt deterministe),
// deci la o încercare salvăm doar id-urile și răspunsurile alese.
import { FORMULARY } from './formulas.js';
import { ALL_EXERCISES, exerciseById } from '../logic.js';
import { gradeOf, levelOf, theoryOf } from './taxonomy.js';

export const DRPCIV = { count: 26, pass: 22, minutes: 30 };
export const FORMULA_PASS = 0.9;

// ───────── aleator determinist ─────────
const hash = (str) => {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return h;
};
export const rng = (seed) => {
  let x = typeof seed === 'number' ? seed >>> 0 || 1 : hash(String(seed)) || 1;
  return () => {
    x ^= x << 13;
    x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5;
    x >>>= 0;
    return x / 4294967296;
  };
};
const shuffle = (arr, r) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// ───────── întrebări din probleme (grilă) ─────────
const mcPool = () => ALL_EXERCISES.filter((x) => x.kind === 'mc' && x.options?.length === 4);

export const problemQuestion = (exId) => {
  const ex = exerciseById(exId);
  if (!ex) return null;
  return {
    id: ex.id,
    kind: 'problem',
    chapter: ex.chapter,
    statement: ex.statement,
    figure: ex.figure,
    options: ex.options,
    correct: ex.correct,
    explain: ex.steps.map((st) => ({ text: st.ok, why: st.why })),
    source: ex.source,
  };
};

// filter: { chapter?, grade?, level? }
export const problemPoolSize = (filter = {}) => poolFor(filter).length;
const poolFor = ({ chapter, grade, level } = {}) =>
  mcPool().filter((x) => (!chapter || x.chapter === chapter) && (!grade || gradeOf(x) === grade) && (!level || levelOf(x) === level));

// 26 de întrebări, amestecate pe capitole (cât mai multe capitole diferite)
export const buildProblemQuiz = (seed, filter = {}, count = DRPCIV.count) => {
  const r = rng(seed);
  const pool = poolFor(filter);
  const byCh = {};
  shuffle(pool, r).forEach((x) => (byCh[x.chapter] ||= []).push(x));
  const chs = shuffle(Object.keys(byCh), r);
  const out = [];
  while (out.length < Math.min(count, pool.length)) {
    for (const c of chs) {
      if (byCh[c].length && out.length < count) out.push(byCh[c].shift());
    }
  }
  return shuffle(out, r).map((x) => x.id);
};

// ───────── întrebări din formule ─────────
// Folosim itemii care au și formulă, și o explicație suficient de lungă.
const clean = (d) => (d || '').replace(/^\s*(T\d+(–T\d+)?[.:]|\d+(–\d+)?\.)\s*/, '').trim();
const okItem = (it) => it.f && it.f.length < 160 && !it.f.includes('begin{array}') && clean(it.d).length >= 12;

const FITEMS = FORMULARY.flatMap((ch) =>
  ch.sections.flatMap((sec, si) =>
    sec.items.map((it, ii) => ({ ...it, chId: ch.id, domain: ch.domain, chTitle: ch.title, sec: sec.title, key: `${ch.id}:${si}:${ii}` })),
  ),
).filter(okItem);

export const formulaItemsFor = (chId) => (chId ? FITEMS.filter((x) => x.chId === chId) : FITEMS);

// id: F|{key}|A — „Care formulă corespunde?”; F|{key}|B — „Ce exprimă formula?”
export const formulaQuestion = (id) => {
  const [, key, dir] = id.split('|');
  const it = FITEMS.find((x) => x.key === key);
  if (!it) return null;
  const r = rng(id);
  const field = dir === 'A' ? 'f' : 'd';
  const same = (x) => x.key !== it.key && clean(x[field]) !== clean(it[field]);
  let others = shuffle(FITEMS.filter((x) => x.chId === it.chId && same(x)), r);
  if (others.length < 3) others = [...others, ...shuffle(FITEMS.filter((x) => x.chId !== it.chId && x.domain === it.domain && same(x)), r)];
  const seen = new Set([clean(it[field])]);
  const distract = [];
  for (const x of others) {
    const v = clean(x[field]);
    if (!seen.has(v)) {
      seen.add(v);
      distract.push(x);
    }
    if (distract.length === 3) break;
  }
  const opts = shuffle([it, ...distract], r);
  const toText = (x) => (dir === 'A' ? `$${x.f}$` : clean(x.d));
  return {
    id,
    kind: 'formula',
    chapter: it.chId,
    lead: dir === 'A' ? 'Alege formula potrivită:' : 'Ce exprimă formula?',
    statement: dir === 'A' ? clean(it.d) : `$${it.f}$`,
    context: `${it.chTitle} · ${it.sec}`,
    options: opts.map(toText),
    correct: opts.indexOf(it),
    explain: [{ text: `$${it.f}$`, why: clean(it.d) }],
    formulaId: it.chId,
  };
};

// chId = null → toată materia
export const buildFormulaQuiz = (seed, chId = null, count = 26) => {
  const r = rng(seed);
  const items = shuffle(formulaItemsFor(chId), r);
  const n = Math.min(count, items.length * 2);
  const dirs = items.map(() => (r() < 0.5 ? 'A' : 'B'));
  const ids = [];
  // întâi câte o întrebare din fiecare formulă, apoi (dacă mai e nevoie) și în sens invers
  for (let pass = 0; pass < 2; pass++)
    items.forEach((it, i) => {
      if (ids.length < n) ids.push(`F|${it.key}|${pass ? (dirs[i] === 'A' ? 'B' : 'A') : dirs[i]}`);
    });
  return shuffle([...new Set(ids)], r);
};

// Lungimea unui chestionar pe capitol: 18–26 când se poate, altfel câte întrebări are capitolul
export const chapterQuizSize = (chId) => Math.max(0, Math.min(26, formulaItemsFor(chId).length * 2));
export const passFor = (n, kind, drpcivPass = DRPCIV.pass) =>
  kind === 'problem' ? Math.min(n, n === DRPCIV.count ? drpcivPass : Math.ceil((n * drpcivPass) / DRPCIV.count)) : Math.ceil(n * FORMULA_PASS);

export const questionById = (id) => (id.startsWith('F|') ? formulaQuestion(id) : problemQuestion(id));

// Formularul pe care îl leagă o întrebare de problemă (pentru „ce să recitesc”)
export const theoryForQuestion = (q) => (q.kind === 'formula' ? q.formulaId : theoryOf(exerciseById(q.id) || {}));
