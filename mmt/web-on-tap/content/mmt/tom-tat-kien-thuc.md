---
title: Tóm tắt kiến thức Mạng máy tính
nguon: Slide INT1336 + Kurose 8e
cap_nhat: 2026-12-20
---

# Tóm tắt kiến thức Mạng máy tính (INT1336)

Bản này là "bản đồ" để đọc trước khi lật flashcard. Mỗi mục có độ ưu tiên (Priority 3 = chắc chắn ra thi), trang slide và mục Kurose 8e tương ứng. Khi slide và Kurose khác nhau, dòng có dấu ⚠️ và **thi theo slide**. Số trang PDF của sách Kurose = số trang in + 11.

<a id="c1"></a>
## c1 · Tổng quan mạng

<a id="c1-khai-niem"></a>
### Khái niệm mạng máy tính và giao thức
*Priority: 3 · Slide: chuong 1 tr. 3–5, 10–11 · Kurose §1.1.3*

Mạng máy tính là tập hợp các máy tính nối với nhau bằng **đường truyền vật lý** theo một **kiến trúc mạng**. Kiến trúc mạng gồm **hình trạng (topology)**, tức cấu trúc vật lý, và **giao thức (protocol)**, tức quy tắc truyền thông. Mạng được thiết kế theo quan điểm **có cấu trúc đa tầng**.

Giao thức quy định **định dạng, thứ tự** thông điệp gửi/nhận giữa các thực thể mạng và **hành động** khi truyền/nhận. Hai máy khác loại truyền thông được với nhau nếu dùng **cùng giao thức** (ví dụ TCP/IP). Đơn vị đo tốc độ truyền là **bps** (bit per second).

<a id="c1-topology"></a>
### Hình trạng mạng (topology)
*Priority: 3 · Slide: chuong 1 tr. 9 · Không có trong Kurose 8e*

| Topology | Đặc điểm | Ưu / nhược |
|---|---|---|
| Bus | Mọi nút nối trên **một đường truyền chung**, truy nhập ngẫu nhiên (CSMA/CD) | Ít cáp · đứt trục là sập, đụng độ |
| Ring | Mỗi nút nối 2 nút kề thành vòng kín | Một nút hỏng ảnh hưởng vòng |
| Star | Có **nút trung tâm** (hub/switch), các nút khác nối vào | Một trạm hỏng **chỉ ảnh hưởng trạm đó** · **tốn cáp** về trung tâm |
| Mesh | **Mọi cặp** thiết bị có đường nối trực tiếp | Tin cậy nhất, tốn cáp nhất |
| Extended star, hierarchical | Nhiều sao nối nhau / hình cây | Mở rộng được |

<a id="c1-phan-loai"></a>
### Phân loại mạng
*Priority: 3 · Slide: chuong 1 tr. 12–16 · Không có trong Kurose 8e*

Theo quy mô: **LAN** (tòa nhà, công sở) → **MAN** (đô thị) → **WAN** (quốc gia, lục địa) → **GAN** (toàn cầu, ví dụ Internet). WAN có **tỷ lệ lỗi cao hơn** LAN. Theo kỹ thuật chuyển mạch: kênh, thông báo, gói.

**Mạng điểm-điểm**: nối từng cặp node theo một hình học xác định; node trung gian nhận, lưu tạm, gửi tiếp (lưu và chuyển tiếp). Nhược điểm: hiệu suất thấp, **trễ lớn**, tốn thời gian thiết lập và xử lý tại node. **Mạng quảng bá**: mọi node truy nhập chung một đường truyền.

<a id="c1-chuyen-mach"></a>
### Chuyển mạch kênh, thông báo, gói
*Priority: 3 · Slide: chuong 1 tr. 17–19 · Kurose §1.3.1–1.3.2*

| | Chuyển mạch kênh | Chuyển mạch thông báo | Chuyển mạch gói |
|---|---|---|---|
| Cách làm | Dành riêng **đường truyền vật lý**, 3 giai đoạn: thiết lập → truyền → giải phóng | Mỗi nút lưu trọn thông báo rồi chuyển | Chia thành gói nhỏ, mỗi gói đi độc lập, lưu và chuyển tiếp |
| Ví dụ | Điện thoại truyền thống (FDM, TDM) | Thư điện tử kiểu cũ | Internet |

> ⚠️ Kurose không nói "chuyển mạch thông báo". ATM dùng **tế bào (cell) độ dài cố định 53 byte**, đó là điểm phân biệt cell với gói.

<a id="c1-internet"></a>
### Internet: biên, lõi, cấu trúc
*Priority: 2 · Slide: chuong 1 tr. 29–51 · Kurose §1.1–1.3.3*

Internet là **"mạng của các mạng"**. Chuẩn Internet là **RFC**, do **IETF** ban hành. Phần biên gồm host (client, server) và mạng truy nhập (DSL, cable, FTTx, Ethernet, WiFi, 4G/5G). Phần lõi là lưới router với hai chức năng: **chuyển tiếp (forwarding)** cục bộ theo bảng và **định tuyến (routing)** toàn cục.

Cấu trúc: ISP truy nhập → ISP khu vực → **ISP lớp 1**; các ISP nối nhau qua **IXP** và peering; mạng nội dung (Google) đi tắt. Việt Nam chính thức kết nối Internet năm **1997**.

<a id="c1-tre"></a>
### Bốn loại trễ
*Priority: 3 · Slide: chuong 1 tr. 52–55 · Kurose §1.4.1*

**d_nodal = d_proc + d_queue + d_trans + d_prop**

| Trễ | Công thức / nguyên nhân | Phụ thuộc |
|---|---|---|
| Xử lý (processing) | Kiểm tra lỗi bit, chọn liên kết ra; < 1 ms | Router |
| Hàng đợi (queuing) | Chờ ở đầu ra; tăng vọt khi cường độ L·a/R → 1 | Mức tắc nghẽn |
| Truyền (transmission) | **d_trans = L / R** | Kích thước gói, băng thông; **không** phụ thuộc khoảng cách |
| Lan truyền (propagation) | **d_prop = d / s**, s ≈ 2×10⁸ m/s | Khoảng cách; **không** phụ thuộc kích thước gói |

> ⚠️ Đổi byte sang bit trước khi chia: 1.000 byte qua 1 Mbps = 8.000 / 10⁶ = 8 ms.

<a id="c1-thong-luong"></a>
### Thông lượng và mất gói
*Priority: 2 · Slide: chuong 1 tr. 42, 57–59 · Kurose §1.4.2–1.4.4*

**Thông lượng (throughput)**: tốc độ (bit/giây) truyền dữ liệu thực tế giữa gửi và nhận. Thông lượng đầu-cuối = **min(R1, R2, …)**; liên kết nhỏ nhất là **nút cổ chai (bottleneck)**. Bộ đệm router hữu hạn: khi đầy, gói đến bị **mất**. Store-and-forward: P gói qua N liên kết mất (N + P − 1)·L/R.

<a id="c1-duong-truyen"></a>
### Đặc tính đường truyền
*Priority: 3 · Slide: Bai-5_Moi-truong-truyen-dan tr. 9–10 · Không có trong Kurose 8e*

| Thuật ngữ | Định nghĩa theo ngân hàng đề |
|---|---|
| Giải thông (bandwidth) | Độ đo **phạm vi tần số** mà đường truyền đáp ứng được |
| Thông lượng (throughput) | **Tốc độ truyền dữ liệu** thực tế trên đường truyền |
| Độ suy hao (attenuation) | Độ đo sự **yếu đi của tín hiệu** trên đường truyền |
| Nhiễu điện từ (EMI) | Độ đo ảnh hưởng của **tiếng ồn điện từ bên ngoài** |
| Dải cơ sở (baseband) | **Toàn bộ** khả năng đường truyền dành cho **một kênh** |
| Dải rộng (broadband) | **Nhiều kênh** cùng chia sẻ giải thông |

<a id="c1-nhi-phan"></a>
### Đổi cơ số
*Priority: 2 · Slide: Bai-4_Dia-chi-IP · Không có mục riêng trong Kurose*

Trọng số 8 bit: 128, 64, 32, 16, 8, 4, 2, 1. Ví dụ: 125 = 01111101; 164 = 10100100; 111 = 01101111; 11101101₂ = ED₁₆ (mỗi 4 bit một chữ số hex).

<a id="c1-lich-su"></a>
### Lịch sử Internet
*Priority: 1 · Slide: chuong 1 tr. 71–77 · Kurose §1.7*

1969 ARPAnet nút đầu tiên · 1974 Cerf và Kahn (liên mạng) · 1976 Ethernet · 1983 triển khai TCP/IP, DNS · đầu 1990 Web (Berners-Lee) · 1997 Việt Nam kết nối Internet.

