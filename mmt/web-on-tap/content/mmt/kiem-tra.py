#!/usr/bin/env python3
r"""Kiểm tra định dạng flashcards.md và tom-tat-kien-thuc.md cho web học Mạng máy tính.

Regex web dùng để tách thẻ (JavaScript):
    /^::: card (.+)\n([\s\S]*?)\n:::$/gm
Tương đương Python:
    re.compile(r'^::: card (.+)\n([\s\S]*?)\n:::$', re.M)

Chạy: python3 kiem-tra.py   (đặt cùng thư mục với hai file .md)
"""
import re, sys, pathlib, collections

CARD_RE = re.compile(r'^::: card (.+)\n([\s\S]*?)\n:::$', re.M)
ANCHOR_RE = re.compile(r'<a id="([a-z0-9-]+)"></a>')
DECKS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8']
TYPES = ['dinh-nghia', 'so-sanh', 'so-lieu', 'co-che', 'tinh', 'bay', 'bang', 'lenh']
KEYS = ['id', 'deck', 'type', 'priority', 'tags']
MAX_Q, MAX_A = 30, 45   # số từ; giới hạn A không áp cho type=bang (A là bảng)

here = pathlib.Path(__file__).resolve().parent
fc = (here / 'flashcards.md').read_text(encoding='utf-8')
tt = (here / 'tom-tat-kien-thuc.md').read_text(encoding='utf-8')
errors = []
def err(where, msg): errors.append(f'{where}: {msg}')
def words(s): return len(s.split())

# ---------- tom-tat-kien-thuc.md ----------
if not tt.startswith('---\ntitle: '): err('tom-tat', 'thiếu front matter')
anchors = ANCHOR_RE.findall(tt)
dup = [a for a, n in collections.Counter(anchors).items() if n > 1]
if dup: err('tom-tat', f'anchor trùng: {dup}')
anchors = set(anchors)
tt_lines = tt.split('\n')
for i, line in enumerate(tt_lines):
    if line.startswith('## ') or line.startswith('### '):
        prev = tt_lines[i - 1] if i else ''
        if not ANCHOR_RE.fullmatch(prev.strip()):
            err(f'tom-tat dòng {i+1}', f'heading thiếu anchor ngay phía trên: {line}')
    if line.startswith('### '):
        nxt = tt_lines[i + 1] if i + 1 < len(tt_lines) else ''
        if not re.fullmatch(r'\*Priority: [123] · .+\*', nxt):
            err(f'tom-tat dòng {i+2}', 'thiếu dòng meta *Priority: … · …* dưới heading cấp 3')
for d in DECKS:
    if d not in anchors: err('tom-tat', f'thiếu chương {d}')
for a in ('cong-thuc', 'bay'):
    if a not in anchors: err('tom-tat', f'thiếu mục {a}')
for link in re.findall(r'\]\(#([^)]+)\)', tt):
    if link not in anchors: err('tom-tat', f'liên kết tới anchor không tồn tại: #{link}')

# ---------- flashcards.md ----------
m = re.match(r'---\n([\s\S]*?)\n---\n', fc)
if not m: err('flashcards', 'thiếu front matter')
cards = CARD_RE.findall(fc)
opens = len(re.findall(r'^::: card ', fc, re.M))
if opens != len(cards): err('flashcards', f'{opens} dòng mở thẻ nhưng regex chỉ tách được {len(cards)} thẻ')
if m:
    tm = re.search(r'tong_so_the: (\d+)', m.group(1))
    if not tm or int(tm.group(1)) != len(cards):
        err('flashcards', f'tong_so_the trong front matter khác số thẻ thực tế ({len(cards)})')

