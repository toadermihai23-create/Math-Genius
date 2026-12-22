// Chestionar în stilul examenului auto: întrebările rămase, corecte, greșite, timp;
// „Răspunde mai târziu” trimite întrebarea la coadă; testul se oprește când nu mai poți promova.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { M, Figure } from './ui.jsx';
import { questionById } from '../data/quizzes.js';

const L = ['A', 'B', 'C', 'D'];

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export function QuizRunner({ title, ids, pass, minutes = 0, stopOnFail = true, onDone, onQuit }) {
  const qs = useMemo(() => Object.fromEntries(ids.map((id) => [id, questionById(id)]).filter(([, q]) => q)), [ids]);
  const [queue, setQueue] = useState(() => ids.filter((id) => qs[id]));
  const [answers, setAnswers] = useState({}); // id -> index ales
  const [pick, setPick] = useState(null);
  const [flash, setFlash] = useState(null);
  const started = useRef(Date.now());
  const [now, setNow] = useState(Date.now());
  const total = Object.keys(qs).length;
  const maxWrong = total - pass;

  const done = Object.keys(answers);
  const correct = done.filter((id) => answers[id] === qs[id].correct).length;
  const wrong = done.length - correct;
  const left = minutes ? Math.max(0, minutes * 60 - Math.floor((now - started.current) / 1000)) : null;

  const ended = useRef(false);
  const finish = (reason) => {
    if (ended.current) return;
    ended.current = true;
    const list = ids.filter((id) => qs[id]);
    onDone({
      answers: list.map((id) => ({ id, p: answers[id] ?? -1, ok: answers[id] === qs[id].correct })),
      n: list.length,
      correct,
      pass,
      passed: correct >= pass,
      secs: Math.round((Date.now() - started.current) / 1000),
      reason,
    });
  };

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (left === 0) finish('timp');
  }, [left]); // eslint-disable-line
  useEffect(() => {
    if (queue.length === 0) finish('gata');
    else if (stopOnFail && wrong > maxWrong) finish('respins');
  }, [queue.length, wrong]); // eslint-disable-line

  const id = queue[0];
  const q = qs[id];
  if (!q) return null;

  const send = () => {
    if (pick === null) return;
    const ok = pick === q.correct;
    setAnswers((a) => ({ ...a, [id]: pick }));
    setFlash(ok ? 'ok' : 'no');
    setTimeout(() => setFlash(null), 450);
    setPick(null);
    setQueue((qu) => qu.slice(1));
  };
  const later = () => {
    setPick(null);
    setQueue((qu) => (qu.length > 1 ? [...qu.slice(1), qu[0]] : qu));
  };

  return (
    <div className="quiz">
      <div className={`quiz-board ${flash || ''}`}>
        <div>
          <small>Întrebări</small>
          <b>{total}</b>
        </div>
        <div>
          <small>Rămase</small>
          <b>{queue.length}</b>
        </div>
        <div className="ok">
          <small>Corecte</small>
          <b>{correct}</b>
        </div>
        <div className="no">
          <small>Greșite</small>
          <b>
            {wrong}
            <i>/{maxWrong}</i>
          </b>
        </div>
        {left !== null && (
          <div className={left < 120 ? 'no' : ''}>
            <small>Timp</small>
            <b className="mono">{fmt(left)}</b>
          </div>
        )}
      </div>
      <div className="mono dim small">
        {title} · întrebarea {done.length + 1} din {total} · admis cu {pass} corecte
      </div>

      <div className="card statement">
        {q.lead && <div className="dim small">{q.lead}</div>}
        <div className={q.kind === 'formula' && q.lead?.startsWith('Ce') ? 'quiz-formula' : ''}>
          <M>{q.statement}</M>
        </div>
        <Figure fig={q.figure} />
        {q.context && <div className="mono dim small" style={{ marginTop: 8 }}>{q.context}</div>}
      </div>

      <div className="stack">
        {q.options.map((o, i) => (
          <button key={i} className={`opt ${pick === i ? 'sel' : ''}`} onClick={() => setPick(i)}>
            <span className="opt-l">{L[i]}</span>
            <span className="grow">
              <M>{o}</M>
            </span>
          </button>
        ))}
      </div>

      <button className="btn primary block" style={{ marginTop: 14 }} onClick={send} disabled={pick === null}>
        Trimite răspunsul
      </button>
      <div className="row gap8" style={{ marginTop: 8 }}>
        <button className="btn ghost grow" onClick={later} disabled={queue.length < 2}>
          Răspunde mai târziu
        </button>
        <button className="btn ghost" onClick={() => setPick(null)} disabled={pick === null}>
          Șterge
        </button>
      </div>
      <button className="btn link" style={{ marginTop: 10 }} onClick={() => (done.length ? finish('oprit') : onQuit?.())}>
        {done.length ? 'Termină acum și vezi rezultatul' : '← renunță'}
      </button>
    </div>
  );
}

