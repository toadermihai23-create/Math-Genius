// Stare globală a aplicației, în două moduri:
//  • cloud — pe pagina de pe claude.ai: datele se țin în baza de date comună a paginii
//            (capabilitatea `db`) și se sincronizează live între elevi și profesor.
//            Profesorul = proprietarul paginii; fiecare elev = contul lui claude.ai.
//  • local — oriunde altundeva (ex. `npm run dev`): datele stau în localStorage.
//
// Structura în baza de date:
//   u/{elevId}                 { name, createdAt, days[], attempts[] }  (scrie elevul)
//   u/{elevId}/subs/{subId}    rezolvarea trimisă                         (scrie elevul)
//   reviews/{subId}            aprobarea + punctajul                      (scrie profesorul)
//   plans/{elevId}             capitolele stabilite de profesor           (scrie profesorul)
import { useSyncExternalStore } from 'react';

const KEY = 'mathpp-state-v1';

const initial = () => ({
  version: 1,
  teacherPin: '1234',
  students: [],
  session: { role: null, studentId: null },
  plans: {}, // studentId -> { next: [chapterId], lockOthers, immediateFeedback }
  submissions: [],
  examAttempts: [],
  activity: {}, // studentId -> ['YYYY-MM-DD']
});

let state;
try {
  state = { ...initial(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
} catch {
  state = initial();
}
// Mod de lucru (nu se salvează): 'loading' | 'cloud' | 'local'
state.cloud = { mode: window.claude?.use ? 'loading' : 'local', me: null, isOwner: false, canWrite: true, loaded: false, error: null };

const listeners = new Set();
const emit = () => {
  try {
    const { cloud: _c, ...rest } = state;
    // în modul cloud păstrăm local doar sesiunea (cine e logat pe acest dispozitiv)
    localStorage.setItem(KEY, JSON.stringify(state.cloud.mode === 'cloud' ? { session: rest.session } : rest));
  } catch {}
  listeners.forEach((l) => l());
};

export const getState = () => state;
export const setState = (fn) => {
  state = { ...state, ...fn(state) };
  emit();
};
export const useStore = (selector = (s) => s) =>
  selector(useSyncExternalStore((l) => (listeners.add(l), () => listeners.delete(l)), getState));

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export const defaultPlan = () => ({ next: [], lockOthers: false, immediateFeedback: false });
export const planFor = (s, studentId) => ({ ...defaultPlan(), ...(s.plans[studentId] || {}) });
const isCloud = () => state.cloud.mode === 'cloud';
const setCloud = (patch) => setState((s) => ({ cloud: { ...s.cloud, ...patch } }));

// ───────────────────────── sincronizare cloud ─────────────────────────
let db = null;
const raw = { users: {}, subs: {}, reviews: {} }; // users: id->doc, subs: id->{subId->doc}
const subUnsubs = {};

function rebuild() {
  const students = Object.entries(raw.users)
    .map(([id, u]) => ({ id, name: u.name || 'Elev', createdAt: u.createdAt || 0 }))
    .sort((a, b) => a.createdAt - b.createdAt);
  const examAttempts = Object.entries(raw.users).flatMap(([id, u]) => (u.attempts || []).map((a) => ({ ...a, studentId: id })));
  const activity = Object.fromEntries(Object.entries(raw.users).map(([id, u]) => [id, u.days || []]));
  const submissions = Object.values(raw.subs)
    .flatMap((m) => Object.values(m))
    .map((x) => {
      const r = raw.reviews[x.id];
      return r ? { ...x, status: 'approved', auto: false, ...r } : x;
    });
  setState(() => ({ students, examAttempts, activity, submissions }));
}

const fail = (e) => setCloud({ error: e?.code || 'unavailable' });

function watchSubs(studentId) {
  if (subUnsubs[studentId]) return;
  subUnsubs[studentId] = db.collection(`u/${studentId}/subs`).onSnapshot((snap) => {
    raw.subs[studentId] = Object.fromEntries(snap.docs.map((d) => [d.id, { ...d.data(), id: d.id }]));
    rebuild();
  }, fail);
}

async function initCloud() {
  if (!window.claude?.use) return;
  const timer = setTimeout(() => {
    if (state.cloud.mode === 'loading') setCloud({ mode: 'local', error: 'timeout' });
  }, 15000);
  try {
    const [d, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    clearTimeout(timer);
    if (!d || !user) return setCloud({ mode: 'local' });
    db = d;
    const [me, isOwner, canWrite] = await Promise.all([user.id(), user.isOwner(), user.can('data.write')]);
    if (!me) return setCloud({ mode: 'local' });
    // Sesiunea salvată în modul local nu se aplică aici
    const sess = state.session;
    const keep = sess.role === 'teacher' ? isOwner : sess.role === 'student' && sess.studentId === me;
    state = { ...state, students: [], submissions: [], examAttempts: [], activity: {}, plans: {}, session: keep ? sess : { role: null, studentId: null } };
    setCloud({ mode: 'cloud', me, isOwner, canWrite: canWrite !== false });

    db.collection('plans').onSnapshot((snap) => {
      setState(() => ({ plans: Object.fromEntries(snap.docs.map((x) => [x.id, x.data()])) }));
    }, fail);
    db.collection('reviews').onSnapshot((snap) => {
      raw.reviews = Object.fromEntries(snap.docs.map((x) => [x.id, x.data()]));
      rebuild();
    }, fail);

    const loaded = (snap) => !snap.metadata.fromCache && !state.cloud.loaded && setCloud({ loaded: true });
    if (isOwner) {
      // profesorul vede toți elevii
      db.collection('u').onSnapshot((snap) => {
        raw.users = Object.fromEntries(snap.docs.map((x) => [x.id, x.data()]));
        snap.docs.forEach((x) => watchSubs(x.id));
        rebuild();
        loaded(snap);
      }, fail);
    } else {
      db.doc(`u/${me}`).onSnapshot((snap) => {
        raw.users = snap.exists ? { [me]: snap.data() } : {};
        rebuild();
        loaded(snap);
      }, fail);
      watchSubs(me);
    }
  } catch (e) {
    clearTimeout(timer);
    setCloud({ mode: 'local', error: e?.code || 'unavailable' });
  }
}
initCloud();

// Scrie în cloud, cu actualizare imediată pe ecran
const write = (p) => p.catch((e) => fail(e));
const patchUser = (id, patch) => {
  raw.users[id] = { ...(raw.users[id] || {}), ...patch };
  rebuild();
  return write(db.doc(`u/${id}`).update(patch));
};

// ───────────────────────── acțiuni ─────────────────────────
export const actions = {
  login(role, studentId = null) {
    setState(() => ({ session: { role, studentId } }));
  },
  logout() {
    setState(() => ({ session: { role: null, studentId: null } }));
  },
  addStudent(name) {
    if (isCloud()) {
      const id = state.cloud.me;
      const doc = { name: name.trim(), createdAt: Date.now(), days: [], attempts: [] };
      raw.users[id] = doc;
      rebuild();
      write(db.doc(`u/${id}`).set(doc));
      return { id, ...doc };
    }
    const st = { id: uid(), name: name.trim(), createdAt: Date.now() };
    setState((s) => ({ students: [...s.students, st] }));
    return st;
  },
  removeStudent(id) {
    if (isCloud()) {
      Object.keys(raw.subs[id] || {}).forEach((sid) => {
        write(db.doc(`u/${id}/subs/${sid}`).delete());
        if (raw.reviews[sid]) write(db.doc(`reviews/${sid}`).delete());
      });
      subUnsubs[id]?.();
      delete subUnsubs[id];
      delete raw.users[id];
      delete raw.subs[id];
      rebuild();
      write(db.doc(`u/${id}`).delete());
      return;
    }
    setState((s) => ({
      students: s.students.filter((x) => x.id !== id),
      submissions: s.submissions.filter((x) => x.studentId !== id),
      examAttempts: s.examAttempts.filter((x) => x.studentId !== id),
    }));
  },
  setPin(pin) {
    setState(() => ({ teacherPin: pin }));
  },
  setPlan(studentId, patch) {
    const plan = { ...planFor(state, studentId), ...patch };
    setState((s) => ({ plans: { ...s.plans, [studentId]: plan } }));
    if (isCloud()) write(db.doc(`plans/${studentId}`).set(plan));
  },
  setPlanAll(patch) {
    state.students.forEach((st) => actions.setPlan(st.id, patch));
  },
  submit(sub) {
    const plan = planFor(state, sub.studentId);
    const full = { id: uid(), createdAt: Date.now(), status: 'pending', ...sub };
    // Mod antrenament (setat de profesor): grilele se corectează imediat.
    if (plan.immediateFeedback && (sub.kind === 'mc' || sub.mode === 'choice')) {
      Object.assign(full, { status: 'approved', score: full.autoScore, approvedAt: Date.now(), auto: true });
    }
    const days = state.activity[sub.studentId] || [];
    const newDays = days.includes(today()) ? null : [...days, today()];
    if (isCloud()) {
      const clean = JSON.parse(JSON.stringify(full));
      raw.subs[sub.studentId] = { ...(raw.subs[sub.studentId] || {}), [full.id]: clean };
      rebuild();
      write(db.doc(`u/${sub.studentId}/subs/${full.id}`).set(clean));
      if (newDays) patchUser(sub.studentId, { days: newDays });
      return full;
    }
    setState((st) => ({
      submissions: [...st.submissions, full],
      activity: newDays ? { ...st.activity, [sub.studentId]: newDays } : st.activity,
    }));
    return full;
  },
  approve(id, { score, stepPoints, note } = {}) {
    const x = state.submissions.find((s) => s.id === id);
    if (!x) return;
    const review = {
      approvedAt: Date.now(),
      score: score ?? x.autoScore ?? 0,
      ...(stepPoints ? { stepPoints } : {}),
      ...(note ? { note } : {}),
    };
    if (isCloud()) {
      raw.reviews[id] = review;
      rebuild();
      write(db.doc(`reviews/${id}`).set(review));
      return;
    }
    setState((s) => ({ submissions: s.submissions.map((y) => (y.id === id ? { ...y, status: 'approved', ...review } : y)) }));
  },
  startExam(studentId, examId) {
    const a = { id: uid(), studentId, examId, startedAt: Date.now(), finishedAt: null };
    if (isCloud()) {
      const { studentId: _s, ...rest } = a;
      patchUser(studentId, { attempts: [...(raw.users[studentId]?.attempts || []), rest] });
      return a;
    }
    setState((s) => ({ examAttempts: [...s.examAttempts, a] }));
    return a;
  },
  finishExam(id) {
    if (isCloud()) {
      const att = state.examAttempts.find((a) => a.id === id);
      if (!att) return;
      const list = (raw.users[att.studentId]?.attempts || []).map((a) => (a.id === id ? { ...a, finishedAt: Date.now() } : a));
      patchUser(att.studentId, { attempts: list });
      return;
    }
    setState((s) => ({ examAttempts: s.examAttempts.map((a) => (a.id === id ? { ...a, finishedAt: Date.now() } : a)) }));
  },
};
