import { useState } from 'preact/hooks';
import type { CheatSheet } from '../lib/types';

/**
 * Cheat sheet tra cứu nhanh. `initial`: id mục mở sẵn; null = hiện tất cả.
 * HTML sinh lúc build từ content/mmt/cheat-sheet.md của dự án (tools/mmt/parse-notes.mjs).
 */
export function CheatSheetView({ sheet, initial = null, showIntro = true }: { sheet: CheatSheet; initial?: string | null; showIntro?: boolean }) {
  const [pick, setPick] = useState<string | null>(initial);
  const shown = pick ? sheet.sections.filter((s) => s.id === pick) : sheet.sections;
  return (
    <div class="cheatsheet">
      {showIntro && <div class="md cs-intro" dangerouslySetInnerHTML={{ __html: sheet.intro }} />}
      <div class="chips" role="group" aria-label="Chọn mục tra cứu">
        <button class="chip" aria-pressed={pick === null} onClick={() => setPick(null)}>Tất cả</button>
        {sheet.sections.map((s, i) => (
          <button key={s.id} class="chip" aria-pressed={pick === s.id} onClick={() => setPick(s.id)}>{i + 1}. {s.short}</button>
        ))}
      </div>
      {shown.map((s) => (
        <article key={s.id} class="card summary-sec note-sec" id={`muc-${s.id}`}>
          <h3>{s.title}</h3>
          <div class="md" dangerouslySetInnerHTML={{ __html: s.html }} />
        </article>
      ))}
    </div>
  );
}
