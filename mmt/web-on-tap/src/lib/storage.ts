import type { Attempt } from './types';

/**
 * Lưu trạng thái trong localStorage. Mọi dữ liệu có version; dữ liệu hỏng hoặc khác version
 * bị bỏ qua và khởi tạo lại, để không bao giờ làm trang trắng.
 */
export const STORAGE_VERSION = 1;
const KEY = 'ontap:v1';

export interface StoredState {
  version: number;
  attempts: Record<string, Attempt>;
  /** id flashcard đã thuộc */
  knownCards: string[];
}

const empty = (): StoredState => ({ version: STORAGE_VERSION, attempts: {}, knownCards: [] });

function isAttempt(a: unknown): a is Attempt {
  if (!a || typeof a !== 'object') return false;
  const x = a as Partial<Attempt>;
  return typeof x.id === 'string' && Array.isArray(x.questionIds) && typeof x.answers === 'object' && x.answers !== null
    && (x.mode === 'practice' || x.mode === 'exam') && typeof x.startedAt === 'number';
}

/** Đọc và làm sạch dữ liệu; bỏ từng attempt hỏng thay vì bỏ cả kho. */
export function parseState(raw: string | null): StoredState {
  if (!raw) return empty();
  try {
    const data = JSON.parse(raw) as Partial<StoredState>;
    if (!data || data.version !== STORAGE_VERSION) return empty();
    const attempts: Record<string, Attempt> = {};
    for (const [id, a] of Object.entries(data.attempts ?? {})) if (isAttempt(a)) attempts[id] = a;
    const knownCards = Array.isArray(data.knownCards) ? data.knownCards.filter((x) => typeof x === 'string') : [];
    return { version: STORAGE_VERSION, attempts, knownCards };
  } catch {
    return empty();
  }
}

// Truy cập window.localStorage có thể ném lỗi (trình duyệt chặn lưu trữ, môi trường không có DOM),
// nên chỉ lấy nó bên trong try.
export function loadState(storage?: Pick<Storage, 'getItem'>): StoredState {
  try {
    return parseState((storage ?? localStorage).getItem(KEY));
  } catch {
    return empty();
  }
}

/** Trả về false nếu không ghi được (hết dung lượng, chế độ riêng tư) để UI báo cho người dùng. */
export function saveState(state: StoredState, storage?: Pick<Storage, 'setItem'>): boolean {
  try {
    (storage ?? localStorage).setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export const STORAGE_KEY = KEY;
