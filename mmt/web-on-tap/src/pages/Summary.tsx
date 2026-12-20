import { useState } from 'preact/hooks';
import type { Source, SubjectId } from '../lib/types';
import { href } from '../router';
import { Loading, useSubjectData } from '../app';
import { unitOf } from '../data';
import { NotesView } from './Notes';

export function SourceLine({ source }: { source: Source | null }) {
  if (!source) return null;
  return (
    <p class="src">
      Giáo trình{source.section ? `, ${source.section}` : ''}, trang PDF {source.pdf_page}: “{source.quote}”
    </p>
  );
}

export function SummaryPage({ subject, section }: { subject: SubjectId; section?: string }) {
  const { data, error, retry } = useSubjectData(subject);
  const [chapter, setChapter] = useState(1);
  const [openAll, setOpenAll] = useState(false);
  if (!data) return <Loading error={error} retry={retry} />;
  if (data.notes) return <NotesView subject={subject} notes={data.notes} chapters={data.chapters} section={section} />;
  const summary = data.summaries.find((s) => s.chapter === chapter);
  const title = data.chapters.find((c) => c.number === chapter)?.title;

  return (
    <section>
      <h1>Tóm tắt kiến thức</h1>
      <p class="lead">Ý chính theo sơ đồ tư duy, kèm giải thích dễ hiểu và trích dẫn giáo trình.</p>
      <div class="row" style={{ justifyContent: 'space-between', marginBottom: '16px' }}>
        <div class="chips" role="group" aria-label="Chọn chương">
          {data.chapters.map((c) => (
            <button key={c.number} class="chip" aria-pressed={chapter === c.number} onClick={() => setChapter(c.number)}>{unitOf(subject)} {c.number}</button>
          ))}
        </div>
        <label class="switch"><input type="checkbox" checked={openAll} onChange={() => setOpenAll(!openAll)} /> Mở hết giải thích</label>
      </div>
      <h2 style={{ marginTop: 0 }}>{unitOf(subject)} {chapter}: {title}</h2>
      {!summary?.sections.length && <p class="notice">Phần tóm tắt này đang được soạn.</p>}
      {summary?.sections.map((sec) => (
        <div class="card summary-sec" key={sec.id}>
          <h3>{sec.title}</h3>
          <ul class="points">
            {sec.points.map((p, i) => (
              <li key={i}>
                <p class="point">{p.text}</p>
                {(p.plain || p.source) && (
                  <details open={openAll} key={`${i}-${openAll}`}>
                    <summary>Giải thích dễ hiểu</summary>
                    {p.plain && <p>{p.plain}</p>}
                    <SourceLine source={p.source} />
                  </details>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div class="row" style={{ marginTop: '20px' }}>
        <a class="btn primary" href={href(`${subject}/flashcard`)}>Ôn bằng flashcard</a>
        <a class="btn" href={href(`${subject}/luyen-tap`)}>Luyện câu hỏi chương này</a>
      </div>
    </section>
  );
}
