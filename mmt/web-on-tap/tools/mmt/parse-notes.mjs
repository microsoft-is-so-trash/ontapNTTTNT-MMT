// Chuyển tom-tat-kien-thuc.md và flashcards.md (môn Mạng máy tính) sang JSON cho web.
// Kiểm tra cùng các quy tắc như content/mmt/kiem-tra.py: sai định dạng thì báo lỗi, không ghi file.
import { Marked } from 'marked';

const ANCHOR_RE = /^<a id="([a-z0-9-]+)"><\/a>$/;
export const CARD_RE = /^::: card (.+)\n([\s\S]*?)\n:::$/gm;
export const DECKS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'];
export const CARD_TYPES = ['dinh-nghia', 'so-sanh', 'so-lieu', 'co-che', 'tinh', 'bay', 'bang', 'lenh'];
const KEYS = ['id', 'deck', 'type', 'priority', 'tags'];

const stripFrontMatter = (md) => md.replace(/^---\n[\s\S]*?\n---\n/, '');

/** Liên kết nội bộ "#c1-tre" → route của web "#/mmt/tom-tat/c1-tre". */
function renderer(anchors, errors) {
  const marked = new Marked({ gfm: true });
  return (md) => marked.parse(md)
    .replace(/href="#([^"]+)"/g, (_, id) => {
      if (!anchors.has(id)) errors.push(`tóm tắt: liên kết tới anchor không tồn tại #${id}`);
      return `href="#/mmt/tom-tat/${id}"`;
    })
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>')
    .trim();
}

/**
 * Tóm tắt → { intro, chapters: [{ chapter, intro, sections }], extras }.
 * Mỗi heading ## / ### phải có <a id> ngay phía trên; mỗi ### có dòng *Priority: n · …*.
 */
