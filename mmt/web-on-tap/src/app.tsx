import { useEffect, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import { href, useRoute, type Route } from './router';
import { useStore } from './store';
import { loadSubject, SUBJECTS, type SubjectData } from './data';
import type { SubjectId } from './lib/types';
import { HomePage } from './pages/Home';
import { SubjectPage } from './pages/Subject';
import { PracticePage } from './pages/Practice';
import { ExamsPage } from './pages/Exams';
import { AttemptPage } from './pages/Attempt';
import { ResultPage } from './pages/Result';
import { HistoryPage } from './pages/History';
import { ComingSoon } from './pages/ComingSoon';
import { SummaryPage } from './pages/Summary';
import { FlashcardsPage } from './pages/Flashcards';

/** Nạp dữ liệu môn, có trạng thái đang tải / lỗi / thử lại. */
export function useSubjectData(id: SubjectId | null): { data: SubjectData | null; error: string | null; retry: () => void } {
  const [data, setData] = useState<SubjectData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!id) return;
    let alive = true;
    setError(null);
    loadSubject(id)
      .then((d) => alive && setData(d))
      .catch(() => alive && setError('Không tải được dữ liệu câu hỏi. Kiểm tra kết nối mạng rồi thử lại.'));
    return () => { alive = false; };
  }, [id, tick]);
  return { data, error, retry: () => setTick((t) => t + 1) };
}

export function Loading({ error, retry }: { error: string | null; retry: () => void }) {
  if (error) {
    return (
      <div class="error-box" role="alert">
        {error} <button class="btn" onClick={retry}>Thử lại</button>
      </div>
    );
  }
  return <p class="notice" aria-live="polite">Đang tải câu hỏi…</p>;
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const toggle = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('ontap:theme', next); } catch { /* không lưu được thì chỉ đổi trong phiên */ }
    setDark(!dark);
  };
  return (
    <button class="btn" onClick={toggle} aria-label={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}>
      {dark ? 'Sáng' : 'Tối'}
    </button>
  );
}

function Layout({ route, children }: { route: Route; children: ComponentChildren }) {
  const { saveFailed } = useStore();
  const current = (n: Route['name'][]) => (n.includes(route.name) ? 'page' : undefined);
  const subjectRoute = 'subject' in route ? route.subject : null;
  return (
    <>
      <header class="topbar">
        <a class="brand" href={href('')}>Ôn tập PTIT</a>
        <nav aria-label="Điều hướng chính">
          <a href={href('triet')} aria-current={subjectRoute === 'triet' ? 'page' : undefined}>Triết học</a>
          <a href={href('mmt')} class="hide-sm" aria-current={subjectRoute === 'mmt' ? 'page' : undefined}>Mạng máy tính</a>
          <a href={href('lich-su')} aria-current={current(['history'])}>Lịch sử</a>
        </nav>
        <ThemeToggle />
      </header>
      <main class="page">
        {saveFailed && (
          <p class="error-box" role="alert">
            Trình duyệt không cho lưu tiến độ (bộ nhớ đầy hoặc đang ở chế độ ẩn danh). Bài làm vẫn chạy nhưng sẽ mất khi tải lại trang.
          </p>
        )}
        {children}
      </main>
    </>
  );
}

export function App() {
  const route = useRoute();
  const subjectOk = (s: string): s is SubjectId => SUBJECTS.some((x) => x.id === s);
  let page: ComponentChildren;
  switch (route.name) {
    case 'home': page = <HomePage />; break;
    case 'history': page = <HistoryPage />; break;
    case 'attempt': page = <AttemptPage id={route.id} />; break;
    case 'result': page = <ResultPage id={route.id} />; break;
    case 'notFound': page = <ComingSoon title="Không tìm thấy trang" text="Đường dẫn này không tồn tại." />; break;
    default: {
      if (!subjectOk(route.subject)) { page = <ComingSoon title="Không tìm thấy môn học" text="Môn này chưa có trên trang." />; break; }
      const subject = SUBJECTS.find((s) => s.id === route.subject)!;
      if (!subject.ready) { page = <ComingSoon title={subject.name} text="Phần này đang được phát triển. Hãy quay lại sau." />; break; }
      if (route.name === 'subject') page = <SubjectPage subject={subject.id} />;
      else if (route.name === 'practice') page = <PracticePage subject={subject.id} />;
      else if (route.name === 'exams') page = <ExamsPage subject={subject.id} />;
      else if (route.name === 'summary') page = <SummaryPage subject={subject.id} section={route.section} />;
      else page = <FlashcardsPage subject={subject.id} />;
    }
  }
  // key theo route: mỗi trang được dựng mới, không tái dùng nút của trang trước
  return <Layout route={route}><div key={location.hash}>{page}</div></Layout>;
}
