import { useState } from 'preact/hooks';
import { scoreAttempt, wrongOrBlankIds } from '../lib/scoring';
import { href, navigate } from '../router';
import { createAttempt, useStore } from '../store';
import { Loading, useSubjectData } from '../app';
import { QuestionView } from '../components/QuestionView';
import { optionMeta } from './Practice';
import { isCorrect } from '../lib/answer';
import { unitOf } from '../data';

type Filter = 'all' | 'wrong' | 'right';

const duration = (ms: number) => {
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

export function ResultPage({ id }: { id: string }) {
  const { state } = useStore();
  const attempt = state.attempts[id];
  const { data, error, retry } = useSubjectData(attempt?.subject ?? null);
  const [filter, setFilter] = useState<Filter>('wrong');

  if (!attempt) return <p class="notice">Không tìm thấy kết quả này. <a href={href('lich-su')}>Xem lịch sử</a></p>;
  if (!attempt.submittedAt) return <p class="notice">Bài chưa nộp. <a href={href(`lam-bai/${id}`)}>Làm tiếp</a></p>;
  if (!data) return <Loading error={error} retry={retry} />;

  const s = scoreAttempt(attempt, data.byId);
  const wrongIds = wrongOrBlankIds(attempt, data.byId);
  const wrongSet = new Set(wrongIds);
  const shown = attempt.questionIds.filter((x) => filter === 'all' || (filter === 'wrong') === wrongSet.has(x));

  const retake = (ids: string[], title: string, origin = attempt.origin) => {
    const qs = ids.map((x) => data.byId.get(x)).filter((q) => q !== undefined);
    const nid = createAttempt({
      subject: attempt.subject, mode: attempt.mode, title, questionIds: qs.map((q) => q.id),
      ...optionMeta(qs), shuffleOptions: true, instant: attempt.instant,
      durationSec: attempt.mode === 'exam' ? Math.max(60, Math.round((attempt.durationSec ?? 0) * ids.length / attempt.questionIds.length)) : null,
      origin,
    });
    navigate(`lam-bai/${nid}`);
  };

  return (
    <section>
      <h1>{attempt.title}</h1>
      <p class="lead">{attempt.mode === 'exam' ? 'Thi thử' : 'Luyện tập'} · nộp lúc {new Date(attempt.submittedAt).toLocaleString('vi-VN')}</p>

      <div class="card result-top">
        <div class="score-ring" style={{ '--p': s.score * 10 }} role="img" aria-label={`Điểm ${s.score} trên 10`}>
          <span>{s.score.toFixed(1)}</span>
        </div>
        <div class="stats">
          <div class="stat"><b style={{ color: 'var(--ok)' }}>{s.correct}</b><small>Đúng</small></div>
          <div class="stat"><b style={{ color: 'var(--bad)' }}>{s.wrong}</b><small>Sai</small></div>
          <div class="stat"><b>{s.blank}</b><small>Bỏ trống</small></div>
          <div class="stat"><b>{duration(attempt.submittedAt - attempt.startedAt)}</b><small>Thời gian</small></div>
        </div>
      </div>

      <div class="row" style={{ margin: '16px 0' }}>
        {wrongIds.length > 0 && (
          <button class="btn primary" onClick={() => retake(wrongIds, `Ôn lại câu sai · ${attempt.title}`, { kind: 'retry', fromAttempt: id })}>
            Ôn lại {wrongIds.length} câu sai
          </button>
        )}
        <button class="btn" onClick={() => retake(attempt.questionIds, attempt.title)}>Làm lại đề này</button>
        <a class="btn" href={href(attempt.subject)}>Về trang môn</a>
      </div>

      <h2>Xem lại bài làm</h2>
      <div class="chips" role="group" aria-label="Lọc câu" style={{ marginBottom: '14px' }}>
        <button class="chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>Tất cả ({attempt.questionIds.length})</button>
        <button class="chip" aria-pressed={filter === 'wrong'} onClick={() => setFilter('wrong')}>Sai và bỏ trống ({wrongIds.length})</button>
        <button class="chip" aria-pressed={filter === 'right'} onClick={() => setFilter('right')}>Đúng ({s.correct})</button>
      </div>
      {shown.length === 0 && <p class="notice">Không có câu nào trong mục này.</p>}
      {shown.map((qid) => {
        const q = data.byId.get(qid);
        const i = attempt.questionIds.indexOf(qid);
        const a = attempt.answers[qid];
        if (!q) return null;
        const status = a === undefined ? ['blank', 'Bỏ trống'] : isCorrect(q, a) ? ['ok', 'Đúng'] : ['bad', 'Sai'];
        return (
          <div class="card review-item" key={qid}>
            <div class="row"><b>Câu {i + 1}</b><span class={`badge ${status[0]}`}>{status[1]}</span><span class="tag">{unitOf(attempt.subject)} {q.chapter}</span></div>
            <QuestionView question={q} order={attempt.optionOrder[qid] ?? q.options.map((_, k) => k)} chosen={a} reveal />
          </div>
        );
      })}
    </section>
  );
}