export function parseSummary(md) {
  const errors = [];
  const lines = stripFrontMatter(md).split('\n');
  const anchors = new Set();
  for (const l of lines) {
    const m = ANCHOR_RE.exec(l.trim());
    if (m) {
      if (anchors.has(m[1])) errors.push(`tóm tắt: anchor trùng ${m[1]}`);
      anchors.add(m[1]);
    }
  }
  const html = renderer(anchors, errors);

  // Tách thành khối: mỗi khối bắt đầu bằng <a id> + heading.
  const blocks = [];
  let pre = [];
  let cur = null;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const a = ANCHOR_RE.exec(l.trim());
    if (a) {
      const h = /^(##|###) (.+)$/.exec(lines[i + 1] ?? '');
      if (!h) { errors.push(`tóm tắt dòng ${i + 1}: anchor ${a[1]} không đứng ngay trên heading`); continue; }
      cur = { id: a[1], level: h[1].length, title: h[2].trim(), body: [] };
      blocks.push(cur);
      i++;
      continue;
    }
    if (/^#{2,3} /.test(l)) errors.push(`tóm tắt dòng ${i + 1}: heading thiếu anchor ngay phía trên: ${l}`);
    (cur ? cur.body : pre).push(l);
  }

  const intro = html(pre.filter((l) => !/^# /.test(l)).join('\n'));
  const chapters = [];
  const extras = [];
  let chapter = null;
  for (const b of blocks) {
    if (b.level === 2) {
      const deck = /^c(\d)$/.exec(b.id);
      if (deck) {
        chapter = { chapter: Number(deck[1]), intro: html(b.body.join('\n')), sections: [] };
        chapters.push(chapter);
      } else {
        chapter = null;
        extras.push({ id: b.id, title: b.title, priority: null, meta: '', html: html(b.body.join('\n')) });
      }
      continue;
    }
    const body = b.body.slice();
    while (body.length && !body[0].trim()) body.shift();
    const meta = /^\*Priority: ([123]) · (.+)\*$/.exec(body[0] ?? '');
    if (!meta) errors.push(`tóm tắt: mục ${b.id} thiếu dòng *Priority: … · …* dưới heading`);
    else body.shift();
    const sec = { id: b.id, title: b.title, priority: meta ? Number(meta[1]) : null, meta: meta ? meta[2] : '', html: html(body.join('\n')) };
    if (chapter) chapter.sections.push(sec);
    else errors.push(`tóm tắt: mục ${b.id} không nằm trong chương nào`);
  }
  for (const d of DECKS) if (!anchors.has(d)) errors.push(`tóm tắt: thiếu chương ${d}`);
  if (errors.length) throw new Error(`Tóm tắt MMT có ${errors.length} lỗi:\n- ${errors.join('\n- ')}`);
  return { anchors, notes: { intro, chapters, extras } };
}

function parseTable(rows) {
  const cells = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim().replace(/\*\*/g, ''));
  const [head, sep, ...body] = rows;
  if (!sep || !/^\|[\s:|-]+\|$/.test(sep.trim())) return null;
  return { head: cells(head), rows: body.map(cells) };
}

/** Flashcard → Flashcard[] của web (id "mmt-fc-c1-001", chapter = số của deck). */
export function parseFlashcards(md, anchors) {
  const errors = [];
  const err = (id, msg) => errors.push(`${id}: ${msg}`);
  const cards = [...md.matchAll(CARD_RE)];
  const opens = (md.match(/^::: card /gm) ?? []).length;
  if (opens !== cards.length) errors.push(`flashcards: ${opens} dòng mở thẻ nhưng chỉ tách được ${cards.length} thẻ`);
  const total = /^tong_so_the: (\d+)$/m.exec(md);
  if (!total || Number(total[1]) !== cards.length) errors.push(`flashcards: tong_so_the khác số thẻ thực tế (${cards.length})`);

  const seen = new Set();
  const next = {};
  const out = [];
  for (const [, head, body] of cards) {
    const pairs = head.split(' ');
    const kv = Object.fromEntries(pairs.filter((p) => p.includes('=')).map((p) => [p.slice(0, p.indexOf('=')), p.slice(p.indexOf('=') + 1)]));
    const id = kv.id ?? '?';
    if (pairs.map((p) => p.split('=')[0]).join() !== KEYS.join()) err(id, `dòng mở phải có đúng thứ tự ${KEYS.join(' ')}`);
    if (!DECKS.includes(kv.deck)) err(id, `deck không hợp lệ: ${kv.deck}`);
    if (!CARD_TYPES.includes(kv.type)) err(id, `type không hợp lệ: ${kv.type}`);
    if (!['1', '2', '3'].includes(kv.priority)) err(id, `priority không hợp lệ: ${kv.priority}`);
    if (seen.has(id)) err(id, 'id trùng');
    seen.add(id);
    const m = /^(c\d)-(\d{3})$/.exec(id);
    if (!m || m[1] !== kv.deck) err(id, 'id phải có dạng <deck>-<3 chữ số>');
    else {
      next[kv.deck] = (next[kv.deck] ?? 0) + 1;
      if (Number(m[2]) !== next[kv.deck]) err(id, `id không tăng liên tục (mong đợi ${kv.deck}-${String(next[kv.deck]).padStart(3, '0')})`);
    }

    const fields = {};
    const order = [];
    let curField = null;
    for (const l of body.split('\n')) {
      const f = /^(Q|A|NOTE|SEE|SRC):(?: (.*))?$/.exec(l);
      if (f) { curField = f[1]; order.push(curField); fields[curField] = f[2] ?? ''; }
      else if (curField === 'A' && kv.type === 'bang' && l.startsWith('|')) fields.A += '\n' + l;
      else err(id, `dòng không thuộc trường nào: "${l}"`);
    }
    const expect = ['Q', 'A', ...(order.includes('NOTE') ? ['NOTE'] : []), 'SEE', 'SRC'];
    if (order.join() !== expect.join()) err(id, `thứ tự trường sai: ${order.join(', ')}`);
    const q = (fields.Q ?? '').trim();
    const a = (fields.A ?? '').trim();
    if (!q) err(id, 'Q rỗng');
    if (!a) err(id, 'A rỗng');
    let table = null;
    if (kv.type === 'bang') {
      table = parseTable(a.split('\n'));
      if (!table) err(id, 'type=bang: A phải là bảng Markdown');
    } else if (a.includes('\n')) err(id, 'A nhiều dòng chỉ được phép với type=bang');
    if (!anchors.has(fields.SEE)) err(id, `SEE trỏ tới anchor không có: ${fields.SEE}`);
    if (!(fields.SRC ?? '').trim()) err(id, 'SRC rỗng');

    out.push({
      id: `mmt-fc-${id}`,
      chapter: Number(kv.deck?.slice(1)),
      front: q,
      back: table ? '' : a,
      plain: (fields.NOTE ?? '').trim(),
      source: null,
      priority: Number(kv.priority),
      kind: kv.type,
      see: fields.SEE,
      src: (fields.SRC ?? '').trim(),
      ...(table ? { table } : {}),
    });
  }
  if (errors.length) throw new Error(`Flashcard MMT có ${errors.length} lỗi:\n- ${errors.join('\n- ')}`);
  return out;
}

/**
 * Cheat sheet → { title, intro, sections: [{ id: "tra-cuu-1", title, short, html }] }.
 * Mỗi mục là một heading "## N. Tên"; id cố định theo số thứ tự để liên kết được (#/mmt/tom-tat/tra-cuu-3).
 */
export function parseCheatSheet(md, anchors) {
  const errors = [];
  const html = renderer(anchors, errors);
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const title = (/^# (.+)$/.exec(lines[0] ?? '') ?? [])[1];
  if (!title) errors.push('cheat sheet: dòng đầu phải là tiêu đề "# …"');
  const sections = [];
  let intro = [];
  let cur = null;
  for (const l of lines.slice(1)) {
    const h = /^## (\d+)\. (.+)$/.exec(l);
    if (h) {
      const n = Number(h[1]);
      if (n !== sections.length + 1) errors.push(`cheat sheet: mục "${l}" không đúng thứ tự (mong đợi ${sections.length + 1})`);
      cur = { id: `tra-cuu-${n}`, title: `${n}. ${h[2].trim()}`, short: h[2].replace(/\s*\([^)]*\)\s*$/, '').trim(), body: [] };
      sections.push(cur);
    } else if (/^#{1,3} /.test(l)) errors.push(`cheat sheet: heading không đúng dạng "## N. Tên": ${l}`);
    else (cur ? cur.body : intro).push(l);
  }
  if (!sections.length) errors.push('cheat sheet: không có mục nào');
  // Đổi sang HTML trước khi báo lỗi: bước này kiểm tra luôn các liên kết tới mục trong tóm tắt.
  const sheet = {
    title,
    intro: html(intro.join('\n')),
    sections: sections.map(({ body, ...s }) => ({ ...s, html: html(body.join('\n')) })),
  };
  if (errors.length) throw new Error(`Cheat sheet MMT có ${errors.length} lỗi:\n- ${errors.join('\n- ')}`);
  return sheet;
}
