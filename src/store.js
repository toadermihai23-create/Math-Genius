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
//   u/{elevId}/quiz/{id}       o încercare la un chestionar                (scrie elevul)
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
  quizAttempts: [],
  activity: {}, // studentId -> ['YYYY-MM-DD']
});

let state;
try {
  state = { ...initial(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
} catch {
  state = initial();
}
// Mod de lucru (nu se salvează): 'loading' | 'cloud' | 'local'
state.cloud = { mode: window.claude?.use ? 'loading' : 'local', me: null, isOwner: false, canWrite: true, loaded: false, error: null, pending: 0, syncedAt: null, cached: false };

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
// Rapid: la deschidere se afișează imediat ultima copie a datelor (cache pe dispozitiv),
// apoi ascultătorii live o actualizează. Scrierile apar instant pe ecran și se trimit
// în fundal, în ordine; indicatorul „se salvează / sincronizat” arată starea.
let db = null;
let dbResolve;
const dbReady = new Promise((r) => (dbResolve = r));
const raw = { users: {}, subs: {}, reviews: {}, quiz: {} }; // users: id->doc, subs/quiz: id->{docId->doc}
const subUnsubs = {};
const CACHE = 'mathpp-cloud-cache-v2';

let cacheTimer = null;
const saveCache = () => {
  clearTimeout(cacheTimer);
  cacheTimer = setTimeout(() => {
    const c = state.cloud;
    if (c.mode !== 'cloud' || !c.me) return;
    try {
      localStorage.setItem(CACHE, JSON.stringify({ me: c.me, isOwner: c.isOwner, canWrite: c.canWrite, raw, plans: state.plans, at: Date.now() }));
    } catch {}
  }, 700);
};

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
  const quizAttempts = Object.entries(raw.quiz).flatMap(([sid, m]) => Object.values(m).map((q) => ({ ...q, studentId: sid })));
  setState(() => ({ students, examAttempts, activity, submissions, quizAttempts }));
  saveCache();
}

const fail = (e) => setCloud({ error: e?.code || 'unavailable' });

// Coada de scrieri: fiecare operație așteaptă baza de date și se numără în „pending”
let pending = 0;
const op = (fn) => {
  pending++;
  setCloud({ pending });
  return dbReady
    .then((d) => fn(d))
    .then(() => setCloud({ error: null }))
    .catch(fail)
    .finally(() => {
      pending--;
      setCloud({ pending, syncedAt: Date.now() });
    });
};
const put = (path, data) => op((d) => d.doc(path).set(data));
const upd = (path, data) => op((d) => d.doc(path).update(data));
const del = (path) => op((d) => d.doc(path).delete());

function watchSubs(studentId) {
  if (subUnsubs[studentId]) return;
  const a = db.collection(`u/${studentId}/subs`).onSnapshot((snap) => {
    raw.subs[studentId] = Object.fromEntries(snap.docs.map((d) => [d.id, { ...d.data(), id: d.id }]));
    rebuild();
  }, fail);
  const b = db.collection(`u/${studentId}/quiz`).onSnapshot((snap) => {
    raw.quiz[studentId] = Object.fromEntries(snap.docs.map((d) => [d.id, { ...d.data(), id: d.id }]));
    rebuild();
  }, fail);
  subUnsubs[studentId] = () => (a?.(), b?.());
}

// Pornire instantă din cache (dacă pagina rulează pe claude.ai și a mai fost deschisă)
if (window.claude?.use) {
  try {
    const c = JSON.parse(localStorage.getItem(CACHE) || 'null');
    if (c?.me && c.raw) {
      Object.assign(raw, { users: {}, subs: {}, reviews: {}, quiz: {} }, c.raw);
      state = { ...state, plans: c.plans || {} };
      state.cloud = { ...state.cloud, mode: 'cloud', me: c.me, isOwner: !!c.isOwner, canWrite: c.canWrite !== false, loaded: true, cached: true };
      rebuild();
    }
  } catch {}
}

// Baza de date nu e disponibilă: lucrăm doar pe acest dispozitiv (fără datele din cache-ul cloud)
function toLocal(error = null) {
  const wasCached = state.cloud.cached;
  if (wasCached) state = { ...initial(), session: { role: null, studentId: null }, cloud: state.cloud };
  setCloud({ mode: 'local', cached: false, error });
}

async function initCloud() {
  if (!window.claude?.use) return;
  const timer = setTimeout(() => {
    if (state.cloud.mode === 'loading') toLocal('timeout');
  }, 15000);
  try {
    const [d, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    clearTimeout(timer);
    if (!d || !user) return toLocal();
    db = d;
    const [me, isOwner, canWrite] = await Promise.all([user.id(), user.isOwner(), user.can('data.write')]);
    if (!me) return toLocal();
    const sess = state.session;
    const keep = sess.role === 'teacher' ? isOwner : sess.role === 'student' && sess.studentId === me;
    if (state.cloud.me !== me) {
      // alt cont decât cel din cache: pornim de la zero
      Object.assign(raw, { users: {}, subs: {}, reviews: {}, quiz: {} });
      state = { ...state, students: [], submissions: [], examAttempts: [], quizAttempts: [], activity: {}, plans: {} };
    }
    state = { ...state, session: keep ? sess : { role: null, studentId: null } };
    setCloud({ mode: 'cloud', me, isOwner, canWrite: canWrite !== false, loaded: state.cloud.cached && state.cloud.me === me });
    dbResolve(db);

    db.collection('plans').onSnapshot((snap) => {
      setState(() => ({ plans: Object.fromEntries(snap.docs.map((x) => [x.id, x.data()])) }));
      saveCache();
    }, fail);
    db.collection('reviews').onSnapshot((snap) => {
      raw.reviews = Object.fromEntries(snap.docs.map((x) => [x.id, x.data()]));
      rebuild();
    }, fail);

    const loaded = (snap) => {
      if (snap.metadata.fromCache) return;
      if (!state.cloud.loaded || state.cloud.cached) setCloud({ loaded: true, cached: false, syncedAt: Date.now() });
    };
    if (isOwner) {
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
    toLocal(e?.code || 'unavailable');
  }
}
initCloud();

const patchUser = (id, patch) => {
  raw.users[id] = { ...(raw.users[id] || {}), ...patch };
  rebuild();
  return upd(`u/${id}`, patch);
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
      put(`u/${id}`, doc);
      return { id, ...doc };
    }
    const st = { id: uid(), name: name.trim(), createdAt: Date.now() };
    setState((s) => ({ students: [...s.students, st] }));
    return st;
  },
  removeStudent(id) {
    if (isCloud()) {
      Object.keys(raw.subs[id] || {}).forEach((sid) => {
        del(`u/${id}/subs/${sid}`);
        if (raw.reviews[sid]) del(`reviews/${sid}`);
      });
      subUnsubs[id]?.();
      delete subUnsubs[id];
      delete raw.users[id];
      delete raw.subs[id];
      rebuild();
      Object.keys(raw.quiz[id] || {}).forEach((q) => del(`u/${id}/quiz/${q}`));
      delete raw.quiz[id];
      del(`u/${id}`);
      return;
    }
    setState((s) => ({
      students: s.students.filter((x) => x.id !== id),
      submissions: s.submissions.filter((x) => x.studentId !== id),
      examAttempts: s.examAttempts.filter((x) => x.studentId !== id),
      quizAttempts: s.quizAttempts.filter((x) => x.studentId !== id),
    }));
  },
  setPin(pin) {
    setState(() => ({ teacherPin: pin }));
  },
  setPlan(studentId, patch) {
    const plan = { ...planFor(state, studentId), ...patch };
    setState((s) => ({ plans: { ...s.plans, [studentId]: plan } }));
    if (isCloud()) put(`plans/${studentId}`, plan);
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
      put(`u/${sub.studentId}/subs/${full.id}`, clean);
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
      put(`reviews/${id}`, review);
      return;
    }
    setState((s) => ({ submissions: s.submissions.map((y) => (y.id === id ? { ...y, status: 'approved', ...review } : y)) }));
  },
  // Chestionar terminat (probleme tip școală auto sau formule) — un document per încercare
  saveQuiz(studentId, q) {
    const full = { id: uid(), at: Date.now(), ...q };
    const days = state.activity[studentId] || [];
    const newDays = days.includes(today()) ? null : [...days, today()];
    if (isCloud()) {
      const clean = JSON.parse(JSON.stringify(full));
      raw.quiz[studentId] = { ...(raw.quiz[studentId] || {}), [full.id]: clean };
      rebuild();
      put(`u/${studentId}/quiz/${full.id}`, clean);
      if (newDays) patchUser(studentId, { days: newDays });
      return full;
    }
    setState((s) => ({
      quizAttempts: [...s.quizAttempts, { ...full, studentId }],
      activity: newDays ? { ...s.activity, [studentId]: newDays } : s.activity,
    }));
    return full;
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
