export type SubjectId = 'triet' | 'mmt';

export interface Source {
  section: string;
  pdf_page: number;
  quote: string;
}

export interface Question {
  id: string;
  subject: SubjectId;
  chapter: number;
  question: string;
  options: string[];
  /** Index (0-based) của phương án đúng; mảng khi câu có nhiều đáp án đúng (phải chọn đủ). */
  answer: number | number[];
  explanation: string | null;
  source: Source | null;
  origin: string[];
  /**
   * "key": đáp án lấy từ file nguồn; "textbook": tự xác định từ giáo trình; "generated": câu mới soạn;
   * "suggested": bộ đề gốc không có đáp án, đáp án là gợi ý.
   */
  answer_basis: 'key' | 'textbook' | 'generated' | 'suggested';
  note: string | null;
  /** Phương án nhắc tới phương án khác ("Cả A và B") → không xáo thứ tự. */
  keep_order?: boolean;
}

export interface Chapter {
  number: number;
  title: string;
}

export interface Subject {
  id: SubjectId;
  code: string;
  name: string;
  ready: boolean;
  /** Tên đơn vị chia nhỏ môn: "Chương" (mặc định) hoặc "Phần". */
  unit?: string;
}

export interface FixedExam {
  id: number;
  seed: number;
  questionIds: string[];
}

export type Answer = number | number[];

export type AttemptMode = 'practice' | 'exam';

export interface Attempt {
  id: string;
  subject: SubjectId;
  title: string;
  mode: AttemptMode;
  questionIds: string[];
  /** Thứ tự phương án hiển thị cho từng câu (index gốc), khi có xáo đáp án. */
  optionOrder: Record<string, number[]>;
  /** Index phương án GỐC người dùng chọn (mảng với câu nhiều đáp án). */
  answers: Record<string, Answer>;
  flagged: string[];
  current: number;
  startedAt: number;
  /** Thi thử có hiện đáp án ngay khi chọn (chấm từng câu như luyện tập, vẫn tính giờ và nộp bài). */
  instant?: boolean;
  /** Thời lượng thi (giây); null với luyện tập. */
  durationSec: number | null;
  submittedAt: number | null;
  /** Nguồn tạo bài, để "Làm lại". */
  origin: { kind: 'chapter'; chapter: number } | { kind: 'fixed'; examId: number } | { kind: 'random' } | { kind: 'retry'; fromAttempt: string };
}

export interface Score {
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  /** Thang 10, làm tròn 1 chữ số. */
  score: number;
}

export interface SummaryPoint {
  text: string;
  /** Giải thích dễ hiểu */
  plain: string;
  source: Source | null;
}

export interface SummaryChapter {
  chapter: number;
  sections: { id: string; title: string; points: SummaryPoint[] }[];
}

export interface Flashcard {
  id: string;
  chapter: number;
  front: string;
  back: string;
  plain: string;
  source: Source | null;
  /** Các trường dưới chỉ có ở môn MMT (từ content/mmt/flashcards.md). 3 = chắc chắn ra thi. */
  priority?: 1 | 2 | 3;
  /** Loại thẻ: dinh-nghia, so-sanh, so-lieu, co-che, tinh, bay, bang, lenh */
  kind?: string;
  /** id mục lý thuyết trong tóm tắt */
  see?: string;
  /** Nguồn dạng chữ, vd. "chuong 1 tr. 3–5 · Kurose §1.1.3" */
  src?: string;
  /** Mặt sau dạng bảng (kind = bang) */
  table?: { head: string[]; rows: string[][] };
}

/** Tóm tắt dạng bài viết (môn MMT): HTML sinh lúc build từ Markdown của chính dự án. */
export interface NoteSection {
  id: string;
  title: string;
  priority: 1 | 2 | 3 | null;
  meta: string;
  html: string;
}

export interface Notes {
  intro: string;
  chapters: { chapter: number; intro: string; sections: NoteSection[] }[];
  extras: NoteSection[];
  /** Cheat sheet tra cứu nhanh (content/mmt/cheat-sheet.md) */
  cheatsheet?: CheatSheet;
}

export interface CheatSheet {
  title: string;
  intro: string;
  /** id "tra-cuu-1" … ; short = tên ngắn cho nút chọn */
  sections: { id: string; title: string; short: string; html: string }[];
}
