import React, { useState } from 'react';
import { M, Figure, Tag } from './ui.jsx';
import { actions, useStore, planFor } from '../store.js';
import { scoreMC, stepOrder, lastSub } from '../logic.js';
import { chapterById } from '../data/chapters.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export function ExerciseHeader({ ex }) {
  const ch = chapterById(ex.chapter);
  const tp = ch?.types.find((x) => x.id === ex.type);
  return (
    <div className="ex-head">
      <div className="mono dim">
        // SUBIECTUL {ex.subject}
        {ex.nr ? ` · ${ex.nr}` : ''} · {ex.points}p
      </div>
      <div className="row wrap gap6" style={{ marginTop: 8 }}>
        <Tag color={ch?.color}>{ch?.title}</Tag>
        {tp && <Tag>{tp.title}</Tag>}
        {ex.source && <Tag>{ex.source}</Tag>}
      </div>
    </div>
  );
}

// Componentă principală: alege între rezolvare nouă, „în așteptare” și corectură
export default function Exercise({ ex, studentId, attemptId = null, onNext }) {
  const s = useStore();
  const plan = planFor(s, studentId);
  const subs = s.submissions.filter((x) => x.studentId === studentId);
  const prev = lastSub(subs, ex.id, attemptId);
  const [retry, setRetry] = useState(false);

  const showRunner = !prev || retry;

  return (
    <div className="exercise">
      <ExerciseHeader ex={ex} />
      <div className="card statement">
        <M>{ex.statement}</M>
        <Figure fig={ex.figure} />
      </div>

      {showRunner ? (
        ex.kind === 'mc' ? (
          <MCRunner
            key={retry ? 'r' : 'n'}
            ex={ex}
            immediate={plan.immediateFeedback}
            onSubmit={(payload) => {
              actions.submit({ studentId, exerciseId: ex.id, attemptId, kind: 'mc', max: ex.points, ...payload });
              setRetry(false);
            }}
          />
        ) : (
          <OpenRunner
            ex={ex}
            onSubmit={(payload) => {
              actions.submit({ studentId, exerciseId: ex.id, attemptId, kind: 'open', max: ex.points, ...payload });
              setRetry(false);
            }}
          />
        )
      ) : prev.status === 'pending' ? (
        <Pending sub={prev} ex={ex} />
      ) : (
        <Review ex={ex} sub={prev} />
      )}

      {!showRunner && (
        <div className="row gap8" style={{ marginTop: 16 }}>
          {!attemptId && (
            <button className="btn ghost" onClick={() => setRetry(true)}>
              Rezolvă din nou
            </button>
          )}
          {onNext && (
            <button className="btn primary grow" onClick={onNext}>
              Următorul →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ───────── Subiectul I / II: pași cu câte două variante ─────────
function MCRunner({ ex, immediate, onSubmit }) {
  const [i, setI] = useState(0);
  const [choices, setChoices] = useState([]);
  const [revealed, setRevealed] = useState(false);
  const [final, setFinal] = useState(null);
  const total = ex.steps.length;
  const inSteps = i < total;

  const pick = (isOk) => {
    const next = [...choices];
    next[i] = isOk;
    setChoices(next);
    if (immediate) setRevealed(true);
    else setI(i + 1);
  };

  return (
    <div>
      <div className="steps-track">
        {Array.from({ length: total + 1 }, (_, k) => (
          <span key={k} className={k < i ? 'on' : k === i ? 'cur' : ''} />
        ))}
      </div>

      {/* pașii deja parcurși */}
      {ex.steps.slice(0, i).map((st, k) => (
        <div key={k} className="step done">
          <div className="step-n">Pasul {k + 1}</div>
          {immediate ? (
            <>
              <M>{st.ok}</M>
            </>
          ) : (
            <M>{choices[k] ? st.ok : st.bad}</M>
          )}
        </div>
      ))}

      {inSteps ? (
        <div className="step active">
          <div className="step-n">
            Pasul {i + 1} din {total} · alege varianta corectă de rezolvare
          </div>
          {stepOrder(ex.id, i).map((key) => {
            const isOk = key === 'ok';
            const chosen = choices[i] !== undefined && choices[i] === isOk;
            let cls = 'choice';
            if (revealed) cls += isOk ? ' right' : chosen ? ' wrong' : ' faded';
            return (
              <button key={key} className={cls} disabled={revealed} onClick={() => pick(isOk)}>
                <M>{ex.steps[i][key]}</M>
              </button>
            );
          })}
          {revealed && (
            <div className={`explain ${choices[i] ? 'good' : 'bad'}`}>
              <b>{choices[i] ? 'Corect!' : 'Nu e varianta corectă.'}</b> <M>{ex.steps[i].why || ''}</M>
              <button
                className="btn primary block"
                style={{ marginTop: 10 }}
                onClick={() => {
                  setRevealed(false);
                  setI(i + 1);
                }}
              >
                Continuă
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="step active">
          <div className="step-n">Ultimul pas · alege răspunsul</div>
          {ex.options.map((o, k) => (
            <button key={k} className={`option ${final === k ? 'sel' : ''}`} onClick={() => setFinal(k)}>
              <span className="letter">{LETTERS[k]}</span>
              <M>{o}</M>
            </button>
          ))}
          <button
            className="btn primary block"
            disabled={final === null}
            onClick={() =>
              onSubmit({ stepChoices: choices, finalChoice: final, autoScore: scoreMC(ex, choices, final) })
            }
          >
            {immediate ? 'Verifică' : 'Trimite profesorului'}
          </button>
        </div>
      )}
    </div>
  );
}

// ───────── Subiectul III: rezolvare scrisă pe părți ─────────
function OpenRunner({ ex, onSubmit }) {
  const [work, setWork] = useState(() => Object.fromEntries(ex.parts.map((p) => [p.label, { text: '', answer: '' }])));
  const set = (lb, k, v) => setWork((w) => ({ ...w, [lb]: { ...w[lb], [k]: v } }));
  const empty = ex.parts.every((p) => !work[p.label].text.trim() && !work[p.label].answer.trim());
  return (
    <div>
      {ex.parts.map((p) => (
        <div key={p.label} className="step active">
          <div className="step-n">
            ({p.points}p) {p.label})
          </div>
          <M>{p.statement}</M>
          <textarea
            placeholder="Scrie rezolvarea ta, pas cu pas (ca pe foaia de examen)…"
            value={work[p.label].text}
            onChange={(e) => set(p.label, 'text', e.target.value)}
            rows={5}
          />
          <input
            placeholder="Rezultatul final (ex: 89, Nu, √37 cm)"
            value={work[p.label].answer}
            onChange={(e) => set(p.label, 'answer', e.target.value)}
          />
        </div>
      ))}
      <div className="hint">
        Profesorul corectează după barem (câte 1p pe fiecare pas). Rezolvarea completă apare după aprobare.
      </div>
      <button className="btn primary block" disabled={empty} onClick={() => onSubmit({ work, autoScore: null })}>
        Trimite profesorului
      </button>
    </div>
  );
}

function Pending({ sub, ex }) {
  return (
    <div className="card pending-card">
      <div className="big-emoji">⏳</div>
      <h3>Trimis la profesor</h3>
      <p className="dim">
        Răspunsul tău a fost înregistrat. Rezolvarea pe pași și punctajul apar după ce profesorul aprobă.
      </p>
      {ex.kind === 'mc' && (
        <p className="dim">
          Ai ales răspunsul <b>{LETTERS[sub.finalChoice]}</b>.
        </p>
      )}
    </div>
  );
}

// ───────── Corectura (după aprobare) ─────────
export function Review({ ex, sub }) {
  const full = sub.score === sub.max;
  return (
    <div>
      <div className={`score-banner ${full ? 'good' : sub.score > 0 ? 'mid' : 'bad'}`}>
        <div>
          <div className="mono">PUNCTAJ</div>
          <div className="score-big">
            {sub.score}/{sub.max}p
          </div>
        </div>
        <div className="score-msg">{full ? 'Excelent! Punctaj complet.' : sub.score > 0 ? 'Parțial corect.' : 'Mai exersează tipul acesta.'}</div>
      </div>
      {sub.note && (
        <div className="card note">
          <b>Mesaj de la profesor:</b> {sub.note}
        </div>
      )}
      {ex.kind === 'mc' ? <ReviewMC ex={ex} sub={sub} /> : <ReviewOpen ex={ex} sub={sub} />}
    </div>
  );
}

function ReviewMC({ ex, sub }) {
  return (
    <div>
      {ex.steps.map((st, k) => {
        const ok = sub.stepChoices?.[k];
        return (
          <div key={k} className={`step review ${ok ? 'good' : 'bad'}`}>
            <div className="step-n">
              Pasul {k + 1} {ok ? '✓' : '✗'}
            </div>
            {!ok && (
              <div className="crossed">
                <M>{st.bad}</M>
              </div>
            )}
            <M>{st.ok}</M>
            {st.why && (
              <div className="why">
                <M>{st.why}</M>
              </div>
            )}
          </div>
        );
      })}
      <div className={`step review ${sub.finalChoice === ex.correct ? 'good' : 'bad'}`}>
        <div className="step-n">Răspuns</div>
        Ai ales <b>{LETTERS[sub.finalChoice]}</b>
        {sub.finalChoice !== ex.correct && (
          <>
            {' '}
            · corect: <b>{LETTERS[ex.correct]}</b> (<M>{ex.options[ex.correct]}</M>)
          </>
        )}
        {sub.finalChoice === ex.correct && !sub.stepChoices.every(Boolean) && (
          <div className="why">Răspunsul final e corect, dar un pas a fost greșit — punctajul complet se dă doar pentru drumul corect până la capăt.</div>
        )}
      </div>
    </div>
  );
}

function ReviewOpen({ ex, sub }) {
  return (
    <div>
      {ex.parts.map((p) => {
        const pts = sub.stepPoints?.[p.label] || [];
        const got = pts.reduce((a, b) => a + (b ? 1 : 0), 0);
        return (
          <div key={p.label} className="part">
            <div className="part-head">
              <b>
                {p.label})
              </b>{' '}
              <span className="dim">
                {got}/{p.points}p
              </span>
            </div>
            {sub.work?.[p.label]?.text && (
              <div className="mywork">
                <div className="mono dim">REZOLVAREA TA</div>
                <pre>{sub.work[p.label].text}</pre>
                {sub.work[p.label].answer && <div>Rezultat: {sub.work[p.label].answer}</div>}
              </div>
            )}
            {p.steps.map((st, k) => (
              <div key={k} className={`step review ${pts[k] ? 'good' : 'bad'}`}>
                <div className="step-n">
                  Pas barem · {st.points}p {pts[k] ? '✓ acordat' : '✗ neacordat'}
                </div>
                <M>{st.text}</M>
                {st.why && (
                  <div className="why">
                    <M>{st.why}</M>
                  </div>
                )}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
