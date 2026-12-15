# Buổi 8 & Buổi 10 — Điện toán đám mây, EC2, reverse proxy và HTTPS

*Phần I: Buổi 8 (slide cloudcomputing) · Phần II: Buổi 10 (slide reverse_proxy_https)*

---

# PHẦN I — Buổi 8: Điện toán đám mây và EC2

> Nguồn: slide `cloudcomputing` và `reverse_proxy_https` (Đào Trọng Hiếu, Trung tâm Đào tạo AI Chuyên sâu PTIT), mở rộng theo các nguồn trong kế hoạch ôn thi AI1308: D4 (AWS – Launch a test EC2 instance), V5 (Corey Schafer – Deploy to a VPS), The Linux Command Line ch.9 (quyền) và ch.16 (SSH), Pro Git "Git on the Server" (SSH key), Docker Deep Dive ch.4 (nhóm docker).
> Ký hiệu: **[Slide]** = có trong slide, đề thi bám vào đây. **[Mở rộng]** = kiến thức thêm để hiểu sâu, không chắc ra đề. Khi slide và nguồn khác lệch nhau, **trả lời theo slide**.

---

## 0. Mục tiêu buổi học [Slide]

1. Hiểu mô hình điện toán đám mây, IaaS, và vì sao phải triển khai thật.
2. Tự tạo một EC2 instance: chọn AMI, tạo key pair, SSH vào.
3. Cấu hình Security Group theo **nguyên tắc tối thiểu quyền**.
4. Dùng Free Tier và quản lý chi phí để không phát sinh tiền.
5. Đưa stack Docker lên EC2, truy cập ứng dụng qua địa chỉ công khai.
6. Chẩn đoán lỗi truy cập do Security Group.

Vị trí trong dự án xuyên suốt: Buổi 7 (CI) → **Buổi 8 (EC2, chạy HTTP)** → Buổi 9 (CD, deploy tự động qua SSH) → Buổi 10 (Caddy + HTTPS).

---

## 1. Vấn đề xuyên suốt: ứng dụng đang chạy ở đâu? [Slide]

| Laptop của developer | EC2 trên AWS |
|---|---|
| Chỉ chạy khi máy đang bật | Chạy liên tục trên máy chủ |
| Chỉ truy cập được từ máy cá nhân (`localhost`) | Có **Public IP** |
| Không có địa chỉ công khai ổn định | Người khác truy cập qua Internet |

Câu hỏi của slide: *"Ứng dụng cần gì để trở thành một dịch vụ thật?"* → Trả lời: (1) máy chạy 24/7, (2) địa chỉ công khai, (3) cổng mạng được mở đúng, (4) về sau thêm tên miền + HTTPS (buổi 10).

**[Mở rộng] Vì sao laptop không đủ:** laptop ở nhà/ký túc xá nằm sau NAT của router, IP do nhà mạng cấp động và thường là IP riêng (192.168.x.x, 10.x.x.x) không định tuyến được từ Internet. Muốn public phải port-forward, IP đổi liên tục, nhà mạng có thể chặn port 80/443. Cloud giải quyết hết những thứ này.

---

## 2. Điện toán đám mây [Slide]

### 2.1 Định nghĩa
Thay vì **tự mua và vận hành máy chủ vật lý**, ta **thuê tài nguyên máy tính qua Internet**. Có thể:

- Tạo máy chủ trong vài phút.
- Tăng hoặc giảm tài nguyên khi cần.
- Trả phí theo tài nguyên đã dùng (pay-as-you-go).
- Xóa máy khi không còn cần.

AWS (Amazon Web Services) là một trong những nền tảng đám mây lớn nhất thế giới.

### 2.2 Đặc tính cốt lõi [Mở rộng — định nghĩa NIST SP 800-145]
| Đặc tính | Ý nghĩa | Ánh xạ sang slide |
|---|---|---|
| On-demand self-service | Tự tạo tài nguyên, không cần gọi nhà cung cấp | "Tạo máy chủ trong vài phút" |
| Broad network access | Truy cập qua mạng | "Thuê qua Internet" |
| Resource pooling | Nhiều khách dùng chung hạ tầng vật lý | — |
| Rapid elasticity | Co giãn nhanh | "Tăng hoặc giảm tài nguyên" |
| Measured service | Đo đếm và tính tiền theo dùng | "Trả phí theo tài nguyên đã sử dụng" |

### 2.3 Mô hình dịch vụ: IaaS / PaaS / SaaS
**[Slide]** IaaS (Infrastructure as a Service) = thuê **hạ tầng** như một dịch vụ, ví dụ thuê một máy chủ ảo. **Người dùng tự cài và quản lý phần mềm** chạy trên máy đó. → **EC2 là dịch vụ IaaS của AWS.**

![Slide 05/19 – IaaS và EC2 (nguồn: slide cloudcomputing)](img/c7.jpg)
*Hình: Slide 05/19 – IaaS và EC2 (nguồn: slide cloudcomputing)*


**[Mở rộng]** So sánh ai quản lý tầng nào (kế hoạch ôn thi có ghi IaaS/PaaS/SaaS là phần cần biết):

| Tầng | On-premise | IaaS (EC2) | PaaS (Render, Heroku, Elastic Beanstalk, Koyeb) | SaaS (Gmail, Google Docs) |
|---|---|---|---|---|
| Ứng dụng, dữ liệu | Bạn | Bạn | Bạn | Nhà cung cấp |
| Runtime, middleware (Python, Docker) | Bạn | **Bạn** | Nhà cung cấp | Nhà cung cấp |
| Hệ điều hành | Bạn | **Bạn** (chọn qua AMI, tự `apt update`) | Nhà cung cấp | Nhà cung cấp |
| Ảo hoá, máy chủ, lưu trữ, mạng | Bạn | Nhà cung cấp | Nhà cung cấp | Nhà cung cấp |

![Ai quản lý tầng nào: On-premise, IaaS, PaaS, SaaS](img/stack.svg)
*Hình: phân chia trách nhiệm theo mô hình dịch vụ (tự vẽ)*

