import { useEffect, useMemo, useState } from 'preact/hooks';
import type { SubjectId } from '../lib/types';
import { shuffle } from '../lib/exam-builder';
import { getState, toggleKnown, useStore } from '../store';
import { Loading, useSubjectData } from '../app';
import { SourceLine } from './Summary';
import { unitOf } from '../data';

export function FlashcardsPage({ subject }: { subject: SubjectId }) {
  const { state } = useStore();
  const { data, error, retry } = useSubjectData(subject);
  const [chapter, setChapter] = useState(0); // 0 = tất cả
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const [seed, setSeed] = useState(0); // 0 = thứ tự gốc
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Danh sách thẻ cố định trong một lượt ôn: không tự rút thẻ khi vừa bấm "Đã thuộc".
  const deck = useMemo(() => {
    if (!data) return [];
    const known = new Set(getState().knownCards);
    const list = data.flashcards.filter((c) => (!chapter || c.chapter === chapter) && (!onlyUnknown || !known.has(c.id)));
    return seed ? shuffle(list) : list;
  }, [data, chapter, onlyUnknown, seed]);

  useEffect(() => { setPos(0); setFlipped(false); }, [deck]);

  const card = deck[Math.min(pos, deck.length - 1)];
  const go = (d: number) => { setPos((p) => Math.max(0, Math.min(deck.length - 1, p + d))); setFlipped(false); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === ' ') { e.preventDefault(); setFlipped((f) => !f); }
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deck.length]);

  if (!data) return <Loading error={error} retry={retry} />;
  const knownCount = data.flashcards.filter((c) => state.knownCards.includes(c.id)).length;
  const isKnown = card ? state.knownCards.includes(card.id) : false;

  return (
    <section>
      <h1>Flashcard</h1>
      <p class="lead">Đã thuộc {knownCount}/{data.flashcards.length} thẻ. Bấm vào thẻ hoặc phím <kbd>Space</kbd> để lật.</p>
      <div class="row" style={{ marginBottom: '16px' }}>
        <div class="chips" role="group" aria-label="Chọn chương">
          {[0, ...data.chapters.map((c) => c.number)].map((n) => (
            <button key={n} class="chip" aria-pressed={chapter === n} onClick={() => setChapter(n)}>{n ? `${unitOf(subject)} ${n}` : 'Tất cả'}</button>
          ))}
        </div>
        <label class="switch"><input type="checkbox" checked={onlyUnknown} onChange={() => setOnlyUnknown(!onlyUnknown)} /> Chỉ thẻ chưa thuộc</label>
        <button class="btn" onClick={() => setSeed((s) => s + 1)}>Trộn thẻ</button>
      </div>

      {!data.flashcards.length && <p class="notice">Flashcard đang được soạn.</p>}
      {data.flashcards.length > 0 && !card && <p class="notice">Không còn thẻ nào trong mục này. Bỏ chọn "Chỉ thẻ chưa thuộc" để ôn lại tất cả.</p>}
      {card && (
        <>
          <button class={`flashcard${flipped ? ' flipped' : ''}`} onClick={() => setFlipped(!flipped)} aria-label={flipped ? 'Mặt sau, bấm để lật lại' : 'Mặt trước, bấm để lật'}>
            <span class="fc-meta">{unitOf(subject)} {card.chapter} · Thẻ {pos + 1}/{deck.length}{isKnown ? ' · Đã thuộc' : ''}</span>
            {!flipped ? (
              <span class="fc-front">{card.front}</span>
            ) : (
              <span class="fc-back">
                <b>{card.back}</b>
                {card.plain && <span class="fc-plain">{card.plain}</span>}
              </span>
            )}
            <span class="fc-hint">{flipped ? 'Mặt sau' : 'Bấm để xem đáp án'}</span>
          </button>
          {flipped && <div class="fc-source"><SourceLine source={card.source} /></div>}
          <div class="qnav">
            <button class="btn" disabled={pos === 0} onClick={() => go(-1)}>← Thẻ trước</button>
            <button class={`btn${isKnown ? '' : ' primary'}`} onClick={() => toggleKnown(card.id)} aria-pressed={isKnown}>
              {isKnown ? 'Bỏ đánh dấu đã thuộc' : 'Đã thuộc'}
            </button>
            <button class="btn" disabled={pos >= deck.length - 1} onClick={() => go(1)}>Thẻ sau →</button>
          </div>
        </>
      )}
    </section>
  );
}
