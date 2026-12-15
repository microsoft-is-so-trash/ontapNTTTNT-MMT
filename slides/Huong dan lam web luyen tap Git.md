# Hướng dẫn làm web luyện tập Git/GitHub (theo cách thiết kế bài giảng của GitMastery)

> Mục đích: một web tự học và ôn tập Git/GitHub bằng mô phỏng. **Không cần giống giao diện GitMastery**. Tài liệu này chỉ lấy hai thứ:
> 1. **Cách thiết kế bài giảng**: chặng → level → mục tiêu → chấm theo trạng thái.
> 2. **Cách minh hoạ** working tree, staging area, repository và đồ thị commit thay đổi theo từng lệnh.
>
> GitMastery (gitmastery.me) có mã nguồn công khai nhưng dùng giấy phép "Restricted Use License", nên chỉ học ý tưởng, **không chép mã**.

---

## 1. Triết lý bài giảng rút ra từ GitMastery

| Nguyên tắc | GitMastery làm gì | Áp dụng cho web của bạn |
|---|---|---|
| Học bằng làm | Mỗi level là một terminal thật, gõ lệnh thật | Không có bài nào chỉ đọc; khái niệm nào cũng đi kèm một lệnh để gõ |
| Thấy ngay hậu quả | Đồ thị commit và trạng thái file cập nhật sau mỗi lệnh | Sau mỗi lệnh, tô sáng phần vừa thay đổi (file chuyển vùng, commit mới, nhãn nhánh di chuyển) |
| Mục tiêu nhỏ, rõ ràng | Mỗi level 3–4 "Objectives", tích dần khi đạt | Mỗi level ≤ 4 mục tiêu, mỗi mục tiêu kiểm được bằng máy |
| Chấm theo kết quả, không theo lời giải | Bài thi chấm trên repo người học để lại | Kiểm trạng thái cuối của repo; nhiều cách giải đúng đều được |
| Thưởng cho sự chính xác | 3 sao = không lệnh lỗi, 2 sao = ≤ 2 lỗi, 1 sao = xong | Giống vậy, vì đề thi thật trừ điểm khi làm thừa hoặc sai |
| Có câu chuyện | Mỗi level có "Story" (bối cảnh làm việc nhóm) | Đặt trong bối cảnh dự án thật, ví dụ repo `vocab-api` hay `llm_app` |
| Gợi ý theo bậc | "Show Hints" ẩn mặc định | Gợi ý 1: ý tưởng → gợi ý 2: tên lệnh → gợi ý 3: lệnh đầy đủ |
| Ôn bằng tình huống thật | "Real cases": sửa repo hỏng của đồng nghiệp | Chế độ "Cứu repo": cho trạng thái lỗi, tự sửa |
| Kiểm tra cuối khoá | Final exam có giờ, không gợi ý, 4 bài | Chế độ "Thi" mô phỏng Practice_Git và ex1–ex3 |

---

## 2. Cấu trúc khoá học (bám theo slide AI1308)

GitMastery chia **Course → Stage → Level** (ví dụ: Advanced → Merging Branches → level 1–4). Bạn chia tương tự, theo đúng phạm vi slide week01–02, ex1–ex2 và Practice_Git.

### Khoá 1: Git cơ bản (week01, ex1)