Mẹo nhớ: IaaS = thuê **máy**, PaaS = thuê **chỗ chạy code**, SaaS = thuê **phần mềm dùng ngay**. Câu bẫy hay gặp: "Trên EC2 ai chịu trách nhiệm cập nhật bản vá hệ điều hành?" → **người dùng** (shared responsibility model: AWS lo bảo mật *của* đám mây, khách lo bảo mật *trong* đám mây).

### 2.4 Vì sao triển khai thật trên cloud [Slide]
Máy chủ chạy liên tục, có địa chỉ công khai, người khác truy cập từ Internet; khác với chạy thử trên máy cá nhân vốn chỉ truy cập được trong máy.

---

## 3. AWS EC2 [Slide]

- **EC2** (Elastic Compute Cloud) = dịch vụ tạo **máy chủ ảo** theo mô hình IaaS.
- Mỗi máy chủ ảo tạo ra gọi là **một instance**.

### 3.1 Các bước tạo instance (thứ tự slide — nhớ thứ tự)

1. **Chọn AMI** — ảnh hệ điều hành cho máy.
2. **Chọn loại máy (instance type)** — ưu tiên loại nằm trong Free Tier.
3. **Tạo key pair** — để về sau SSH vào.
4. **Khởi tạo (launch) instance** và chờ máy sẵn sàng.
(Security Group được cấu hình trong lúc launch, phần Network settings — xem mục 4.)

**[Mở rộng — theo D4, giao diện "Launch an instance" của EC2 console]:**

1. Chọn **Region** ở góc phải trên (ví dụ `ap-southeast-1` Singapore — gần VN, độ trễ thấp). Instance, key pair và Security Group đều **thuộc về một region**; đổi region là không thấy chúng nữa (lỗi "mất instance" hay gặp).
2. **Name and tags**: đặt tên, ví dụ `llm-app-server`.
3. **Application and OS Images (AMI)**: chọn Ubuntu Server 24.04 LTS (nhãn "Free tier eligible").
4. **Instance type**: `t2.micro` hoặc `t3.micro` (1 GB RAM — đủ cho FastAPI + Postgres nhỏ, có thể cần thêm swap khi `docker build`).
5. **Key pair (login)**: *Create new key pair* → loại RSA hoặc ED25519, định dạng `.pem` (OpenSSH/Linux/macOS) hoặc `.ppk` (PuTTY). File chỉ tải về **một lần duy nhất**.
6. **Network settings**: tạo Security Group mới, tick *Allow SSH traffic from → My IP*, *Allow HTTP traffic from the internet*.
7. **Configure storage**: mặc định 8 GB gp3; Free Tier cho tới 30 GB EBS.
8. **Launch instance** → chờ *Instance state = Running* và *Status check = 2/2 checks passed*.
9. Lấy **Public IPv4 address** (hoặc Public IPv4 DNS dạng `ec2-13-212-…compute.amazonaws.com`).

### 3.2 AMI [Slide]

- **AMI (Amazon Machine Image)** = ảnh hệ điều hành dùng để tạo instance, ví dụ một bản Ubuntu.
- Chọn AMI nào → instance chạy hệ điều hành đó.

**[Mở rộng]**

- AMI gồm: snapshot ổ đĩa gốc (root volume) + quyền khởi chạy + ánh xạ ổ đĩa. Có AMI của AWS (Amazon Linux, Ubuntu, Windows), AMI Marketplace (có cài sẵn phần mềm, có thể tính phí) và AMI tự tạo từ instance của mình.
- **AMI quyết định user mặc định để SSH**: Ubuntu → `ubuntu`; Amazon Linux → `ec2-user`; Debian → `admin`. Dùng sai user là lỗi `Permission denied (publickey)`.
- So sánh với Docker: AMI ↔ image, instance ↔ container (cùng ý tưởng "khuôn → thực thể đang chạy"), nhưng AMI chứa **cả kernel** còn image Docker thì **không** (container dùng chung kernel host — Docker Deep Dive ch.6).

### 3.3 Instance type [Mở rộng]
Tên dạng `t3.micro` = họ (`t` = burstable, dùng CPU credit) + thế hệ (`3`) + kích cỡ (`nano < micro < small < medium < large …`). Họ khác: `m` (đa dụng), `c` (tính toán), `r` (nhiều RAM), `g/p` (GPU — đắt, ngoài Free Tier).

### 3.4 Key pair [Slide]

- **Key pair** = cặp khóa gồm **khóa công khai (public key)** và **khóa riêng (private key)**, dùng để SSH vào instance.
- **AWS giữ khóa công khai trên instance; sinh viên giữ khóa riêng** và phải bảo quản an toàn.

![Slide 10/19 – Key pair: ssh-keygen sinh khóa công khai và khóa riêng (nguồn: slide cloudcomputing)](img/c12.jpg)
*Hình: Slide 10/19 – Key pair: ssh-keygen sinh khóa công khai và khóa riêng (nguồn: slide cloudcomputing)*


**[Mở rộng — cơ chế, theo Pro Git tr.118–119 và Linux Command Line ch.16]**

- Khi launch, AWS chép public key vào `/home/ubuntu/.ssh/authorized_keys` trên instance. AWS **không lưu private key** — mất file `.pem` là mất đường SSH (phải tạo key mới và gắn lại bằng cách khác, ví dụ EC2 Instance Connect hoặc tháo ổ đĩa).
- Xác thực bằng khoá: server gửi thử thách, client ký bằng private key, server kiểm bằng public key. Private key **không bao giờ đi qua mạng**.
- Quyền thư mục: `~/.ssh` = 700, `authorized_keys` = 600 (Pro Git). Trên máy bạn, file `.pem` phải `chmod 400`.
- Cũng có thể tự sinh khoá (`ssh-keygen -t ed25519`) rồi *Import key pair* lên AWS — khi đó private key chưa từng rời máy bạn.
- Liên hệ Buổi 9 (CD): private key được dán vào GitHub secret `EC2_SSH_KEY` để **runner** SSH vào EC2; public key vẫn nằm ở `authorized_keys` trên **EC2**. Đây là câu bẫy "private key ở runner hay ở EC2" từng làm sai ở giữa kỳ.