<a id="c2"></a>
## c2 · Mô hình OSI và TCP/IP

<a id="c2-osi-tang"></a>
### Bảy tầng OSI
*Priority: 3 · Slide: chuong 1 tr. 20–23 · Kurose §1.5.1*

OSI do **ISO** đưa ra, **7 tầng**, từ dưới lên: **Vật lý – Liên kết dữ liệu – Mạng – Giao vận – Phiên – Trình diễn – Ứng dụng** (Physical, Data Link, Network, Transport, Session, Presentation, Application). Tầng N **cung cấp dịch vụ cho tầng N+1** và dùng dịch vụ của tầng N−1. Dữ liệu đi qua các tầng được **đóng gói (encapsulation)**: mỗi tầng thêm header, tầng liên kết thêm cả trailer.

<a id="c2-osi-chuc-nang"></a>
### Chức năng từng tầng OSI
*Priority: 3 · Slide: chuong 1 tr. 21–22 · Kurose §1.5.1*

| Tầng | Chức năng hay hỏi |
|---|---|
| 7 Ứng dụng | **Giao diện giữa người dùng và môi trường OSI**, cung cấp phương tiện truy nhập mạng |
| 6 Trình diễn | **Chuyển đổi cú pháp**: mã hóa, nén, định dạng (JPG, ASCII/Unicode) |
| 5 Phiên | **Thiết lập, duy trì, hủy phiên** (hội thoại, giao dịch) giữa các ứng dụng |
| 4 Giao vận | Truyền **end-to-end** giữa các tiến trình, kiểm soát lỗi/luồng đầu-cuối |
| 3 Mạng | **Chọn đường** (định tuyến) và chuyển tiếp theo IP đích |
| 2 Liên kết dữ liệu | **Tạo khung (frame)**, địa chỉ vật lý, kiểm soát lỗi và luồng từng chặng |
| 1 Vật lý | Truyền **chuỗi bit** qua môi trường, làm việc với **tín hiệu điện** |

<a id="c2-pdu"></a>
### Đơn vị dữ liệu (PDU)
*Priority: 3 · Slide: chuong 1 tr. 22, 27 · Kurose §1.5.2, Fig 1.24*

| Tầng | PDU |
|---|---|
| Ứng dụng, trình diễn, phiên | Data / thông điệp (message) |
| Giao vận | Segment (đoạn) |
| Mạng / Internet | Packet, datagram (gói) |
| Liên kết dữ liệu | Frame (khung) |
| Vật lý | Bit |

Thứ tự trong TCP/IP: **Data → Segment → Packet → Frame → Bit**. Switch xử lý tới tầng 2, router tới tầng 3, host xử lý đủ mọi tầng.

<a id="c2-tcpip"></a>
### Mô hình TCP/IP
*Priority: 3 · Slide: chuong 1 tr. 24–28 · Kurose §1.5.1, Fig 1.23*

| TCP/IP (slide, 4 tầng) | Tương ứng OSI | Giao thức |
|---|---|---|
| Ứng dụng (Application) | 5, 6, 7 | HTTP, FTP, SMTP, DNS |
| Giao vận (Transport, host-to-host) | 4 | TCP, UDP |
| Liên mạng (Internet) | 3 | IP, ICMP, ARP (theo ngân hàng) |
| Truy nhập mạng (Network Access) | 1, 2 | Ethernet, LAN, WAN |

> ⚠️ Slide và ngân hàng: TCP/IP có **4 tầng**. Kurose dùng mô hình **5 tầng** (tách liên kết và vật lý). Mô hình Internet không có tầng trình diễn nên mã hóa ký tự (Unicode) thuộc tầng **ứng dụng**.

<a id="c3"></a>
## c3 · Tầng ứng dụng

<a id="c3-kien-truc"></a>
### Kiến trúc client-server và P2P
*Priority: 3 · Slide: chuong 2 tr. 6–8 · Kurose §2.1.1*

**Client-server**: server luôn bật, **IP cố định**, thường ở trung tâm dữ liệu; client kết nối không liên tục, IP có thể đổi, không nói chuyện trực tiếp với nhau. Ví dụ: **Web, Email**, FTP, Telnet. **P2P**: không có server luôn bật, các peer nói chuyện trực tiếp, vừa yêu cầu vừa phục vụ, **tự mở rộng** nhưng **quản lý phức tạp**. Ví dụ: BitTorrent, **Skype**. Ứng dụng chỉ chạy ở **hệ thống đầu cuối**, không chạy trên router.

<a id="c3-socket"></a>
### Tiến trình, socket, định danh tiến trình
*Priority: 3 · Slide: chuong 2 tr. 9–11 · Kurose §2.1.2*

Tiến trình client khởi tạo truyền thông, tiến trình server chờ được liên hệ. **Socket** là "cửa" giữa tiến trình ứng dụng và tầng giao vận. Định danh tiến trình = **địa chỉ IP + số hiệu cổng**; chỉ IP thì không đủ vì một host chạy nhiều tiến trình.

<a id="c3-dich-vu-giao-van"></a>
### Ứng dụng nào dùng TCP, ứng dụng nào dùng UDP
*Priority: 3 · Slide: chuong 2 tr. 13–17 · Kurose §2.1.3–2.1.4*

| Dùng TCP | Dùng UDP |
|---|---|
| **Web (HTTP), truyền file (FTP), Email (SMTP), Telnet** | **DNS**, SNMP, **hội thảo từ xa, điện thoại Internet, streaming** |

TCP và UDP đều **không đảm bảo** độ trễ, băng thông tối thiểu hay bảo mật. Bảo mật thêm bằng **TLS/SSL** ở tầng ứng dụng.

<a id="c3-cong"></a>
### Cổng dịch vụ hay gặp
*Priority: 3 · Slide: chuong 2, chuong 3 tr. 8–15 · Kurose §2.2–2.4*

| Dịch vụ | Cổng | Giao vận | Dịch vụ | Cổng | Giao vận |
|---|---|---|---|---|---|
| FTP dữ liệu / điều khiển | 20 / 21 | TCP | DNS | 53 | UDP |
| SSH | 22 | TCP | DHCP server / client | 67 / 68 | UDP |
| Telnet | 23 | TCP | HTTP | 80 | TCP |
| SMTP | 25 | TCP | POP3 | 110 | TCP |
| HTTPS | 443 | TCP | IMAP | 143 | TCP |

Cổng 0–1023 là cổng phổ biến (well-known). Gõ `:3000` sau tên web nghĩa là **không dùng cổng mặc định** 80.

<a id="c3-http"></a>
### HTTP và Web
*Priority: 3 · Slide: chuong 2 tr. 19–26 · Kurose §2.2.1–2.2.2*

Trang web = tệp **HTML** cơ bản + các **đối tượng** tham chiếu, mỗi đối tượng có một **URL** (tên host + đường dẫn, ví dụ www.someschool.edu/someDept/pic.gif). **HTTP** (HyperText Transfer Protocol) là giao thức **tầng ứng dụng**, client-server (client là **trình duyệt**), chạy trên **TCP cổng 80**, **không trạng thái (stateless)**.

**RTT** = thời gian một gói nhỏ đi từ client tới server **và quay lại**. HTTP **không liên tục** (HTTP/1.0): mỗi đối tượng một kết nối TCP, mất **2 RTT + thời gian truyền**. HTTP **liên tục** (HTTP/1.1): giữ kết nối, khoảng 1 RTT mỗi đối tượng.

<a id="c3-http-thong-diep"></a>
### Thông điệp HTTP, phương thức, mã trạng thái
*Priority: 3 · Slide: chuong 2 tr. 27–30 · Kurose §2.2.3*

Thông điệp dạng ASCII, dòng đầu có phiên bản: `GET /index.html HTTP/1.1`. Phương thức: GET, POST, HEAD (HTTP/1.0); PUT, DELETE (thêm ở HTTP/1.1).

| Mã | Ý nghĩa |
|---|---|
| 200 OK | Thành công |
| 301 Moved Permanently | Đối tượng đã chuyển, URL mới ở `Location:` |
| 304 Not Modified | Bản trong cache còn mới (GET có điều kiện) |
| 400 Bad Request | Server **không hiểu** yêu cầu |
| 404 Not Found | **Đối tượng không có** trên server |
| 505 HTTP Version Not Supported | Không hỗ trợ phiên bản |

<a id="c3-cookie-cache"></a>
### Cookie và web cache
*Priority: 2 · Slide: chuong 2 tr. 31–35 · Kurose §2.2.4–2.2.5*

