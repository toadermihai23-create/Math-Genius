import React, { useState } from 'react';
import { QuizHistory, mistakesOf } from './Learn.jsx';
import { InstallCard, SyncBadge } from '../components/Install.jsx';
import { useStore, actions, planFor } from '../store.js';
import { CHAPTERS, chapterById } from '../data/chapters.js';
import { overallProgress, exerciseById, examResult } from '../logic.js';
import { M, Ring, Progress, TopBar, Tag, Check, Figure } from '../components/ui.jsx';
import { BaremPart } from '../components/Exercise.jsx';
import { ExerciseHeader } from '../components/Exercise.jsx';

const LETTERS = ['A', 'B', 'C', 'D'];

export function TeacherHome({ nav }) {
  const s = useStore();
  const [name, setName] = useState('');
  const pending = s.submissions.filter((x) => x.status === 'pending');
  return (
    <div className="page">
      <div className="hello">
        <div>
          <div className="dim">Panou</div>
          <h1>Profesor</h1>
          <SyncBadge />
        </div>
        <button className="icon-btn" onClick={() => actions.logout()} title="Ieșire">
          ⎋
        </button>
      </div>

      <div className="hero" style={{ background: pending.length ? '#FFD54F' : '#7CF29C' }} onClick={() => nav('approvals')}>
        <span className="pill">Aprobări</span>
        <h2>{pending.length ? `${pending.length} rezolvări așteaptă aprobarea` : 'Nicio rezolvare în așteptare'}</h2>
        <p>Elevii primesc rezolvarea pe pași și punctajul doar după aprobarea ta.</p>
        <button className="btn dark block">Deschide coada de aprobări</button>
      </div>
      <InstallCard />

      <h3 className="section">Elevi</h3>
      {s.students.map((st) => {
        const subs = s.submissions.filter((x) => x.studentId === st.id);
        const ov = overallProgress(subs);
        const p = subs.filter((x) => x.status === 'pending').length;
        return (
          <div key={st.id} className="list-item" onClick={() => nav('student', { id: st.id })}>
            <span className="avatar">{st.name[0]?.toUpperCase()}</span>
            <div className="grow">
              <b>{st.name}</b>
              <Progress value={ov.coverage} />
              <small className="dim">
                {ov.coverage}% parcurs · {ov.correct ?? '–'}
                {ov.correct !== null && '%'} corect
              </small>
            </div>
            {p > 0 && <Tag color="#FFD54F">{p}</Tag>}
          </div>
        );
      })}
      {s.cloud.mode === 'cloud' ? (
        <div className="card dim small">
          {s.students.length === 0 && <b>Încă niciun elev. </b>}
          Elevii apar aici după ce deschid linkul și își scriu numele. Ca să poată trimite rezolvări, invită-i pe
          pagină ca <b>Contributor</b> din meniul de partajare (Share).
        </div>
      ) : (
      <div className="row gap8" style={{ marginTop: 8 }}>
        <input placeholder="Nume elev nou" value={name} onChange={(e) => setName(e.target.value)} />
        <button
          className="btn primary"
          disabled={!name.trim()}
          onClick={() => {
            actions.addStudent(name);
            setName('');
          }}
        >
          Adaugă
        </button>
      </div>
      )}

      <h3 className="section">Plan pentru toată clasa</h3>
      <PlanEditor
        plan={s.students[0] ? planFor(s, s.students[0].id) : { next: [], lockOthers: false, immediateFeedback: false }}
        onChange={(patch) => actions.setPlanAll(patch)}
        note="Se aplică tuturor elevilor (suprascrie planurile individuale)."
      />

      {s.cloud.mode !== 'cloud' && (
        <>
          <h3 className="section">Setări</h3>
          <Settings />
        </>
      )}
    </div>
  );
}

function Settings() {
  const s = useStore();
  const [pin, setPin] = useState('');
  return (
    <div className="card">
      <div className="row gap8">
        <input placeholder={`PIN nou (actual: ${'•'.repeat(s.teacherPin.length)})`} value={pin} onChange={(e) => setPin(e.target.value)} />
        <button
          className="btn ghost"
          disabled={pin.length < 4}
          onClick={() => {
            actions.setPin(pin);
            setPin('');
          }}
        >
          Schimbă PIN
        </button>
      </div>
    </div>
  );
}