### 3.5 SSH vào instance [Slide]
Dùng khóa riêng kết nối tới địa chỉ công khai của instance:
```bash
ssh -i my-key.pem ubuntu@<dia-chi-cong-khai>
```

**[Mở rộng] Trình tự đầy đủ:**
```bash
chmod 400 my-key.pem                       # bắt buộc, nếu không ssh từ chối khóa
ssh -i my-key.pem ubuntu@13.212.45.67
# Lần đầu: "The authenticity of host ... can't be established ... fingerprint" → gõ yes
# Fingerprint được lưu vào ~/.ssh/known_hosts
```
- Giải mã lệnh: `-i` = identity file (khóa riêng); `ubuntu` = user của AMI; `@` + IP/DNS công khai; cổng mặc định 22 (đổi bằng `-p`).
- Vì sao `chmod 400`: 4 = r cho owner, 0 cho group/others → chỉ mình đọc được. Nếu để 644, OpenSSH báo `WARNING: UNPROTECTED PRIVATE KEY FILE! Permissions 0644 for 'my-key.pem' are too open` và **bỏ qua khóa**. (Trên Windows/WSL: chép file vào thư mục Linux `~` rồi mới chmod; trên ổ `/mnt/c` chmod có thể không có tác dụng.)
- SSH giải quyết 2 việc: **xác thực máy chủ** (chống man-in-the-middle nhờ known_hosts) và **mã hoá phiên** (Linux Command Line ch.16).
- Khi IP instance đổi mà một máy mới nhận lại IP cũ → cảnh báo `REMOTE HOST IDENTIFICATION HAS CHANGED` → xoá dòng cũ: `ssh-keygen -R <IP>`.
- File `~/.ssh/config` để khỏi gõ dài:
  ```
  Host ec2
      HostName 13.212.45.67
      User ubuntu
      IdentityFile ~/my-key.pem
  ```
  → `ssh ec2`.

- Chép file: `scp -i my-key.pem docker-compose.yml ubuntu@<IP>:~/app/`; đồng bộ thư mục: `rsync -avz -e "ssh -i my-key.pem" ./app/ ubuntu@<IP>:~/app/`.
- Thoát: `exit` hoặc Ctrl-D.

### 3.6 Public IP thay đổi [Mở rộng — có trong phạm vi ôn thi]

- **Stop → Start** instance: Public IPv4 **thay đổi** (trừ khi gắn **Elastic IP**). **Reboot** thì giữ nguyên IP. **Terminate** = xoá vĩnh viễn (mặc định xoá luôn ổ EBS gốc).
- Private IP (trong VPC) giữ nguyên qua stop/start.
- Elastic IP = IP tĩnh gắn vào instance; hệ quả: tên miền/nip.io (buổi 10) và secret `EC2_HOST` (buổi 9) không phải sửa mỗi lần bật lại máy.
- Vòng đời: `pending → running → stopping → stopped → (start) pending …`; `shutting-down → terminated`. Stopped thì **không tính tiền giờ chạy** nhưng **vẫn tính tiền ổ EBS** (và Elastic IP).

---

## 4. Security Group [Slide]

### 4.1 Khái niệm

- **Security Group (SG)** = bộ quy tắc **tường lửa ảo**, kiểm soát lưu lượng được phép **vào (inbound)** và **ra (outbound)** instance.
- **Mặc định phần lớn lưu lượng vào bị chặn** → phải mở đúng phần cần dùng.

![Slide 12/19 – Security Group là tường lửa ảo (nguồn: slide cloudcomputing)](img/c14.jpg)
*Hình: Slide 12/19 – Security Group là tường lửa ảo (nguồn: slide cloudcomputing)*

- Quy tắc vào kiểm soát lưu lượng đi vào instance; quy tắc ra kiểm soát lưu lượng đi ra.

**[Mở rộng] Tính chất quan trọng của SG:**

- **Chỉ có quy tắc ALLOW**, không có DENY: cái gì không được liệt kê thì bị chặn.
- **Stateful**: kết nối đã được phép đi vào thì gói trả lời tự được ra (và ngược lại), không cần rule outbound riêng.
- Mặc định của SG mới: **inbound trống (chặn hết), outbound cho phép tất cả** (0.0.0.0/0). Nhờ vậy instance vẫn `apt install`, `docker pull` được.
- Gắn ở mức instance (chính xác là network interface); một instance có thể có nhiều SG, một SG dùng cho nhiều instance. Sửa rule có hiệu lực **ngay**, không cần khởi động lại.
- Mỗi rule gồm: **Type** (SSH/HTTP/HTTPS/Custom TCP), **Protocol** (TCP/UDP/ICMP), **Port range**, **Source** (CIDR hoặc SG khác), **Description**.
- CIDR: `0.0.0.0/0` = mọi địa chỉ IPv4 ("Anywhere"); `1.2.3.4/32` = đúng một địa chỉ (đây là thứ console điền khi chọn "My IP"); `::/0` = mọi IPv6.
- Khác với tường lửa **trong** hệ điều hành (`ufw` trên Ubuntu — video V5 dùng `ufw allow OpenSSH`, `ufw allow 'Nginx Full'`): SG nằm **bên ngoài** máy, do AWS thực thi. Trên EC2 thường chỉ dùng SG; nếu bật thêm ufw mà quên mở 22 thì tự khoá mình ngoài.
- Không trả lời `ping`: ping dùng ICMP, SG không mở ICMP thì ping thất bại dù web vẫn vào được — đừng kết luận máy chết vì ping không được.

### 4.2 Các port cần mở cho dự án [Slide]