**Cookie** giữ trạng thái người dùng, 4 thành phần: dòng `Set-cookie:` trong đáp ứng, dòng `Cookie:` trong yêu cầu, tệp cookie do trình duyệt quản lý, CSDL ở website. **Web cache (proxy)** trả lời thay server gốc: **giảm thời gian đáp ứng** và **giảm lưu lượng** liên kết truy nhập. Cache kiểm tra bản sao bằng **GET có điều kiện**: gửi `If-Modified-Since`, server trả `304 Not Modified` nếu chưa đổi (dựa trên `Last-Modified`).

<a id="c3-ftp"></a>
### FTP
*Priority: 3 · Slide: chuong 2 tr. 37–39 · Không có trong Kurose 8e*

FTP (File Transfer Protocol) dùng **hai kết nối TCP**: **điều khiển cổng 21** ("ngoài băng", out-of-band) và **dữ liệu cổng 20** (mỗi file một kết nối). FTP server **giữ trạng thái** (thư mục hiện hành), khác HTTP. Lệnh: USER, PASS, LIST, RETR, STOR. Trong ftp dòng lệnh, dấu **`!`** chạy lệnh trên máy cục bộ (`!md test`).

> ⚠️ FTP là TCP 20/21. "FTP: UDP port 22" là sai; 22 là SSH.

<a id="c3-email"></a>
### Thư điện tử: SMTP, POP3, IMAP
*Priority: 3 · Slide: chuong 2 tr. 41–49 · Kurose §2.3*

Ba thành phần: **user agent**, **mail server**, **SMTP**. **SMTP** dùng **TCP cổng 25**, chuyển thư **giữa các mail server** (và từ máy gửi lên server), thông điệp **ASCII 7-bit**, kết thúc bằng CRLF.CRLF. HTTP là **kéo (pull)**, SMTP là **đẩy (push)**. Lấy thư về dùng giao thức truy nhập: **POP3 cổng 110** (cấp phép → giao dịch → cập nhật, không giữ trạng thái giữa phiên), **IMAP cổng 143** (giữ thư và thư mục trên server, có trạng thái), hoặc HTTP (webmail).

<a id="c3-dns"></a>
### DNS: chức năng và phân cấp
*Priority: 3 · Slide: chuong 2 tr. 51–59 · Kurose §2.4.1–2.4.2*

DNS là **CSDL phân tán, phân cấp** và giao thức tầng ứng dụng để **phân giải tên miền ↔ IP**; chạy trên **UDP cổng 53**. Dịch vụ: dịch tên, bí danh host, bí danh mail server, phân tán tải. Không tập trung hóa vì: một điểm lỗi, lưu lượng lớn, CSDL ở xa, khó bảo trì. Phân cấp: **root → TLD (.com, .vn) → server có thẩm quyền**; **server cục bộ** của ISP làm proxy và cache (hết hạn theo TTL).

**Truy vấn lặp**: server được hỏi trả về "hãy hỏi server kia". **Truy vấn đệ quy**: server được hỏi tự đi hỏi tiếp và trả kết quả cuối. Khách hàng của một ISP bị chuyển hướng sai → nghi **DNS server của ISP** (đầu độc cache).

<a id="c3-dns-rr"></a>
### Bản ghi tài nguyên DNS (RR)
*Priority: 3 · Slide: chuong 2 tr. 60–63 · Kurose §2.4.3*

Định dạng RR: **(name, value, type, ttl)**.

| Type | name | value |
|---|---|---|
| A | Tên host | Địa chỉ IP |
| NS | Tên miền | **Tên host** của server có thẩm quyền |
| CNAME | **Bí danh** (tên rút gọn) | **Tên chuẩn** (thật) |
| MX | Tên miền | Tên mail server |

> ⚠️ Bản ghi NS có value là **tên**, không phải IP. (cnn.com, r1.infor.cnn.com, CNAME): cnn.com là tên rút gọn của r1.infor.cnn.com.

<a id="c3-p2p"></a>
### P2P và BitTorrent
*Priority: 1 · Slide: chuong 2 tr. 66–69 · Kurose §2.5*

File chia thành **chunk 256 KB**; **tracker** theo dõi peer trong torrent. Xin chunk **hiếm nhất trước**; gửi theo **tit-for-tat** cho 4 peer gửi mình nhanh nhất (xét lại mỗi 10 s), mỗi 30 s mở thêm một peer ngẫu nhiên.

<a id="c4"></a>
## c4 · Tầng giao vận

<a id="c4-dich-vu"></a>
### Dịch vụ tầng giao vận
*Priority: 3 · Slide: chuong 3 tr. 4–6 · Kurose §3.1*

Tầng giao vận cung cấp **truyền thông logic giữa các tiến trình** trên các host khác nhau; tầng mạng cung cấp truyền thông logic **giữa các host**. Giao thức giao vận chạy **ở hệ thống đầu cuối**, không chạy trên router. Hai giao thức: **TCP** và **UDP**, cùng ở **tầng 4** OSI.

<a id="c4-ghep-kenh"></a>
### Ghép kênh, phân kênh và socket
*Priority: 3 · Slide: chuong 3 tr. 8–14 · Kurose §3.2*

Ghép kênh (bên gửi): gom dữ liệu từ nhiều socket, thêm header. Phân kênh (bên nhận): dùng **số cổng** đưa segment tới đúng socket. Cổng nguồn và đích mỗi trường **16 bit**.

| Socket | Xác định bởi |
|---|---|
| UDP | **(IP đích, cổng đích)**: khác nguồn vẫn vào cùng socket |
| TCP | **Bộ 4 (IP nguồn, cổng nguồn, IP đích, cổng đích)** |

<a id="c4-udp"></a>
### UDP
*Priority: 3 · Slide: chuong 3 tr. 16–18 · Kurose §3.3*

UDP **không kết nối**, "best effort": segment có thể mất, sai thứ tự; không bắt tay, không điều khiển luồng hay tắc nghẽn. **Header 8 byte, 4 trường 16 bit**: cổng nguồn (byte 1–2), cổng đích (byte 3–4), **length** (độ dài **cả segment gồm header**), checksum. Dữ liệu bắt đầu từ **byte thứ 9**. Dùng cho DNS, SNMP, streaming. Ngân hàng mô tả: "UDP = IP/ICMP + phân kênh theo cổng".

> ⚠️ Length = 150 thì dữ liệu = 150 − 8 = 142 byte.

<a id="c4-checksum"></a>
### Internet checksum
*Priority: 3 · Slide: chuong 3 tr. 18–19 · Kurose §3.3.2*

Chia dữ liệu thành các số **16 bit**, cộng lại; **bit nhớ tràn cộng vòng** vào kết quả; lấy **bù 1** được checksum (16 bit). Bên nhận cộng tất cả kể cả checksum: được toàn 1 thì không phát hiện lỗi (vẫn có thể có lỗi chưa phát hiện).

<a id="c4-rdt"></a>
### Nguyên lý truyền tin cậy (rdt)
*Priority: 2 · Slide: chuong 3 tr. 21–41 · Kurose §3.4.1*

rdt cần thiết vì kênh bên dưới **không tin cậy**; độ phức tạp của rdt phụ thuộc **đặc tính của kênh**.

| Phiên bản | Kênh | Cơ chế thêm |
|---|---|---|
| rdt1.0 | Tin cậy hoàn toàn | Không cần gì |
| rdt2.0 | Lỗi bit | Checksum, ACK/NAK, truyền lại (dừng và chờ) |
| rdt2.1 | ACK/NAK có thể hỏng | Số thứ tự 0/1 |
| rdt2.2 | Như 2.1 | Không cần NAK (ACK trùng = NAK) |
| rdt3.0 | Lỗi bit **và mất gói** | **Bộ định thời (timer)**, giao thức bit luân phiên |

<a id="c4-hieu-suat"></a>
### Hiệu suất dừng-và-chờ và pipelining
*Priority: 3 · Slide: chuong 3 tr. 42–46 · Kurose §3.4.2*

**U_sender = (L/R) / (RTT + L/R)**. Ví dụ: 1 Gbps, L = 8.000 bit, RTT = 30 ms → L/R = 0,008 ms, U ≈ 0,00027. **Pipelining** N gói nhân hiệu suất lên N lần: U = N·(L/R) / (RTT + L/R).

<a id="c4-gbn-sr"></a>
### Go-Back-N và Selective Repeat
*Priority: 3 · Slide: chuong 3 tr. 47–55 · Kurose §3.4.3–3.4.4*