// Profesorul stabilește ordinea următoarelor capitole
export function PlanEditor({ plan, onChange, note }) {
  const move = (i, d) => {
    const next = [...plan.next];
    const j = i + d;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    onChange({ next });
  };
  const toggle = (id) =>
    onChange({ next: plan.next.includes(id) ? plan.next.filter((x) => x !== id) : [...plan.next, id] });
  return (
    <div className="card plan">
      {note && <small className="dim">{note}</small>}
      <div className="mono dim" style={{ marginTop: 8 }}>
        // URMĂTOARELE CAPITOLE (în ordine)
      </div>
      {plan.next.length === 0 && <div className="dim small">Niciun capitol ales încă — bifează mai jos.</div>}
      {plan.next.map((id, i) => {
        const c = chapterById(id);
        return (
          <div key={id} className="plan-row">
            <span className="num" style={{ background: c.color, color: '#111' }}>
              {i + 1}
            </span>
            <span className="grow">{c.title}</span>
            <button className="icon-btn sm" onClick={() => move(i, -1)}>↑</button>
            <button className="icon-btn sm" onClick={() => move(i, 1)}>↓</button>
            <button className="icon-btn sm" onClick={() => toggle(id)}>✕</button>
          </div>
        );
      })}
      <div className="chips">
        {CHAPTERS.filter((c) => !plan.next.includes(c.id)).map((c) => (
          <button key={c.id} className="chip" onClick={() => toggle(c.id)}>
            + {c.title}
          </button>
        ))}
      </div>
      <label className="switch">
        <input type="checkbox" checked={plan.lockOthers} onChange={(e) => onChange({ lockOthers: e.target.checked })} />
        <span>Blochează capitolele care nu sunt în plan</span>
      </label>
      <label className="switch">
        <input
          type="checkbox"
          checked={plan.immediateFeedback}
          onChange={(e) => onChange({ immediateFeedback: e.target.checked })}
        />
        <span>Mod antrenament: grilele se corectează imediat, fără aprobare</span>
      </label>
      <div className="switch">
        <span className="grow">Chestionarul de probleme (26 întrebări): admis cu minimum</span>
        <select value={plan.quizPass || 22} onChange={(e) => onChange({ quizPass: Number(e.target.value) })}>
          <option value={21}>21 corecte</option>
          <option value={22}>22 corecte</option>
        </select>
      </div>
    </div>
  );
}

