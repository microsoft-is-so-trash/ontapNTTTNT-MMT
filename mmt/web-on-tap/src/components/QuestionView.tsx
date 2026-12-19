import type { Question } from '../lib/types';

const LETTERS = 'ABCDE';

interface Props {
  question: Question;
  /** Thứ tự hiển thị (index gốc). */
  order: number[];
  /** Index gốc đã chọn. */
  chosen: number | undefined;
  /** Hiện đúng/sai và giải thích. */
  reveal: boolean;
  onChoose?: (originalIndex: number) => void;
}

export function QuestionView({ question, order, chosen, reveal, onChoose }: Props) {
  const locked = !onChoose;
  return (
    <>
      <p class="qtext">{question.question}</p>
      <ul class="options">
        {order.map((orig, pos) => {
          const isChosen = chosen === orig;
          const isRight = orig === question.answer;
          let cls = 'option';
          let mark = '';
          if (reveal && isRight) { cls += ' correct'; mark = isChosen ? 'Đúng' : 'Đáp án đúng'; }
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
      {reveal && <Explanation question={question} />}
    </>
  );
}

function Explanation({ question }: { question: Question }) {
  const notes = [
    question.answer_basis === 'textbook' ? 'Đáp án xác định theo giáo trình.' : null,
    question.note,
  ].filter(Boolean);
  return (
    <div class="explain">
      <p><b>Giải thích:</b> {question.explanation ?? 'Chưa có giải thích cho câu này. Đáp án lấy theo đáp án của bộ đề gốc.'}</p>
      {question.source && (
        <p class="src">Nguồn: Giáo trình, {question.source.section}, trang PDF {question.source.pdf_page}. “{question.source.quote}”</p>
      )}
      {notes.length > 0 && <p class="src">Ghi chú: {notes.join(' ')}</p>}
    </div>
  );
}