| | Go-Back-N | Selective Repeat |
|---|---|---|
| ACK | **Tích lũy** | Riêng từng gói |
| Timer | **Một** cho gói cũ nhất | **Mỗi gói một** |
| Khi timeout | Gửi lại gói đó **và mọi gói sau** | **Chỉ gửi lại gói đó** |
| Gói sai thứ tự ở bên nhận | **Hủy** | **Đệm lại** |

> ⚠️ SR: kích thước cửa sổ ≤ **một nửa** không gian số thứ tự, nếu không bên nhận lẫn gói mới với gói cũ.

<a id="c4-tcp-segment"></a>
### Cấu trúc segment TCP
*Priority: 3 · Slide: chuong 3 tr. 57–58 · Kurose §3.5.1–3.5.2*

TCP: điểm-tới-điểm, **hướng kết nối**, dòng byte **tin cậy, đúng thứ tự**, song công, có điều khiển luồng và tắc nghẽn. Header **tối thiểu 20 byte**: cổng nguồn/đích 16 bit, **sequence 32 bit**, **ACK 32 bit**, header length 4 bit, 6 cờ **URG, ACK, PSH, RST, SYN, FIN**, **receive window 16 bit**, checksum 16 bit, urgent pointer, **options (độ dài thay đổi)**. Vì có options, vị trí bắt đầu dữ liệu **không cố định**.

<a id="c4-seq-ack"></a>
### Số thứ tự và số báo nhận
*Priority: 3 · Slide: chuong 3 tr. 59–60 · Kurose §3.5.2*

**Seq** = số thứ tự của **byte đầu tiên** trong segment (đếm byte). **ACK** = số thứ tự của **byte tiếp theo mong đợi**, ACK tích lũy. Seq kế tiếp = Seq + số byte dữ liệu. Ví dụ: Seq 100, gửi 1.000 byte → segment sau Seq 1.100.

<a id="c4-rtt-timeout"></a>
### Ước lượng RTT và timeout
*Priority: 3 · Slide: chuong 3 tr. 61–63 · Kurose §3.5.3*

- EstimatedRTT = (1 − α)·EstimatedRTT + α·SampleRTT, **α = 0,125**
- DevRTT = (1 − β)·DevRTT + β·|SampleRTT − EstimatedRTT|, **β = 0,25**
- **TimeoutInterval = EstimatedRTT + 4·DevRTT**

Timeout quá ngắn: truyền lại thừa. Quá dài: phản ứng chậm khi mất gói. Không lấy SampleRTT từ segment truyền lại.

<a id="c4-truyen-tin-cay"></a>
### Truyền tin cậy của TCP
*Priority: 2 · Slide: chuong 3 tr. 65–72 · Kurose §3.5.4*

TCP dùng pipelining, ACK tích lũy, **một bộ định thời**. Truyền lại khi **timeout** hoặc **ACK trùng**. Bên nhận dùng **ACK trễ** (chờ tối đa 500 ms). **Truyền lại nhanh (fast retransmit)**: nhận **3 ACK trùng** thì gửi lại ngay segment chưa ACK nhỏ nhất, không chờ timeout.

<a id="c4-dieu-khien-luong"></a>
### Điều khiển luồng
*Priority: 3 · Slide: chuong 3 tr. 74–75 · Kurose §3.5.5*

Bên nhận báo chỗ trống bộ đệm qua trường **receive window (rwnd)** trong header để bên gửi **không làm tràn bộ đệm bên nhận**. Bên gửi giữ LastByteSent − LastByteAcked ≤ rwnd. Kỹ thuật dùng băng thông hiệu quả này là **cửa sổ động (trượt)**.

<a id="c4-bat-tay"></a>
### Bắt tay 3 bước và đóng kết nối
*Priority: 3 · Slide: chuong 3 tr. 77–83 · Kurose §3.5.6*

1. Client gửi **SYN**: SYN=1, ACK=0, Seq=x.
2. Server gửi **SYNACK**: SYN=1, ACK=1, Seq=y, ACKnum=x+1.
3. Client gửi **ACK**: ACK=1, ACKnum=y+1; segment này **có thể mang dữ liệu**.

Bắt tay 2 bước không đủ vì trễ, truyền lại có thể tạo kết nối nửa mở. Đóng: mỗi bên gửi **FIN**, bên kia trả ACK; client chờ ở TIME_WAIT rồi mới CLOSED.

<a id="c4-tac-nghen"></a>
### Nguyên lý tắc nghẽn
*Priority: 2 · Slide: chuong 3 tr. 85–95 · Kurose §3.6*

Tắc nghẽn: quá nhiều nguồn gửi quá nhiều, quá nhanh tới **mạng**; biểu hiện là **mất gói** (tràn đệm router) và **trễ lớn**. Khác điều khiển luồng (bảo vệ **bên nhận**). Hai cách: **end-to-end** (TCP dùng, suy ra từ mất gói và trễ) và **có hỗ trợ từ mạng** (ECN, ATM).

<a id="c4-cwnd"></a>
### Điều khiển tắc nghẽn TCP: AIMD, slow start, Tahoe, Reno
*Priority: 3 · Slide: chuong 3 tr. 97–105 · Kurose §3.7.1*

Bên gửi giữ LastByteSent − LastByteAcked ≤ **min(cwnd, rwnd)**; tốc độ ≈ cwnd/RTT. **Khởi động chậm**: cwnd bắt đầu 1 MSS, **gấp đôi mỗi RTT** tới ssthresh. **Tránh tắc nghẽn (AIMD)**: +1 MSS mỗi RTT; mất gói thì giảm nhân.

| Sự kiện | Tahoe | Reno |
|---|---|---|
| Timeout | ssthresh = cwnd/2, cwnd = 1 MSS | Như Tahoe |
| 3 ACK trùng | ssthresh = cwnd/2, cwnd = 1 MSS | ssthresh = cwnd/2, **cwnd = ssthresh (+3)**, khôi phục nhanh |

Thông lượng trung bình ≈ **0,75·W/RTT**. AIMD hội tụ về chia đều băng thông (công bằng); UDP không công bằng.

<a id="c4-tcp-vs-udp"></a>
### So sánh TCP và UDP
*Priority: 3 · Slide: chuong 3 tr. 8, 16, 57 · Kurose §3.3, §3.5*

| | TCP | UDP |
|---|---|---|
| Kết nối | Có (bắt tay 3 bước) | Không |
| Tin cậy, đúng thứ tự | Có | Không |
| Điều khiển luồng, tắc nghẽn | Có | Không |
| Header | ≥ 20 byte | 8 byte |
| Ứng dụng | Web, FTP, Email, Telnet | DNS, SNMP, streaming, VoIP |

<a id="c5"></a>
## c5 · Tầng mạng và địa chỉ IP

<a id="c5-forwarding-routing"></a>
### Chuyển tiếp và định tuyến
*Priority: 3 · Slide: chuong 4 tr. 4–9, 40–44 · Kurose §4.1, §5.1*

| | Chuyển tiếp (forwarding) | Định tuyến (routing) |
|---|---|---|
| Phạm vi | **Cục bộ** trong một router | **Toàn mạng**, nguồn tới đích |
| Mặt phẳng | Dữ liệu (data plane), phần cứng, nano giây | Điều khiển (control plane), phần mềm, mili giây |
| Kết quả | Chuyển gói từ cổng vào sang cổng ra theo bảng | Tạo ra **bảng chuyển tiếp** |

Mô hình dịch vụ của Internet là **best effort**: không đảm bảo băng thông, mất mát, thứ tự hay thời gian. Router quyết định chuyển gói **dựa trên địa chỉ IP đích**.

<a id="c5-router"></a>
### Kiến trúc router
*Priority: 2 · Slide: chuong 4 tr. 11–17 · Kurose §4.2*

Router có hai chức năng: **chạy giao thức định tuyến** (RIP, OSPF, BGP) và **chuyển tiếp datagram**. Thành phần: cổng vào, trường chuyển mạch, cổng ra, bộ xử lý định tuyến. Ba loại trường chuyển mạch: **qua bộ nhớ**, **qua bus**, **qua mạng crossbar**. Mất gói khi bộ đệm cổng vào hoặc cổng ra đầy. **Longest prefix match**: khi nhiều mục khớp, chọn mục có **tiền tố dài nhất**.

<a id="c5-ipv4-header"></a>
### Datagram IPv4
*Priority: 3 · Slide: chuong 4 tr. 19–20 · Kurose §4.3.1*

IP là giao thức **không liên kết (connectionless)**, best effort. Header **20 byte** (không options), chứa **cả địa chỉ nguồn và đích** (32 bit mỗi địa chỉ).