| Port | Giao thức | Dùng cho | Source | Lý do |
|---|---|---|---|---|
| **22** | TCP (SSH) | Quản trị, đăng nhập | **Chỉ IP của sinh viên (My IP)** | Cổng quản trị: bot quét Internet liên tục dò SSH; ai vào được là chiếm cả máy. Giới hạn nguồn = giảm bề mặt tấn công |
| **80** | TCP (HTTP) | Người dùng truy cập web | **Mọi nơi (0.0.0.0/0)** | Người dùng ở khắp nơi, không biết trước IP |
| **443** | TCP (HTTPS) | Truy cập HTTPS (dùng ở **buổi 10**) | **Mọi nơi (0.0.0.0/0)** | Như trên |

Ghi chú của slide: *giải thích vì sao port 22 nên giới hạn, còn 80/443 mở rộng để người dùng truy cập.*

**[Mở rộng]**

- Port của ứng dụng (ví dụ **8000** của uvicorn/FastAPI): **không mở** ra Internet. Truy cập đi qua 80 (buổi 8, có thể map `80:8000` trong compose) hoặc qua Caddy (buổi 10). Ở buổi 9 slide CD có healthcheck gọi thẳng `:8080` — nghĩa là khi đó cổng ấy phải mở; khi đã có Caddy thì chỉ mở 80/443. Đề hỏi theo slide nào thì trả lời theo slide đó.
- Postgres **5432** tuyệt đối không mở: chỉ app trong cùng mạng compose được gọi.
- "My IP" là IP công khai **hiện tại** của bạn. Đổi wifi (nhà → trường → 4G) là IP đổi → SSH timeout. Sửa: vào SG, sửa rule 22 → chọn lại *My IP*.
- Liên hệ CD (buổi 9): runner GitHub Actions SSH vào EC2 từ IP thay đổi liên tục của GitHub, nên trong bài lab người ta thường đành mở 22 rộng hơn — đây là đánh đổi; slide buổi 8 vẫn yêu cầu "22 chỉ My IP".

### 4.3 Nguyên tắc tối thiểu quyền (least privilege) [Slide]

| Nên làm | Không nên |
|---|---|
| Chỉ mở port cần dùng | Mở tất cả port |
| SSH chỉ mở cho **My IP** | Để SSH là **Anywhere (0.0.0.0/0)** |
| Xóa các rule không còn sử dụng | Giữ các rule cũ sau khi xong bài thực hành |

**[Mở rộng]** Least privilege áp dụng ở mọi tầng: SG (mạng), quyền file (`chmod 400` key, `.env` không commit), user Linux (không chạy app bằng root — `USER` trong Dockerfile), token Docker Hub giới hạn quyền thay cho mật khẩu (buổi 9), IAM user thay cho root account AWS.

### 4.4 Chẩn đoán lỗi truy cập do Security Group [Slide: mục tiêu 06; Mở rộng: bảng]

| Triệu chứng | Nguyên nhân khả dĩ | Cách kiểm tra / sửa |
|---|---|---|
| `ssh ...` → **Connection timed out** | SG không mở 22 cho IP hiện tại (đổi mạng), instance stopped, sai IP (IP đã đổi sau stop/start) | Kiểm tra state + Public IP mới trên console; sửa rule 22 → My IP |
| `ssh ...` → **Connection refused** | Gói tới được máy nhưng không có tiến trình nghe cổng 22 (sshd chết, sai port) | Khác "timed out": refused = mạng thông, dịch vụ không nghe |
| `Permission denied (publickey)` | Sai user (`ec2-user` vs `ubuntu`), sai file key, key không khớp instance | Không phải lỗi SG |
| `Permissions 0644 ... too open` | Quyền file .pem | `chmod 400 my-key.pem` |
| Trình duyệt `http://<IP>` quay mãi rồi timeout | SG chưa mở 80 | Thêm rule HTTP 0.0.0.0/0 |
| `http://<IP>` → "connection refused"/ERR_CONNECTION_REFUSED | SG đã mở nhưng không có gì nghe ở 80 (container chưa chạy, map sai cổng) | Trên server: `docker compose ps`, `curl localhost:8000/health`, `sudo ss -tlnp` |
| `curl localhost:8000` trên server OK nhưng ngoài vào `http://<IP>:8000` không được | Đúng thiết kế: 8000 không mở trong SG | Truy cập qua 80/443 |
| App chỉ nghe `127.0.0.1` trong container | uvicorn thiếu `--host 0.0.0.0` | Thêm `--host 0.0.0.0` trong CMD |

Quy tắc vàng: **timeout ≈ bị tường lửa chặn (gói rơi im lặng); refused ≈ tới nơi nhưng không ai nghe.** Kiểm tra từ trong ra ngoài: `curl localhost` trên server → `curl <IP>` từ máy mình.

---

## 5. Free Tier và chi phí [Slide]

- **Free Tier** = gói miễn phí của AWS **trong giới hạn nhất định về loại máy và thời lượng**.
- **Chọn loại máy nằm trong Free Tier**, và **tắt (stop) hoặc xóa (terminate) instance khi không dùng** để tránh phát sinh tiền. (Ghi chú slide: nhắc kỹ để sinh viên không bị tính phí ngoài ý muốn.)

**[Mở rộng]** — chi tiết Free Tier thay đổi theo thời gian, đối chiếu trang chính thức của AWS trước khi dùng:

- Kiểu truyền thống (tài khoản tạo trước 15/7/2025): 12 tháng, 750 giờ/tháng instance `t2.micro`/`t3.micro` (đủ chạy 1 máy liên tục cả tháng), 30 GB EBS. Từ 15/7/2025 tài khoản mới chuyển sang mô hình **credit** (nhận credit ban đầu, có "free plan" giới hạn thời gian); về bản chất vẫn là "giới hạn loại máy + thời lượng/hạn mức".
- 750 giờ là **tổng** mọi instance: chạy 2 instance micro liên tục ≈ 1488 giờ → vượt.
- **Những thứ vẫn tính tiền khi đã stop**: ổ EBS, snapshot, Elastic IP. Từ 2/2024 AWS tính phí **mọi public IPv4** (khoảng 0,005 USD/giờ), Free Tier chỉ miễn một lượng giờ nhất định.
- Lưới an toàn: tạo **AWS Budgets** cảnh báo (ví dụ 1 USD) qua email; bật Billing alerts; xem *Billing → Free Tier* để theo dõi mức dùng.
- Kiểm tra **mọi region** trước khi yên tâm — instance quên ở region khác vẫn chạy và tính tiền.
- Xong lab: Terminate instance, release Elastic IP, xoá snapshot/volume thừa, xoá rule SG không dùng.

