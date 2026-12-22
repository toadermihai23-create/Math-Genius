// Ecranele noi pentru elev:
//  • Exersează — filtre pe clasă, capitol de teorie, subiect și nivel de dificultate
//  • Chestionare — tip școala de șoferi (26 întrebări, admis la 22) și din formule (90%)
//  • Memorare — cartonașe cu toate formulele din formular
//  • Greșelile mele — exercițiile cu punctaj incomplet și întrebările greșite din chestionare
import React, { useMemo, useState } from 'react';
import { useStore, actions, planFor } from '../store.js';
import { CHAPTERS, chapterById } from '../data/chapters.js';
import { FORMULARY, formulaById } from '../data/formulas.js';
import { ALL_EXERCISES, exerciseById, lastSub } from '../logic.js';
import { GRADES, SUBJECTS, LEVELS, gradeOf, levelOf, theoryOf, levelById } from '../data/taxonomy.js';
import {
  DRPCIV,
  buildProblemQuiz,
  buildFormulaQuiz,
  chapterQuizSize,
  passFor,
  problemPoolSize,
  questionById,
  theoryForQuestion,
} from '../data/quizzes.js';
import { M, TopBar, Tag, Check, Progress, Ring } from '../components/ui.jsx';
import { QuizRunner, QuizReview, QuestionReview } from '../components/Quiz.jsx';

const useMe = () => {
  const s = useStore();
  const me = s.students.find((x) => x.id === s.session.studentId);
  const subs = s.submissions.filter((x) => x.studentId === me?.id);
  const quizzes = (s.quizAttempts || []).filter((x) => x.studentId === me?.id).sort((a, b) => b.at - a.at);
  return { s, me, subs, quizzes, plan: planFor(s, me?.id) };
};

const subState = (sub) => (!sub ? 'none' : sub.status === 'pending' ? 'pending' : sub.score === sub.max ? 'mastered' : 'done');

