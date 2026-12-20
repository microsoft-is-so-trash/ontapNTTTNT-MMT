import type { Answer, Question } from '../lib/types';
import { chosenList, isMulti, isRightOption } from '../lib/answer';

const LETTERS = 'ABCDE';

interface Props {
  question: Question;
  /** Thứ tự hiển thị (index gốc). */
  order: number[];
  /** Đáp án đã lưu (index gốc; mảng với câu nhiều đáp án). */
  chosen: Answer | undefined;
  /** Hiện đúng/sai và giải thích. */
  reveal: boolean;
  /** Câu một đáp án: chọn phương án. Câu nhiều đáp án: bật/tắt phương án. */
  onChoose?: (originalIndex: number) => void;
  /** Câu nhiều đáp án khi luyện tập: các phương án đang chọn tạm, chưa nộp. */
  draft?: number[];
  /** Câu nhiều đáp án khi luyện tập: nút "Kiểm tra". */
  onConfirm?: () => void;
}

/** Đề bài: giữ xuống dòng; đoạn trong ``` hiển thị dạng khối chữ đều (kết quả lệnh, bảng định tuyến…). */
function QuestionText({ text }: { text: string }) {
  const parts = text.split(/^```\n?/m);
  return (
    <div class="qtext">
      {parts.map((p, i) => (i % 2 ? <pre key={i}>{p.replace(/\n$/, '')}</pre> : p.trim() && <p key={i}>{p.trim()}</p>))}
    </div>
  );
}

export function QuestionView({ question, order, chosen, reveal, onChoose, draft, onConfirm }: Props) {
  const locked = !onChoose;
  const multi = isMulti(question);
  const selected = draft ?? chosenList(chosen);
  return (
    <>
      <QuestionText text={question.question} />
      {multi && <p class="multi-hint">Câu nhiều đáp án: chọn <b>tất cả</b> phương án đúng.</p>}
      <ul class="options">
        {order.map((orig, pos) => {
          const isChosen = selected.includes(orig);
          const isRight = isRightOption(question, orig);
          let cls = multi ? 'option multi' : 'option';
          let mark = '';
          if (reveal && isRight) { cls += ' correct'; mark = isChosen ? 'Đúng' : multi ? 'Còn thiếu' : 'Đáp án đúng'; }
          else if (reveal && isChosen) { cls += ' wrong'; mark = 'Bạn chọn'; }
          else if (isChosen) cls += ' chosen';
          return (
            <li key={orig}>
              <button class={cls} disabled={locked} aria-pressed={isChosen} onClick={() => onChoose?.(orig)}>
                <span class="letter" aria-hidden="true">{LETTERS[pos]}</span>
                <span>{question.options[orig]}</span>
                {mark && <span class="mark">{mark}</span>}
              </button>
            </li>
          );
        })}
      </ul>
      {onConfirm && (
        <button class="btn primary" style={{ marginTop: '12px' }} disabled={!selected.length} onClick={onConfirm}>
          Kiểm tra đáp án
        </button>
      )}
      {reveal && <Explanation question={question} />}
    </>
  );
}

function Explanation({ question }: { question: Question }) {
  const notes = [
    question.answer_basis === 'textbook' ? 'Đáp án xác định theo giáo trình.' : null,
    question.answer_basis === 'suggested' ? 'Đề gốc không có đáp án; đáp án và giải thích là gợi ý.' : null,
    question.note,
  ].filter(Boolean);
  const fallback = question.answer_basis === 'suggested'
    ? 'Bộ đề gốc không có đáp án; đáp án trên là đáp án gợi ý, chưa có giải thích.'
    : 'Chưa có giải thích cho câu này. Đáp án lấy theo đáp án của bộ đề gốc.';
  return (
    <div class="explain">
      <p><b>Giải thích:</b> {question.explanation ?? fallback}</p>
      {question.source && (
        <p class="src">Nguồn: Giáo trình, {question.source.section}, trang PDF {question.source.pdf_page}. “{question.source.quote}”</p>
      )}
      {notes.length > 0 && <p class="src">Ghi chú: {notes.join(' ')}</p>}
    </div>
  );
}