| Trường | Ghi nhớ |
|---|---|
| TTL (8 bit) | Giảm 1 qua mỗi router; về 0 thì bỏ gói, gửi ICMP |
| Protocol (8 bit) | 6 = TCP, 17 = UDP, 1 = ICMP |
| Header checksum | Chỉ kiểm header, tính lại ở mỗi router |
| Identifier, flags, offset | Dùng cho phân mảnh |

<a id="c5-phan-manh"></a>
### Phân mảnh IPv4
*Priority: 3 · Slide: chuong 4 tr. 20 · Kurose §4.3.1*

**MTU** = kích thước datagram IP lớn nhất mà khung liên kết mang được (Ethernet 1.500 byte). Datagram lớn hơn MTU bị chia mảnh, chỉ **ghép lại ở host đích**. Các mảnh cùng identifier; cờ MF = 1 nếu còn mảnh sau; **offset tính theo đơn vị 8 byte**. Dữ liệu mỗi mảnh = MTU − 20, làm tròn xuống bội của 8. Phân mảnh **làm chậm** trao đổi dữ liệu.

<a id="c5-dia-chi-ip"></a>
### Địa chỉ IP, subnet, CIDR
*Priority: 3 · Slide: chuong 4 tr. 21–27 · Kurose §4.3.2*

Địa chỉ IPv4 32 bit (2³² địa chỉ) gắn với **giao diện**, không gắn với host. Router có nhiều giao diện nên có **ít nhất 2 IP**. **Subnet**: các giao diện cùng phần mạng, liên lạc với nhau không cần router. **CIDR a.b.c.d/x**: x là **số bit phần mạng (subnet)**. **Địa chỉ mạng = IP AND mask**. ICANN quản lý cấp phát địa chỉ.

<a id="c5-lop-dia-chi"></a>
### Các lớp địa chỉ IPv4
*Priority: 3 · Slide: 04-Danh dia chi IP tr. 2–7; Bai-4_Dia-chi-IP tr. 7–13 · Không có trong Kurose 8e*

| Lớp | Bit đầu | Octet đầu | NetID/HostID | Mask mặc định | Số mạng | Host/mạng |
|---|---|---|---|---|---|---|
| A | 0 | 1–126 | 8/24 | 255.0.0.0 | 2⁷ − 2 = 126 | 2²⁴ − 2 |
| B | 10 | 128–191 | 16/16 | 255.255.0.0 | 2¹⁴ | 2¹⁶ − 2 |
| C | 110 | 192–223 | 24/8 | 255.255.255.0 | 2²¹ | 2⁸ − 2 = 254 |
| D | 1110 | 224–239 | Multicast | — | — | — |
| E | 1111 | 240–255 | Dự trữ | — | — | — |

Xác định lớp dựa vào **giá trị octet đầu**. Lớp A: bit 1 = 0, bit 2–8 NetID, bit 9–32 HostID. Lớp B: bit 1–2 = 10, bit 3–16 NetID, bit 17–32 HostID.

> ⚠️ Bài 4 tr. 13 ghi số mạng lớp B là 2¹⁶ − 2, lớp C là 2²⁴ − 3. Ngân hàng (câu 1.174) theo slide 04: lớp B **2¹⁴ / 2¹⁶ − 2**.

<a id="c5-dia-chi-dac-biet"></a>
### Địa chỉ đặc biệt và dải riêng
*Priority: 3 · Slide: 04-Danh dia chi IP tr. 8–13 · Kurose §4.3.2 (chỉ có 255.255.255.255)*

| Loại | Dạng | Ghi nhớ |
|---|---|---|
| Địa chỉ mạng | HostID toàn 0 | Không gán cho máy |
| Quảng bá trực tiếp | NetID cụ thể, HostID toàn 1 (149.6.255.255) | Router **chuyển tiếp** |
| Quảng bá giới hạn | 255.255.255.255 | Chỉ trong mạng hiện tại, router **chặn** |
| Loopback | 127.x.y.z | Không ra mạng |
| 0.0.0.0 | Host chưa có IP | Nguồn của DHCP discover |

Dải riêng (RFC 1918): **10.0.0.0/8**, **172.16.0.0–172.31.255.255**, **192.168.0.0/16**; dùng với NAT.

> ⚠️ 172.200.x.x **không** phải dải riêng (chỉ 172.16–172.31). Ngân hàng câu 1.209 lại chọn "là địa chỉ riêng": đề có vấn đề.

<a id="c5-chia-subnet"></a>
### Chia mạng con (subnetting)
*Priority: 3 · Slide: 05-Subnet%26Supernet tr. 2–15; Bai-4_Dia-chi-IP tr. 14–15 · Kurose §4.3.2*

Mượn bit đầu của HostID làm SubnetID: NetID | SubnetID | HostID. Các bước: tính mask → bước nhảy = 256 − giá trị byte mask → địa chỉ mạng con → host hợp lệ từ mạng + 1 tới broadcast − 1. Số host = **2^h − 2**.

Quy tắc slide 05: số mạng con dùng được = **2^s − 2**; chọn s nhỏ nhất với **2^s ≥ yêu cầu + 2**. Ví dụ lớp B cần 12 mạng con → 14 → 4 bit → 255.255.240.0; lớp C cần 5 → 7 → 3 bit → 255.255.255.224.

> ⚠️ Bài 4 tr. 15 và Kurose/CIDR dùng 2^s (không trừ 2). Đề hỏi "theo lớp, chia thành N mạng con" thì dùng +2. Nếu đáp án không có số theo +2 (câu 1.203 lớp B /20 → 16), chọn theo 2^s.

<a id="c5-sieu-mang"></a>
### Siêu mạng (supernetting)
*Priority: 2 · Slide: 05-Subnet%26Supernet tr. 16–18 · Kurose §4.3.2 (route aggregation)*

Gộp nhiều mạng lớp C liền nhau bằng cách **bớt bit 1 của mask**. Ví dụ 4 mạng X.Y.32.0 → X.Y.35.0 gộp thành **X.Y.32.0/22** (255.255.252.0). Kurose gọi là **tổng hợp tuyến (route aggregation)**.

<a id="c5-dhcp"></a>
### DHCP
*Priority: 3 · Slide: chuong 4 tr. 28 · Kurose §4.3.2*

Host tự động lấy IP khi vào mạng ("plug-and-play"). 4 bước **DORA**: **Discover** (host broadcast, nguồn 0.0.0.0, UDP 68 → 67) → **Offer** → **Request** → **ACK**. DHCP còn trả mask, **default gateway** và **DNS server**.

<a id="c5-nat"></a>
### NAT
*Priority: 3 · Slide: chuong 4 tr. 30 · Kurose §4.3.3*

Cả mạng nội bộ (địa chỉ riêng, ví dụ 10.0.0.0/24) ra ngoài bằng **một IP công cộng**, phân biệt bằng **số cổng nguồn**. Router NAT giữ **bảng chuyển đổi NAT** (IP riêng, cổng) ↔ (IP công cộng, cổng mới). Giải quyết **khan hiếm địa chỉ IPv4** (cùng với CIDR, IPv6).

<a id="c5-icmp"></a>
### ICMP, ping, traceroute
*Priority: 3 · Slide: chuong 4 tr. 31–32 · Kurose §5.6*

ICMP dùng để host và router **thông báo lỗi** và thông tin tầng mạng; thông điệp ICMP **nằm trong IP datagram** (protocol = 1). Type 8/0: echo request/reply (**ping**). Type 11: **TTL hết hạn**. Type 3 code 3: **cổng không tới được**. **Traceroute** (Kurose) gửi **UDP** với TTL = 1, 2, 3…, router trả ICMP type 11, đích trả type 3 code 3 thì dừng → dùng **UDP và ICMP**.

<a id="c5-ipv6"></a>
### IPv6
*Priority: 3 · Slide: chuong 4 tr. 33–38; Bai-4_Dia-chi-IP · Kurose §4.3.4*

Địa chỉ **128 bit**, viết 8 nhóm hex 16 bit cách nhau ":". **Header cố định 40 byte**; **bỏ checksum**; **router không phân mảnh**; có flow label, next header, hop limit. Chuyển đổi từ IPv4 bằng **tunneling** (IPv6 làm payload trong IPv4). Rút gọn: bỏ số 0 đầu mỗi nhóm; chuỗi nhóm 0 liên tiếp thay bằng `::` **chỉ một lần**.

<a id="c5-thuat-toan-dinh-tuyen"></a>
### Phân loại thuật toán định tuyến
*Priority: 3 · Slide: chuong 4 tr. 45–47, 53 · Kurose §5.2*

