import type { SubjectId } from '../lib/types';
import { href } from '../router';
import { discard, inProgress, submitted, useStore } from '../store';
import { Loading, useSubjectData } from '../app';
import { SUBJECTS, unitOf } from '../data';
import { scoreAttempt } from '../lib/scoring';

export function SubjectPage({ subject }: { subject: SubjectId }) {
  useStore();
  const { data, error, retry } = useSubjectData(subject);
  if (!data) return <Loading error={error} retry={retry} />;
  const doing = inProgress(subject);
  const recent = submitted(subject).slice(0, 5);
  const count = (c: number) => data.questions.filter((q) => q.chapter === c).length;
  const unit = unitOf(subject);

  const subjectName = SUBJECTS.find((s) => s.id === subject)?.name ?? subject;

  return (
    <section>
      <h1>{subjectName}</h1>
      <p class="lead">Kho đề {data.questions.length} câu · {data.exams.length} đề thi thử cố định</p>

      {doing.map((a) => (
        <div class="banner" key={a.id}>
          <div class="grow">
            <b>Đang làm dở:</b> {a.title} · {a.mode === 'exam' ? 'Thi thử' : 'Luyện tập'} · đã làm {Object.keys(a.answers).length}/{a.questionIds.length}
          </div>
          <a class="btn primary" href={href(`lam-bai/${a.id}`)}>Làm tiếp</a>
          <button class="btn danger" onClick={() => confirm('Bỏ bài làm dở này?') && discard(a.id)}>Bỏ</button>
        </div>
      ))}

      <div class="grid">
        <a class="card link" href={href(`${subject}/luyen-tap`)}>
          <h3>Luyện theo {unit.toLowerCase()}</h3>
          <p class="meta">{data.chapters.map((c) => `${unit} ${c.number}: ${count(c.number)}`).join(' · ')} câu. Xem đáp án ngay sau mỗi câu.</p>
          <span class="tag">Luyện tập</span>
        </a>
        <a class="card link" href={href(`${subject}/thi-thu`)}>
          <h3>Thi thử</h3>
          <p class="meta">40 câu · 60 phút · chấm khi nộp. 10 đề cố định hoặc đề ngẫu nhiên.</p>
          <span class="tag">Thi thử</span>
        </a>
        <a class="card link" href={href(`${subject}/tom-tat`)}>
          <h3>Tóm tắt kiến thức</h3>
          <p class="meta">{data.notes
            ? `${data.notes.chapters.reduce((n, c) => n + c.sections.length, 0)} mục theo ${data.notes.chapters.length} phần, có độ ưu tiên, bảng công thức, bẫy thi${data.notes.cheatsheet ? ' và tra cứu nhanh' : ''}.`
            : 'Theo sơ đồ tư duy, kèm giải thích dễ hiểu và trích dẫn giáo trình.'}</p>
          <span class="tag">{data.notes || data.summaries.some((s) => s.sections.length) ? 'Đọc' : 'Đang soạn'}</span>
        </a>
        <a class="card link" href={href(`${subject}/flashcard`)}>
          <h3>Flashcard</h3>
          <p class="meta">{data.flashcards.length ? `${data.flashcards.length} thẻ. ` : ''}Lật thẻ, đánh dấu đã thuộc.</p>
          <span class="tag">{data.flashcards.length ? 'Ôn tập' : 'Đang soạn'}</span>
        </a>
      </div>

      {recent.length > 0 && (
        <>
          <h2>Lần làm gần đây</h2>
          <table class="history">
            <thead><tr><th>Bài</th><th>Điểm</th><th></th></tr></thead>
            <tbody>
              {recent.map((a) => (
                <tr key={a.id}>
                  <td>{a.title}</td>
                  <td class="num">{scoreAttempt(a, data.byId).score.toFixed(1)}</td>
                  <td><a href={href(`ket-qua/${a.id}`)}>Xem lại</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </section>
  );
}
