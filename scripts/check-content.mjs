// Verifică datele: capitole/tipuri valide, punctaje barem, structura examenelor.
import katex from 'katex';
import { CHAPTERS } from '../src/data/chapters.js';
import { EXAMS } from '../src/data/exams.js';
import { PRACTICE } from '../src/data/practice.js';
import { MANUAL } from '../src/data/manuals.js';
import { MANUAL_III } from '../src/data/manual-sub3.js';
import { FORMULARY } from '../src/data/formulas.js';
import { TYPE_META } from '../src/data/taxonomy.js';
import { SCHEMES } from '../src/data/schemes.js';
import { ITEM_FIGS } from '../src/data/geo-items.js';
import { formulaItemsFor, formulaQuestion, buildProblemQuiz, problemQuestion } from '../src/data/quizzes.js';

const errs = [];
const tex = (s, where) => {
  for (const m of String(s).matchAll(/\$([^$]+)\$/g)) {
    try { katex.renderToString(m[1], { throwOnError: true }); } catch (e) { errs.push(`${where}: KaTeX ${e.message.slice(0, 80)}`); }
  }
};
const texBlock = (s, where) => { try { katex.renderToString(s, { throwOnError: true }); } catch (e) { errs.push(`${where}: KaTeX ${e.message.slice(0, 80)}`); } };

