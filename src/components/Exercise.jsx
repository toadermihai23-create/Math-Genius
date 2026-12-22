import React, { useState } from 'react';
import { M, Figure, Tag, GeoFig } from './ui.jsx';
import { actions, useStore, planFor } from '../store.js';
import { scoreMC, stepOrder, lastSub, altOrder, hasAlts, scoreSteps } from '../logic.js';
import { chapterById } from '../data/chapters.js';
import { gradeOf, levelOf, levelById, isGeometry } from '../data/taxonomy.js';
import { SchemeCard } from './Scheme.jsx';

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
        <Tag>cls. a {gradeOf(ex)}-a</Tag>
        <Tag color={levelById(levelOf(ex)).color}>{levelById(levelOf(ex)).label}</Tag>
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
      {isGeometry(ex) && <SchemeCard key={`${ex.id}-${!showRunner && prev?.status === 'approved'}`} ex={ex} solved={!showRunner && prev?.status === 'approved'} />}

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
        ) : hasAlts(ex) ? (
          <StepRunner
            key={retry ? 'r' : 'n'}
            ex={ex}
            immediate={plan.immediateFeedback}
            onSubmit={(payload) => {
              actions.submit({ studentId, exerciseId: ex.id, attemptId, kind: 'open', mode: 'choice', max: ex.points, ...payload });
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

// ───────── Subiectul III: rezolvare pe pașii barem-ului, câte 4 variante pe pas ─────────
// Elevul construiește rezolvarea pas cu pas: la fiecare pas alege una din 4 variante
// (una corectă, trei cu greșeli tipice). Pasul ales se adaugă la rezolvare și se trece la următorul.
// Punctaj: punctele pasului (ca în barem) dacă a ales varianta corectă.
function StepRunner({ ex, immediate, onSubmit }) {
  const flat = ex.parts.flatMap((p) => p.steps.map((st, k) => ({ p, st, k })));
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState(() => Object.fromEntries(ex.parts.map((p) => [p.label, []])));
  const [revealed, setRevealed] = useState(false);
  const total = flat.length;
  const cur = flat[i];
  const geo = ex.figure?.kind === 'geo' ? ex.figure : null;

  const optText = (st, o) => (o === 0 ? st.text : st.alts[o - 1].text);
  const pick = (o) => {
    setPicks((x) => ({ ...x, [cur.p.label]: Object.assign([...x[cur.p.label]], { [cur.k]: o }) }));
    if (immediate) setRevealed(true);
    else setI(i + 1);
  };

  // figura: construcțiile pașilor deja rezolvați (ultimul evidențiat)
  const layers = [];
  if (geo) {
    flat.slice(0, i).forEach(({ p, k }, j) => {
      const shapes = geo.steps?.[p.label]?.[k];
      if (shapes) layers.push({ shapes, state: j === i - 1 ? 'active' : 'done' });
    });
  }
  const lastPick = cur ? picks[cur.p.label][cur.k] : undefined;

  return (
    <div>
      <div className="steps-track">
        {Array.from({ length: total + 1 }, (_, k) => (
          <span key={k} className={k < i ? 'on' : k === i ? 'cur' : ''} />
        ))}
      </div>

      {geo && i > 0 && (
        <div className="barem-fig solve-fig">
          <GeoFig geo={geo} layers={layers} />
          <div className="small dim" style={{ textAlign: 'center' }}>Figura se completează cu fiecare pas rezolvat</div>
        </div>
      )}

      {ex.parts.map((p) => {
        const first = flat.findIndex((x) => x.p === p);
        if (first > i) return null;
        const doneHere = flat.filter((x, j) => x.p === p && j < i);
        const activeHere = cur && cur.p === p;
        return (
          <div key={p.label} className="solve">
            <div className="barem-head">
              <span>
                <b>{p.label})</b> <M>{p.statement}</M>
              </span>
              <b className="mono">{p.points}p</b>
            </div>
            {doneHere.length > 0 && (
              <div className="solve-lines">
                {doneHere.map(({ st, k }) => {
                  const o = picks[p.label][k];
                  return (
                    <div key={k} className={`sline ${immediate ? (o === 0 ? 'ok' : 'no') : ''}`}>
                      <span className="bn">{k + 1}</span>
                      <M>{immediate ? st.text : optText(st, o)}</M>
                    </div>
                  );
                })}
              </div>
            )}
            {activeHere && (
              <div className="step active">
                <div className="step-n">
                  Pasul {cur.k + 1} din {p.steps.length} · {cur.st.points}p · alege continuarea corectă a rezolvării
                </div>
                {altOrder(ex.id, p.label, cur.k).map((o) => {
                  let cls = 'choice';
                  if (revealed) cls += o === 0 ? ' right' : lastPick === o ? ' wrong' : ' faded';
                  return (
                    <button key={o} className={cls} disabled={revealed} onClick={() => pick(o)}>
                      <M>{optText(cur.st, o)}</M>
                    </button>
                  );
                })}
                {revealed && (
                  <div className={`explain ${lastPick === 0 ? 'good' : 'bad'}`}>
                    <b>{lastPick === 0 ? `Corect! +${cur.st.points}p` : 'Nu e varianta corectă.'}</b>{' '}
                    <M>{lastPick === 0 ? cur.st.why || '' : cur.st.alts[lastPick - 1].why}</M>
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
            )}
          </div>
        );
      })}

      {i >= total && (
        <>
          <div className="hint">
            {immediate
              ? 'Ai parcurs toate pașii. Trimite ca să primești punctajul.'
              : 'Rezolvarea ta e completă. Punctajul pe barem și rezolvarea corectă apar după aprobarea profesorului.'}
          </div>
          <button
            className="btn primary block"
            onClick={() => {
              const stepPoints = Object.fromEntries(ex.parts.map((p) => [p.label, p.steps.map((_, k) => picks[p.label][k] === 0)]));
              onSubmit({ choices: picks, stepPoints, autoScore: scoreSteps(ex, stepPoints) });
            }}
          >
            {immediate ? 'Verifică' : 'Trimite profesorului'}
          </button>
        </>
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
      <div className="mono dim small" style={{ margin: '6px 0 2px' }}>
        REZOLVARE PE BAREM · apasă pe un pas{ex.figure?.kind === 'geo' ? ' ca să vezi construcția pe figură' : ''}
      </div>
      {ex.parts.map((p) => (
        <div key={p.label}>
          {sub.work?.[p.label]?.text && (
            <div className="mywork">
              <div className="mono dim">REZOLVAREA TA · {p.label})</div>
              <pre>{sub.work[p.label].text}</pre>
              {sub.work[p.label].answer && <div>Rezultat: {sub.work[p.label].answer}</div>}
            </div>
          )}
          <BaremPart ex={ex} part={p} pts={sub.stepPoints?.[p.label] || []} picks={sub.choices?.[p.label]} graded />
        </div>
      ))}
      <div className="hint">Se punctează orice altă modalitate de rezolvare corectă a problemei.</div>
    </div>
  );
}

// ───────── Rezolvarea pe structura barem-ului (Subiectul III) ─────────
// Fiecare subpunct: enunț + punctaj; fiecare pas: ce se scrie, de ce, câte puncte.
// La geometrie, figura se construiește pas cu pas: pasul activ e evidențiat.
export function BaremPart({ ex, part, pts = [], picks, graded = false }) {
  const n = part.steps.length;
  const [active, setActive] = useState(n - 1);
  const geo = ex.figure?.kind === 'geo' ? ex.figure : null;
  const layers = [];
  if (geo) {
    // construcțiile din subpunctele anterioare rămân desenate
    for (const q of ex.parts) {
      if (q.label === part.label) break;
      (geo.steps?.[q.label] || []).forEach((shapes) => layers.push({ shapes, state: 'done' }));
    }
    (geo.steps?.[part.label] || []).forEach((shapes, k) => {
      if (k < active) layers.push({ shapes, state: 'done' });
      else if (k === active) layers.push({ shapes, state: 'active' });
    });
  }
  const got = pts.reduce((a, b, k) => a + (b ? part.steps[k].points : 0), 0);
  return (
    <div className="barem">
      <div className="barem-head">
        <span>
          <b>{part.label})</b> <M>{part.statement}</M>
        </span>
        <b className="mono">{graded ? `${got}/${part.points}p` : `${part.points}p`}</b>
      </div>
      {geo && (
        <div className="barem-fig">
          <GeoFig geo={geo} layers={layers} />
          <div className="barem-nav">
            <button disabled={active === 0} onClick={() => setActive(active - 1)}>‹</button>
            <span className="small dim">
              Figura la pasul <b style={{ color: '#ff5a36' }}>{active + 1}</b> din {n}
            </span>
            <button disabled={active === n - 1} onClick={() => setActive(active + 1)}>›</button>
          </div>
        </div>
      )}
      {part.steps.map((st, k) => (
        <div key={k} className={`bstep ${k === active ? 'on' : ''}`} onClick={() => setActive(k)}>
          <span className="bn">{k + 1}</span>
          <div>
            {picks?.[k] > 0 && st.alts?.[picks[k] - 1] && (
              <div className="picked-wrong">
                <div className="crossed">
                  <M>{st.alts[picks[k] - 1].text}</M>
                </div>
                <div className="bwhy">
                  ✗ <M>{st.alts[picks[k] - 1].why}</M>
                </div>
              </div>
            )}
            <M>{st.text}</M>
            {st.why && (
              <div className="bwhy">
                <M>{st.why}</M>
              </div>
            )}
          </div>
          <span className={`bp ${graded ? (pts[k] ? 'ok' : 'no') : ''}`}>
            {graded ? (pts[k] ? '✓ ' : '✗ ') : ''}
            {st.points}p
          </span>
        </div>
      ))}
      <div className="barem-ans">
        Rezultat: <M>{part.answer}</M>
      </div>
    </div>
  );
}
