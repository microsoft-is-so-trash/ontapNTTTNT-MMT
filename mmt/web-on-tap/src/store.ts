import { useEffect, useState } from 'preact/hooks';
import type { Answer, Attempt, AttemptMode, SubjectId } from './lib/types';
import { toggle, showsAnswerNow } from './lib/answer';
import { loadState, saveState, STORAGE_KEY, type StoredState } from './lib/storage';
import { shuffle } from './lib/exam-builder';

/** Kho trạng thái nhỏ dùng chung: đọc localStorage một lần, ghi lại sau mỗi thay đổi. */
let state: StoredState = loadState();
let saveFailed = false;
const listeners = new Set<() => void>();

function commit(next: StoredState): void {
  state = next;
  saveFailed = !saveState(state);
  listeners.forEach((l) => l());
}

// Tab khác thay đổi dữ liệu → nạp lại, để hai tab không ghi đè nhau bằng dữ liệu cũ.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) { state = loadState(); listeners.forEach((l) => l()); }
  });
}

export function useStore(): { state: StoredState; saveFailed: boolean } {
  const [, force] = useState(0);
  useEffect(() => {
    const l = () => force((n) => n + 1);
    listeners.add(l);
    return () => { listeners.delete(l); };
  }, []);
  return { state, saveFailed };
}

export const getState = (): StoredState => state;

const newId = (): string => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

export interface NewAttempt {
  subject: SubjectId;
  title: string;
  mode: AttemptMode;
  questionIds: string[];
  optionCounts: Record<string, number>;
  /** Câu không được xáo phương án (vd. có phương án "Cả A và B"). */
  keepOrder?: string[];
  shuffleOptions: boolean;
  /** Thi thử: hiện đáp án ngay khi chọn */
  instant?: boolean;
  durationSec: number | null;
  origin: Attempt['origin'];
}

export function createAttempt(a: NewAttempt): string {
  const id = newId();
  const optionOrder: Record<string, number[]> = {};
  for (const qid of a.questionIds) {
    const n = a.optionCounts[qid] ?? 4;
    const order = Array.from({ length: n }, (_, i) => i);
    optionOrder[qid] = a.shuffleOptions && !a.keepOrder?.includes(qid) ? shuffle(order) : order;
  }
  const attempt: Attempt = {
    id, subject: a.subject, title: a.title, mode: a.mode, questionIds: a.questionIds, optionOrder,
    answers: {}, flagged: [], current: 0, startedAt: Date.now(), durationSec: a.durationSec, submittedAt: null, origin: a.origin,
    ...(a.mode === 'exam' && a.instant ? { instant: true } : {}),
  };
  commit({ ...state, attempts: { ...state.attempts, [id]: attempt } });
  return id;
}

function update(id: string, fn: (a: Attempt) => Attempt): void {
  const a = state.attempts[id];
  if (!a || a.submittedAt) return;
  commit({ ...state, attempts: { ...state.attempts, [id]: fn(a) } });
}

export const answer = (id: string, qid: string, option: Answer): void =>
  update(id, (a) => (showsAnswerNow(a) && a.answers[qid] !== undefined ? a : { ...a, answers: { ...a.answers, [qid]: option } }));

/** Câu nhiều đáp án khi thi: bật/tắt một phương án; bỏ hết thì coi như chưa làm. */
export const toggleAnswer = (id: string, qid: string, option: number): void =>
  update(id, (a) => {
    if (showsAnswerNow(a)) return a;
    const cur = a.answers[qid];
    const next = toggle(cur === undefined ? [] : Array.isArray(cur) ? cur : [cur], option);
    const { [qid]: _old, ...rest } = a.answers;
    return { ...a, answers: next.length ? { ...rest, [qid]: next } : rest };
  });

export const toggleFlag = (id: string, qid: string): void =>
  update(id, (a) => ({ ...a, flagged: a.flagged.includes(qid) ? a.flagged.filter((x) => x !== qid) : [...a.flagged, qid] }));

export const goTo = (id: string, index: number): void =>
  update(id, (a) => ({ ...a, current: Math.max(0, Math.min(a.questionIds.length - 1, index)) }));

export const submit = (id: string): void => update(id, (a) => ({ ...a, submittedAt: Date.now() }));

export function discard(id: string): void {
  const { [id]: _removed, ...rest } = state.attempts;
  commit({ ...state, attempts: rest });
}

export function toggleKnown(cardId: string): void {
  const known = state.knownCards.includes(cardId) ? state.knownCards.filter((c) => c !== cardId) : [...state.knownCards, cardId];
  commit({ ...state, knownCards: known });
}

export function inProgress(subject: SubjectId): Attempt[] {
  return Object.values(state.attempts).filter((a) => a.subject === subject && !a.submittedAt).sort((a, b) => b.startedAt - a.startedAt);
}

export function submitted(subject?: SubjectId): Attempt[] {
  return Object.values(state.attempts).filter((a) => a.submittedAt && (!subject || a.subject === subject))
    .sort((a, b) => (b.submittedAt ?? 0) - (a.submittedAt ?? 0));
}