seen_ids, next_num = set(), collections.Counter()
stats = collections.Counter()
for head, body in cards:
    pairs = head.split(' ')
    kv = dict(p.split('=', 1) for p in pairs if '=' in p)
    cid = kv.get('id', '?')
    if [p.split('=', 1)[0] for p in pairs] != KEYS:
        err(cid, f'dòng mở phải có đúng thứ tự {KEYS}: "{head}"')
    deck, typ, pri = kv.get('deck'), kv.get('type'), kv.get('priority')
    if deck not in DECKS: err(cid, f'deck không hợp lệ: {deck}')
    if typ not in TYPES: err(cid, f'type không hợp lệ: {typ}')
    if pri not in ('1', '2', '3'): err(cid, f'priority không hợp lệ: {pri}')
    if not re.fullmatch(r'[a-z0-9.,-]+', kv.get('tags', '')): err(cid, 'tags phải là chữ thường không dấu, cách nhau dấu phẩy')
    if cid in seen_ids: err(cid, 'id trùng')
    seen_ids.add(cid)
    mm = re.fullmatch(r'(c\d)-(\d{3})', cid)
    if not mm or mm.group(1) != deck: err(cid, 'id phải có dạng <deck>-<3 chữ số>')
    else:
        next_num[deck] += 1
        if int(mm.group(2)) != next_num[deck]: err(cid, f'id không tăng liên tục (mong đợi {deck}-{next_num[deck]:03d})')
    lines = body.split('\n')
    if any(not l.strip() for l in lines): err(cid, 'có dòng trống bên trong khối')
    tags_seq = []
    fields = {}
    cur = None
    for l in lines:
        t = re.match(r'(Q|A|NOTE|SEE|SRC):(?: (.*))?$', l)
        if t:
            cur = t.group(1); tags_seq.append(cur); fields[cur] = (t.group(2) or '')
        elif cur == 'A' and typ == 'bang' and l.startswith('|'):
            fields['A'] += '\n' + l
        else:
            err(cid, f'dòng không thuộc trường nào: "{l}"')
    expect = ['Q', 'A'] + (['NOTE'] if 'NOTE' in tags_seq else []) + ['SEE', 'SRC']
    if tags_seq != expect: err(cid, f'thứ tự trường sai: {tags_seq}')
    q, a = fields.get('Q', ''), fields.get('A', '')
    if not q.strip(): err(cid, 'Q rỗng')
    if not a.strip(): err(cid, 'A rỗng')
    if words(q) > MAX_Q: err(cid, f'Q dài {words(q)} từ (> {MAX_Q})')
    if typ == 'bang':
        if not a.startswith('\n|'): err(cid, 'type=bang: A phải là bảng Markdown bắt đầu ở dòng sau "A:"')
    else:
        if '\n' in a: err(cid, 'A nhiều dòng chỉ được phép với type=bang')
        if words(a) > MAX_A: err(cid, f'A dài {words(a)} từ (> {MAX_A})')
    if a.strip().lower().startswith('đáp án là'): err(cid, 'A không được mở đầu bằng "Đáp án là"')
    if fields.get('SEE') not in anchors: err(cid, f'SEE trỏ tới anchor không có: {fields.get("SEE")}')
    if not fields.get('SRC', '').strip(): err(cid, 'SRC rỗng')
    if re.search(r'\\[a-z]+\{|\$[^$]+\$', body): err(cid, 'có cú pháp LaTeX')
    stats[(deck, pri)] += 1

# ---------- báo cáo ----------
print(f'Số thẻ tách được bằng regex: {len(cards)}')
print(f'Số anchor trong tóm tắt: {len(anchors)}\n')
print('deck | p3 | p2 | p1 | tổng')
for d in DECKS:
    row = [stats[(d, p)] for p in '321']
    print(f'{d}   | {row[0]:>2} | {row[1]:>2} | {row[2]:>2} | {sum(row)}')
tot = [sum(stats[(d, p)] for d in DECKS) for p in '321']
print(f'tổng | {tot[0]} | {tot[1]} | {tot[2]} | {sum(tot)}\n')
print(f'Số lỗi: {len(errors)}')
for e in errors: print('  -', e)
sys.exit(1 if errors else 0)