| | Link state (LS) | Distance vector (DV) |
|---|---|---|
| Thông tin | **Toàn cục**, mọi router biết cả mạng | **Phân tán**, chỉ biết hàng xóm |
| Thuật toán | **Dijkstra** | **Bellman-Ford** |
| Trao đổi | Phát tràn (flooding) tới mọi nút | Chỉ với hàng xóm, định kỳ |
| Vấn đề | Dao động | **Count-to-infinity**, chữa bằng poisoned reverse |
| Giao thức | **OSPF**, IS-IS | **RIP** |

<a id="c5-dijkstra"></a>
### Thuật toán Dijkstra
*Priority: 3 · Slide: chuong 4 tr. 49–51 · Kurose §5.2.1*

Tính đường ngắn nhất từ một nguồn tới mọi nút. Mỗi bước thêm vào N' nút có D nhỏ nhất chưa xét, rồi cập nhật **D(v) = min(D(v), D(w) + c(w, v))**; p(v) là nút trước. Sau k bước biết đường tới k đích; độ phức tạp O(n²). Ví dụ slide tr. 51: u→z chi phí 12 theo u-w-v-y-z.

<a id="c5-bellman-ford"></a>
### Bellman-Ford và vector khoảng cách
*Priority: 3 · Slide: chuong 4 tr. 53–54 · Kurose §5.2.2*

**d_x(y) = min_v { c(x, v) + d_v(y) }** trên mọi hàng xóm v; v đạt min là hop kế tiếp. DV lặp, không đồng bộ, phân tán. "Tin tốt đi nhanh, tin xấu đi chậm" (**đếm tới vô cùng**); **poisoned reverse**: nếu z đi tới x qua y thì z báo y rằng D_z(x) = ∞.

<a id="c5-as"></a>
### Định tuyến phân cấp và AS
*Priority: 3 · Slide: chuong 4 tr. 56–59 · Kurose §5.3*

Lý do phân cấp: **quy mô** và **tự quản**. Router gom thành **hệ thống tự trị (AS)**; trong AS chạy giao thức **intra-AS** (IGP: RIP, OSPF, IGRP); giữa các AS chạy **inter-AS** (BGP). **Gateway router** ở biên AS chạy **cả intra-AS và inter-AS**.

<a id="c5-rip"></a>
### RIP
*Priority: 3 · Slide: chuong 4 tr. 61–63 · Không có mục riêng trong Kurose 8e*

Intra-AS, **distance vector** (Bellman-Ford). Độ đo **số hop**, tối đa **15 hop** (16 = vô hạn). Trao đổi vector với hàng xóm **mỗi 30 s**, mỗi thông báo tối đa 25 subnet. Không nghe thấy hàng xóm sau **180 s** thì coi là hỏng. Dùng poisoned reverse. RIP được triển khai trên **router**, chạy trên UDP (cổng 520).

<a id="c5-ospf"></a>
### OSPF
*Priority: 3 · Slide: chuong 4 tr. 64–67 · Kurose §5.3*

Intra-AS, **link state**, mỗi router có bản đồ mạng và chạy **Dijkstra**. Quảng bá trạng thái liên kết bằng **phát tràn**, **chạy trực tiếp trên IP**. Hơn RIP: xác thực (bảo mật), **nhiều đường cùng chi phí**, nhiều độ đo, hỗ trợ multicast, **phân cấp 2 mức** (vùng cục bộ và vùng xương sống).

<a id="c5-bgp"></a>
### BGP
*Priority: 2 · Slide: chuong 4 tr. 68–74 · Kurose §5.4*

Giao thức định tuyến **liên miền (inter-AS)** thực tế của Internet, kiểu **path vector**, trao đổi qua **TCP** (cổng 179). **eBGP**: học đường từ AS hàng xóm; **iBGP**: lan truyền trong AS. Thuộc tính AS-PATH, NEXT-HOP. Chọn đường: ưu tiên cục bộ (chính sách) → AS-PATH ngắn nhất → NEXT-HOP gần nhất (**hot potato**). Thông điệp: OPEN, UPDATE, KEEPALIVE, NOTIFICATION. Inter-AS đặt **chính sách** trên hiệu năng.

<a id="c6"></a>
## c6 · Tầng liên kết dữ liệu và vật lý

<a id="c6-dich-vu-lien-ket"></a>
### Dịch vụ tầng liên kết
*Priority: 3 · Slide: chuong 5 tr. 3–7 · Kurose §6.1*

Tầng liên kết truyền datagram **giữa hai nút kề** qua một liên kết; gói tầng 2 là **frame (khung)**. Dịch vụ: **tạo khung** (đặt gói tầng mạng vào frame, thêm header và trailer), truy nhập liên kết (MAC), truyền tin cậy giữa nút kề, **điều khiển luồng**, **phát hiện và sửa lỗi**, bán song công/song công. Cài đặt trong **NIC (adapter)**, gồm cả tầng liên kết và vật lý. IEEE 802 chia tầng liên kết thành hai tầng con **LLC** (802.2) và **MAC**.

<a id="c6-phat-hien-loi"></a>
### Phát hiện lỗi: parity, checksum, CRC
*Priority: 3 · Slide: chuong 5 tr. 9–11 · Kurose §6.2*

| Kỹ thuật | Khả năng |
|---|---|
| Parity đơn | Thêm 1 bit cho tổng số bit 1 chẵn (hoặc lẻ); phát hiện **số lẻ** bit lỗi, **không** phát hiện số chẵn bit lỗi, không sửa |
| Parity hai chiều | Phát hiện **và sửa** lỗi 1 bit (giao hàng và cột sai) |
| Internet checksum | Tổng bù 1 các số 16 bit; dùng ở tầng giao vận và header IP |
| CRC | R = dư của D·2^r chia G (phép XOR); Ethernet dùng CRC-32 |

> ⚠️ Chuỗi nhận có 5 bit 1, dùng parity lẻ → khớp parity → **không xác định được lỗi** (nhưng không chắc là đúng).

<a id="c6-da-truy-nhap"></a>
### Giao thức đa truy nhập
*Priority: 2 · Slide: chuong 5 tr. 13–26 · Kurose §6.3*

| Loại | Ví dụ | Tốt khi |
|---|---|---|
| Phân chia kênh | **TDMA** (khe thời gian), **FDMA** (dải tần), CDMA | Tải cao |
| Truy nhập ngẫu nhiên | ALOHA, slotted ALOHA, **CSMA, CSMA/CD, CSMA/CA** | Tải thấp |
| Xoay vòng | **Mời tuần tự (polling)**, **chuyển thẻ bài (token passing)** | Cả hai, có trễ |

Slotted ALOHA hiệu suất tối đa ≈ 37%, ALOHA thuần ≈ 18%.

<a id="c6-csma"></a>
### CSMA/CD và CSMA/CA
*Priority: 3 · Slide: chuong 5 tr. 18–22 · Kurose §6.3.2*

**CSMA**: **nghe đường truyền trước khi truyền**; rảnh thì truyền, bận thì hoãn. Vẫn đụng độ do trễ lan truyền. **CSMA/CD** (Carrier Sense Multiple Access / **Collision Detection**): phát hiện đụng độ thì hủy truyền ngay; là kiểu **truy nhập ngẫu nhiên**, dùng cho **Ethernet**, mạng **BUS**, có dây. Sau đụng độ chờ ngẫu nhiên theo binary exponential backoff. Khi đụng độ, dữ liệu **bị phá hỏng**. **CSMA/CA** (Collision **Avoidance**): dùng trong **WiFi 802.11**.

<a id="c6-mac"></a>
### Địa chỉ MAC
*Priority: 3 · Slide: chuong 5 tr. 28–30 · Kurose §6.4.1*

MAC **48 bit = 6 byte**, viết 6 nhóm hex (00-08-AC-41-5D-9F), **ghi sẵn trong ROM của NIC**. **3 byte đầu (OUI)** cho biết **nhà sản xuất** card, do IEEE cấp. MAC phẳng, mang theo khi đổi mạng (như số CMND); IP phân cấp, phụ thuộc subnet (như địa chỉ nhà). Broadcast MAC: FF-FF-FF-FF-FF-FF.

> ⚠️ Chữ hex chỉ từ 0–9, A–F. "00-4G-…" là MAC sai.

<a id="c6-arp"></a>
### ARP
*Priority: 3 · Slide: chuong 5 tr. 31–37 · Kurose §6.4.1*

ARP chuyển **IP → MAC** trong cùng LAN. A **broadcast** ARP request chứa IP cần tìm; mọi máy trong LAN nhận, **chỉ máy có IP đó** trả lời bằng **unicast**. Bảng ARP <IP, MAC, TTL> (TTL thường 20 phút), plug-and-play. Gửi sang mạng khác: frame có **MAC đích là MAC của router**; **IP giữ nguyên, MAC đổi theo từng chặng**. Router không chuyển tiếp ARP broadcast, nên khi A hỏi máy ở subnet khác thì router trả lời bằng MAC của mình (proxy ARP).

