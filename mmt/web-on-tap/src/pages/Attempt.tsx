import { useEffect, useState } from 'preact/hooks';
import type { Attempt } from '../lib/types';
import { href, navigate } from '../router';
import { answer, getState, goTo, submit, toggleFlag, useStore } from '../store';
import { Loading, useSubjectData } from '../app';
import { QuestionView } from '../components/QuestionView';

/** Giây còn lại của bài thi (âm = đã hết giờ). */
export function remainingSec(a: Pick<Attempt, 'durationSec' | 'startedAt'>, now: number): number {
  return a.durationSec === null ? Infinity : a.durationSec - Math.floor((now - a.startedAt) / 1000);
}

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export function AttemptPage({ id }: { id: string }) {
  const { state } = useStore();
  const attempt = state.attempts[id];
  const { data, error, retry } = useSubjectData(attempt?.subject ?? null);
  const [now, setNow] = useState(Date.now());

  const isExam = attempt?.mode === 'exam';
  const left = attempt ? remainingSec(attempt, now) : Infinity;

  // Đồng hồ thi; hết giờ thì tự nộp (kể cả khi mở lại tab sau khi đã quá giờ).
  useEffect(() => {
    if (!attempt || attempt.submittedAt || !isExam) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [attempt?.id, attempt?.submittedAt, isExam]);
  useEffect(() => {
    if (attempt && !attempt.submittedAt && left <= 0) { submit(id); navigate(`ket-qua/${id}`); }
  }, [left <= 0]);

  // Phím tắt: 1–5 chọn, ←/→ đổi câu, Enter câu sau.
  // Đọc trạng thái mới nhất mỗi lần bấm (không dùng biến của lần render trước),
  // để bấm phím nhanh liên tiếp không ghi đáp án vào nhầm câu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.ctrlKey || e.metaKey || e.altKey) return;
      const a = getState().attempts[id];
      if (!a || a.submittedAt) return;
      const qid = a.questionIds[a.current];
      const order = a.optionOrder[qid] ?? [];
      const n = Number(e.key);
      if (n >= 1 && n <= order.length) answer(id, qid, order[n - 1]);
      else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        // Enter trên một nút đang focus: để nút tự xử lý, không chuyển câu thêm lần nữa
        if (e.key === 'Enter' && e.target instanceof HTMLButtonElement) return;
        goTo(id, a.current + 1);
      }
      else if (e.key === 'ArrowLeft') goTo(id, a.current - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [id]);

  if (!attempt) {
    return <p class="notice">Không tìm thấy bài làm này (có thể đã bị xoá). <a href={href('')}>Về trang chủ</a></p>;
  }
  if (attempt.submittedAt) {
    return <p class="notice">Bài này đã nộp. <a href={href(`ket-qua/${id}`)}>Xem kết quả</a></p>;
  }
  if (!data) return <Loading error={error} retry={retry} />;

  const qid = attempt.questionIds[attempt.current];
  const q = data.byId.get(qid);
  const chosen = attempt.answers[qid];
  const answered = Object.keys(attempt.answers).length;
  const total = attempt.questionIds.length;
  const flagged = attempt.flagged.includes(qid);

  const doSubmit = () => {
    const blank = total - answered;
    const msg = blank ? `Còn ${blank} câu chưa làm. Nộp bài?` : 'Nộp bài?';
    if (confirm(msg)) { submit(id); navigate(`ket-qua/${id}`); }
  };

  const cellClass = (x: string, i: number) => {
    const c = ['qcell'];
    const a = attempt.answers[x];
    if (a !== undefined) {
      if (isExam) c.push('answered');
      else c.push(a === data.byId.get(x)?.answer ? 'correct' : 'wrong');
    }
    if (i === attempt.current) c.push('current');
    if (attempt.flagged.includes(x)) c.push('flagged');
    return c.join(' ');
  };

  return (
    <section>
      <div class="quiz-head">
        <div>
          <h1 style={{ fontSize: '1.2rem', margin: 0 }}>{attempt.title}</h1>
          <span class="meta">{isExam ? 'Thi thử' : 'Luyện tập'} · đã làm {answered}/{total}</span>
        </div>
        {isExam && (
          <span class={`timer${left < 300 ? ' low' : ''}`} role="timer" aria-label={`Còn ${fmt(Math.max(0, left))}`}>
            {fmt(Math.max(0, left))}
          </span>
        )}
      </div>

      <div class="quiz">
        <div class="card">
          <div class="row" style={{ justifyContent: 'space-between' }}>
            <b>Câu {attempt.current + 1}/{total}</b>
            <div class="row">
              <span class="tag">Chương {q?.chapter}</span>
              <button class={`btn${flagged ? ' primary' : ''}`} aria-pressed={flagged} onClick={() => toggleFlag(id, qid)}>
                {flagged ? 'Đã đánh dấu' : 'Đánh dấu'}
              </button>
            </div>
          </div>
          {q ? (
            <QuestionView
              question={q}
              order={attempt.optionOrder[qid] ?? q.options.map((_, i) => i)}
              chosen={chosen}
              reveal={!isExam && chosen !== undefined}
              onChoose={!isExam && chosen !== undefined ? undefined : (o) => answer(id, qid, o)}
            />
          ) : (
            <p class="error-box">Câu hỏi này không còn trong kho đề (kho đã được cập nhật). Hãy chuyển sang câu khác.</p>
          )}
          <div class="qnav">
            <button class="btn" disabled={attempt.current === 0} onClick={() => goTo(id, attempt.current - 1)}>← Câu trước</button>
            {attempt.current < total - 1
              ? <button class="btn primary" onClick={() => goTo(id, attempt.current + 1)}>Câu tiếp →</button>
              : <button class="btn primary" onClick={doSubmit}>Nộp bài</button>}
          </div>
        </div>

        <aside class="side card" aria-label="Danh sách câu">
          <div class="row" style={{ justifyContent: 'space-between' }}><b>Danh sách câu</b><span class="num">{answered}/{total}</span></div>
          <div class="legend-row">
            {isExam
              ? <span><i class="dot" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent)' }} />Đã làm</span>
              : <><span><i class="dot" style={{ background: 'var(--ok)' }} />Đúng</span><span><i class="dot" style={{ background: 'var(--bad)' }} />Sai</span></>}
            <span><i class="dot" />Chưa làm</span>
            <span><i class="dot" style={{ background: 'var(--flag)', borderRadius: '50%' }} />Đánh dấu</span>
          </div>
          <div class="qgrid">
            {attempt.questionIds.map((x, i) => (
              <button key={x} class={cellClass(x, i)} onClick={() => goTo(id, i)} aria-label={`Câu ${i + 1}`}>{i + 1}</button>
            ))}
          </div>
          <button class="btn primary" style={{ width: '100%', marginTop: '14px' }} onClick={doSubmit}>Nộp bài</button>
          <p class="kbd-hint"><kbd>1</kbd>–<kbd>4</kbd> chọn đáp án · <kbd>←</kbd> <kbd>→</kbd> đổi câu · <kbd>Enter</kbd> câu sau</p>
        </aside>
      </div>
    </section>
  );
}
