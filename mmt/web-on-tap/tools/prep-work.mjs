// Chuẩn bị đầu vào cho bước soạn nội dung (agent hoặc người):
//   tools/.raw/work/gt-c{1,2,3}.md       giáo trình tách theo chương (giữ mốc <!-- Trang N -->)
//   tools/.raw/work/sodo.txt             sơ đồ tư duy (văn bản)
//   tools/.raw/work/nokey-c{n}.json      câu chưa có đáp án / đáp án mâu thuẫn, theo chương
//   tools/.raw/work/explain-c{n}-p{k}.json  câu trong kho cần giải thích, chia lô
// Kết quả soạn ghi vào content/triet/work/** (xem BRIEF.md), rồi chạy tools/merge-work.mjs.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHAPTER_LINES } from './lib/chapter.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const RAW = join(ROOT, 'tools', '.raw');
const WORK = join(RAW, 'work');
const CONTENT = join(ROOT, 'content', 'triet');
mkdirSync(WORK, { recursive: true });
for (const d of ['generated', 'resolved', 'explained', 'summaries']) mkdirSync(join(CONTENT, 'work', d), { recursive: true });

const MAX_BATCH = 180; // chia đều, mỗi lô ≤ 180 câu
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const write = (name, data) => writeFileSync(join(WORK, name), JSON.stringify(data, null, 1));

// 1. Giáo trình theo chương. Thêm mốc trang đang mở ở đầu mỗi file để agent biết trang của đoạn đầu.
const gt = readFileSync(join(RAW, 'giaotrinh.md'), 'utf8').normalize('NFC').split('\n');
for (const c of [1, 2, 3]) {
  const start = CHAPTER_LINES[c - 1];
  const before = gt.slice(0, start).join('\n').match(/<!-- Trang (\d+) -->/g) ?? [];
  const head = before.length ? `${before[before.length - 1]}\n` : '';
  writeFileSync(join(WORK, `gt-c${c}.md`), head + gt.slice(start, CHAPTER_LINES[c]).join('\n'));
}
copyFileSync(join(RAW, 'So_do_tu_duy_mon_triet_hoc.txt'), join(WORK, 'sodo.txt'));

// 2. Câu chưa có đáp án + câu mâu thuẫn đáp án
const noKey = read(join(CONTENT, 'review', 'no_key.json'));
const conflicts = read(join(CONTENT, 'review', 'answer_conflict.json'));
for (const c of [1, 2, 3]) {
  const items = [
    ...noKey.filter((q) => q.chapter === c).map((q) => ({ key: q.origin[0], question: q.question, options: q.options })),
    ...conflicts.filter((q) => q.chapter === c).map((q) => ({ key: q.origin[0], question: q.question, options: q.options, note: `Các nguồn cho đáp án khác nhau: ${q.conflicts.join('; ')}` })),
  ];
  write(`nokey-c${c}.json`, items);
  console.log(`nokey-c${c}.json: ${items.length} câu`);
}

// 3. Câu trong kho cần giải thích
for (const c of [1, 2, 3]) {
  const qs = read(join(CONTENT, `questions.c${c}.json`)).map((q) => ({ id: q.id, question: q.question, options: q.options, answer: q.answer }));
  const parts = Math.ceil(qs.length / MAX_BATCH);
  const size = Math.ceil(qs.length / parts);
  for (let k = 0; k < parts; k++) {
    const part = qs.slice(k * size, (k + 1) * size);
    write(`explain-c${c}-p${k + 1}.json`, part);
    console.log(`explain-c${c}-p${k + 1}.json: ${part.length} câu`);
  }
}
