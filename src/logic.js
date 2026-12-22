// Punctare, progres pe capitole și rezultate la simulări.
import { CHAPTERS } from './data/chapters.js';
import { EXAMS } from './data/exams.js';
import { PRACTICE } from './data/practice.js';
import { MANUAL } from './data/manuals.js';
import { MANUAL_III } from './data/manual-sub3.js';
import { ITEM_FIGS } from './data/geo-items.js';

// Toate exercițiile, cu sursa atașată
export const ALL_EXERCISES = [
  ...EXAMS.flatMap((e) => e.items.map((it) => ({ ...it, source: it.source || e.title, examId: e.id }))),
  ...PRACTICE,
  ...MANUAL,
  ...MANUAL_III,
].map((x) => (!x.figure && ITEM_FIGS[x.id] ? { ...x, figure: { kind: 'geo', ...ITEM_FIGS[x.id] } } : x));
export const exerciseById = (id) => ALL_EXERCISES.find((x) => x.id === id);
export const exercisesFor = (chapterId, typeId) =>
  ALL_EXERCISES.filter((x) => x.chapter === chapterId && (!typeId || x.type === typeId));

// Ordinea afișării celor două variante ale unui pas (deterministă, ca să nu fie mereu corecta prima)
export const stepOrder = (exId, i) => {
  let h = 0;
  for (const c of exId + i) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 2 === 0 ? ['ok', 'bad'] : ['bad', 'ok'];
};

// Subiectul III: are variante pentru fiecare pas?
export const hasAlts = (ex) => ex.kind === 'open' && ex.parts.every((p) => p.steps.every((st) => st.alts?.length === 3));

// Ordinea celor 4 variante ale unui pas (0 = corectă), deterministă pe exercițiu/subpunct/pas
export const altOrder = (exId, label, k) => {
  let h = 2166136261;
  for (const c of `${exId}|${label}|${k}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const a = [0, 1, 2, 3];
  for (let j = 3; j > 0; j--) {
    h = Math.imul(h ^ (h >>> 13), 2654435761) >>> 0;
    const r = h % (j + 1);
    [a[j], a[r]] = [a[r], a[j]];
  }
  return a;
};

// Subiectul III: punctele pașilor aleși corect (ca în barem)
export const scoreSteps = (ex, stepPoints) =>
  ex.parts.reduce((sum, p) => sum + p.steps.reduce((a, st, k) => a + (stepPoints?.[p.label]?.[k] ? st.points : 0), 0), 0);

// Subiectul I/II: 5p doar dacă toți pașii aleși sunt corecți și răspunsul final este corect
export const scoreMC = (ex, stepChoices, finalChoice) =>
  stepChoices.every(Boolean) && stepChoices.length === ex.steps.length && finalChoice === ex.correct ? ex.points : 0;

export const studentSubs = (s, studentId) => s.submissions.filter((x) => x.studentId === studentId);

// Ultima încercare a elevului la un exercițiu (în afara/înăuntrul unei simulări)
export const lastSub = (subs, exId, attemptId) =>
  subs
    .filter((x) => x.exerciseId === exId && (attemptId ? x.attemptId === attemptId : true))
    .sort((a, b) => b.createdAt - a.createdAt)[0];

// Progres pe capitol:
//  - bifă „parcurs” pentru fiecare tip la care elevul a trimis cel puțin o rezolvare
//  - bifă „stăpânit” dacă are o rezolvare aprobată cu punctaj maxim
//  - procent parcurgere (tipuri parcurse / total) și procent corect (puncte aprobate / maxim)
export const chapterProgress = (subs, chapter) => {
  const types = chapter.types.map((tp) => {
    const exIds = new Set(exercisesFor(chapter.id, tp.id).map((x) => x.id));
    const mine = subs.filter((x) => exIds.has(x.exerciseId));
    const approved = mine.filter((x) => x.status === 'approved');
    return {
      ...tp,
      total: exIds.size,
      done: mine.length > 0,
      pending: mine.some((x) => x.status === 'pending'),
      mastered: approved.some((x) => x.score === x.max),
      solved: new Set(mine.map((x) => x.exerciseId)).size,
    };
  });
  const chSubs = subs.filter((x) => exerciseById(x.exerciseId)?.chapter === chapter.id && x.status === 'approved');
  const pts = chSubs.reduce((a, x) => a + (x.score || 0), 0);
  const max = chSubs.reduce((a, x) => a + x.max, 0);
  const coverage = types.length ? Math.round((types.filter((x) => x.done).length / types.length) * 100) : 0;
  return {
    types,
    coverage,
    correct: max ? Math.round((pts / max) * 100) : null,
    pts,
    max,
  };
};

export const overallProgress = (subs) => {
  const per = CHAPTERS.map((c) => ({ chapter: c, ...chapterProgress(subs, c) }));
  const coverage = Math.round(per.reduce((a, x) => a + x.coverage, 0) / per.length);
  const pts = per.reduce((a, x) => a + x.pts, 0);
  const max = per.reduce((a, x) => a + x.max, 0);
  return { per, coverage, correct: max ? Math.round((pts / max) * 100) : null };
};

// Rezultatul unei simulări: punctaj pe subiecte + nota (cu 10p din oficiu)
export const examResult = (s, attempt) => {
  const exam = EXAMS.find((e) => e.id === attempt.examId);
  const subs = s.submissions.filter((x) => x.attemptId === attempt.id);
  const bySubject = { I: 0, II: 0, III: 0 };
  let pending = 0;
  let answered = 0;
  exam.items.forEach((it) => {
    const sub = lastSub(subs, it.id);
    if (!sub) return;
    answered++;
    if (sub.status !== 'approved') pending++;
    else bySubject[it.subject] += sub.score || 0;
  });
  const total = bySubject.I + bySubject.II + bySubject.III + 10;
  return { exam, bySubject, total, grade: (total / 10).toFixed(2), pending, answered, count: exam.items.length };
};

// Zile consecutive cu activitate
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const streak = (days = []) => {
  const set = new Set(days);
  let n = 0;
  const d = new Date();
  if (!set.has(ymd(d))) d.setDate(d.getDate() - 1);
  while (set.has(ymd(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
};

export const lastNDays = (n) =>
  Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    return ymd(d);
  });