<a id="c6-ethernet"></a>
### Ethernet và chuẩn 802.3
*Priority: 3 · Slide: chuong 5 tr. 39–44 · Kurose §6.4.2*

Khung Ethernet: **preamble 8 byte** | đích 6 byte | nguồn 6 byte | type 2 byte | dữ liệu **46–1.500 byte** | **CRC 4 byte**. Ethernet **không hướng kết nối, không tin cậy**, dùng **CSMA/CD**. Topology: bus (cũ) → star với switch ở giữa. **IEEE 802.3** là chuẩn Ethernet. Tên chuẩn: "BASE" = baseband, "T" = cáp xoắn đôi, "F" = quang.

<a id="c6-chuan-lan"></a>
### Chuẩn và công nghệ LAN/WAN hay hỏi
*Priority: 3 · Slide: chuong 5 tr. 43–44; Bai-5_Moi-truong-truyen-dan · Kurose §6.4.2*

| Công nghệ | Con số |
|---|---|
| Fast Ethernet | **100BaseT**, 100 Mbps |
| 1000Base-FX | 1.000 Mbps, cáp quang |
| 100Base-TX | Đoạn tối đa **100 m** |
| 802.11b / 802.11g | **11 / 54 Mbps**; 802.11g ở **2,4 GHz** |
| ATM | Tế bào cố định **53 byte** (5 header + 48 dữ liệu), **155–622 Mbps** |

NetBEUI chỉ dùng trong LAN (không định tuyến được); WAN dùng TCP/IP.

<a id="c6-switch"></a>
### Switch Ethernet
*Priority: 3 · Slide: chuong 5 tr. 46–51 · Kurose §6.4.3*

Switch là thiết bị **tầng liên kết**, **lưu và chuyển tiếp** frame, trong suốt với host, plug-and-play. **Tự học**: ghi <**MAC nguồn**, cổng vào, TTL> vào bảng. **Chuyển tiếp theo MAC đích**: biết cổng thì gửi đúng cổng (cùng cổng vào thì lọc bỏ); chưa biết thì **tràn (flood)** ra mọi cổng trừ cổng vào. Switch vs router: cả hai lưu và chuyển tiếp; switch dùng MAC và tự học, router dùng IP và thuật toán định tuyến.

<a id="c6-vlan"></a>
### VLAN
*Priority: 1 · Slide: chuong 5 tr. 52–55 · Kurose §6.4.4*

VLAN dựa trên cổng chia một switch thành nhiều LAN ảo, **cô lập lưu lượng broadcast**. Lưu lượng giữa các VLAN phải **qua router**. **Trunk port** mang frame nhiều VLAN giữa các switch, gắn tag **802.1Q**.

<a id="c6-web-request"></a>
### Chu trình một yêu cầu web
*Priority: 2 · Slide: chuong 5 tr. 68–74 · Kurose §6.7*

Laptop cắm mạng → **DHCP** lấy IP, gateway, DNS → **ARP** tìm MAC của router → **DNS** hỏi IP của tên web → **TCP** bắt tay 3 bước → **HTTP** request/response. Mỗi bước đóng gói xuống UDP/TCP → IP → Ethernet.

<a id="c6-moi-truong"></a>
### Môi trường truyền dẫn và kiểu truyền
*Priority: 2 · Slide: Bai-5_Moi-truong-truyen-dan tr. 3–10 · Kurose §1.2.2*

Hai loại: **hữu tuyến** (cáp đồng trục, xoắn đôi, quang) và **vô tuyến** (radio, viba, vệ tinh, hồng ngoại). Kiểu truyền: **đơn công (simplex)** một chiều (truyền hình); **bán song công (half-duplex)** hai chiều luân phiên (bộ đàm); **song công (full-duplex)** hai chiều đồng thời (điện thoại).

<a id="c6-cap"></a>
### Cáp đồng trục, xoắn đôi, quang
*Priority: 3 · Slide: Bai-5_Moi-truong-truyen-dan tr. 11–20 · Kurose §1.2.2*

| Cáp | Ghi nhớ |
|---|---|
| Đồng trục | Thinnet 10Base2 (đầu **BNC**, terminator), thicknet 10Base5; dùng cho bus |
| Xoắn đôi UTP/STP | STP có bọc chống nhiễu; **UTP Cat 5 phổ biến nhất**, **4 đôi**, đầu **RJ-45**, đoạn tối đa **100 m** |
| Cat 5 / 5e / 6 | 100 Mbps half · 100 Mbps full (thực tế 1 Gbps) · 1.000 Mbps |
| Quang | Xung ánh sáng, miễn nhiễu điện từ; single-mode lõi 8,3 μm (xa), multi-mode 50 hoặc 62,5 μm |

<a id="c6-bam-cap"></a>
### Bấm cáp: thẳng, chéo, console
*Priority: 3 · Slide: Bai-5_Moi-truong-truyen-dan tr. 21–26 · Không có trong Kurose 8e*

| Loại | Cách bấm | Nối |
|---|---|---|
| Thẳng (straight-through) | Hai đầu **cùng chuẩn** (B–B) | **Khác loại**: PC–switch, PC/NIC–hub, router–switch |
| Chéo (crossover) | Một đầu **T568A**, đầu kia **T568B** | **Cùng loại**: PC–PC, switch–switch, hub–hub, router–router, PC–router |
| Console (roll-over) | Đảo ngược 1↔8 | PC vào cổng console của router/switch |

T568B: trắng-cam, cam, trắng-xanh lá, xanh dương, trắng-xanh dương, xanh lá, trắng-nâu, nâu. T568A đổi cặp cam với xanh lá. Chân 1, 2 truyền; 3, 6 nhận.

<a id="c6-thiet-bi-mang"></a>
### Thiết bị mạng và tầng hoạt động
*Priority: 3 · Slide: Bai-7_Thiet-bi-mang tr. 3–22 · Kurose §4.2, §6.4 (rải rác)*

| Thiết bị | Tầng | Chức năng chính |
|---|---|---|
| Repeater | 1 | Khuếch đại tín hiệu, kéo dài đoạn mạng |
| Hub | 1 | Repeater nhiều cổng, nối nhiều máy thành một nhánh; không cần IP |
| Modem | 1 | Điều chế/giải điều chế, nối qua đường điện thoại |
| NIC | 2 (Kurose: 1 và 2) | Nối máy vào cáp, mang địa chỉ MAC |
| Bridge | 2 | Nối 2 LAN, **lọc** frame theo MAC, giảm đụng độ |
| Switch | 2 | Gửi frame đúng cổng theo MAC đích; trung tâm mạng sao |
| Router | 3 | **Nối các mạng, định tuyến**, chặn broadcast |
| Gateway / proxy | Nhiều tầng | Nối mạng **khác giao thức**; proxy **đại diện một nhóm máy** truy cập dịch vụ |

Switch chuyển frame theo 3 cách: **store-and-forward** (nhận hết, kiểm CRC), **cut-through** (đọc xong địa chỉ đích là gửi), **fragment-free** (đọc 64 byte đầu).

<a id="c6-domain"></a>
### Miền đụng độ và miền quảng bá
*Priority: 3 · Slide: Bai-7_Thiet-bi-mang · Kurose §6.4.3*

| Thiết bị | Miền đụng độ (collision) | Miền quảng bá (broadcast) |
|---|---|---|
| Hub, repeater | Không tách (cả thiết bị là 1) | Không tách |
| Switch, bridge | **Mỗi cổng 1 miền** | Không tách (trừ VLAN) |
| Router | Mỗi cổng 1 miền | **Mỗi cổng 1 miền** |

Thiết bị **giảm đụng độ**: switch. Thiết bị **kiểm soát broadcast**, nối các mạng: router. 2 LAN nối qua router = 2 miền quảng bá.

<a id="c7"></a>
## c7 · An toàn mạng

<a id="c7-khai-niem"></a>
### Khái niệm an toàn mạng
*Priority: 3 · Slide: chuong 1 tr. 65–69 · Kurose §1.6, §8.1*

Cần bảo vệ vì mạng có **nhiều người dùng, phân tán về mặt vật lý**. An toàn mạng là bảo vệ **tài nguyên của mạng**. Vi phạm an toàn: làm thay đổi **nội dung và luồng thông tin**. Bốn thuộc tính: **bảo mật** (chỉ hai bên hiểu nội dung), **toàn vẹn** (thông điệp không bị thay đổi), **chứng thực** (hai bên nhận ra nhau), **sẵn sàng**.

