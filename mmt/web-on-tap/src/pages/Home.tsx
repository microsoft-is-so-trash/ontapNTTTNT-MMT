import { href } from '../router';
import { SUBJECTS } from '../data';
import { inProgress, useStore } from '../store';

export function HomePage() {
  useStore();
  const resume = SUBJECTS.flatMap((s) => inProgress(s.id)).sort((a, b) => b.startedAt - a.startedAt)[0];
  return (
    <section>
      <h1>Ôn tập</h1>
      <p class="lead">Chọn môn để ôn. Tiến độ lưu ngay trên trình duyệt này.</p>
      {resume && (
        <div class="banner">
          <div class="grow"><b>Đang làm dở:</b> {resume.title} · {Object.keys(resume.answers).length}/{resume.questionIds.length} câu</div>
          <a class="btn primary" href={href(`lam-bai/${resume.id}`)}>Làm tiếp</a>
        </div>
      )}
      <div class="grid">
        {SUBJECTS.map((s) => (
          <a key={s.id} class="card link" href={href(s.id)}>
            <h3>{s.name}</h3>
            <p class="meta">{s.ready ? `${s.code ? `${s.code} · ` : ''}Luyện ${(s.unit ?? 'chương').toLowerCase()}, thi thử 40 câu / 60 phút` : 'Đang phát triển'}</p>
            <span class="tag">{s.ready ? 'Đã sẵn sàng' : 'Sắp có'}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