export function StudentDetail({ nav, back, params }) {
  const s = useStore();
  const st = s.students.find((x) => x.id === params.id);
  if (!st) return null;
  const subs = s.submissions.filter((x) => x.studentId === st.id);
  const ov = overallProgress(subs);
  const [sure, setSure] = useState(false);
  const attempts = s.examAttempts.filter((a) => a.studentId === st.id && a.finishedAt);
  const quizzes = (s.quizAttempts || []).filter((q) => q.studentId === st.id).sort((a, b) => b.at - a.at);
  const mist = mistakesOf(subs, quizzes);
  return (
    <div className="page">
      <TopBar title={st.name} onBack={back} />
      <div className="row around card">
        <Ring value={ov.coverage} size={90} sub="parcurs" />
        <Ring value={ov.correct ?? 0} size={90} color="var(--accent)" label={ov.correct === null ? '–' : `${ov.correct}%`} sub="corect" />
      </div>

      <h3 className="section">Plan individual</h3>
      <PlanEditor plan={planFor(s, st.id)} onChange={(patch) => actions.setPlan(st.id, patch)} />

      <h3 className="section">Evaluare pe capitole</h3>
      {ov.per.map(({ chapter: c, coverage, correct, types }) => (
        <div key={c.id} className="card ch-eval">
          <div className="row between">
            <b>{c.title}</b>
            <span className="dim small">
              {coverage}% · {correct === null ? '–' : `${correct}%`}
            </span>
          </div>
          {types.map((tp) => (
            <div key={tp.id} className="row gap8 small">
              <Check state={tp.mastered ? 'mastered' : tp.pending ? 'pending' : tp.done ? 'done' : 'none'} />
              <span className="grow">{tp.title}</span>
              <span className="dim">
                {tp.solved}/{tp.total}
              </span>
            </div>
          ))}
        </div>
      ))}

      {quizzes.length > 0 && (
        <>
          <h3 className="section">Chestionare</h3>
          <div className="card small">
            {quizzes.filter((q) => q.passed).length} admise din {quizzes.length} · greșeli de recapitulat: {mist.exWrong.length} exerciții,{' '}
            {mist.qWrong.length} întrebări
          </div>
          <QuizHistory quizzes={quizzes.slice(0, 12)} />
        </>
      )}

      {attempts.length > 0 && (
        <>
          <h3 className="section">Simulări predate</h3>
          {attempts.map((a) => {
            const r = examResult(s, a);
            return (
              <div key={a.id} className="list-item">
                <div className="grow">
                  <b>{r.exam.title}</b>
                  <small className="dim">
                    I: {r.bySubject.I} · II: {r.bySubject.II} · III: {r.bySubject.III} · oficiu 10
                  </small>
                </div>
                <b>{r.pending ? `${r.pending} ⏳` : r.grade}</b>
              </div>
            );
          })}
        </>
      )}

      <button
        className="btn danger block"
        style={{ marginTop: 24 }}
        onClick={() => {
          if (!sure) return setSure(true);
          {
            actions.removeStudent(st.id);
            back();
          }
        }}
      >
        {sure ? `Confirmă: șterge ${st.name} și toate rezolvările` : 'Șterge elevul'}
      </button>
    </div>
  );
}

// ───────── Coada de aprobări ─────────
export function Approvals({ back }) {
  const s = useStore();
  const pending = s.submissions.filter((x) => x.status === 'pending').sort((a, b) => a.createdAt - b.createdAt);
  const [openId, setOpenId] = useState(null);
  const mcPending = pending.filter((x) => x.kind === 'mc' || x.mode === 'choice');
  const name = (id) => s.students.find((x) => x.id === id)?.name || '?';

  const current = pending.find((x) => x.id === openId);
  if (current) return <ApproveOne sub={current} name={name(current.studentId)} onClose={() => setOpenId(null)} />;

  return (
    <div className="page">
      <TopBar title="Aprobări" onBack={back} />
      {pending.length === 0 && <div className="card dim">Totul e la zi. 🎉</div>}
      {mcPending.length > 0 && (
        <button className="btn primary block" onClick={() => mcPending.forEach((x) => actions.approve(x.id))}>
          Aprobă toate grilele și problemele pe pași ({mcPending.length}) cu punctajul automat
        </button>
      )}
      {pending.map((sub) => {
        const ex = exerciseById(sub.exerciseId);
        return (
          <div key={sub.id} className="list-item" onClick={() => setOpenId(sub.id)}>
            <span className="avatar">{name(sub.studentId)[0]}</span>
            <div className="grow">
              <b>{name(sub.studentId)}</b>
              <small className="dim">
                {ex.source} · Sub. {ex.subject}
                {ex.nr ? `.${ex.nr}` : ''} · {chapterById(ex.chapter).title}
              </small>
            </div>
            <span className="dim small">{sub.autoScore != null ? `auto ${sub.autoScore}p` : 'de corectat'}</span>
          </div>
        );
      })}
    </div>
  );
}

