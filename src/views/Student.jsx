import React, { useEffect, useState } from 'react';
import { useStore, actions, planFor } from '../store.js';
import { CHAPTERS, chapterById } from '../data/chapters.js';
import { EXAMS } from '../data/exams.js';
import { FORMULARY, formulaById, formulasFor, formulaCount } from '../data/formulas.js';
import {
  chapterProgress,
  overallProgress,
  exercisesFor,
  exerciseById,
  examResult,
  streak,
  lastNDays,
  lastSub,
} from '../logic.js';
import { M, Ring, Progress, TopBar, Tag, Check } from '../components/ui.jsx';
import Exercise from '../components/Exercise.jsx';
import { InstallCard, SyncBadge } from '../components/Install.jsx';
import { mistakesOf, memStats, QuizHistory } from './Learn.jsx';
import { GRADES, SUBJECTS, LEVELS, gradeOf, levelOf } from '../data/taxonomy.js';
import { buildFormulaQuiz, chapterQuizSize } from '../data/quizzes.js';

const useMe = () => {
  const s = useStore();
  const me = s.students.find((x) => x.id === s.session.studentId);
  const subs = s.submissions.filter((x) => x.studentId === me?.id);
  return { s, me, subs, plan: planFor(s, me?.id) };
};

const isLocked = (plan, chId) => plan.lockOthers && plan.next.length > 0 && !plan.next.includes(chId);

