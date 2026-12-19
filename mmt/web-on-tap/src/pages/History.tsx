import { href } from '../router';
import { submitted, useStore } from '../store';
import { Loading, useSubjectData } from '../app';
import { scoreAttempt } from '../lib/scoring';

export function HistoryPage() {
  useStore();
  const { data, error, retry } = useSubjectData('triet');
  const list = submitted();
  if (!list.length) return <section><h1>Lịch sử làm bài</h1><p class="notice">Chưa có bài nào được nộp.</p></section>;
  if (!data) return <Loading error={error} retry={retry} />;
  return (
    <section>
      <h1>Lịch sử làm bài</h1>
      <p class="lead">Lưu trên trình duyệt này. Xoá dữ liệu trình duyệt sẽ mất lịch sử.</p>
      <table class="history">
        <thead><tr><th>Bài</th><th>Chế độ</th><th>Điểm</th><th class="hide-sm">Đúng</th><th class="hide-sm">Nộp lúc</th><th></th></tr></thead>
        <tbody>
          {list.map((a) => {
            const s = scoreAttempt(a, data.byId);
            return (
              <tr key={a.id}>
                <td>{a.title}</td>
                <td>{a.mode === 'exam' ? 'Thi thử' : 'Luyện tập'}</td>
                <td class="num"><b>{s.score.toFixed(1)}</b></td>
                <td class="num hide-sm">{s.correct}/{s.total}</td>
                <td class="hide-sm">{new Date(a.submittedAt!).toLocaleString('vi-VN')}</td>
                <td><a href={href(`ket-qua/${a.id}`)}>Xem lại</a></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