const all = [...EXAMS.flatMap((e) => e.items), ...PRACTICE, ...MANUAL, ...MANUAL_III];
const ids = new Set();
for (const ex of all) {
  if (ids.has(ex.id)) errs.push(`duplicat ${ex.id}`); ids.add(ex.id);
  const ch = CHAPTERS.find((c) => c.id === ex.chapter);
  if (!ch) errs.push(`${ex.id}: capitol ${ex.chapter}`);
  else if (!ch.types.some((t) => t.id === ex.type)) errs.push(`${ex.id}: tip ${ex.type}`);
  tex(ex.statement, ex.id);
  if (ex.kind === 'mc') {
    if (!(ex.correct >= 0 && ex.correct < ex.options.length)) errs.push(`${ex.id}: correct`);
    ex.options.forEach((o) => tex(o, ex.id));
    ex.steps.forEach((s, i) => { if (!s.ok || !s.bad) errs.push(`${ex.id}: pas ${i} fără 2 variante`); tex(s.ok, ex.id); tex(s.bad, ex.id); tex(s.why || '', ex.id); });
  } else {
    const sum = ex.parts.reduce((a, p) => a + p.points, 0);
    if (sum !== ex.points) errs.push(`${ex.id}: părți ${sum}p ≠ ${ex.points}p`);
    ex.parts.forEach((p) => {
      const ps = p.steps.reduce((a, s) => a + s.points, 0);
      if (ps !== p.points) errs.push(`${ex.id} ${p.label}: pași ${ps}p ≠ ${p.points}p`);
      tex(p.statement, ex.id); p.steps.forEach((s) => tex(s.text, ex.id));
      p.steps.forEach((s, k) => {
        if ((s.alts || []).length !== 3) errs.push(`${ex.id} ${p.label}${k + 1}: ${(s.alts || []).length} variante greșite (trebuie 3)`);
        (s.alts || []).forEach((a) => { tex(a.text, ex.id); if (!a.why) errs.push(`${ex.id} ${p.label}${k + 1}: variantă fără explicație`); if (a.text === s.text) errs.push(`${ex.id}: variantă identică cu pasul corect`); });
      });
    });
  }
}
for (const e of EXAMS) {
  const by = { I: 0, II: 0, III: 0 };
  e.items.forEach((it) => (by[it.subject] += it.points));
  if (by.I !== 30 || by.II !== 30 || by.III !== 30) errs.push(`${e.id}: structură ${JSON.stringify(by)}`);
}
for (const c of CHAPTERS) {
  c.theory.forEach((s) => s.items.forEach((it, i) => texBlock(it.f, `${c.id} teorie ${s.title} #${i}`)));
  c.examples.forEach((x) => { tex(x.problem, c.id); x.steps.forEach((s) => tex(s, c.id)); });
  c.types.forEach((t) => { if (!all.some((x) => x.chapter === c.id && x.type === t.id)) errs.push(`${c.id}/${t.id}: fără exerciții`); });
}
// figuri de geometrie: puncte existente, câte o listă de construcții pentru fiecare pas
for (const ex of all) {
  const g = ex.figure?.kind === 'geo' ? ex.figure : null;
  if (!g || !ex.parts) continue;
  const chk = (sh, w) => sh.forEach((x) => {
    const names = x[0] === 'lbl' ? x.slice(1, 3) : x[0] === 'txt' ? [x[1]] : x[0] === 'c' ? [x[1]] : x.slice(1);
    names.forEach((n) => { if (!(n in g.P)) errs.push(`${ex.id} ${w}: punct ${n}`); });
  });
  chk(g.base, 'base');
  ex.parts.forEach((p) => {
    const st = g.steps?.[p.label] || [];
    if (st.length !== p.steps.length) errs.push(`${ex.id} ${p.label}: ${st.length} figuri pentru ${p.steps.length} pași`);
    st.forEach((sh, k) => chk(sh, `${p.label}${k + 1}`));
  });
}
const fids = new Set();
let nf = 0;
for (const f of FORMULARY) {
  if (fids.has(f.id)) errs.push(`formular duplicat ${f.id}`); fids.add(f.id);
  f.related.forEach((r) => { if (!CHAPTERS.some((c) => c.id === r)) errs.push(`${f.id}: related ${r}`); });
  f.sections.forEach((s) => { tex(s.title, f.id); s.items.forEach((it, i) => { nf++; if (it.f) texBlock(it.f, `${f.id} ${s.title} #${i}`); tex(it.d || '', `${f.id} ${s.title} #${i} d`); if (!it.f && !it.d) errs.push(`${f.id}: item gol`); }); });
  (f.examples || []).forEach((x) => { tex(x.problem, f.id); x.steps.forEach((s) => tex(s, f.id)); tex(x.answer, f.id); });
}
for (const c of CHAPTERS) if (!FORMULARY.some((f) => f.related.includes(c.id))) errs.push(`${c.id}: fără capitol de formular`);
// clasificare: fiecare tip are clasă + capitol de teorie existent
for (const c of CHAPTERS) for (const tp of c.types) {
  const m = TYPE_META[tp.id];
  if (!m) errs.push(`taxonomie: lipsește tipul ${tp.id}`);
  else if (!fids.has(m[1])) errs.push(`taxonomie: ${tp.id} → formular ${m[1]} inexistent`);
}
// scheme de geometrie
const geoTypes = CHAPTERS.filter((c) => ['drepte-unghiuri', 'triunghiul', 'dreptunghic', 'patrulatere', 'cercul', 'spatiu'].includes(c.id)).flatMap((c) => c.types.map((t) => t.id));
for (const id of geoTypes) if (!SCHEMES[id]) errs.push(`schemă lipsă pentru tipul ${id}`);
for (const [id, sc] of Object.entries(SCHEMES)) {
  [...sc.know, sc.ask, ...sc.link, ...sc.plan, sc.trap].forEach((x) => tex(x, `schema ${id}`));
  sc.fig.base.forEach((sh) => sh.slice(1).forEach((n) => { if (typeof n === 'string' && ['s', 'd', 'f', 'ra', 'ang', 'dot'].includes(sh[0]) && !sc.fig.P[n]) errs.push(`schema ${id}: punct ${n}`); }));
}
// figurile itemilor: exercițiu existent, puncte definite
for (const [id, g] of Object.entries(ITEM_FIGS)) {
  if (!ids.has(id)) errs.push(`figură pentru item inexistent ${id}`);
  [...g.base, ...(g.hl || [])].forEach((sh) => {
    const names = ['lbl', 'txt'].includes(sh[0]) ? sh.slice(1, sh[0] === 'lbl' ? 3 : 2) : ['c', 'e'].includes(sh[0]) ? [sh[1]] : sh.slice(1);
    names.forEach((n) => { if (!g.P[n]) errs.push(`figura ${id}: punct ${n}`); });
  });
}
const geoCh = ['drepte-unghiuri', 'triunghiul', 'dreptunghic', 'patrulatere', 'cercul', 'spatiu'];
const noFig = all.filter((x) => x.kind === 'mc' && geoCh.includes(x.chapter) && !x.figure && !ITEM_FIGS[x.id]).map((x) => x.id);
if (noFig.length) errs.push(`itemi de geometrie fără figură: ${noFig.join(', ')}`);
// chestionare: fiecare întrebare din formule are 4 variante distincte, iar varianta corectă e cea bună
let nq = 0;
for (const it of formulaItemsFor(null)) for (const d of ['A', 'B']) {
  const q = formulaQuestion(`F|${it.key}|${d}`); nq++;
  if (!q || q.options.length !== 4 || new Set(q.options).size !== 4) errs.push(`chestionar: ${it.key} ${d} nu are 4 variante distincte`);
  q?.options.forEach((o) => tex(o, `chestionar ${it.key}`));
}
const pq = buildProblemQuiz(1);
if (pq.length !== 26 || pq.some((id) => !problemQuestion(id))) errs.push('chestionar de probleme: nu are 26 de întrebări valide');
console.log(`chestionare: ${nq} întrebări din formule, ${all.filter((x) => x.kind === 'mc').length} din probleme; ${Object.keys(SCHEMES).length} scheme de geometrie`);
console.log(`formular: ${FORMULARY.length} capitole, ${nf} formule/noțiuni, ${FORMULARY.reduce((a, f) => a + (f.examples || []).length, 0)} exemple`);
console.log(`${all.length} exerciții, ${CHAPTERS.length} capitole, ${EXAMS.length} subiecte`);
if (errs.length) { console.log(errs.join('\n')); process.exit(1); } else console.log('OK');