| Chặng | Level | Khái niệm | Lệnh cần dùng |
|---|---|---|---|
| 1. Khởi tạo | 1.1 Repo đầu tiên | `.git`, chưa có commit | `git init -b main` |
| | 1.2 Danh tính | 3 cấp config (system < global < local) | `git config user.name/email` |
| 2. Ba vùng | 2.1 Untracked → staged | Working tree, staging area | `git status -s`, `git add` |
| | 2.2 Commit đầu tiên | Snapshot, SHA, commit object | `git commit -m` |
| | 2.3 Staged + modified | File ở 2 trạng thái (`MM`) | `add` rồi sửa tiếp |
| | 2.4 Xem khác biệt | diff working↔staging và staging↔HEAD | `git diff`, `git diff --staged` |
| 3. Quản lý file | 3.1 Bỏ qua file | `.gitignore` không ảnh hưởng file đã tracked | `.gitignore`, `git rm --cached` |
| | 3.2 Xoá và đổi tên | `git mv` = `mv` + `rm` + `add` | `git rm`, `git mv` |
| | 3.3 Commit nhanh | `-a` chỉ áp cho file đã tracked | `git commit -am` |
| 4. Hoàn tác | 4.1 Bỏ stage | | `git restore --staged`, `git reset HEAD <file>` |
| | 4.2 Bỏ thay đổi | Mất hẳn, không lấy lại được | `git restore <file>` |
| | 4.3 Sửa commit cuối | Thay commit bằng commit mới | `git commit --amend` |
| 5. Lịch sử | 5.1 Đọc log | | `git log --oneline --graph --stat` |

### Khoá 2: Nhánh và gộp (week02, ex2, Practice_Git)