// Rezultat: admis / respins + fiecare întrebare cu răspunsul ales, cel corect și rezolvarea
export function QuizReview({ attempt, onlyWrong = false, onTheory }) {
  const [filter, setFilter] = useState(onlyWrong ? 'wrong' : 'all');
  const list = attempt.answers.filter((a) => (filter === 'wrong' ? !a.ok : true));
  return (
    <div>
      <div className="row gap8 wrap" style={{ margin: '10px 0' }}>
        <button className={`chip ${filter === 'all' ? 'on' : ''}`} onClick={() => setFilter('all')}>
          Toate ({attempt.answers.length})
        </button>
        <button className={`chip ${filter === 'wrong' ? 'on' : ''}`} onClick={() => setFilter('wrong')}>
          Greșite / nerăspunse ({attempt.answers.filter((a) => !a.ok).length})
        </button>
      </div>
      {list.length === 0 && <div className="card dim">Nicio greșeală. Bravo!</div>}
      {list.map((a, k) => (
        <QuestionReview key={a.id} a={a} nr={attempt.answers.indexOf(a) + 1} onTheory={onTheory} />
      ))}
    </div>
  );
}

export function QuestionReview({ a, nr, onTheory }) {
  const q = questionById(a.id);
  const [open, setOpen] = useState(!a.ok);
  if (!q) return null;
  return (
    <div className={`card qrev ${a.ok ? 'ok' : 'no'}`}>
      <div className="row between" onClick={() => setOpen(!open)} style={{ cursor: 'pointer' }}>
        <b>
          {a.ok ? '✓' : '✗'} {nr ? `${nr}. ` : ''}
          {q.kind === 'formula' ? 'Formulă' : `Problemă · ${q.source || ''}`}
        </b>
        <span className="dim small">{open ? '▾' : '▸'}</span>
      </div>
      {q.lead && <div className="dim small">{q.lead}</div>}
      <div className={open ? '' : 'clamp'}>
        <M>{q.statement}</M>
      </div>
      {open && (
        <>
          <Figure fig={q.figure} />
          <div className="stack" style={{ marginTop: 8 }}>
            {q.options.map((o, i) => (
              <div key={i} className={`opt static ${i === q.correct ? 'right' : i === a.p ? 'wrongpick' : ''}`}>
                <span className="opt-l">{L[i]}</span>
                <span className="grow">
                  <M>{o}</M>
                </span>
                {i === q.correct ? <b>✓</b> : i === a.p ? <b>✗</b> : null}
              </div>
            ))}
            {a.p < 0 && <div className="dim small">Nu ai răspuns la această întrebare.</div>}
          </div>
          <div className="solve-lines" style={{ marginTop: 10 }}>
            <div className="mono small dim">REZOLVARE</div>
            {q.explain.map((st, i) => (
              <div key={i} className="sline ok">
                <M>{st.text}</M>
                {st.why && (
                  <div className="dim small">
                    <M>{st.why}</M>
                  </div>
                )}
              </div>
            ))}
          </div>
          {onTheory && (
            <button className="btn link" onClick={() => onTheory(q)}>
              Recitește teoria →
            </button>
          )}
        </>
      )}
    </div>
  );
}