function ApproveOne({ sub, name, onClose }) {
  const ex = exerciseById(sub.exerciseId);
  const [note, setNote] = useState('');
  const [pts, setPts] = useState(() =>
    ex.kind === 'open' ? Object.fromEntries(ex.parts.map((p) => [p.label, p.steps.map((_, k) => !!sub.stepPoints?.[p.label]?.[k])])) : null,
  );
  const openScore = pts ? ex.parts.reduce((a, p) => a + p.steps.reduce((b, st, k) => b + (pts[p.label][k] ? st.points : 0), 0), 0) : 0;

  return (
    <div className="page">
      <TopBar title={`Corectură · ${name}`} onBack={onClose} />
      <ExerciseHeader ex={ex} />
      <div className="card statement">
        <M>{ex.statement}</M>
        <Figure fig={ex.figure} />
      </div>

      {ex.kind === 'mc' ? (
        <div>
          {ex.steps.map((st, k) => (
            <div key={k} className={`step review ${sub.stepChoices[k] ? 'good' : 'bad'}`}>
              <div className="step-n">
                Pasul {k + 1} · {sub.stepChoices[k] ? 'a ales varianta corectă' : 'a ales varianta greșită'}
              </div>
              <M>{sub.stepChoices[k] ? st.ok : st.bad}</M>
            </div>
          ))}
          <div className={`step review ${sub.finalChoice === ex.correct ? 'good' : 'bad'}`}>
            Răspuns ales: <b>{LETTERS[sub.finalChoice]}</b> · corect: <b>{LETTERS[ex.correct]}</b>
          </div>
          <div className="score-banner mid">
            <div>
              <div className="mono">PUNCTAJ AUTOMAT</div>
              <div className="score-big">
                {sub.autoScore}/{ex.points}p
              </div>
            </div>
          </div>
        </div>
      ) : (
        ex.parts.map((p) => (
          <div key={p.label} className="part">
            <div className="part-head">
              <b>{p.label})</b> <M>{p.statement}</M>
            </div>
            {sub.choices ? (
              <div className="mywork">
                <div className="mono dim">PAȘII ALEȘI DE ELEV</div>
                {p.steps.map((st, k) => {
                  const o = sub.choices[p.label]?.[k];
                  const ok = o === 0;
                  return (
                    <div key={k} className={`sline ${ok ? 'ok' : 'no'}`}>
                      <span className="bn">{k + 1}</span>
                      <span>
                        <M>{ok ? st.text : st.alts[o - 1]?.text || '—'}</M>
                        {!ok && st.alts[o - 1] && (
                          <span className="bwhy">
                            {' '}
                            ✗ <M>{st.alts[o - 1].why}</M>
                          </span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mywork">
                <div className="mono dim">REZOLVAREA ELEVULUI</div>
                <pre>{sub.work?.[p.label]?.text || '(gol)'}</pre>
                <div>
                  Rezultat: <b>{sub.work?.[p.label]?.answer || '—'}</b> · barem: <M>{p.answer}</M>
                </div>
              </div>
            )}
            <details className="mywork">
              <summary className="mono dim">REZOLVAREA COMPLETĂ (barem{ex.figure?.kind === 'geo' ? ' + figură pas cu pas' : ''})</summary>
              <BaremPart ex={ex} part={p} />
            </details>
            <div className="mono dim">BAREM — bifează pașii realizați{sub.choices ? ' (precompletat din alegerile elevului)' : ''}</div>
            {p.steps.map((st, k) => (
              <label key={k} className={`barem-row ${pts[p.label][k] ? 'on' : ''}`}>
                <input
                  type="checkbox"
                  checked={pts[p.label][k]}
                  onChange={(e) =>
                    setPts((x) => ({ ...x, [p.label]: x[p.label].map((v, j) => (j === k ? e.target.checked : v)) }))
                  }
                />
                <span className="grow">
                  <M>{st.text}</M>
                </span>
                <b>{st.points}p</b>
              </label>
            ))}
          </div>
        ))
      )}

      <textarea placeholder="Mesaj pentru elev (opțional)" value={note} onChange={(e) => setNote(e.target.value)} rows={2} />
      <button
        className="btn primary block"
        onClick={() => {
          if (ex.kind === 'mc') actions.approve(sub.id, { note });
          else actions.approve(sub.id, { score: openScore, stepPoints: pts, note });
          onClose();
        }}
      >
        Aprobă {ex.kind === 'open' ? `· ${openScore}/${ex.points}p` : ''}
      </button>
    </div>
  );
}