| Chặng | Level | Khái niệm | Lệnh |
|---|---|---|---|
| 6. Nhánh | 6.1 Nhánh là con trỏ | Tạo nhánh rất rẻ: chỉ tạo một tham chiếu | `git branch`, `git switch` |
| | 6.2 Tạo và chuyển một lệnh | | `git switch -c`, `git checkout -b` |
| | 6.3 HEAD | HEAD trỏ nhánh; detached HEAD | `git checkout <sha>` |
| 7. Merge | 7.1 Fast-forward | Không tạo commit mới | `git merge` |
| | 7.2 3-way merge | Commit có 2 parent | `git merge` |
| | 7.3 Xung đột | Marker `<<<<<<< ======= >>>>>>>` | sửa file, `add`, `commit --no-edit` |
| | 7.4 Dọn nhánh | `-d` an toàn, `-D` ép xoá | `git branch -d/-D`, `--merged` |
| 8. Rebase | 8.1 Rebase cơ bản | Commit mới có SHA khác (C4') | `git rebase main` |
| | 8.2 Rebase --onto | | `git rebase --onto` |

### Khoá 3: Remote và GitHub (week02, CI)

| Chặng | Level | Khái niệm | Lệnh |
|---|---|---|---|
| 9. Remote | 9.1 Thêm origin | | `git remote add/-v/rename/remove` |
| | 9.2 Push và upstream | | `git push -u origin main` |
| | 9.3 Fetch và pull | `origin/main` chỉ di chuyển khi fetch | `git fetch`, `git pull` |
| | 9.4 Tag | Tag không tự được push | `git tag -a`, `git push origin v1.0` |
| 10. GitHub | 10.1 Pull request | Nhánh feature → PR → review → merge | (màn hình PR giả lập) |
| | 10.2 CI đỏ/xanh | PR bị chặn khi test đỏ | (CI giả lập) |

### Bài thi cuối mỗi khoá
- Không gợi ý, đếm giờ (15–20 phút), 3–4 bài, chấm theo trạng thái cuối.
- Mẫu bài thi khoá 2 = **Practice_Git**: init `-b main` → config local → `git mv` → `switch -c feature` → tạo xung đột → giữ cả 2 dòng → `commit --no-edit` → `branch -d`.

---

## 3. Giải phẫu một level

Mỗi level là một file dữ liệu. GitMastery mô tả level bằng dữ liệu, có tài liệu riêng hướng dẫn cách viết level mới.

```json
{
  "id": "2.3-staged-and-modified",
  "course": "Git cơ bản",
  "stage": "Ba vùng",
  "title": "Vừa staged vừa modified",
  "story": "Bạn đã add README.md nhưng chợt nhớ ra còn thiếu một dòng. Commit lúc này sẽ lưu phiên bản nào?",
  "setup": [
    "git init -b main",
    "echo 'v1' > README.md",
    "git add README.md",
    "git commit -m 'init'"
  ],
  "objectives": [
    { "text": "Sửa README.md thành v2 rồi stage", "check": "index['README.md'] == 'v2\\n'" },
    { "text": "Sửa tiếp thành v3 nhưng KHÔNG stage", "check": "workingTree['README.md'] == 'v3\\n' && index['README.md'] == 'v2\\n'" },
    { "text": "Commit", "check": "headTree['README.md'] == 'v2\\n'" }
  ],
  "mustUse": ["git status -s"],
  "predict": {
    "question": "Sau khi commit, README.md trong commit và trong working tree là gì?",
    "options": ["Commit: v2, working: v3", "Commit: v3, working: v3", "Commit: v2, working: v2", "Commit: v3, working: v2"],
    "answer": [0]
  },
  "hints": [
    "Commit lấy nội dung từ staging area, không phải từ working tree.",
    "Dùng git add sau lần sửa đầu tiên, và không add sau lần sửa thứ hai.",
    "echo 'v2' > README.md && git add README.md && echo 'v3' > README.md && git commit -m 'update'"
  ],
  "explain": "git add chụp nội dung file ĐÚNG LÚC chạy lệnh. Sửa tiếp thì file vừa staged (v2) vừa modified (v3) — status -s hiện 'MM'."
}
```

**Ý nghĩa các trường:**
- `setup`: các lệnh dựng trạng thái ban đầu. Chạy bằng chính bộ giả lập, người học không thấy.
- `objectives`: mỗi dòng là một điều kiện trên trạng thái repo. Mục tiêu tự tích khi điều kiện đúng.
- `mustUse`: lệnh bắt buộc phải xuất hiện (dò bằng regex). Mô phỏng cách bộ chấm của courses.ptitai.org kiểm script.
- `predict`: câu hỏi "đoán kết quả" hỏi trước khi chạy lệnh. Luyện đúng dạng đề trắc nghiệm.
- `hints`: 3 bậc gợi ý; mỗi lần mở gợi ý thì giảm sao.
- `explain`: hiện sau khi hoàn thành. Đây là phần "giảng", ngắn, chỉ nói một ý.

**Vòng học của mỗi level:** đọc câu chuyện → (tuỳ chọn) đoán kết quả → gõ lệnh và xem hình minh hoạ thay đổi → mục tiêu tự tích → đọc giải thích → chấm sao.

---

## 4. Minh hoạ working tree: phần quan trọng nhất

GitMastery hiện cùng lúc terminal, đồ thị commit (Git Graph) và danh sách file kèm trạng thái (ví dụ `profile.js — modified`, "1 commits to push"). Web của bạn nên có **3 khối minh hoạ**, đồng bộ với mỗi lệnh.

### 4.1 Khối "Ba vùng" (Working tree → Staging area → Repository)

```
 WORKING TREE          STAGING AREA          REPOSITORY (HEAD)
┌───────────────┐     ┌───────────────┐     ┌───────────────┐
│ README.md  v3 │ M   │ README.md  v2 │ M   │ README.md  v1 │
│ app.py     ●  │     │ app.py     ●  │     │ app.py     ●  │
│ draft.txt  ?? │     │               │     │               │
└───────────────┘     └───────────────┘     └───────────────┘
        │ git add →           │ git commit →
        ← git restore         ← git restore --staged
```

Quy ước hiển thị:
- Mỗi file là một thẻ có **nội dung rút gọn** (v1/v2/v3 hoặc vài ký tự đầu), không chỉ tên file. Như vậy mới thấy được câu "commit lưu V2 hay V3".
- Màu theo trạng thái: `??` untracked (xám), `A` mới thêm (xanh lá), `M` modified (cam), `D` deleted (đỏ), không đổi (trắng).
- Mỗi file hiện thêm mã hai cột giống `git status -s`: cột trái là staging so với HEAD, cột phải là working tree so với staging. Ví dụ: `MM`, `A `, ` M`, `??`.
- **Hiệu ứng di chuyển:** `git add` thì thẻ "bay" từ cột 1 sang cột 2; `git commit` thì cả cột 2 "chụp" thành một chấm commit mới trên đồ thị; `restore` thì thẻ bay ngược lại.
- File bị `.gitignore`: hiện mờ, có biểu tượng ẩn, và **không bay** khi `git add .`.

### 4.2 Khối "Đồ thị commit"

```
        C1 ── C2 ── C4 ── M5   ← main ← HEAD
               \          /
                C3 ──────      ← feature
```

Quy ước:
- Commit là vòng tròn, ghi SHA rút gọn (7 ký tự) và message. Bấm vào thì hiện cây file của commit đó.
- Nhánh là **nhãn dán** chỉ vào commit, không phải một đường kẻ. Đây là ý "nhánh chỉ là con trỏ".
- HEAD là một nhãn riêng, dán vào nhãn nhánh (bình thường) hoặc thẳng vào commit (**detached**, đổi màu cảnh báo).
- Merge commit có **2 đường nối về 2 parent**. Fast-forward thì không có commit mới, chỉ có nhãn trượt tới.
- Rebase hiện commit cũ mờ đi, commit mới có dấu phẩy (C3') ở chỗ mới. Đây là ý "rebase tạo commit mới, SHA khác".
- Remote: nhãn `origin/main` màu khác, chỉ di chuyển khi `fetch`/`pull`/`push`. Kèm dòng đếm "ahead 1, behind 2".

### 4.3 Khối "Giải thích lệnh vừa chạy"

Sau mỗi lệnh, hiện 1–2 câu bằng ngôn ngữ thường, kèm tô sáng phần vừa đổi:

| Lệnh | Câu giải thích mẫu |
|---|---|
| `git add app.py` | Đã chụp nội dung **hiện tại** của app.py vào staging. Sửa tiếp sẽ không vào commit nếu không add lại. |
| `git commit -m "x"` | Tạo commit `a1b2c3d` từ staging area; `main` trượt từ `C2` sang `a1b2c3d`. |
| `git commit -am "x"` | Tự stage các file **đã tracked** rồi commit. `draft.txt` (untracked) vẫn nằm lại. |
| `git switch -c feature` | Tạo nhãn `feature` tại commit hiện tại và chuyển HEAD sang nó. Không file nào bị sao chép. |
| `git merge feature` (fast-forward) | `main` đi sau `feature` trên cùng một đường, nên chỉ cần trượt nhãn tới. Không có commit mới. |
| `git merge feature` (3-way) | Tạo commit gộp có **2 parent**. |
| `git merge feature` (conflict) | Hai nhánh sửa cùng dòng. Git dừng lại, **chưa tạo commit**; file có marker. Sửa xong thì `add` rồi `commit`. |
| `git restore app.py` | Ghi đè working tree bằng bản trong staging. Thay đổi chưa commit **mất hẳn**. |
| `git fetch` | Tải commit mới về và di chuyển `origin/main`; `main` và working tree **không đổi**. |

### 4.4 Minh hoạ xung đột merge
- Mở file xung đột trong một khung soạn thảo nhỏ, tô màu 2 khối:
  - Khối trên `=======` là HEAD (nhánh đang đứng).
  - Khối dưới là nhánh được merge vào.
- Trên đồ thị, merge commit hiện dạng nét đứt (đang chờ) cho tới khi `git commit`.

### 4.5 Minh hoạ Linux đi kèm
Bài thi trộn lệnh Linux với Git (`mkdir`, `cp`, `mv`, `cd`), nên cần thêm một **cây thư mục** cạnh khối Ba vùng:
```
ex4/
├── docs/
│   └── Hi.txt
└── src/
    ├── HelloWorld.txt
    └── app.txt
```
Thêm dòng "Thư mục hiện tại: `~/ex4/src`" để luyện các câu `cd ..` và `pwd`.

---

## 5. Bộ giả lập Git (phần chạy bên dưới)

### 5.1 Mô hình dữ liệu
```ts
type Sha = string;
type Tree = Record<string, string>;          // đường dẫn → nội dung

type Repo = {
  fs: Tree;                                   // working tree (kể cả file không thuộc repo)
  cwd: string;                                // thư mục hiện tại
  index: Tree;                                // staging area
  objects: Record<Sha, { tree: Tree; parents: Sha[]; message: string; author: string }>;
  refs: Record<string, Sha>;                  // "refs/heads/main", "refs/remotes/origin/main", "refs/tags/v1"
  HEAD: { ref: string } | { sha: Sha };       // trỏ nhánh hoặc detached
  config: { system: Record<string,string>; global: Record<string,string>; local: Record<string,string> };
  merging?: { theirs: Sha };                  // đang dở merge có xung đột
  remotes: Record<string, Repo>;
};
```

- **Lệnh = hàm thuần:** `run(repo, "git add app.py") → { repo, output, error?, changes }`. Trường `changes` liệt kê những gì vừa đổi (file nào chuyển vùng, ref nào trượt) để khối minh hoạ tô sáng.
- **Bất biến:** mỗi lệnh trả về một bản repo mới. Nhờ vậy làm được "hoàn tác" và **dòng thời gian** để tua lại từng bước, rất hữu ích khi học.
- **SHA:** băm nội dung (tree + parents + message). Không cần SHA-1 thật, chỉ cần ổn định.

### 5.2 Phạm vi lệnh (chỉ những gì slide dạy)
- **Linux:** `pwd cd ls(-a -A -l) mkdir touch echo > >> printf cat cp(-r) mv rm(-r)`
- **Git cơ bản:** `init(-b) config clone add(. -A) status(-s) diff(--staged) commit(-m -a --amend --no-edit) rm(--cached -f) mv log(--oneline --graph --all) restore(--staged) reset HEAD <file> show`
- **Nhánh:** `branch(-v -vv -d -D --merged --no-merged -m) switch(-c) checkout(-b, <sha>) merge rebase(--onto) tag(-a -l -d)`
- **Remote:** `remote(add -v rename remove show) fetch pull push(-u --tags --delete)`

Lệnh ngoài phạm vi (stash, cherry-pick, bisect, reflog…) thì trả thông báo "Chưa hỗ trợ trong bài này", **không giả vờ chạy**.

### 5.3 Thông báo lỗi giống Git thật
Đề thi hay hỏi về lỗi, nên giả lập đúng thông điệp:
- `nothing to commit, working tree clean`
- `error: pathspec 'x' did not match any file(s) known to git`
- `CONFLICT (content): Merge conflict in src/app.txt`
- `error: The branch 'feature' is not fully merged.` (khi `-d` nhánh chưa merge)
- `! [rejected] main -> main (fetch first)` (push khi remote đã có commit mới)

---

## 6. Các chế độ luyện tập

| Chế độ | Lấy cảm hứng từ | Cách hoạt động | Luyện cho dạng đề nào |
|---|---|---|---|
| **Học** | Các level của Course | Có câu chuyện, gợi ý, giải thích | Hiểu khái niệm |
| **Đoán kết quả** | Graph Puzzle (Arcade) | Hiện trạng thái và chuỗi lệnh; chọn đáp án bằng **checkbox, trừ 0,5 mỗi lựa chọn sai** như đề thật; đáp án tính bằng chính bộ giả lập | Trắc nghiệm đọc lệnh |
| **Vẽ đồ thị** | Graph Puzzle | Cho đồ thị đích, tự gõ lệnh để đạt đúng hình | Merge, rebase, fast-forward |
| **Cứu repo** | Real cases, Git rescue | Repo đang lỗi (stage nhầm file, commit sai message, merge dở dang) → sửa | Hoàn tác, xung đột |
| **Thi** | Final exam | Đếm giờ, không gợi ý, chấm trạng thái cuối + `mustUse` | Bài thực hành chấm script |
| **Viết script** | Bộ chấm courses.ptitai.org | Dán cả script bash một lần; chạy từ thư mục trống; báo từng tiêu chí Passed/Failed | Practice_Linux, Practice_Git |

**Ngân hàng câu "Đoán kết quả":** lấy các câu Git trong đề MidTerm và Practice (ví dụ: `commit -am` với file untracked; add V2 rồi sửa V3; `.gitignore` với file đã tracked; `git mv`; commit có 2 parent; 3 cấp config), cộng các dòng "Chi tiết dễ ra đề" trong tab *Chi tiết từ sách* của kế hoạch ôn thi.

---

## 7. Chấm điểm và tiến độ

- **Sao mỗi level:** 3 sao = không lệnh lỗi và không mở gợi ý; 2 sao = ≤ 2 lệnh lỗi hoặc mở 1 gợi ý; 1 sao = hoàn thành.
- **"Lệnh lỗi"** = lệnh trả lỗi hoặc lệnh làm repo đi xa mục tiêu (ví dụ commit trước khi add đủ).
- **Mở khoá:** xong chặng trước mới mở chặng sau; bài thi khoá mở khi xong mọi level của khoá.
- **Lưu tiến độ:** localStorage, bọc trong try/catch. Chưa cần tài khoản (GitMastery cũng chạy đủ khi không có tài khoản).
- **Sổ lỗi tự động:** ghi lại lệnh sai và mục tiêu trượt, rồi gợi ý level nên làm lại.

---

## 8. Lộ trình làm web

| Giai đoạn | Việc | Kết quả kiểm tra được |
|---|---|---|
| 1 | Bộ giả lập: Linux + `init/add/commit/status/diff/restore` | Chạy đúng 5 level Khoá 1 chặng 1–2 |
| 2 | Khối Ba vùng + cây thư mục + giải thích lệnh | Thấy được ví dụ V2/V3 |
| 3 | Định dạng level JSON + kiểm mục tiêu + sao | Viết level mới không cần sửa mã |
| 4 | `branch/switch/merge` (ff, 3-way, conflict) + đồ thị commit | Practice_Git chạy thành một level |
| 5 | Chế độ Đoán kết quả + Thi + Viết script | Đưa 12 câu Git của đề Practice vào |
| 6 | `rebase`, remote giả, `fetch/pull/push`, tag | Khoá 3 chặng 9 |
| 7 | Màn hình PR + CI đỏ/xanh giả lập | Khoá 3 chặng 10 |

**Gợi ý công nghệ:** TypeScript (để mô hình dữ liệu chặt chẽ), SVG cho đồ thị, một thư viện terminal cho trình duyệt (ví dụ xterm.js) hoặc một ô input đơn giản. Có thể bắt đầu bằng một file HTML duy nhất rồi tách dần.

**Kiểm thử bộ giả lập:** với mỗi lệnh, viết test so với Git thật. Chạy cùng chuỗi lệnh trên Git thật và trên bộ giả lập, rồi so `git status -s`, `git log --oneline --graph --all` và nội dung file.

---

## 9. Checklist khi viết một level mới

- [ ] Chỉ dạy **một** ý chính; ý đó gói được trong 1 câu `explain`.
- [ ] Có câu chuyện gắn với dự án thật (vocab-api, llm_app, final project).
- [ ] ≤ 4 mục tiêu, mỗi mục tiêu kiểm được trên trạng thái repo.
- [ ] Có ít nhất 1 câu `predict`, với đáp án nhiễu kiểu đề thật (đảo vị trí, phóng đại "automatically/every").
- [ ] Gợi ý 3 bậc: ý tưởng → tên lệnh → lệnh đầy đủ.
- [ ] `mustUse` chứa đúng các dạng lệnh đề yêu cầu (`-b`, `switch -c`, `git mv`, `--no-edit`).
- [ ] Đã chạy thử lời giải mẫu và ít nhất 1 lời giải khác đều qua.
- [ ] Minh hoạ tô sáng đúng chỗ thay đổi ở mỗi bước của lời giải mẫu.