---

## 6. Đưa stack Docker lên EC2 [Slide]

### 6.1 Cài và chạy stack trên instance

1. SSH vào instance, **cài Docker và Docker Compose**.
2. Đưa **mã nguồn và file `docker-compose.yml`** lên instance, rồi chạy:
   ```bash
   docker compose up -d
   ```

3. Truyền **thông tin nhạy cảm qua file `.env`** như các buổi trước.

**[Mở rộng] Chuỗi lệnh đầy đủ trên Ubuntu:**
```bash
# 1. Cập nhật & cài Docker (script tiện lợi của Docker; hoặc theo repo apt chính thức)
sudo apt update && sudo apt upgrade -y
curl -fsSL https://get.docker.com | sudo sh        # cài Docker Engine + plugin compose
docker --version && docker compose version          # compose v2: "docker compose" (có cách), không phải "docker-compose"

# 2. Cho user ubuntu dùng docker không cần sudo
sudo usermod -aG docker ubuntu                      # -a: append, -G: thêm nhóm phụ
exit                                                # PHẢI đăng xuất rồi SSH lại thì nhóm mới có hiệu lực
ssh -i my-key.pem ubuntu@<IP>
docker ps                                           # không còn "permission denied ... docker.sock"

# 3. Đưa code lên (chọn 1)
git clone https://github.com/<user>/<repo>.git app  # cách hay dùng nhất
# hoặc: scp -i my-key.pem -r ./app ubuntu@<IP>:~/   (từ máy mình)

# 4. Tạo .env TRÊN SERVER (không commit, không có trong image)
cd app
nano .env        # DATABASE_URL=postgresql://..., GEMINI_API_KEY=...
chmod 600 .env

# 5. Chạy
docker compose up -d --build
docker compose ps
docker compose logs -f api
curl localhost:8000/health                          # kiểm tra từ bên trong trước
```
- Lỗi `permission denied while trying to connect to the Docker daemon socket at unix:///var/run/docker.sock` = user chưa thuộc nhóm `docker` (hoặc chưa đăng nhập lại) — Docker Deep Dive ch.4/7.
- Instance 1 GB RAM có thể chết giữa `docker build` (OOM, exit 137 = 128 + 9 SIGKILL). Cách xử lý: thêm swap, hoặc (buổi 9) build image ở **runner GitHub Actions**, đẩy Docker Hub, EC2 chỉ `docker compose pull` — đó là lý do slide CD "build ở runner chứ không build trên EC2".
- `-d` = detached: stack chạy nền, đóng SSH không làm dừng. Đặt `restart: unless-stopped` trong compose để container tự chạy lại khi instance reboot (Docker daemon được systemd bật cùng máy).
- Hai cách tạo `.env` trên server (slide CD): SSH vào tạo tay một lần, hoặc để workflow ghi từ GitHub secrets trong `script:` của ssh-action.

### 6.2 Truy cập ứng dụng qua địa chỉ công khai [Slide]

- Sau khi **mở đúng port trong Security Group**, gọi endpoint qua **địa chỉ công khai** của instance.
- Buổi này truy cập qua **HTTP**; HTTPS để buổi 10.

**[Mở rộng]** Ví dụ compose cho buổi 8 (chưa có Caddy), publish app ra cổng 80 của host:
```yaml
services:
  api:
    build: .
    env_file: .env
    ports:

      - "80:8000"        # host:container — người dùng gọi http://<IP>/ , SG chỉ cần mở 80
    depends_on: [db]
    restart: unless-stopped
  db:
    image: postgres:16
    env_file: .env
    volumes: [pgdata:/var/lib/postgresql/data]   # không publish 5432
volumes:
  pgdata:
```
```bash
curl http://13.212.45.67/health            # từ máy mình
curl -X POST http://13.212.45.67/chat -H "Content-Type: application/json" -d '{"message":"hi"}'
```
Sang buổi 10: đổi `ports` của api thành chỉ nội bộ, Caddy nhận 80/443 và `reverse_proxy` vào app.

---

## 7. Sơ đồ luồng tổng hợp [Mở rộng]

```
Trình duyệt / curl (Internet)
        │  http://<Public IP>:80
        ▼
┌──────────────── AWS ────────────────────────────┐
│  Security Group (inbound: 22←My IP, 80/443←0.0.0.0/0) │
│        │                                         │
│  EC2 instance (AMI Ubuntu, t3.micro)             │
│    ├─ sshd :22  ← ssh -i my-key.pem ubuntu@IP    │
│    └─ Docker                                     │
│         ├─ api  (uvicorn --host 0.0.0.0 :8000) ←─ host:80
│         └─ db   (postgres :5432, chỉ nội bộ)     │
└──────────────────────────────────────────────────┘
```

---

## 8. Thuật ngữ tiếng Anh (đề thi bằng tiếng Anh)

| Tiếng Anh | Nghĩa |
|---|---|
| Cloud computing | Điện toán đám mây |
| On-premises | Tự vận hành tại chỗ |
| IaaS / PaaS / SaaS | Infrastructure / Platform / Software as a Service |
| Instance | Máy chủ ảo EC2 |
| AMI (Amazon Machine Image) | Ảnh hệ điều hành |
| Instance type | Loại/cấu hình máy |
| Key pair, public key, private key | Cặp khóa, khóa công khai, khóa riêng |
| Security Group, inbound/outbound rule | Tường lửa ảo, quy tắc vào/ra |
| Principle of least privilege | Nguyên tắc tối thiểu quyền |
| Source 0.0.0.0/0 ("Anywhere"), My IP | Mọi nơi, IP của tôi |
| Public IPv4, Elastic IP | IP công khai, IP tĩnh |
| Stop / Terminate / Reboot | Tắt / Xóa vĩnh viễn / Khởi động lại |
| Free Tier, billing, budget alert | Gói miễn phí, hoá đơn, cảnh báo ngân sách |
| Region, Availability Zone | Vùng, vùng sẵn sàng |
| Detached mode (`-d`) | Chạy nền |

