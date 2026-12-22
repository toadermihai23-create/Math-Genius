import React, { useState } from 'react';
import { useStore, actions } from './store.js';
import * as St from './views/Student.jsx';
import * as Tc from './views/Teacher.jsx';
import * as Ln from './views/Learn.jsx';

// ───────── Autentificare ─────────
// cloud: profesor = proprietarul paginii (fără PIN); elev = contul claude.ai, cu numele scris o dată
// local: elev (nume) sau profesor (PIN)
function Login() {
  const s = useStore();
  const c = s.cloud;
  const [mode, setMode] = useState(null);
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');
  const [err, setErr] = useState('');
  const meDoc = c.mode === 'cloud' ? s.students.find((x) => x.id === c.me) : null;

  const header = (
    <>
      <div className="logo">
        Math<span>++</span>
      </div>
      <h1 className="login-title">Pregătire pentru Evaluarea Națională</h1>
      <p className="dim">Subiecte pe structura examenului, capitole cu tipuri de probleme și formule — rezolvate pas cu pas.</p>
      <div className="demo-card">
        <div className="demo-q">25 × 11 = ?</div>
        <div className="demo-a">2 + 5 = 7 → 275</div>
      </div>
    </>
  );

  if (c.mode === 'loading' || (c.mode === 'cloud' && !c.loaded && !c.error)) {
    return (
      <div className="page login">
        {header}
        <p className="dim">Se încarcă datele clasei…</p>
      </div>
    );
  }

  if (c.mode === 'cloud') {
    return (
      <div className="page login">
        {header}
        <div className="stack">
          {c.isOwner && (
            <button className="btn primary block" onClick={() => actions.login('teacher')}>
              Intră ca profesor
            </button>
          )}
          {meDoc ? (
            <button className={`btn ${c.isOwner ? 'ghost' : 'primary'} block`} onClick={() => actions.login('student', meDoc.id)}>
              {c.isOwner ? 'Testează ca elev' : `Continuă ca ${meDoc.name}`}
            </button>
          ) : !c.canWrite ? (
            <div className="card dim small">
              Poți vedea aplicația, dar nu poți salva rezolvări. Cere profesorului să te invite pe această pagină ca
              <b> Contributor</b> (sau Editor), apoi redeschide linkul.
            </div>
          ) : (
            <>
              {c.isOwner && <div className="dim small">sau testează ca elev:</div>}
              <div className="row gap8">
                <input placeholder="Numele tău (îl vede profesorul)" value={name} onChange={(e) => setName(e.target.value)} />
                <button
                  className="btn primary"
                  disabled={!name.trim()}
                  onClick={() => actions.login('student', actions.addStudent(name).id)}
                >
                  Intră
                </button>
              </div>
            </>
          )}
          {c.error && <div className="err">Nu s-a putut sincroniza ({c.error}). Verifică conexiunea și redeschide pagina.</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="page login">
      {header}
      {c.error === 'timeout' && <div className="card dim small">Baza de date nu răspunde — lucrezi offline, datele rămân pe acest dispozitiv.</div>}

      {!mode && (
        <div className="stack">
          <button className="btn primary block" onClick={() => setMode('student')}>
            Sunt elev
          </button>
          <button className="btn ghost block" onClick={() => setMode('teacher')}>
            Sunt profesor
          </button>
        </div>
      )}

      {mode === 'student' && (
        <div className="stack">
          {s.students.map((st) => (
            <button key={st.id} className="list-item" onClick={() => actions.login('student', st.id)}>
              <span className="avatar">{st.name[0]?.toUpperCase()}</span>
              <b className="grow" style={{ textAlign: 'left' }}>{st.name}</b>
              <span>→</span>
            </button>
          ))}
          <div className="row gap8">
            <input placeholder="Numele tău" value={name} onChange={(e) => setName(e.target.value)} />
            <button
              className="btn primary"
              disabled={!name.trim()}
              onClick={() => actions.login('student', actions.addStudent(name).id)}
            >
              Intră
            </button>
          </div>
          <button className="btn link" onClick={() => setMode(null)}>
            ← înapoi
          </button>
        </div>
      )}

      {mode === 'teacher' && (
        <div className="stack">
          <input
            type="password"
            inputMode="numeric"
            placeholder="PIN profesor (implicit 1234)"
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              setErr('');
            }}
          />
          {err && <div className="err">{err}</div>}
          <button
            className="btn primary block"
            onClick={() => (pin === s.teacherPin ? actions.login('teacher') : setErr('PIN greșit'))}
          >
            Intră ca profesor
          </button>
          <button className="btn link" onClick={() => setMode(null)}>
            ← înapoi
          </button>
        </div>
      )}
    </div>
  );
}

const STUDENT_TABS = [
  ['home', 'Acasă', '⌂'],
  ['exams', 'Examen', '①'],
  ['chapters', 'Capitole', '②'],
  ['theory', 'Teorie', '③'],
  ['quizzes', 'Teste', '✎'],
  ['progress', 'Progres', '★'],
];

const STUDENT_VIEWS = {
  home: St.Home,
  exams: St.Exams,
  examRun: St.ExamRun,
  examResult: St.ExamResult,
  chapters: St.Chapters,
  chapter: St.Chapter,
  typeList: St.TypeList,
  exercise: St.ExercisePage,
  theory: St.Theory,
  formula: St.Formula,
  progress: St.ProgressPage,
  practice: Ln.Practice,
  quizzes: Ln.Quizzes,
  quizRun: Ln.QuizRun,
  quizResult: Ln.QuizResult,
  memorize: Ln.Memorize,
  mistakes: Ln.Mistakes,
};
const TEACHER_VIEWS = {
  home: Tc.TeacherHome,
  student: Tc.StudentDetail,
  approvals: Tc.Approvals,
};

export default function App() {
  const s = useStore();
  const [stack, setStack] = useState([{ name: 'home', params: {} }]);
  const role = s.session.role;
  const validStudent = role === 'student' && s.students.some((x) => x.id === s.session.studentId);

  const teacherOk = role === 'teacher' && (s.cloud.mode !== 'cloud' || s.cloud.isOwner);
  if (!role || (role === 'student' && !validStudent) || (role === 'teacher' && !teacherOk) || s.cloud.mode === 'loading') {
    return (
      <Shell>
        <Login />
      </Shell>
    );
  }

  const top = stack[stack.length - 1];
  const nav = (name, params = {}, replace = false) => {
    setStack((st) => (replace ? [...st.slice(0, -1), { name, params }] : [...st, { name, params }]));
    window.scrollTo(0, 0);
  };
  const back = () => setStack((st) => (st.length > 1 ? st.slice(0, -1) : st));
  const views = role === 'teacher' ? TEACHER_VIEWS : STUDENT_VIEWS;
  const View = views[top.name] || views.home;
  const tabRoot = STUDENT_TABS.some(([k]) => k === top.name);

  return (
    <Shell>
      <View key={stack.length + top.name} nav={nav} back={back} params={top.params} />
      {role === 'student' && (
        <nav className="tabbar">
          {STUDENT_TABS.map(([k, label, ic]) => (
            <button
              key={k}
              className={top.name === k || (!tabRoot && stack[0].name === k) ? 'on' : ''}
              onClick={() => setStack([{ name: k, params: {} }])}
            >
              <span>{ic}</span>
              <small>{label}</small>
            </button>
          ))}
        </nav>
      )}
    </Shell>
  );
}

function Shell({ children }) {
  return <div className="shell">{children}</div>;
}
