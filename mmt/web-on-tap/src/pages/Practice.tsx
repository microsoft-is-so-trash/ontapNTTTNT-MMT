import { useState } from 'preact/hooks';
import type { Question, SubjectId } from '../lib/types';
import { shuffle } from '../lib/exam-builder';
import { navigate } from '../router';
import { createAttempt } from '../store';
import { Loading, useSubjectData } from '../app';
import { unitOf } from '../data';

const SIZES = [20, 40, 60, 0]; // 0 = tất cả

/** Số phương án mỗi câu + các câu giữ nguyên thứ tự phương án, để tạo bài làm. */
export function optionMeta(qs: Question[]): { optionCounts: Record<string, number>; keepOrder: string[] } {
  return {
    optionCounts: Object.fromEntries(qs.map((q) => [q.id, q.options.length])),
    keepOrder: qs.filter((q) => q.keep_order).map((q) => q.id),
  };
}

export function PracticePage({ subject }: { subject: SubjectId }) {
  const { data, error, retry } = useSubjectData(subject);
  const [chapter, setChapter] = useState(1);
  const [size, setSize] = useState(40);
  const [mix, setMix] = useState(true);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  if (!data) return <Loading error={error} retry={retry} />;

  const unit = unitOf(subject);
  const pool = data.questions.filter((q) => q.chapter === chapter);
  const start = () => {
    const ordered = mix ? shuffle(pool) : pool;
    const picked = size ? ordered.slice(0, size) : ordered;
    const ch = data.chapters.find((c) => c.number === chapter);
    const id = createAttempt({
      subject, mode: 'practice', title: `${unit} ${chapter}: ${ch?.title ?? ''}`,
      questionIds: picked.map((q) => q.id), ...optionMeta(picked), shuffleOptions,
      durationSec: null, origin: { kind: 'chapter', chapter },
    });
    navigate(`lam-bai/${id}`);
  };

  return (
    <section>
      <h1>Luyện theo {unit.toLowerCase()}</h1>
      <p class="lead">Chọn đáp án là thấy ngay đúng hay sai. Câu đã trả lời không đổi được.</p>
      <div class="card" style={{ maxWidth: '640px' }}>
        <div class="field">
          <span class="legend" id="ch-label">{unit}</span>
          <div class="chips" role="group" aria-labelledby="ch-label">
            {data.chapters.map((c) => (
              <button key={c.number} class="chip" aria-pressed={chapter === c.number} onClick={() => setChapter(c.number)}>
                {unit} {c.number} · {data.questions.filter((q) => q.chapter === c.number).length} câu
              </button>
            ))}
          </div>
          <span class="meta">{data.chapters.find((c) => c.number === chapter)?.title}</span>
        </div>
        <div class="field">
          <span class="legend" id="size-label">Số câu</span>
          <div class="chips" role="group" aria-labelledby="size-label">
            {SIZES.map((n) => (
              <button key={n} class="chip" aria-pressed={size === n} onClick={() => setSize(n)}>
                {n ? n : `Tất cả (${pool.length})`}
              </button>
            ))}
          </div>
        </div>
        <div class="field">
          <label class="switch"><input type="checkbox" checked={mix} onChange={() => setMix(!mix)} /> Trộn thứ tự câu</label>
          <label class="switch"><input type="checkbox" checked={shuffleOptions} onChange={() => setShuffleOptions(!shuffleOptions)} /> Xáo đáp án</label>
        </div>
        <button class="btn primary" onClick={start}>Bắt đầu</button>
      </div>
    </section>
  );
}