---

## 9. Câu tự kiểm tra (đáp án ngay dưới)

1. EC2 thuộc mô hình nào? Ai cài/cập nhật hệ điều hành? → **IaaS; người dùng.**
2. Thứ tự các bước tạo instance theo slide? → **AMI → instance type (Free Tier) → key pair → launch & chờ.**
3. AMI là gì? → **Ảnh hệ điều hành dùng để tạo instance.**
4. Public key nằm ở đâu, private key ở đâu? → **Public: trên instance (`~/.ssh/authorized_keys`, AWS đưa vào). Private: người dùng giữ (file .pem).**
5. Lệnh SSH theo slide? → `ssh -i my-key.pem ubuntu@<dia-chi-cong-khai>`
6. Vì sao `chmod 400`? → **SSH từ chối khóa riêng mà người khác đọc được ("too open").**
7. Mặc định SG chặn gì? → **Phần lớn/mọi lưu lượng vào; cho phép mọi lưu lượng ra.**
8. Port 22/80/443 mở cho ai? → **22: chỉ My IP; 80 và 443: 0.0.0.0/0. 443 dùng ở buổi 10.**
9. Port 8000 của app có mở không? → **Không.**
10. Kể 3 "không nên" của least privilege. → **Mở tất cả port; SSH Anywhere 0.0.0.0/0; giữ rule cũ sau lab.**
11. Free Tier là gì, làm gì để không mất tiền? → **Gói miễn phí giới hạn loại máy + thời lượng; chọn loại máy Free Tier, stop/terminate khi không dùng.**
12. Lệnh chạy stack trên EC2? Bí mật truyền bằng gì? → `docker compose up -d`; **file `.env`.**
13. Buổi 8 truy cập bằng giao thức gì? → **HTTP qua địa chỉ công khai; HTTPS ở buổi 10.**
14. SSH bị *Connection timed out* sau khi đổi wifi — vì sao? → **IP mới không khớp rule 22 "My IP" trong SG.**
15. Stop rồi start thì Public IP thế nào? → **Đổi (trừ khi có Elastic IP).**
16. `docker ps` báo permission denied trên docker.sock? → `sudo usermod -aG docker ubuntu` **rồi đăng nhập lại.**

---

---

# PHẦN II — Buổi 10: Reverse proxy và HTTPS

> Nguồn: slide `reverse_proxy_https`; mở rộng theo V3 (ByteByteGo – Proxy vs Reverse Proxy), V4 (ByteByteGo – SSL, TLS, HTTPS Explained), V5 (Corey Schafer – Deploy to a VPS), D5 (Caddy quick-start), D6 (nip.io).

## 10.0 Mục tiêu và vị trí [Slide]

1. Hiểu reverse proxy là gì và vì sao cần.
2. Hiểu HTTPS, chứng chỉ, vai trò của Let's Encrypt.
3. Dùng Caddy với Caddyfile tối giản để tự cấp HTTPS.
4. Có tên miền trỏ về IP của instance (nip.io hoặc tên miền riêng).
5. Đưa toàn hệ thống ra Internet qua địa chỉ HTTPS công khai.
6. Chẩn đoán lỗi khi chứng chỉ không cấp được.

Buổi 9: hệ thống đã chạy trên EC2 nhưng mới truy cập qua HTTP. Buổi 10: thêm HTTPS, đồng thời là buổi chốt **cổng kiểm định 3**. Đích đến: địa chỉ HTTPS công khai, mở trên trình duyệt có ổ khóa.

![Mô hình buổi học: viết Caddyfile, có tên miền, mở port, Caddy xin chứng chỉ, ổ khóa](img/r4.jpg)
*Hình: Slide 04/26 – Mô hình buổi học (nguồn: slide reverse_proxy_https)*

## 10.1 Reverse proxy [Slide]

- Reverse proxy là lớp **đứng trước ứng dụng**, nhận request từ Internet rồi chuyển vào ứng dụng bên trong.
- Vì sao cần:
  - **Định tuyến:** chuyển request tới đúng ứng dụng xử lý.
  - **Lo mã hóa HTTPS thay ứng dụng (TLS termination):** reverse proxy mã hóa/giải mã; ứng dụng bên trong chỉ cần chạy HTTP thường.

![Reverse proxy là gì](img/r5.jpg)
*Hình: Slide 05/26 – Internet → reverse proxy → ứng dụng (nguồn: slide reverse_proxy_https)*

**[Mở rộng – V3]**

![Forward proxy và reverse proxy](img/proxy.svg)
*Hình: forward proxy và reverse proxy (tự vẽ theo V3)*

- **Forward proxy** đứng phía client, thay client đi ra ngoài (proxy công ty, VPN): server không biết client thật.
- **Reverse proxy** đứng phía server, thay server nhận request: client không biết phía sau có bao nhiêu server.
- Việc khác reverse proxy làm được (ngoài slide): cân bằng tải, cache, nén, chặn tấn công, ẩn IP và cổng thật của app.
- **Câu từng sai ở giữa kỳ:** Caddy nhận HTTPS rồi chuyển **HTTP nội bộ** vào app; app không tự làm HTTPS.
- Chỉ Caddy mở cổng ra ngoài → cổng 8000 của app không mở trong Security Group.

## 10.2 HTTPS và chứng chỉ [Slide]