// ───────────────────────── ACASĂ ─────────────────────────
export function Home({ nav }) {
  const { s, me, subs, plan } = useMe();
  const ov = overallProgress(subs);
  const days = s.activity[me.id] || [];
  const pending = subs.filter((x) => x.status === 'pending').length;
  const nextChapters = plan.next.map(chapterById).filter(Boolean);
  const current = nextChapters.find((c) => chapterProgress(subs, c).coverage < 100) || nextChapters[0];
  const quizzes = (s.quizAttempts || []).filter((q) => q.studentId === me.id);
  const mk = mistakesOf(subs, quizzes);
  const mistakes = mk.exWrong.length + mk.qWrong.length;

  return (
    <div className="page">
      <div className="hello">
        <div>
          <div className="dim">Salut,</div>
          <h1>{me.name}</h1>
          <SyncBadge />
        </div>
        <div className="row gap8">
          <Ring value={ov.coverage} size={62} label={`${ov.coverage}%`} sub="parcurs" />
          <button className="icon-btn" onClick={() => actions.logout()} title="Schimbă utilizatorul">
            ⎋
          </button>
        </div>
      </div>

      {current ? (
        <div className="hero" style={{ background: current.color }} onClick={() => nav('chapter', { id: current.id })}>
          <span className="pill">Stabilit de profesor · în lucru</span>
          <h2>{current.title}</h2>
          <Progress value={chapterProgress(subs, current).coverage} color="#111" />
          <button className="btn dark block">▶ Continuă capitolul</button>
        </div>
      ) : (
        <div className="hero" style={{ background: 'var(--accent)' }} onClick={() => nav('exams')}>
          <span className="pill">Începe aici</span>
          <h2>Fă o simulare completă de examen</h2>
          <p>Profesorul încă nu ți-a stabilit capitolele — pornește cu un subiect model.</p>
          <button className="btn dark block">▶ Începe simularea</button>
        </div>
      )}

      <h3 className="section">Moduri de învățare</h3>
      <div className="modes">
        <button className="mode" style={{ background: '#C6F432' }} onClick={() => nav('exams')}>
          <span className="mode-ic">①</span>
          <b>Structura examenului</b>
          <small>Subiectul I, II, III · notă finală</small>
        </button>
        <button className="mode" style={{ background: '#B39DFF' }} onClick={() => nav('chapters')}>
          <span className="mode-ic">②</span>
          <b>Pe capitole</b>
          <small>Tipuri de probleme · bife</small>
        </button>
        <button className="mode" style={{ background: '#FF8A65' }} onClick={() => nav('theory')}>
          <span className="mode-ic">③</span>
          <b>Teorie & formule</b>
          <small>Rezolvări simple pe formule</small>
        </button>
        <button className="mode" style={{ background: '#4FC3F7' }} onClick={() => nav('quizzes')}>
          <span className="mode-ic">✎</span>
          <b>Chestionare</b>
          <small>26 întrebări · admis 22 · formule 90%</small>
        </button>
        <button className="mode" style={{ background: '#FFD54F' }} onClick={() => nav('practice')}>
          <span className="mode-ic">⚲</span>
          <b>Exersează cu filtre</b>
          <small>Clasă · subiect · nivel · teorie</small>
        </button>
        <button className="mode" style={{ background: '#F06292' }} onClick={() => nav('memorize')}>
          <span className="mode-ic">❏</span>
          <b>Memorare</b>
          <small>Cartonașe cu toate formulele</small>
        </button>
      </div>

      {mistakes > 0 && (
        <div className="list-item" onClick={() => nav('mistakes')}>
          <span className="num" style={{ background: 'var(--red, #FF6B8B)', color: '#111' }}>!</span>
          <div className="grow">
            <b>Greșelile mele</b>
            <small className="dim">{mistakes} de reluat · vezi pasul greșit și rezolvarea corectă</small>
          </div>
          <span>→</span>
        </div>
      )}
      <InstallCard />

      {nextChapters.length > 0 && (
        <>
          <h3 className="section">Următoarele capitole</h3>
          {nextChapters.map((c, i) => {
            const pr = chapterProgress(subs, c);
            return (
              <div key={c.id} className="list-item" onClick={() => nav('chapter', { id: c.id })}>
                <span className="num">{i + 1}</span>
                <div className="grow">
                  <b>{c.title}</b>
                  <Progress value={pr.coverage} color={c.color} />
                </div>
                <span className="dim">{pr.coverage}%</span>
              </div>
            );
          })}
        </>
      )}

      <h3 className="section">Ritmul tău</h3>
      <div className="card streak">
        <div className="row between">
          <b>{streak(days)} zile la rând</b>
          {pending > 0 && <Tag>{pending} în așteptare</Tag>}
        </div>
        <div className="dots">
          {lastNDays(7).map((d) => (
            <span key={d} className={days.includes(d) ? 'on' : ''}>
              {days.includes(d) ? '✓' : ''}
            </span>
          ))}
        </div>
        <small className="dim">Exersatul în cel puțin 5 zile pe săptămână te ajută să reții formulele.</small>
      </div>
    </div>
  );
}

