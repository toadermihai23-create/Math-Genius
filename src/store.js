// Stare globală persistată în localStorage.
// Notă: într-o versiune de producție, aceasta se mută pe un backend
// (ex. Supabase/Firebase) ca profesorul și elevii să lucreze pe dispozitive diferite.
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

const listeners = new Set();
const emit = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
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
export const today = () => new Date().toISOString().slice(0, 10);

export const defaultPlan = () => ({ next: [], lockOthers: false, immediateFeedback: false });
export const planFor = (s, studentId) => ({ ...defaultPlan(), ...(s.plans[studentId] || {}) });

// ── acțiuni ──
export const actions = {
  login(role, studentId = null) {
    setState(() => ({ session: { role, studentId } }));
  },
  logout() {
    setState(() => ({ session: { role: null, studentId: null } }));
  },
  addStudent(name) {
    const st = { id: uid(), name: name.trim(), createdAt: Date.now() };
    setState((s) => ({ students: [...s.students, st] }));
    return st;
  },
  removeStudent(id) {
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
    setState((s) => ({ plans: { ...s.plans, [studentId]: { ...planFor(s, studentId), ...patch } } }));
  },
  setPlanAll(patch) {
    setState((s) => {
      const plans = { ...s.plans };
      s.students.forEach((st) => (plans[st.id] = { ...planFor(s, st.id), ...patch }));
      return { plans };
    });
  },
  submit(sub) {
    const s = getState();
    const plan = planFor(s, sub.studentId);
    const full = {
      id: uid(),
      createdAt: Date.now(),
      status: 'pending',
      ...sub,
    };
    // Mod antrenament (setat de profesor): grilele se corectează imediat.
    if (plan.immediateFeedback && sub.kind === 'mc') {
      full.status = 'approved';
      full.score = full.autoScore;
      full.approvedAt = Date.now();
      full.auto = true;
    }
    const act = s.activity[sub.studentId] || [];
    setState((st) => ({
      submissions: [...st.submissions, full],
      activity: { ...st.activity, [sub.studentId]: act.includes(today()) ? act : [...act, today()] },
    }));
    return full;
  },
  approve(id, { score, stepPoints, note } = {}) {
    setState((s) => ({
      submissions: s.submissions.map((x) =>
        x.id === id
          ? {
              ...x,
              status: 'approved',
              approvedAt: Date.now(),
              score: score ?? x.autoScore ?? 0,
              stepPoints: stepPoints ?? x.stepPoints,
              note: note ?? x.note,
            }
          : x,
      ),
    }));
  },
  startExam(studentId, examId) {
    const a = { id: uid(), studentId, examId, startedAt: Date.now(), finishedAt: null };
    setState((s) => ({ examAttempts: [...s.examAttempts, a] }));
    return a;
  },
  finishExam(id) {
    setState((s) => ({ examAttempts: s.examAttempts.map((a) => (a.id === id ? { ...a, finishedAt: Date.now() } : a)) }));
  },
  resetAll() {
    state = initial();
    emit();
  },
};
