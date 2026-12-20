import { useEffect, useState } from 'preact/hooks';

/**
 * Hash router: URL dạng /#/triet/thi-thu. Tải lại trang ở bất kỳ route nào cũng không 404,
 * kể cả khi mở bản build bằng file:// hoặc host tĩnh không có rewrite.
 */
export type Route =
  | { name: 'home' }
  | { name: 'subject'; subject: string }
  | { name: 'practice'; subject: string }
  | { name: 'exams'; subject: string }
  | { name: 'summary'; subject: string; section?: string }
  | { name: 'flashcards'; subject: string }
  | { name: 'attempt'; id: string }
  | { name: 'result'; id: string }
  | { name: 'history' }
  | { name: 'notFound' };

export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const [a, b, c] = parts;
  if (!a) return { name: 'home' };
  if (a === 'lich-su' && !b) return { name: 'history' };
  if (a === 'lam-bai' && b && !c) return { name: 'attempt', id: b };
  if (a === 'ket-qua' && b && !c) return { name: 'result', id: b };
  if (/^[a-z]+$/.test(a)) {
    if (!b) return { name: 'subject', subject: a };
    if (b === 'luyen-tap' && !c) return { name: 'practice', subject: a };
    if (b === 'thi-thu' && !c) return { name: 'exams', subject: a };
    if (b === 'tom-tat' && !c) return { name: 'summary', subject: a };
    if (b === 'tom-tat' && c && parts.length === 3) return { name: 'summary', subject: a, section: c };
    if (b === 'flashcard' && !c) return { name: 'flashcards', subject: a };
  }
  return { name: 'notFound' };
}

export const href = (path: string): string => `#/${path.replace(/^\//, '')}`;
export function navigate(path: string): void {
  // Bỏ focus ngay (trước khi hashchange chạy) để phím bấm tiếp theo không kích hoạt lại nút cũ.
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  location.hash = href(path);
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(location.hash));
  useEffect(() => {
    const on = () => {
      // Bỏ focus của nút vừa bấm ở trang cũ: nếu không, Enter ở trang mới sẽ "bấm" lại nút đó.
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      setRoute(parseHash(location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}