- **HTTP + mã hóa = HTTPS**; dữ liệu giữa trình duyệt và máy chủ được bảo vệ.
- **Chứng chỉ:** chứng minh danh tính của trang và cho phép mã hóa HTTPS.
- **Let's Encrypt:** tổ chức cấp chứng chỉ HTTPS **miễn phí**.
- **Ổ khóa** trên thanh địa chỉ = chứng chỉ hợp lệ và dữ liệu đang được mã hóa.

![Một chứng chỉ gồm gì và bắt tay TLS](img/r9.jpg)
*Hình: Slide 09/26 – Nội dung chứng chỉ và bắt tay TLS (nguồn: slide reverse_proxy_https)*

**[Mở rộng – V4]**

- HTTPS bảo vệ 3 thứ: **bí mật** (không đọc trộm được), **toàn vẹn** (không sửa giữa đường được), **xác thực** (đúng trang thật).
- Cổng mặc định: HTTP 80, HTTPS 443. TLS là tên mới của SSL.
- Chứng chỉ X.509 gồm: tên miền (Subject/SAN), public key của server, tổ chức cấp (Issuer), hạn dùng (Let's Encrypt: 90 ngày), chữ ký số của CA.
- **Chuỗi tin cậy:** trình duyệt có sẵn root CA → root ký intermediate → intermediate ký chứng chỉ của trang.
- **Bắt tay TLS (tóm tắt):**
  1. Client hello: gửi các thuật toán hỗ trợ.
  2. Server hello: gửi chứng chỉ.
  3. Client kiểm tra chữ ký CA, tên miền khớp, còn hạn.
  4. Trao đổi khóa (ECDHE) tạo **khóa phiên đối xứng**.
  5. Dữ liệu sau đó mã hóa đối xứng (nhanh).
- Mã hóa bất đối xứng chỉ dùng lúc bắt tay; dữ liệu thật dùng mã hóa đối xứng.
- So với SSH (buổi 8): cùng ý tưởng public/private key, nhưng SSH tin máy chủ bằng known_hosts (tin ở lần đầu), HTTPS tin bằng CA.

## 10.3 Caddy [Slide]

- Caddy là reverse proxy **tự cấp và tự gia hạn** HTTPS qua Let's Encrypt → không phải tự xin, tự cài chứng chỉ.
- Caddyfile tối giản:

```
myapp.example.com {
    reverse_proxy localhost:8000
}
```

- Dòng đầu: **tên miền**. Dòng trong: **địa chỉ ứng dụng** mà Caddy chuyển request tới.
- Sửa và nạp lại trên instance:

```bash
sudo nano /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

- Khi khởi động, Caddy tự xin chứng chỉ cho tên miền trong Caddyfile và tự gia hạn khi sắp hết hạn.

![Cách Caddy tự cấp HTTPS](img/r14.jpg)
*Hình: Slide 14/26 – Vòng khởi động → xin chứng chỉ → phục vụ → gia hạn (nguồn: slide reverse_proxy_https)*

**[Mở rộng – D5]**

- **Automatic HTTPS:** khối site có tên miền thật → Caddy xin chứng chỉ, nghe 443, **tự chuyển hướng HTTP → HTTPS**, tự gia hạn (khi chứng chỉ còn khoảng 1/3 thời hạn).
- Điều kiện: tên miền trỏ đúng IP, cổng 80 và 443 mở từ ngoài, Caddy bind được hai cổng.
- Site `localhost`: Caddy tự cấp chứng chỉ **nội bộ** → phải dùng `curl -k`.
- `reload` nạp lại cấu hình không ngắt kết nối; sai cú pháp thì báo lỗi và giữ cấu hình cũ. Kiểm trước: `caddy validate --config /etc/caddy/Caddyfile`.

| | Caddy cài thẳng lên EC2 (slide) | Caddy chạy trong Docker Compose |
|---|---|---|
| Upstream trong Caddyfile | `localhost:8000` (app publish cổng 8000 ra máy) | `api:8000` (gọi theo tên service) |
| Lưu chứng chỉ | Tự lưu trên đĩa máy | Cần volume `caddy_data:/data`, không có thì mỗi lần tạo lại container lại xin chứng chỉ → dễ chạm rate limit |

- V5 dùng Nginx + certbot: cùng ý tưởng nhưng tự viết `proxy_pass` và tự chạy certbot. Đi thi trả lời theo Caddy.

## 10.4 Tên miền và trỏ về instance [Slide]

- Let's Encrypt cấp chứng chỉ **cho tên miền, không cấp cho IP thuần** → cần tên miền trỏ về IP của instance.
- **Bản ghi A** trỏ tên miền tới một IPv4; khi gõ tên miền, DNS trả về IP để trình duyệt biết đi đâu.
- **nip.io:** ghép IP vào tên miền, không phải cấu hình gì: `203.0.113.25.nip.io`.
- **Tên miền riêng:** vào trang quản lý tên miền, thêm bản ghi A trỏ về IP công khai của instance.

![Tên miền trỏ về IP: trình duyệt hỏi DNS, DNS trả bản ghi A, trình duyệt đi tới instance](img/r16.jpg)
*Hình: Slide 16/26 – Phân giải DNS qua bản ghi A (nguồn: slide reverse_proxy_https)*

**[Mở rộng – D6 và DNS]**

- nip.io là máy chủ DNS đặc biệt: đọc IP nằm trong tên được hỏi rồi trả về chính IP đó. Dạng `203-0-113-25.nip.io` cũng được.
- Bản ghi: A → IPv4, AAAA → IPv6, CNAME → bí danh sang tên khác. TTL = thời gian cache, đổi bản ghi có thể chờ mới thấy.
- Kiểm tra: `dig +short tên-miền` hoặc `nslookup tên-miền` phải ra đúng Public IP của EC2.
- Stop/start EC2 làm đổi IP (không có Elastic IP) → phải sửa chuỗi nip.io / bản ghi A. Đây là nguyên nhân hay gặp của lỗi "tên miền trỏ sai".

## 10.5 Đưa toàn hệ thống ra Internet [Slide]

### Let's Encrypt xác minh quyền sở hữu tên miền
Let's Encrypt gửi request tới tên miền **qua port 80**; Caddy tự trả lời đúng; Let's Encrypt xác nhận rồi mới cấp chứng chỉ.

![Let's Encrypt xác minh qua port 80](img/r19.jpg)
*Hình: Slide 19/26 – Thử thách xác minh qua port 80 (nguồn: slide reverse_proxy_https)*

**[Mở rộng]** Đây là giao thức **ACME**, kiểu **HTTP-01 challenge**: Let's Encrypt đưa token → Caddy đặt nó tại `http://<tên-miền>/.well-known/acme-challenge/<token>` → máy chủ Let's Encrypt truy cập qua cổng 80, đọc đúng thì chứng minh bạn kiểm soát máy mà tên miền trỏ tới.

- **Let's Encrypt chỉ cấp chứng chỉ, không chuyển tiếp request** (câu từng sai ở giữa kỳ). Request của người dùng chỉ đi qua Caddy.
- Let's Encrypt gần đây có bắt đầu cấp chứng chỉ ngắn hạn cho IP, nhưng slide nói không cấp → đi thi theo slide.

### Mở port cho HTTPS
Trong Security Group chỉ mở **80 và 443** ra Internet; **không mở port của ứng dụng** (ví dụ 8000).

| Port | Giao thức | Nguồn | Mục đích |
|---|---|---|---|
| 80 | TCP | 0.0.0.0/0 | Cho Let's Encrypt cấp chứng chỉ (và chuyển hướng HTTP → HTTPS) |
| 443 | TCP | 0.0.0.0/0 | Cho người dùng truy cập HTTPS |
| 8000 | — | — | **Không thêm rule** |

Port 22 vẫn chỉ mở cho My IP như buổi 8.

![Inbound rule port 80, 443](img/r21.jpg)
*Hình: Slide 21/26 – Bảng inbound rule (nguồn: slide reverse_proxy_https)*

### Toàn hệ thống qua HTTPS công khai
Caddy đứng trước, nhận request từ Internet qua HTTPS rồi chuyển vào stack; người dùng truy cập ứng dụng LLM qua một địa chỉ HTTPS công khai.

![Toàn hệ thống: Internet → Caddy (HTTPS) → ứng dụng LLM (HTTP)](img/r22.jpg)
*Hình: Slide 22/26 – Toàn hệ thống (nguồn: slide reverse_proxy_https)*

## 10.6 Chẩn đoán: 3 lỗi khi chứng chỉ không cấp được [Slide]

| Lỗi | Triệu chứng | Cách sửa |
|---|---|---|
| **Port 80 đóng** | Let's Encrypt không xác minh được; log Caddy báo lỗi cấp chứng chỉ (thường timeout) | Mở port 80 |
| **Tên miền chưa trỏ đúng** | Thử thách gửi sai chỗ | Kiểm tra bản ghi A hoặc chuỗi nip.io đúng IP |
| **Chạm rate limit** | Xin quá nhiều lần, Let's Encrypt tạm không cấp | Dùng tên miền con mới hoặc chờ hết giới hạn |

Đọc log chung cho cả ba: `sudo journalctl -u caddy -f` (`-u` lọc theo unit systemd, `-f` theo dõi liên tục).

![Ba lỗi thường gặp](img/r23.jpg)
*Hình: Slide 23/26 (nguồn: slide reverse_proxy_https)*

**[Mở rộng]** Rate limit tính theo tên miền đã đăng ký và theo bộ tên giống hệt nhau; hay bị khi container Caddy không có volume `/data`. Khi thử nghiệm có thể dùng môi trường staging của Let's Encrypt.

## 10.7 Kiểm tra đạt (cổng kiểm định 3) và bài lab [Slide]

1. Mở địa chỉ HTTPS trên trình duyệt, thấy ổ khóa.
2. `curl -v https://tên-miền` → thấy bắt tay TLS, chứng chỉ (subject, issuer, expire date) và `HTTP/2 200`.
3. Xem hạn chứng chỉ (bấm ổ khóa, hoặc **[Mở rộng]**:
   `echo | openssl s_client -connect tên-miền:443 -servername tên-miền 2>/dev/null | openssl x509 -noout -dates`).

Bài lab: (1) cấu hình Caddy trên instance với Caddyfile tối giản; (2) tên miền trỏ về IP instance (nip.io hoặc riêng); (3) truy cập ứng dụng LLM qua HTTPS công khai có ổ khóa.

## 10.8 Thuật ngữ tiếng Anh

reverse proxy, forward proxy, upstream, TLS termination, certificate, Certificate Authority (CA), chain of trust, TLS handshake, symmetric / asymmetric encryption, ACME, HTTP-01 challenge, domain validation, A record, DNS resolution, rate limit, automatic HTTPS, renewal.

## 10.9 Câu tự kiểm tra

1. Reverse proxy làm 2 việc gì theo slide? → **Định tuyến; TLS termination.**
2. Caddy chuyển gì vào app? → **HTTP thường (nội bộ), không phải HTTPS.**
3. Let's Encrypt có chuyển tiếp request của người dùng không? → **Không, chỉ cấp chứng chỉ.**
4. Vì sao cần tên miền? → **Let's Encrypt không cấp cho IP thuần.**
5. Let's Encrypt xác minh qua port nào? → **80.**
6. Mở những port nào trong SG? → **80 và 443 cho 0.0.0.0/0; không mở 8000; 22 chỉ My IP.**
7. Caddyfile tối giản? → `tên-miền { reverse_proxy localhost:8000 }`.
8. Nạp lại cấu hình? → `sudo systemctl reload caddy`. Đọc log? → `sudo journalctl -u caddy -f`.
9. Ba lỗi cấp chứng chỉ? → **Port 80 đóng; tên miền trỏ sai; rate limit.**
10. Caddy trong compose ghi upstream thế nào? → `api:8000` (tên service), khác `localhost:8000` khi cài thẳng.
11. Lệnh kiểm tra chứng chỉ theo slide? → `curl -v https://tên-miền`.
