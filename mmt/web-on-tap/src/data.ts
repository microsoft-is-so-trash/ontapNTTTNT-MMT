import type { Chapter, FixedExam, Flashcard, Notes, Question, Subject, SubjectId, SummaryChapter } from './lib/types';
import subjects from '../content/subjects.json';

export const SUBJECTS = subjects as Subject[];

/** "Chương" hoặc "Phần" tuỳ môn. */
export const unitOf = (id: SubjectId): string => SUBJECTS.find((s) => s.id === id)?.unit ?? 'Chương';

export interface SubjectData {
  chapters: Chapter[];
  questions: Question[];
  byId: Map<string, Question>;
  exams: FixedExam[];
  summaries: SummaryChapter[];
  flashcards: Flashcard[];
  /** Tóm tắt dạng bài viết (chỉ môn MMT); môn Triết dùng summaries. */
  notes?: Notes;
}

/**
 * Nạp dữ liệu môn bằng import() động: Vite đóng thành file có hash trong tên,
 * nên mỗi lần deploy nội dung mới thì trình duyệt luôn lấy bản mới.
 */
const loaders: Record<SubjectId, () => Promise<Omit<SubjectData, 'byId'>>> = {
  triet: async () => {
    const [chapters, c1, c2, c3, exams, s1, s2, s3, cards] = await Promise.all([
      import('../content/triet/chapters.json'),
      import('../content/triet/questions.c1.json'),
      import('../content/triet/questions.c2.json'),
      import('../content/triet/questions.c3.json'),
      import('../content/triet/exams.json'),
      import('../content/triet/summaries.c1.json'),
      import('../content/triet/summaries.c2.json'),
      import('../content/triet/summaries.c3.json'),
      import('../content/triet/flashcards.json'),
    ]);
    return {
      chapters: chapters.default as Chapter[],
      questions: [...c1.default, ...c2.default, ...c3.default] as Question[],
      exams: exams.default as FixedExam[],
      summaries: [s1.default, s2.default, s3.default] as SummaryChapter[],
      flashcards: cards.default as Flashcard[],
    };
  },
  mmt: async () => {
    const [chapters, questions, exams, notes, cards] = await Promise.all([
      import('../content/mmt/chapters.json'),
      import('../content/mmt/questions.json'),
      import('../content/mmt/exams.json'),
      import('../content/mmt/summary.json'),
      import('../content/mmt/flashcards.json'),
    ]);
    return {
      chapters: chapters.default as Chapter[],
      questions: questions.default as Question[],
      exams: exams.default as FixedExam[],
      summaries: [],
      flashcards: cards.default as Flashcard[],
      notes: notes.default as Notes,
    };
  },
};

const cache = new Map<SubjectId, Promise<SubjectData>>();

export function loadSubject(id: SubjectId): Promise<SubjectData> {
  let p = cache.get(id);
  if (!p) {
    p = loaders[id]().then((d) => ({ ...d, byId: new Map(d.questions.map((q) => [q.id, q])) }));
    // Lỗi mạng (vd. mất kết nối khi đang tải chunk) → cho phép thử lại thay vì giữ promise lỗi.
    p.catch(() => cache.delete(id));
    cache.set(id, p);
  }
  return p;
}