<a id="c7-tan-cong"></a>
### Các kiểu tấn công
*Priority: 2 · Slide: chuong 1 tr. 65–69; chuong 2 tr. 64 · Kurose §1.6*

**Virus**: lây khi người dùng thực thi tệp. **Worm**: tự lây. **Botnet**: máy nhiễm dùng để spam, DDoS. **DoS/DDoS**: làm cạn tài nguyên bằng lưu lượng giả. **Packet sniffing**: nghe lén trên đường truyền quảng bá. **IP spoofing**: giả địa chỉ nguồn. **Đầu độc DNS**: chèn trả lời giả vào cache.

<a id="c7-mat-ma"></a>
### Mật mã
*Priority: 3 · Không có trong slide · Kurose §8.2*

Mật mã biến **bản rõ** thành **bản mã (dạng mã hóa)**. **Khóa đối xứng**: hai bên dùng cùng khóa, ví dụ **DES** (khóa 56 bit), 3DES, AES. **Khóa công khai**: khóa công khai mã hóa, khóa riêng giải mã, ví dụ **RSA**.

<a id="c7-firewall"></a>
### Firewall và bộ lọc gói
*Priority: 3 · Slide: Bai-7_Thiet-bi-mang (gateway) · Kurose §8.9.1*

Firewall kiểm soát, **ngăn đột nhập bất hợp pháp từ bên ngoài**. Bộ lọc gói xét IP, cổng, cờ TCP. Chặn segment TCP từ ngoài vào có **ACK = 0** (tức SYN mở kết nối) → **chỉ máy bên trong khởi tạo được kết nối** ra ngoài.

<a id="c8"></a>
## c8 · Công cụ mạng

<a id="c8-ipconfig"></a>
### ipconfig
*Priority: 3 · Ngân hàng Phần 8 · Không có trong slide*

Xem **cấu hình TCP/IP** của máy: **địa chỉ IP**, subnet mask, default gateway, DNS, MAC (với /all). `/release`, `/renew`: trả và xin lại IP từ DHCP; `/flushdns`: xóa cache DNS.

<a id="c8-ping"></a>
### ping
*Priority: 3 · Slide: chuong 4 tr. 31 · Kurose §5.6*

Kiểm tra **liên thông** giữa hai máy bằng **ICMP echo request/reply** (type 8/0). Output: `Reply from 74.125.128.102: bytes=32 time=50ms TTL=45`, cuối có Sent/Received/Lost và thời gian min/max/average. TTL là giá trị còn lại; TTL ban đầu thường 64 (Linux), 128 (Windows), 255 (thiết bị mạng).

<a id="c8-tracert"></a>
### tracert / traceroute
*Priority: 3 · Slide: chuong 1 tr. 56; chuong 4 tr. 32 · Kurose §1.4.3, §5.6*

Xác định **đường đi** của gói từ nguồn tới đích qua các router. Output: các dòng đánh số 1, 2, 3…, mỗi dòng **3 cột thời gian** và tên/IP router. Gửi gói với TTL tăng dần; router trả ICMP TTL exceeded. Traceroute (Kurose) dùng **UDP và ICMP**; tracert Windows gửi ICMP echo.

<a id="c8-netstat"></a>
### netstat
*Priority: 3 · Ngân hàng Phần 8 · Không có trong slide*

**Liệt kê các kết nối vào/ra** và cổng đang nghe. Output có cột **Proto, Local Address, Foreign Address, State** (LISTENING, ESTABLISHED).

<a id="c8-cong-cu-khac"></a>
### Các công cụ khác
*Priority: 2 · Ngân hàng Phần 8 · Kurose §1.8 (Wireshark)*

| Công cụ | Dùng để |
|---|---|
| `route print` | Xem **bảng định tuyến**; cột Interface là IP của máy |
| `arp -a` | Xem bảng ARP (IP ↔ MAC) |
| `nslookup` | Truy vấn DNS |
| `telnet ip/host port` | ip = IP **thiết bị đầu cuối**, host = tên thiết bị đầu cuối, port = cổng giao tiếp |
| Wireshark | **Bắt và phân tích gói tin**; hiển thị cây Frame → Ethernet II → Internet Protocol → UDP/TCP |
| `ftp` | `!lệnh` chạy trên máy cục bộ (`!md test`) |

<a id="c8-adsl"></a>
### ADSL và thiết bị truy nhập
*Priority: 2 · Ngân hàng Phần 8 · Kurose §1.2.1*

ADSL = Asymmetric DSL: **không đối xứng**, tải xuống nhanh hơn tải lên, dùng đường điện thoại. Mô hình kết nối: PPPoA, PPPoE, IP over ATM. Cấu hình ADSL router cần **VPI/VCI**, IP LAN, **tài khoản ISP**. Quên mật khẩu: cấp điện rồi **giữ nút Reset**. Đường âm thoại tương tự chuẩn dùng kiểu **quay số (dial-up)**. Driver là **phần mềm**.

<a id="cong-thuc"></a>
## Bảng công thức

| Công thức | Mục |
|---|---|
| d_trans = L / R ; d_prop = d / s ; d_nodal = d_proc + d_queue + d_trans + d_prop | [Bốn loại trễ](#c1-tre) |
| Thông lượng đầu-cuối = min(R1, R2, …) | [Thông lượng](#c1-thong-luong) |
| HTTP không liên tục: 2 RTT + d_trans mỗi đối tượng | [HTTP](#c3-http) |
| U_sender = (L/R) / (RTT + L/R); pipeline N gói nhân N | [Hiệu suất](#c4-hieu-suat) |
| EstimatedRTT = 0,875·EstRTT + 0,125·SampleRTT | [RTT và timeout](#c4-rtt-timeout) |
| DevRTT = 0,75·DevRTT + 0,25·\|SampleRTT − EstRTT\|; Timeout = EstRTT + 4·DevRTT | [RTT và timeout](#c4-rtt-timeout) |
| UDP: dữ liệu = Length − 8 | [UDP](#c4-udp) |
| Thông lượng TCP trung bình ≈ 0,75·W/RTT | [Tắc nghẽn TCP](#c4-cwnd) |
| Số host = 2^h − 2 ; số mạng con (slide) = 2^s − 2 | [Chia mạng con](#c5-chia-subnet) |
| Bước nhảy = 256 − byte mask ; broadcast = mạng + bước − 1 | [Chia mạng con](#c5-chia-subnet) |
| Phân mảnh: dữ liệu/mảnh = MTU − 20 (bội của 8); offset = byte đầu / 8 | [Phân mảnh](#c5-phan-manh) |
| D(v) = min(D(v), D(w) + c(w,v)) | [Dijkstra](#c5-dijkstra) |
| d_x(y) = min_v {c(x,v) + d_v(y)} | [Bellman-Ford](#c5-bellman-ford) |

<a id="bay"></a>
## Tổng hợp bẫy slide khác Kurose

| Bẫy | Thi chọn | Mục |
|---|---|---|
| Số tầng TCP/IP | **4 tầng** (slide); Kurose 5 tầng | [TCP/IP](#c2-tcpip) |
| Số mạng con khi chia theo lớp | **2^s − 2** (slide 05); Kurose/Bài 4 dùng 2^s | [Chia mạng con](#c5-chia-subnet) |
| Số mạng lớp B, C | **2¹⁴, 2²¹** (slide 04); Bài 4 ghi khác | [Lớp địa chỉ](#c5-lop-dia-chi) |
| FTP | Slide có (TCP 20/21); Kurose 8e không còn | [FTP](#c3-ftp) |
| Chuyển mạch thông báo, topology, LAN/MAN/WAN | Chỉ có trong slide | [Chuyển mạch](#c1-chuyen-mach) |
| Lớp địa chỉ A–E, quảng bá trực tiếp/giới hạn | Chỉ có trong slide 04 | [Địa chỉ đặc biệt](#c5-dia-chi-dac-biet) |
| RIP | Slide có mục riêng; Kurose 8e chỉ nhắc tên | [RIP](#c5-rip) |
| NIC ở tầng nào | Bài 7: tầng 2; Kurose: tầng 1 và 2 | [Thiết bị mạng](#c6-thiet-bi-mang) |
| ARP ở tầng nào | Ngân hàng: tầng Internet (TCP/IP) hoặc liên kết (OSI) | [ARP](#c6-arp) |
| Chương 4 slide = Kurose ch.4 + ch.5; chương 5 slide = Kurose ch.6 | Tra sách theo bảng ánh xạ | [Chuyển tiếp và định tuyến](#c5-forwarding-routing) |
| Bấm cáp, Cat 1–6, thiết bị Bài 7 | Chỉ có trong slide | [Bấm cáp](#c6-bam-cap) |
