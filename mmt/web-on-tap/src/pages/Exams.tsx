import type { SubjectId } from '../lib/types';
import { buildExam, EXAM_MINUTES, EXAM_SIZE } from '../lib/exam-builder';
import { scoreAttempt } from '../lib/scoring';
import { navigate } from '../router';
import { createAttempt, submitted, useStore } from '../store';
import { Loading, useSubjectData } from '../app';
import { optionMeta } from './Practice';
import { unitOf } from '../data';

export function ExamsPage({ subject }: { subject: SubjectId }) {
  useStore();
  const { data, error, retry } = useSubjectData(subject);
  if (!data) return <Loading error={error} retry={retry} />;

  const start = (title: string, ids: string[], origin: { kind: 'fixed'; examId: number } | { kind: 'random' }) => {
    const qs = ids.map((id) => data.byId.get(id)).filter((q) => q !== undefined);
    const id = createAttempt({
      subject, mode: 'exam', title, questionIds: qs.map((q) => q.id), ...optionMeta(qs),
      shuffleOptions: true, durationSec: EXAM_MINUTES * 60, origin,
    });
    navigate(`lam-bai/${id}`);
  };
  const lastScore = (examId: number) => {
    const a = submitted(subject).find((x) => x.origin.kind === 'fixed' && x.origin.examId === examId);
    return a ? scoreAttempt(a, data.byId).score.toFixed(1) : null;
  };

  return (
    <section>
      <h1>Thi thử</h1>
      <p class="lead">
        Mỗi đề {EXAM_SIZE} câu, {EXAM_MINUTES} phút. Không hiện đáp án khi đang làm; hết giờ tự nộp. Số câu mỗi {unitOf(subject).toLowerCase()} theo tỉ lệ kho đề.
      </p>
      <div class="banner">
        <div class="grow"><b>Đề ngẫu nhiên</b> · rút {EXAM_SIZE} câu mới từ toàn bộ {data.questions.length} câu</div>
        <button class="btn primary" onClick={() => start('Đề ngẫu nhiên', buildExam(data.questions), { kind: 'random' })}>
          Tạo đề và làm bài
        </button>
      </div>
      <div class="grid">
        {data.exams.map((e) => {
          const s = lastScore(e.id);
          return (
            <div class="card" key={e.id}>
              <h3>Đề số {e.id}</h3>
              <p class="meta">{EXAM_SIZE} câu · {EXAM_MINUTES} phút{s ? ` · Lần gần nhất: ${s}/10` : ''}</p>
              <button class="btn" onClick={() => start(`Đề thi thử số ${e.id}`, e.questionIds, { kind: 'fixed', examId: e.id })}>
                Làm bài
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