function Chips({ label, value, options, onChange }) {
  return (
    <div className="filter">
      <small className="dim">{label}</small>
      <div className="chips">
        <button className={`chip ${value == null ? 'on' : ''}`} onClick={() => onChange(null)}>
          Toate
        </button>
        {options.map(([v, t]) => (
          <button key={v} className={`chip ${value === v ? 'on' : ''}`} onClick={() => onChange(value === v ? null : v)}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

// ───────────────────────── EXERSEAZĂ (filtre) ─────────────────────────
export function Practice({ nav, params }) {
  const { subs } = useMe();
  const [f, setF] = useState({ grade: null, subject: null, level: null, theory: null, chapter: null, todo: false, ...(params.filter || {}) });
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  const list = useMemo(
    () =>
      ALL_EXERCISES.filter(
        (ex) =>
          (!f.grade || gradeOf(ex) === f.grade) &&
          (!f.subject || ex.subject === f.subject) &&
          (!f.level || levelOf(ex) === f.level) &&
          (!f.theory || theoryOf(ex) === f.theory) &&
          (!f.chapter || ex.chapter === f.chapter) &&
          (!f.todo || subState(lastSub(subs, ex.id)) !== 'mastered'),
      ),
    [f, subs],
  );
  const ids = list.map((x) => x.id);
  return (
    <div className="page">
      <TopBar title="Exersează" />
      <p className="dim">Alege clasa, capitolul de teorie, subiectul sau nivelul — exercițiile se filtrează imediat.</p>
      <Chips label="CLASA" value={f.grade} options={GRADES.map((g) => [g, `a ${g}-a`])} onChange={set('grade')} />
      <Chips label="SUBIECTUL" value={f.subject} options={SUBJECTS.map((x) => [x, `Subiectul ${x}`])} onChange={set('subject')} />
      <Chips label="NIVEL DE DIFICULTATE" value={f.level} options={LEVELS.map((l) => [l.id, `${l.short} ${l.label}`])} onChange={set('level')} />
      <div className="filter">
        <small className="dim">CAPITOL</small>
        <div className="row gap8 wrap">
          <select value={f.chapter || ''} onChange={(e) => set('chapter')(e.target.value || null)}>
            <option value="">Toate capitolele de examen</option>
            {CHAPTERS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
          <select value={f.theory || ''} onChange={(e) => set('theory')(e.target.value || null)}>
            <option value="">Toate capitolele de teorie</option>
            {FORMULARY.map((c) => (
              <option key={c.id} value={c.id}>
                {c.domain} {c.nr}. {c.title}
              </option>
            ))}
          </select>
        </div>
      </div>
      <label className="switch">
        <input type="checkbox" checked={f.todo} onChange={(e) => set('todo')(e.target.checked)} />
        Doar ce nu am rezolvat perfect
      </label>
      <div className="row between" style={{ margin: '8px 0' }}>
        <b>{list.length} exerciții</b>
        {list.length > 0 && (
          <button className="btn primary" onClick={() => nav('exercise', { id: ids[0], list: ids, i: 0 })}>
            ▶ Începe
          </button>
        )}
      </div>
      {list.map((ex, i) => {
        const sub = lastSub(subs, ex.id);
        const lv = levelById(levelOf(ex));
        return (
          <div key={ex.id} className="type-row" onClick={() => nav('exercise', { id: ex.id, list: ids, i })}>
            <Check state={subState(sub)} />
            <div className="grow">
              <div className="mono dim small">
                cls. {gradeOf(ex)} · Sub. {ex.subject} · <span style={{ color: lv.color }}>{lv.short}</span> · {chapterById(ex.chapter)?.title}
              </div>
              <div className="clamp">
                <M>{ex.statement}</M>
              </div>
            </div>
            <span className="dim small">{sub?.status === 'approved' ? `${sub.score}/${sub.max}p` : ''}</span>
          </div>
        );
      })}
    </div>
  );
}

// ───────────────────────── CHESTIONARE ─────────────────────────
const best = (quizzes, scope) => quizzes.filter((q) => q.scope === scope).sort((a, b) => b.correct / b.n - a.correct / a.n)[0];

export function Quizzes({ nav }) {
  const { quizzes, plan } = useMe();
  const [grade, setGrade] = useState(null);
  const [count, setCount] = useState(26);
  const drpPass = plan.quizPass || DRPCIV.pass;
  const pool = problemPoolSize({ grade });
  const bAll = best(quizzes, 'formula:all');
  return (
    <div className="page">
      <TopBar title="Chestionare" />
      <div className="card quiz-hero">
        <span className="pill">ca la școala de șoferi</span>
        <h2>Chestionar de probleme</h2>
        <p>
          {DRPCIV.count} de întrebări grilă din toată materia · admis cu minimum <b>{drpPass}</b> corecte · {DRPCIV.minutes} de minute. Testul se
          oprește când nu mai poți promova; la final vezi rezolvarea fiecărei întrebări.
        </p>
        <Chips label="DIN CLASA" value={grade} options={GRADES.map((g) => [g, g])} onChange={setGrade} />
        <button
          className="btn dark block"
          disabled={pool < 10}
          onClick={() =>
            nav('quizRun', {
              kind: 'problem',
              scope: grade ? `problem:${grade}` : 'problem:all',
              title: grade ? `Chestionar clasa a ${grade}-a` : 'Chestionar de probleme',
              ids: buildProblemQuiz(Date.now(), { grade }),
              minutes: DRPCIV.minutes,
            })
          }
        >
          ▶ Începe chestionarul {pool < DRPCIV.count ? `(${pool} întrebări)` : ''}
        </button>
      </div>

      <h3 className="section">Chestionare din formule · admis cu 90%</h3>
      <div className="card">
        <b>Toată materia</b>
        <div className="dim small">Întrebări amestecate din toate cele 22 de capitole ale formularului.</div>
        <div className="chips">
          {[18, 22, 26].map((n) => (
            <button key={n} className={`chip ${count === n ? 'on' : ''}`} onClick={() => setCount(n)}>
              {n} întrebări · admis {passFor(n, 'formula')}
            </button>
          ))}
        </div>
        <button
          className="btn primary block"
          onClick={() =>
            nav('quizRun', {
              kind: 'formula',
              scope: 'formula:all',
              title: 'Formule · toată materia',
              ids: buildFormulaQuiz(Date.now(), null, count),
              minutes: Math.round(count * 1.2),
            })
          }
        >
          ▶ Începe ({count} întrebări)
        </button>
        {bAll && <div className="dim small" style={{ marginTop: 6 }}>Cel mai bun rezultat: {bAll.correct}/{bAll.n} {bAll.passed ? '· admis ✓' : ''}</div>}
      </div>

      <div className="mono dim small" style={{ margin: '14px 0 6px' }}>PE CAPITOLE DE TEORIE</div>
      {FORMULARY.map((c) => {
        const n = chapterQuizSize(c.id);
        if (n < 4) return null;
        const b = best(quizzes, `formula:${c.id}`);
        return (
          <div
            key={c.id}
            className="list-item"
            onClick={() =>
              nav('quizRun', { kind: 'formula', scope: `formula:${c.id}`, title: `${c.title}`, ids: buildFormulaQuiz(Date.now(), c.id, n), minutes: Math.round(n * 1.2) })
            }
          >
            <Check state={b?.passed ? 'mastered' : b ? 'done' : 'none'} />
            <div className="grow">
              <b>
                {c.domain} {c.nr}. {c.title}
              </b>
              <small className="dim">
                {n} întrebări · admis cu {passFor(n, 'formula')}
                {b ? ` · cel mai bun: ${b.correct}/${b.n}` : ''}
              </small>
            </div>
            <span>▶</span>
          </div>
        );
      })}

      {quizzes.length > 0 && (
        <>
          <h3 className="section">Încercările mele</h3>
          <QuizHistory quizzes={quizzes.slice(0, 10)} nav={nav} />
        </>
      )}
    </div>
  );
}

export function QuizHistory({ quizzes, nav }) {
  return quizzes.map((q) => (
    <div key={q.id} className="list-item" onClick={() => nav && nav('quizResult', { id: q.id })}>
      <span className={`badge ${q.passed ? 'ok' : 'no'}`}>{q.passed ? 'ADMIS' : 'RESPINS'}</span>
      <div className="grow">
        <b>{q.title}</b>
        <small className="dim">
          {new Date(q.at).toLocaleDateString('ro-RO')} · {Math.round(q.secs / 60)} min
        </small>
      </div>
      <b>
        {q.correct}/{q.n}
      </b>
    </div>
  ));
}

export function QuizRun({ nav, back, params }) {
  const { me, plan } = useMe();
  const n = params.ids.length;
  const pass = params.kind === 'problem' ? passFor(n, 'problem', plan.quizPass || DRPCIV.pass) : passFor(n, 'formula');
  return (
    <div className="page">
      <TopBar title={params.title} onBack={back} />
      <QuizRunner
        title={params.kind === 'problem' ? 'Probleme' : 'Formule'}
        ids={params.ids}
        pass={pass}
        minutes={params.minutes}
        onQuit={back}
        onDone={(r) => {
          const saved = actions.saveQuiz(me.id, { kind: params.kind, scope: params.scope, title: params.title, ...r });
          nav('quizResult', { id: saved.id, fresh: true }, true);
        }}
      />
    </div>
  );
}

export function QuizResult({ nav, back, params }) {
  const { quizzes } = useMe();
  const q = quizzes.find((x) => x.id === params.id);
  if (!q) return <div className="page"><TopBar title="Rezultat" onBack={back} /><div className="card dim">Se încarcă…</div></div>;
  const retry = () =>
    q.scope.endsWith(':greseli')
      ? nav('mistakes', {}, true)
      : nav(
      'quizRun',
      q.kind === 'problem'
        ? { kind: 'problem', scope: q.scope, title: q.title, ids: buildProblemQuiz(Date.now(), q.scope.endsWith(':all') ? {} : { grade: q.scope.split(':')[1] }), minutes: DRPCIV.minutes }
        : {
            kind: 'formula',
            scope: q.scope,
            title: q.title,
            ids: buildFormulaQuiz(Date.now(), q.scope === 'formula:all' ? null : q.scope.split(':')[1], q.n),
            minutes: Math.round(q.n * 1.2),
          },
      true,
    );
  return (
    <div className="page">
      <TopBar title="Rezultat chestionar" onBack={back} />
      <div className={`card verdict ${q.passed ? 'ok' : 'no'}`}>
        <div className="verdict-big">{q.passed ? 'ADMIS' : 'RESPINS'}</div>
        <div>
          <b>
            {q.correct} corecte din {q.n}
          </b>{' '}
          · minimum {q.pass}
        </div>
        <div className="dim small">
          {q.title} · {Math.floor(q.secs / 60)} min {q.secs % 60} s
          {q.reason === 'timp' ? ' · timpul a expirat' : q.reason === 'respins' ? ' · oprit: prea multe greșeli' : ''}
        </div>
      </div>
      <div className="row gap8">
        <button className="btn primary grow" onClick={retry}>
          ↻ Alt chestionar
        </button>
        <button className="btn ghost" onClick={() => nav('mistakes')}>
          Greșelile mele
        </button>
      </div>
      <h3 className="section">Întrebările și rezolvările</h3>
      <QuizReview attempt={q} onlyWrong={!q.passed} onTheory={(qq) => { const id = theoryForQuestion(qq); if (id) nav('formula', { id }); }} />
    </div>
  );
}

// ───────────────────────── MEMORARE (cartonașe) ─────────────────────────
const MEM = 'mathpp-mem-v1';
const loadMem = () => {
  try {
    return JSON.parse(localStorage.getItem(MEM) || '{}');
  } catch {
    return {};
  }
};
export const CARDS = FORMULARY.flatMap((ch) =>
  ch.sections.flatMap((sec, si) =>
    sec.items
      .map((it, ii) => ({ ...it, key: `${ch.id}:${si}:${ii}`, chId: ch.id, chTitle: ch.title, sec: sec.title }))
      .filter((it) => it.f),
  ),
);
export const memStats = (chId) => {
  const m = loadMem();
  const cards = chId ? CARDS.filter((c) => c.chId === chId) : CARDS;
  const known = cards.filter((c) => (m[c.key] || 0) >= 2).length;
  return { total: cards.length, known, pct: cards.length ? Math.round((known / cards.length) * 100) : 0 };
};

export function Memorize({ nav, back, params }) {
  const chId = params.id || null;
  if (!chId) return <MemorizeHub nav={nav} />;
  return <MemorizeRun chId={chId} back={back} nav={nav} />;
}

function MemorizeHub({ nav }) {
  const all = memStats();
  return (
    <div className="page">
      <TopBar title="Memorare formule" />
      <div className="row around card">
        <Ring value={all.pct} size={90} sub="memorate" />
        <div className="stat">
          <b>{all.known}</b>
          <small>formule știute</small>
          <b>{all.total}</b>
          <small>în formular</small>
        </div>
      </div>
      <p className="dim small">
        Cartonaș: vezi enunțul, spune formula în gând, întoarce cartonașul. „Știu” îl trimite mai rar, „Mai repet” îl aduce înapoi. O formulă e memorată după
        două răspunsuri „Știu” la rând.
      </p>
      <button className="btn primary block" onClick={() => nav('memorize', { id: 'all' })}>
        ▶ Toate formulele, amestecate
      </button>
      {['Algebră', 'Geometrie'].map((d) => (
        <div key={d}>
          <div className="mono dim small" style={{ margin: '14px 0 6px' }}>{d.toUpperCase()}</div>
          {FORMULARY.filter((c) => c.domain === d).map((c) => {
            const st = memStats(c.id);
            return (
              <div key={c.id} className="list-item" onClick={() => nav('memorize', { id: c.id })}>
                <span className="num">{c.nr}</span>
                <div className="grow">
                  <b>{c.title}</b>
                  <Progress value={st.pct} />
                </div>
                <span className="dim small">
                  {st.known}/{st.total}
                </span>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function MemorizeRun({ chId, back, nav }) {
  const [mem, setMem] = useState(loadMem);
  const deck = useMemo(() => {
    const cards = chId === 'all' ? CARDS : CARDS.filter((c) => c.chId === chId);
    // întâi cele mai puțin știute, amestecate
    return [...cards].sort((a, b) => (mem[a.key] || 0) - (mem[b.key] || 0) || Math.random() - 0.5).slice(0, 30);
  }, [chId]); // eslint-disable-line
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [stats, setStats] = useState({ ok: 0, no: 0 });
  const c = deck[i];
  const mark = (ok) => {
    const m = { ...mem, [c.key]: ok ? (mem[c.key] || 0) + 1 : 0 };
    setMem(m);
    try {
      localStorage.setItem(MEM, JSON.stringify(m));
    } catch {}
    setStats((s) => ({ ...s, [ok ? 'ok' : 'no']: s[ok ? 'ok' : 'no'] + 1 }));
    setFlip(false);
    setI(i + 1);
  };
  const title = chId === 'all' ? 'Toate formulele' : formulaById(chId)?.title;
  if (!c) {
    return (
      <div className="page">
        <TopBar title={title} onBack={back} />
        <div className="card verdict ok">
          <div className="verdict-big">Gata!</div>
          <div>
            {stats.ok} știute · {stats.no} de repetat
          </div>
        </div>
        <button className="btn primary block" onClick={back}>
          Înapoi
        </button>
        {chId !== 'all' && (
          <button
            className="btn ghost block"
            style={{ marginTop: 8 }}
            onClick={() =>
              nav('quizRun', { kind: 'formula', scope: `formula:${chId}`, title, ids: buildFormulaQuiz(Date.now(), chId, chapterQuizSize(chId)), minutes: 20 }, true)
            }
          >
            Verifică-te cu un chestionar (90%)
          </button>
        )}
      </div>
    );
  }
  const box = mem[c.key] || 0;
  return (
    <div className="page">
      <TopBar title={title} onBack={back} />
      <div className="row between small dim">
        <span>
          {i + 1} / {deck.length}
        </span>
        <span>
          ✓ {stats.ok} · ↻ {stats.no}
        </span>
      </div>
      <Progress value={(i / deck.length) * 100} />
      <div className={`flash ${flip ? 'back' : ''}`} onClick={() => setFlip(!flip)}>
        <div className="mono dim small">
          {c.chTitle} · {c.sec}
          {box >= 2 ? ' · memorată' : ''}
        </div>
        {c.d ? (
          <div className="flash-q">
            <M>{c.d}</M>
          </div>
        ) : (
          <div className="flash-q">Scrie formula din: {c.sec}</div>
        )}
        {flip ? (
          <div className="flash-a">
            <M block>{c.f}</M>
          </div>
        ) : (
          <div className="flash-hint">atinge ca să vezi formula</div>
        )}
      </div>
      {flip ? (
        <div className="row gap8">
          <button className="btn ghost grow" onClick={() => mark(false)}>
            ↻ Mai repet
          </button>
          <button className="btn primary grow" onClick={() => mark(true)}>
            ✓ Știu
          </button>
        </div>
      ) : (
        <button className="btn primary block" onClick={() => setFlip(true)}>
          Întoarce cartonașul
        </button>
      )}
    </div>
  );
}

// ───────────────────────── GREȘELILE MELE ─────────────────────────
export const mistakesOf = (subs, quizzes) => {
  const byEx = {};
  subs.forEach((x) => {
    if (x.attemptId) return; // simulările au rezultatul lor
    if (!byEx[x.exerciseId] || byEx[x.exerciseId].createdAt < x.createdAt) byEx[x.exerciseId] = x;
  });
  const exWrong = Object.values(byEx)
    .filter((x) => x.status === 'approved' && x.score < x.max)
    .map((sub) => ({ sub, ex: exerciseById(sub.exerciseId) }))
    .filter((x) => x.ex);
  // întrebări din chestionare: ultimul răspuns contează
  const lastQ = {};
  [...quizzes].sort((a, b) => a.at - b.at).forEach((q) => q.answers.forEach((a) => (lastQ[a.id] = { ...a, at: q.at })));
  const qWrong = Object.values(lastQ).filter((a) => !a.ok && a.p >= 0); // nerăspunsele nu sunt greșeli
  return { exWrong, qWrong };
};

export function Mistakes({ nav, back }) {
  const { subs, quizzes } = useMe();
  const { exWrong, qWrong } = mistakesOf(subs, quizzes);
  const [tab, setTab] = useState('ex');
  const problemQ = qWrong.filter((a) => !a.id.startsWith('F|'));
  const formulaQ = qWrong.filter((a) => a.id.startsWith('F|'));
  // capitolele cu cele mai multe greșeli
  const per = {};
  exWrong.forEach(({ ex }) => (per[ex.chapter] = (per[ex.chapter] || 0) + 1));
  problemQ.forEach((a) => {
    const ch = exerciseById(a.id)?.chapter;
    if (ch) per[ch] = (per[ch] || 0) + 1;
  });
  const top = Object.entries(per).sort((a, b) => b[1] - a[1]).slice(0, 4);
  return (
    <div className="page">
      <TopBar title="Greșelile mele" onBack={back} />
      <p className="dim">Tot ce ai rezolvat incomplet sau greșit: vezi pasul la care ai greșit, rezolvarea corectă și reia exercițiul.</p>
      {top.length > 0 && (
        <div className="card">
          <b>De recapitulat</b>
          {top.map(([ch, n]) => {
            const c = chapterById(ch);
            return (
              <div key={ch} className="row between small" style={{ marginTop: 6, cursor: 'pointer' }} onClick={() => nav('chapter', { id: ch, tab: 'teorie' })}>
                <span>
                  <span className="dot" style={{ background: c.color }} /> {c.title}
                </span>
                <span className="dim">{n} greșeli · teorie →</span>
              </div>
            );
          })}
        </div>
      )}
      <div className="chips">
        <button className={`chip ${tab === 'ex' ? 'on' : ''}`} onClick={() => setTab('ex')}>
          Exerciții ({exWrong.length})
        </button>
        <button className={`chip ${tab === 'pq' ? 'on' : ''}`} onClick={() => setTab('pq')}>
          Din chestionare ({problemQ.length})
        </button>
        <button className={`chip ${tab === 'fq' ? 'on' : ''}`} onClick={() => setTab('fq')}>
          Formule ({formulaQ.length})
        </button>
      </div>

      {tab === 'ex' &&
        (exWrong.length === 0 ? (
          <div className="card dim">Nicio greșeală la exercițiile corectate. 👏</div>
        ) : (
          exWrong.map(({ sub, ex }, i) => (
            <div key={ex.id} className="type-row" onClick={() => nav('exercise', { id: ex.id, list: exWrong.map((x) => x.ex.id), i })}>
              <Check state="done" />
              <div className="grow">
                <div className="mono dim small">
                  {chapterById(ex.chapter)?.title} · Sub. {ex.subject}
                </div>
                <div className="clamp">
                  <M>{ex.statement}</M>
                </div>
                {sub.note && <div className="small" style={{ color: 'var(--accent)' }}>Profesor: {sub.note}</div>}
              </div>
              <b className="err-score">
                {sub.score}/{sub.max}p
              </b>
            </div>
          ))
        ))}

      {tab === 'pq' &&
        (problemQ.length === 0 ? (
          <div className="card dim">Nicio întrebare greșită în chestionarele de probleme.</div>
        ) : (
          <>
            <button className="btn primary block" style={{ marginBottom: 10 }} onClick={() => nav('quizRun', { kind: 'problem', scope: 'problem:greseli', title: 'Refac greșelile', ids: problemQ.map((a) => a.id).slice(0, 26), minutes: 0 })}>
              ↻ Refă-le ca chestionar
            </button>
            {problemQ.map((a) => (
              <QuestionReview key={a.id} a={a} onTheory={() => nav('exercise', { id: a.id })} />
            ))}
          </>
        ))}

      {tab === 'fq' &&
        (formulaQ.length === 0 ? (
          <div className="card dim">Nicio formulă greșită în chestionare.</div>
        ) : (
          <>
            <button className="btn primary block" style={{ marginBottom: 10 }} onClick={() => nav('quizRun', { kind: 'formula', scope: 'formula:greseli', title: 'Formulele greșite', ids: formulaQ.map((a) => a.id).slice(0, 26), minutes: 0 })}>
              ↻ Refă-le ca chestionar
            </button>
            {formulaQ.map((a) => (
              <QuestionReview key={a.id} a={a} onTheory={(q) => nav('formula', { id: theoryForQuestion(q) })} />
            ))}
          </>
        ))}
    </div>
  );
}