// ───────────────────────── MODUL 1: EXAMEN ─────────────────────────
export function Exams({ nav }) {
  const { s, me } = useMe();
  const attempts = s.examAttempts.filter((a) => a.studentId === me.id).sort((a, b) => b.startedAt - a.startedAt);
  return (
    <div className="page">
      <TopBar title="Structura examenului" />
      <div className="card info">
        <div className="mono dim">// STRUCTURA EN VIII</div>
        <div className="struct">
          <div><b>Subiectul I</b><span>6 itemi grilă · 30p</span></div>
          <div><b>Subiectul II</b><span>6 itemi grilă (geometrie) · 30p</span></div>
          <div><b>Subiectul III</b><span>6 probleme a) 2p + b) 3p · 30p</span></div>
          <div><b>Din oficiu</b><span>10p · nota = total / 10</span></div>
        </div>
        <small className="dim">Timp de lucru: 2 ore. La Subiectele I și II se acordă 5p sau 0p.</small>
      </div>
      {EXAMS.map((e) => {
        const mine = attempts.filter((a) => a.examId === e.id);
        const open = mine.find((a) => !a.finishedAt);
        return (
          <div key={e.id} className="card exam-card">
            <div className="row between">
              <div>
                <b>{e.title}</b>
                <div className="dim small">{e.subtitle}</div>
              </div>
              <span className="mono dim">{e.items.length} itemi</span>
            </div>
            <div className="row gap8" style={{ marginTop: 12 }}>
              {open ? (
                <button className="btn primary grow" onClick={() => nav('examRun', { attemptId: open.id })}>
                  Continuă simularea
                </button>
              ) : (
                <button
                  className="btn primary grow"
                  onClick={() => {
                    const a = actions.startExam(me.id, e.id);
                    nav('examRun', { attemptId: a.id });
                  }}
                >
                  Începe simularea
                </button>
              )}
            </div>
            {mine.filter((a) => a.finishedAt).slice(0, 3).map((a) => {
              const r = examResult(s, a);
              return (
                <div key={a.id} className="attempt" onClick={() => nav('examResult', { attemptId: a.id })}>
                  <span className="dim">{new Date(a.startedAt).toLocaleDateString('ro-RO')}</span>
                  <span>{r.pending ? `${r.pending} în așteptare` : `Nota ${r.grade}`}</span>
                  <span>→</span>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

function Timer({ start }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = Math.max(0, 2 * 3600 * 1000 - (now - start));
  const h = Math.floor(left / 3600000);
  const m = Math.floor((left % 3600000) / 60000);
  const sec = Math.floor((left % 60000) / 1000);
  return (
    <div className="timer">
      <div className="row between">
        <span className="mono dim">TIMP RĂMAS</span>
        <b>
          {h}:{String(m).padStart(2, '0')}:{String(sec).padStart(2, '0')}
        </b>
      </div>
      <div className="pbar thin">
        <div style={{ width: `${(left / (2 * 3600 * 1000)) * 100}%`, background: 'var(--orange)' }} />
      </div>
    </div>
  );
}

export function ExamRun({ nav, back, params }) {
  const { s, me, subs } = useMe();
  const attempt = s.examAttempts.find((a) => a.id === params.attemptId);
  const [cur, setCur] = useState(params.item ?? null);
  const [sure, setSure] = useState(false);
  if (!attempt) return null;
  const exam = EXAMS.find((e) => e.id === attempt.examId);
  const attSubs = subs.filter((x) => x.attemptId === attempt.id);

  if (cur !== null) {
    const ex = { ...exam.items[cur], source: exam.title };
    return (
      <div className="page">
        <TopBar title={`${exam.title}`} onBack={() => setCur(null)} />
        <Exercise
          ex={ex}
          studentId={me.id}
          attemptId={attempt.id}
          onNext={cur < exam.items.length - 1 ? () => setCur(cur + 1) : () => setCur(null)}
        />
      </div>
    );
  }

  const groups = ['I', 'II', 'III'];
  const done = exam.items.filter((it) => lastSub(attSubs, it.id)).length;
  return (
    <div className="page">
      <TopBar title={exam.title} onBack={back} />
      {!attempt.finishedAt && <Timer start={attempt.startedAt} />}
      <div className="row between" style={{ margin: '8px 0 4px' }}>
        <span className="dim">
          Rezolvate {done}/{exam.items.length}
        </span>
      </div>
      <Progress value={(done / exam.items.length) * 100} />
      {groups.map((g) => (
        <div key={g}>
          <h3 className="section">Subiectul {g === 'I' ? 'I' : `al ${g}-lea`}</h3>
          <div className="grid-items">
            {exam.items.map((it, idx) => {
              if (it.subject !== g) return null;
              const sub = lastSub(attSubs, it.id);
              const st = !sub ? '' : sub.status === 'pending' ? 'pending' : sub.score === sub.max ? 'good' : sub.score > 0 ? 'mid' : 'bad';
              return (
                <button key={it.id} className={`item-tile ${st}`} onClick={() => setCur(idx)}>
                  <b>{it.nr}</b>
                  <small>{sub ? (sub.status === 'pending' ? 'trimis' : `${sub.score}p`) : `${it.points}p`}</small>
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {!attempt.finishedAt ? (
        <button
          className="btn primary block"
          style={{ marginTop: 20 }}
          onClick={() => {
            if (done < exam.items.length && !sure) return setSure(true);
            actions.finishExam(attempt.id);
            nav('examResult', { attemptId: attempt.id }, true);
          }}
        >
          {sure ? 'Mai ai itemi nerezolvați — apasă din nou ca să predai' : 'Predă lucrarea'}
        </button>
      ) : (
        <button className="btn ghost block" style={{ marginTop: 20 }} onClick={() => nav('examResult', { attemptId: attempt.id }, true)}>
          Vezi rezultatul
        </button>
      )}
    </div>
  );
}

export function ExamResult({ nav, back, params }) {
  const s = useStore();
  const attempt = s.examAttempts.find((a) => a.id === params.attemptId);
  const r = examResult(s, attempt);
  const ok = !r.pending;
  return (
    <div className="page">
      <TopBar title="Rezultat" onBack={back} />
      <div className="result">
        <h2>{ok ? (r.grade >= 9 ? 'Excelent!' : r.grade >= 7 ? 'Bravo!' : 'Continuă să exersezi!') : 'Lucrare predată'}</h2>
        <div className="dim">{r.exam.title}</div>
        <Ring
          value={ok ? (r.total / 100) * 100 : 0}
          size={150}
          stroke={12}
          color={ok && r.grade >= 7 ? 'var(--green)' : 'var(--orange)'}
          label={ok ? r.grade : '…'}
          sub={ok ? 'nota' : 'în corectare'}
        />
        {!ok && <p className="dim">{r.pending} itemi așteaptă aprobarea profesorului. Nota apare după corectare.</p>}
        <div className="subj-scores">
          {['I', 'II', 'III'].map((g) => (
            <div key={g}>
              <b>{r.bySubject[g]}/30</b>
              <small>Subiectul {g}</small>
            </div>
          ))}
          <div>
            <b>10</b>
            <small>Din oficiu</small>
          </div>
        </div>
        <button className="btn primary block" onClick={() => nav('examRun', { attemptId: attempt.id })}>
          Vezi itemii și corectura
        </button>
      </div>
    </div>
  );
}

// ───────────────────────── MODUL 2: CAPITOLE ─────────────────────────
export function Chapters({ nav }) {
  const { subs, plan } = useMe();
  const [domain, setDomain] = useState('Toate');
  const list = CHAPTERS.filter((c) => domain === 'Toate' || c.domain === domain);
  return (
    <div className="page">
      <TopBar title="Capitole" />
      <div className="seg">
        {['Toate', 'Algebră', 'Geometrie'].map((d) => (
          <button key={d} className={d === domain ? 'on' : ''} onClick={() => setDomain(d)}>
            {d}
          </button>
        ))}
      </div>
      <div className="chapter-grid">
        {list.map((c) => {
          const pr = chapterProgress(subs, c);
          const locked = isLocked(plan, c.id);
          const order = plan.next.indexOf(c.id);
          return (
            <button
              key={c.id}
              className={`chapter-tile ${locked ? 'locked' : ''}`}
              style={{ background: c.color }}
              onClick={() => !locked && nav('chapter', { id: c.id })}
            >
              <div className="row between">
                <span className="ch-ic">{c.icon}</span>
                {order >= 0 && <span className="pill small">#{order + 1} profesor</span>}
                {locked && <span className="pill small">🔒</span>}
              </div>
              <b>{c.title}</b>
              <small>
                {pr.types.filter((x) => x.done).length}/{pr.types.length} tipuri · {pr.coverage}%
              </small>
              <div className="pbar dark">
                <div style={{ width: `${pr.coverage}%` }} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Chapter({ nav, back, params }) {
  const { subs } = useMe();
  const c = chapterById(params.id);
  const [tab, setTab] = useState(params.tab || 'tipuri');
  const pr = chapterProgress(subs, c);
  return (
    <div className="page">
      <TopBar title={`Capitolul ${c.nr}`} onBack={back} />
      <div className="ch-hero" style={{ background: c.color }}>
        <span className="pill">{c.domain}</span>
        <h2>{c.title}</h2>
        <p>{c.short}</p>
        <div className="row gap16">
          <div>
            <b>{pr.coverage}%</b>
            <small>parcurs</small>
          </div>
          <div>
            <b>{pr.correct ?? '–'}{pr.correct !== null ? '%' : ''}</b>
            <small>corect</small>
          </div>
          <div>
            <b>
              {pr.types.filter((x) => x.mastered).length}/{pr.types.length}
            </b>
            <small>stăpânite</small>
          </div>
        </div>
      </div>
      <div className="seg">
        <button className={tab === 'tipuri' ? 'on' : ''} onClick={() => setTab('tipuri')}>
          Tipuri de probleme
        </button>
        <button className={tab === 'teorie' ? 'on' : ''} onClick={() => setTab('teorie')}>
          Teorie & formule
        </button>
      </div>
      {tab === 'tipuri' ? (
        <div>
          {pr.types.map((tp) => (
            <div key={tp.id} className="type-row" onClick={() => nav('typeList', { chapter: c.id, type: tp.id })}>
              <Check state={tp.mastered ? 'mastered' : tp.pending ? 'pending' : tp.done ? 'done' : 'none'} />
              <div className="grow">
                <b>{tp.title}</b>
                <small className="dim">{tp.desc}</small>
              </div>
              <span className="dim small">
                {tp.solved}/{tp.total}
              </span>
            </div>
          ))}
          <div className="legend">
            <span><Check state="done" /> parcurs</span>
            <span><Check state="mastered" /> punctaj maxim</span>
            <span><Check state="pending" /> la profesor</span>
          </div>
        </div>
      ) : (
        <>
          <TheoryBody c={c} />
          <FormularyLinks chapterId={c.id} nav={nav} />
        </>
      )}
    </div>
  );
}

export function TypeList({ nav, back, params }) {
  const { subs } = useMe();
  const c = chapterById(params.chapter);
  const tp = c.types.find((x) => x.id === params.type);
  const list = exercisesFor(c.id, tp.id);
  return (
    <div className="page">
      <TopBar title={tp.title} onBack={back} />
      <p className="dim">{tp.desc}</p>
      {list.length === 0 && <div className="card dim">Încă nu există exerciții pentru acest tip.</div>}
      {list.map((ex, i) => {
        const sub = lastSub(subs, ex.id);
        const st = !sub ? 'none' : sub.status === 'pending' ? 'pending' : sub.score === sub.max ? 'mastered' : 'done';
        return (
          <div key={ex.id} className="type-row" onClick={() => nav('exercise', { id: ex.id, list: list.map((x) => x.id), i })}>
            <Check state={st} />
            <div className="grow">
              <div className="mono dim small">
                {ex.source} · Sub. {ex.subject}
                {ex.nr ? `.${ex.nr}` : ''}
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

export function ExercisePage({ nav, back, params }) {
  const { me } = useMe();
  const ex = exerciseById(params.id);
  const list = params.list || [];
  const i = params.i ?? -1;
  return (
    <div className="page">
      <TopBar title="Exercițiu" onBack={back} />
      <Exercise
        key={ex.id}
        ex={ex}
        studentId={me.id}
        onNext={i >= 0 && i < list.length - 1 ? () => nav('exercise', { id: list[i + 1], list, i: i + 1 }, true) : null}
      />
    </div>
  );
}

// ───────────────────────── MODUL 3: TEORIE ─────────────────────────
export function Theory({ nav }) {
  return (
    <div className="page">
      <TopBar title="Teorie & formule" />
      <p className="dim">Formulele pe capitolele examenului, fiecare cu o rezolvare simplă care o aplică direct. Mai jos: formularul complet V–VIII.</p>
      <div className="row gap8" style={{ marginBottom: 6 }}>
        <button className="btn ghost grow" onClick={() => nav('memorize')}>
          ❏ Memorare · cartonașe
        </button>
        <button className="btn primary grow" onClick={() => nav('quizzes')}>
          ✎ Chestionare din formule
        </button>
      </div>
      <h3 className="section">Pe capitolele examenului</h3>
      {['Algebră', 'Geometrie'].map((d) => (
        <div key={d}>
          <div className="mono dim small" style={{ margin: "10px 0 6px" }}>{d.toUpperCase()}</div>
          {CHAPTERS.filter((c) => c.domain === d).map((c) => (
            <div key={c.id} className="list-item" onClick={() => nav('chapter', { id: c.id, tab: 'teorie' })}>
              <span className="num" style={{ background: c.color, color: '#111' }}>
                {c.icon}
              </span>
              <div className="grow">
                <b>{c.title}</b>
                <small className="dim">
                  {c.theory.reduce((a, x) => a + x.items.length, 0)} formule · {c.examples.length} exemple
                </small>
              </div>
              <span>→</span>
            </div>
          ))}
        </div>
      ))}
      <h3 className="section">Formular complet · clasele V–VIII</h3>
      <p className="dim small">Toate formulele și noțiunile, pe capitolele culegerii „Formule și noțiuni generale V–VIII”.</p>
      {['Algebră', 'Geometrie'].map((d) => (
        <div key={d}>
          <div className="mono dim small" style={{ margin: '10px 0 6px' }}>{d.toUpperCase()}</div>
          {FORMULARY.filter((f) => f.domain === d).map((f) => (
            <FormularyRow key={f.id} f={f} nav={nav} />
          ))}
        </div>
      ))}
    </div>
  );
}

function FormularyRow({ f, nav }) {
  const main = chapterById(f.related[0]);
  return (
    <div className="list-item" onClick={() => nav('formula', { id: f.id })}>
      <span className="num" style={{ background: main?.color || '#7b6cf6', color: '#111', fontSize: 12 }}>
        {f.nr}
      </span>
      <div className="grow">
        <b>{f.title}</b>
        <small className="dim">
          {formulaCount(f)} formule · {(f.examples || []).length} exemple
        </small>
      </div>
      <span>→</span>
    </div>
  );
}

function FormularyLinks({ chapterId, nav }) {
  const list = formulasFor(chapterId);
  if (!list.length) return null;
  return (
    <>
      <h3 className="section">Din formularul complet</h3>
      {list.map((f) => (
        <FormularyRow key={f.id} f={f} nav={nav} />
      ))}
    </>
  );
}

export function Formula({ nav, back, params }) {
  const f = formulaById(params.id);
  if (!f) return null;
  return (
    <div className="page">
      <TopBar title={`${f.domain} · Cap. ${f.nr}`} onBack={back} />
      <h2 style={{ margin: '4px 0 8px' }}>{f.title}</h2>
      <div className="row" style={{ flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
        <span className="dim small">Se folosește la:</span>
        {f.related.map((id) => {
          const c = chapterById(id);
          return (
            <button
              key={id}
              className="chip"
              style={{ background: c.color, color: '#111', border: 0, borderRadius: 99, padding: '3px 10px', fontSize: 12, cursor: 'pointer' }}
              onClick={() => nav('chapter', { id, tab: 'tipuri' })}
            >
              {c.title}
            </button>
          );
        })}
      </div>
      <div className="row gap8" style={{ marginBottom: 12 }}>
        <button className="btn ghost grow" onClick={() => nav('memorize', { id: f.id })}>
          ❏ Memorează ({memStats(f.id).known}/{memStats(f.id).total})
        </button>
        {chapterQuizSize(f.id) >= 4 && (
          <button
            className="btn primary grow"
            onClick={() =>
              nav('quizRun', { kind: 'formula', scope: `formula:${f.id}`, title: f.title, ids: buildFormulaQuiz(Date.now(), f.id, chapterQuizSize(f.id)), minutes: Math.round(chapterQuizSize(f.id) * 1.2) })
            }
          >
            ✎ Chestionar · {chapterQuizSize(f.id)} întrebări · 90%
          </button>
        )}
      </div>
      <button className="btn link" onClick={() => nav('practice', { filter: { theory: f.id } })}>
        Exerciții din acest capitol de teorie →
      </button>
      <SectionsBody sections={f.sections} examples={f.examples || []} />
    </div>
  );
}

function SectionsBody({ sections, examples }) {
  const [open, setOpen] = useState(null);
  return (
    <div>
      {sections.map((sec) => (
        <div key={sec.title} className="card theory">
          <h4>
            <M>{sec.title}</M>
          </h4>
          {sec.items.map((it, k) => (
            <div key={k} className="formula">
              {it.f && <M block>{it.f}</M>}
              {it.d && (
                <small className={it.f ? 'dim' : ''}>
                  <M>{it.d}</M>
                </small>
              )}
            </div>
          ))}
        </div>
      ))}
      {examples.length > 0 && <h3 className="section">Rezolvări simple conform formulelor</h3>}
      {examples.map((ex, k) => (
        <div key={k} className="card example" onClick={() => setOpen(open === k ? null : k)}>
          <div className="row between">
            <span className="mono dim">{ex.title}</span>
            <span>{open === k ? '−' : '+'}</span>
          </div>
          <div style={{ marginTop: 6 }}>
            <M>{ex.problem}</M>
          </div>
          {open === k && (
            <div className="ex-steps">
              {ex.steps.map((st, j) => (
                <div key={j} className="mini-step">
                  <span className="num small">{j + 1}</span>
                  <M>{st}</M>
                </div>
              ))}
              <div className="answer">
                Răspuns: <M>{ex.answer}</M>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function TheoryBody({ c }) {
  const [open, setOpen] = useState(null);
  return (
    <div>
      {c.theory.map((sec) => (
        <div key={sec.title} className="card theory">
          <h4>
            <M>{sec.title}</M>
          </h4>
          {sec.items.map((it, k) => (
            <div key={k} className="formula">
              <M block>{it.f}</M>
              {it.d && <small className="dim">{it.d}</small>}
            </div>
          ))}
        </div>
      ))}
      <h3 className="section">Rezolvări simple conform formulelor</h3>
      {c.examples.map((ex, k) => (
        <div key={k} className="card example" onClick={() => setOpen(open === k ? null : k)}>
          <div className="row between">
            <span className="mono dim">{ex.title}</span>
            <span>{open === k ? '−' : '+'}</span>
          </div>
          <div style={{ marginTop: 6 }}>
            <M>{ex.problem}</M>
          </div>
          {open === k && (
            <div className="ex-steps">
              {ex.steps.map((st, j) => (
                <div key={j} className="mini-step">
                  <span className="num small">{j + 1}</span>
                  <M>{st}</M>
                </div>
              ))}
              <div className="answer">
                Răspuns: <M>{ex.answer}</M>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ───────────────────────── PROGRES ─────────────────────────
// Procent corect pe o grupare (subiect, nivel, clasă), din rezolvările aprobate
const groupStats = (subs, keyOf, keys) => {
  const approved = subs.filter((x) => x.status === 'approved');
  return keys.map((k) => {
    const mine = approved.filter((x) => {
      const ex = exerciseById(x.exerciseId);
      return ex && keyOf(ex) === k;
    });
    const pts = mine.reduce((a, x) => a + (x.score || 0), 0);
    const max = mine.reduce((a, x) => a + x.max, 0);
    return { k, n: mine.length, pct: max ? Math.round((pts / max) * 100) : null };
  });
};

function Bars3({ rows, label, color }) {
  return (
    <div className="card">
      {rows.map((r) => (
        <div key={r.k} className="bar-row">
          <span className="bar-l">{label(r.k)}</span>
          <div className="bar-t">
            <div style={{ width: `${r.pct ?? 0}%`, background: typeof color === 'function' ? color(r.k) : color }} />
          </div>
          <span className="bar-v">{r.pct === null ? '–' : `${r.pct}%`}</span>
          <span className="dim small" style={{ width: 34, textAlign: 'right' }}>{r.n}</span>
        </div>
      ))}
      <div className="dim small" style={{ marginTop: 6 }}>procent din punctaj · ultima coloană = exerciții corectate</div>
    </div>
  );
}

export function ProgressPage({ nav }) {
  const { s, me, subs } = useMe();
  const ov = overallProgress(subs);
  const approved = subs.filter((x) => x.status === 'approved');
  const quizzes = (s.quizAttempts || []).filter((q) => q.studentId === me.id).sort((a, b) => b.at - a.at);
  const mk = mistakesOf(subs, quizzes);
  const mem = memStats();
  return (
    <div className="page">
      <TopBar title="Progresul meu" />
      <div className="row around card">
        <Ring value={ov.coverage} size={96} stroke={9} sub="parcurs" />
        <Ring value={ov.correct ?? 0} size={96} stroke={9} color="var(--accent)" label={ov.correct === null ? '–' : `${ov.correct}%`} sub="corect" />
        <div className="stat">
          <b>{approved.length}</b>
          <small>exerciții corectate</small>
          <b>{subs.length - approved.length}</b>
          <small>în așteptare</small>
        </div>
      </div>

      <div className="row gap8">
        <div className="card grow tap" onClick={() => nav('mistakes')}>
          <b style={{ fontSize: 22 }}>{mk.exWrong.length + mk.qWrong.length}</b>
          <div className="dim small">greșeli de reluat →</div>
        </div>
        <div className="card grow tap" onClick={() => nav('quizzes')}>
          <b style={{ fontSize: 22 }}>
            {quizzes.filter((q) => q.passed).length}/{quizzes.length}
          </b>
          <div className="dim small">chestionare admise →</div>
        </div>
        <div className="card grow tap" onClick={() => nav('memorize')}>
          <b style={{ fontSize: 22 }}>{mem.pct}%</b>
          <div className="dim small">formule memorate →</div>
        </div>
      </div>

      <h3 className="section">Pe subiectele examenului</h3>
      <Bars3 rows={groupStats(subs, (ex) => ex.subject, SUBJECTS)} label={(k) => `Sub. ${k}`} color="var(--accent)" />
      <h3 className="section">Pe niveluri de dificultate</h3>
      <Bars3 rows={groupStats(subs, levelOf, LEVELS.map((l) => l.id))} label={(k) => LEVELS[k - 1].label} color={(k) => LEVELS[k - 1].color} />
      <h3 className="section">Pe clase</h3>
      <Bars3 rows={groupStats(subs, gradeOf, GRADES)} label={(k) => `cls. ${k}`} color="var(--lime)" />

      {quizzes.length > 0 && (
        <>
          <h3 className="section">Ultimele chestionare</h3>
          <QuizHistory quizzes={quizzes.slice(0, 5)} nav={nav} />
        </>
      )}

      <h3 className="section">Pe capitole</h3>
      {ov.per.map(({ chapter: c, coverage, correct, types }) => (
        <div key={c.id} className="prog-row" onClick={() => nav('chapter', { id: c.id })}>
          <span className="dot" style={{ background: c.color }} />
          <div className="grow">
            <div className="row between">
              <b>{c.title}</b>
              <span className="dim small">
                {coverage}% · {correct === null ? '–' : `${correct}% corect`}
              </span>
            </div>
            <div className="mini-checks">
              {types.map((tp) => (
                <Check key={tp.id} state={tp.mastered ? 'mastered' : tp.pending ? 'pending' : tp.done ? 'done' : 'none'} />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
