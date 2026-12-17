import React, { useState } from 'react';
import { useStore, actions } from './store.js';
import * as St from './views/Student.jsx';
import * as Tc from './views/Teacher.jsx';

// ───────── Autentificare simplă: elev (nume) sau profesor (PIN) ─────────
function Login() {
  const s = useStore();
  const [mode, setMode] = useState(null);
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');
  const [err, setErr] = useState('');

  return (
    <div className="page login">
      <div className="logo">
        Math<span>++</span>
      </div>
      <h1 className="login-title">Pregătire pentru Evaluarea Națională</h1>
      <p className="dim">Subiecte pe structura examenului, capitole cu tipuri de probleme și formule — rezolvate pas cu pas.</p>

      <div className="demo-card">
        <div className="demo-q">25 × 11 = ?</div>
        <div className="demo-a">2 + 5 = 7 → 275</div>
      </div>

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
  progress: St.ProgressPage,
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

  if (!role || (role === 'student' && !validStudent)) {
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
          <button onClick={() => actions.logout()} title="Schimbă utilizatorul">
            <span>⎋</span>
            <small>Ieșire</small>
          </button>
        </nav>
      )}
    </Shell>
  );
}

function Shell({ children }) {
  return <div className="shell">{children}</div>;
}
