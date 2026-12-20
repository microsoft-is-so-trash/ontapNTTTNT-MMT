import { useEffect, useState } from 'preact/hooks';
import type { Chapter, NoteSection, Notes, SubjectId } from '../lib/types';
import { href } from '../router';
import { unitOf } from '../data';
import { CheatSheetView } from '../components/CheatSheetView';

const EXTRA = 0; // tab "Công thức và bẫy"
const CHEAT = -1; // tab "Tra cứu nhanh" (cheat sheet)

/** Tab chứa mục `section` (id chương "c3", id mục "c3-http" hoặc mục chung "bay"). */
function tabOf(notes: Notes, section?: string): number {
  if (!section) return 1;
  if (section === 'tra-cuu' || notes.cheatsheet?.sections.some((s) => s.id === section)) return CHEAT;
  if (notes.extras.some((e) => e.id === section)) return EXTRA;
  const deck = /^c(\d)$/.exec(section);
  if (deck) return Number(deck[1]);
  return notes.chapters.find((c) => c.sections.some((s) => s.id === section))?.chapter ?? 1;
}

function Section({ sec }: { sec: NoteSection }) {
  return (
    <article class="card summary-sec note-sec" id={`muc-${sec.id}`}>
      <h3>{sec.title}</h3>
      {sec.priority && (
        <p class="note-meta">
          <span class={`tag prio prio-${sec.priority}`}>Ưu tiên {sec.priority}</span> {sec.meta}
        </p>
      )}
      {/* HTML sinh lúc build từ content/mmt/tom-tat-kien-thuc.md của dự án (tools/mmt/parse-notes.mjs). */}
      <div class="md" dangerouslySetInnerHTML={{ __html: sec.html }} />
    </article>
  );
}

/** Tóm tắt môn MMT: bài viết theo phần, có độ ưu tiên và liên kết chéo giữa các mục. */
export function NotesView({ subject, notes, chapters, section }: { subject: SubjectId; notes: Notes; chapters: Chapter[]; section?: string }) {
  const [tab, setTab] = useState(() => tabOf(notes, section));
  const [onlyTop, setOnlyTop] = useState(false);

  useEffect(() => {
    if (!section || /^c\d$/.test(section) || section === 'tra-cuu') return;
    document.getElementById(`muc-${section}`)?.scrollIntoView({ block: 'start' });
  }, [section]);

  const unit = unitOf(subject);
  const ch = notes.chapters.find((c) => c.chapter === tab);
  const cheat = tab === CHEAT && notes.cheatsheet;
  const sections = cheat ? [] : tab === EXTRA ? notes.extras : (ch?.sections ?? []).filter((s) => !onlyTop || s.priority === 3);
  const title = cheat ? 'Tra cứu nhanh' : tab === EXTRA ? 'Công thức và bẫy thi' : `${unit} ${tab}: ${chapters.find((c) => c.number === tab)?.title ?? ''}`;

  return (
    <section>
      <h1>Tóm tắt kiến thức</h1>
      <div class="lead md" dangerouslySetInnerHTML={{ __html: notes.intro }} />
      <div class="row" style={{ justifyContent: 'space-between', marginBottom: '16px' }}>
        <div class="chips" role="group" aria-label={`Chọn ${unit.toLowerCase()}`}>
          {notes.chapters.map((c) => (
            <button key={c.chapter} class="chip" aria-pressed={tab === c.chapter} onClick={() => setTab(c.chapter)}>{unit} {c.chapter}</button>
          ))}
          {notes.extras.length > 0 && (
            <button class="chip" aria-pressed={tab === EXTRA} onClick={() => setTab(EXTRA)}>Công thức · Bẫy</button>
          )}
          {notes.cheatsheet && (
            <button class="chip" aria-pressed={tab === CHEAT} onClick={() => setTab(CHEAT)}>Tra cứu nhanh</button>
          )}
        </div>
        {tab > 0 && (
          <label class="switch"><input type="checkbox" checked={onlyTop} onChange={() => setOnlyTop(!onlyTop)} /> Chỉ mục ưu tiên 3</label>
        )}
      </div>
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      {cheat && <CheatSheetView sheet={cheat} initial={section && section !== 'tra-cuu' && tabOf(notes, section) === CHEAT ? section : null} />}
      {ch?.intro && tab > 0 && <div class="md" dangerouslySetInnerHTML={{ __html: ch.intro }} />}
      {tab > 0 && sections.length > 1 && (
        <nav class="card toc" aria-label="Các mục trong phần này">
          <ol>
            {sections.map((s) => (
              <li key={s.id}><a href={href(`${subject}/tom-tat/${s.id}`)}>{s.title}</a>{s.priority === 3 ? ' ★' : ''}</li>
            ))}
          </ol>
        </nav>
      )}
      {sections.map((s) => <Section key={s.id} sec={s} />)}
      <div class="row" style={{ marginTop: '20px' }}>
        <a class="btn primary" href={href(`${subject}/flashcard`)}>Ôn bằng flashcard</a>
        <a class="btn" href={href(`${subject}/luyen-tap`)}>Luyện câu hỏi</a>
      </div>
    </section>
  );
}
