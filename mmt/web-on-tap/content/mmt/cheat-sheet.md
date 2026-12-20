# Cheat sheet Mạng máy tính (khoảng 3 trang in)

Đọc lúc 06:30–07:15 sáng thi. Mỗi dòng có nguồn (slide, Kurose) để tra lại; bấm link để mở mục lý thuyết trong Tóm tắt. Khi slide của thầy khác Kurose, dòng có dấu ⚠️ và lấy theo slide.

## 1. Cổng (port) hay gặp

| Dịch vụ | Cổng | Giao vận | Dịch vụ | Cổng | Giao vận |
|---|---|---|---|---|---|
| FTP dữ liệu / điều khiển | 20 / 21 | TCP | POP3 | 110 | TCP |
| SSH | 22 | TCP | IMAP | 143 | TCP |
| Telnet | 23 | TCP | SNMP | 161 | UDP |
| SMTP | 25 | TCP | BGP | 179 | TCP |
| DNS | 53 | UDP (TCP khi chuyển vùng) | HTTPS | 443 | TCP |
| DHCP server / client | 67 / 68 | UDP | RIP | 520 | UDP |
| HTTP | 80 | TCP | Cổng phổ biến (well-known) | 0–1023 | |

Nguồn: slide Ch.2, Ch.3 tr. 8–15, Ch.4 tr. 28, 61–67.

## 2. Kích thước header và địa chỉ

| Thứ | Kích thước | Nguồn |
|---|---|---|
| Header UDP | 8 byte (4 trường × 16 bit) | Kurose §3.3 · [UDP](#c4-udp) |
| Header TCP | 20 byte tối thiểu (không tùy chọn) | Kurose §3.5.2 · [Segment TCP](#c4-tcp-segment) |
| Header IPv4 | 20 byte tối thiểu; TTL 8 bit; offset theo đơn vị 8 byte | Kurose §4.3.1 · [Header IPv4](#c5-ipv4-header) |
| Header IPv6 | 40 byte cố định; không phân mảnh ở router; không checksum | Kurose §4.3.4 · [IPv6](#c5-ipv6) |
| Địa chỉ IPv4 / IPv6 / MAC | 32 / 128 / 48 bit | [Địa chỉ IP](#c5-dia-chi-ip) · [IPv6](#c5-ipv6) · [MAC](#c6-mac) |
| Khung Ethernet | Preamble 8 byte; header 14 byte (đích 6, nguồn 6, type 2); dữ liệu 46–1500 byte; CRC 4 byte | Kurose §6.4.2 · [Ethernet](#c6-ethernet) |
| MTU Ethernet | 1500 byte | [Phân mảnh](#c5-phan-manh) |
| Số thứ tự TCP, ACK | 32 bit; đếm theo byte | [Số thứ tự và ACK](#c4-seq-ack) |

## 3. Công thức

| Công thức | Ghi chú |
|---|---|
| d_trans = L / R ; d_prop = d / s | L bit, R bps, d mét, s ≈ 2×10⁸ m/s. Gói 1.000 byte qua 1 Mbps: 8 ms |
| d_nodal = d_proc + d_queue + d_trans + d_prop | Cường độ lưu lượng La/R → 1 thì trễ hàng đợi tăng vọt |
| Thông lượng = min(R1, R2, …) | Liên kết hẹp nhất quyết định |
| HTTP không bền vững: 2 RTT + d_trans mỗi đối tượng | Bền vững: 1 RTT mỗi đối tượng sau lần đầu |
| EstimatedRTT = (1 − α)·EstimatedRTT + α·SampleRTT | α = 0,125 |
| DevRTT = (1 − β)·DevRTT + β·\|SampleRTT − EstimatedRTT\| | β = 0,25 |
| TimeoutInterval = EstimatedRTT + 4·DevRTT | |
| Hiệu suất dừng-và-chờ U = (L/R) / (RTT + L/R) | Pipeline N gói: nhân N |
| Số host = 2^h − 2 | h = số bit host |
| ⚠️ Số mạng con (slide 05) = 2^s − 2; chọn s nhỏ nhất với 2^s ≥ yêu cầu + 2 | Bài 4 tr. 15 và CIDR dùng 2^s. Thi theo slide |
| Phân mảnh: dữ liệu mỗi mảnh = MTU − 20, làm tròn xuống bội của 8; offset = byte đầu / 8 | 4.000 byte, MTU 1.500 → 3 mảnh: dữ liệu 1480, 1480, 1020; offset 0, 185, 370; cờ MF 1, 1, 0 |
| Dijkstra: D(v) = min(D(v), D(w) + c(w,v)) | Thuật toán trạng thái liên kết, OSPF |
| Bellman-Ford: d_x(y) = min_v { c(x,v) + d_v(y) } | Vector khoảng cách, RIP |
| AIMD: +1 MSS mỗi RTT; mất gói thì giảm một nửa | Khởi động chậm: cwnd gấp đôi mỗi RTT |
| TCP Tahoe: 3 ACK trùng hoặc timeout → ssthresh = cwnd/2, cwnd = 1 MSS | Reno: 3 ACK trùng → cwnd = ssthresh (+3); timeout → cwnd = 1 |

## 4. Lớp địa chỉ IPv4 (slide 04, Bài 4; không có trong Kurose 8e)

| Lớp | Bit đầu | Byte đầu | NetID / HostID | Mask mặc định | Số mạng (slide 04) | Số host/mạng |
|---|---|---|---|---|---|---|
| A | 0 | 1–126 (127 là loopback) | 8 / 24 | 255.0.0.0 | 2⁷ − 2 = 126 | 2²⁴ − 2 |
| B | 10 | 128–191 | 16 / 16 | 255.255.0.0 | 2¹⁴ = 16.384 | 2¹⁶ − 2 = 65.534 |
| C | 110 | 192–223 | 24 / 8 | 255.255.255.0 | 2²¹ | 2⁸ − 2 = 254 |
| D | 1110 | 224–239 | multicast | — | — | — |
| E | 11110 (1111) | 240–255 | dự phòng | — | — | — |

⚠️ Bài 4 tr. 13 ghi số mạng lớp B là 2¹⁶ − 2 và lớp C là 2²⁴ − 3. Chọn theo slide 04. Chi tiết ở mục [Các lớp địa chỉ IPv4](#c5-lop-dia-chi).

## 5. Địa chỉ đặc biệt và dải riêng

| Loại | Ví dụ | Ghi nhớ |
|---|---|---|
| Địa chỉ mạng | HostID toàn 0, ví dụ 192.168.1.0 | Không gán cho host |
| Quảng bá trực tiếp (directed) | HostID toàn 1, ví dụ 192.168.1.255 | Router **chuyển tiếp** được |
| Quảng bá giới hạn (limited) | 255.255.255.255 | Chỉ trong mạng hiện tại; router **chặn** |
| Loopback | 127.x.y.z (thường 127.0.0.1) | Không đi ra mạng |
| 0.0.0.0 | Nguồn của DHCP discover; tuyến mặc định | |
| Dải riêng (RFC 1918) | 10.0.0.0/8 · 172.16.0.0–172.31.255.255 (/12) · 192.168.0.0/16 | Dùng với NAT. ⚠️ 172.200.x.x **không** phải dải riêng |

## 6. Thiết bị, tầng, miền đụng độ và miền quảng bá (Bài 7)

| Thiết bị | Tầng (OSI) | Miền đụng độ (collision domain) | Miền quảng bá (broadcast domain) |
|---|---|---|---|
| Repeater, hub | 1 (vật lý) | Cả thiết bị là 1 miền | 1 |
| Bridge, switch | 2 (liên kết dữ liệu), dùng MAC | Mỗi cổng 1 miền | 1 (trừ khi chia VLAN) |
| Router | 3 (mạng), dùng IP | Mỗi cổng 1 miền | Mỗi cổng 1 miền |
| Gateway | Nhiều tầng, tới tầng 7 | Nối mạng khác giao thức | |
| NIC | 1 và 2 | Có địa chỉ MAC | |
| Modem | 1 | Điều chế số ↔ tương tự | |

Mẹo đếm: router tách cả hai loại miền, switch chỉ tách miền đụng độ, hub không tách gì. Ví dụ: router 2 cổng, mỗi cổng nối 1 switch, mỗi switch nối 5 PC → 2 miền quảng bá; miền đụng độ = số cổng switch đang dùng = (5 PC + 1 router) × 2 = 12. Ví dụ có hub: Bài 4 (domain) và mục [Miền đụng độ và miền quảng bá](#c6-domain).

## 7. Cáp và bấm đầu RJ-45 (Bài 5 tr. 21–26)

| Loại | Cách bấm | Dùng cho |
|---|---|---|
| Cáp thẳng (straight-through) | Hai đầu cùng chuẩn (B–B) | **Khác loại** thiết bị: PC–switch, PC–hub, router–switch |
| Cáp chéo (crossover) | Một đầu T568A, một đầu T568B | **Cùng loại**: PC–PC, switch–switch, hub–hub, router–router, **PC–router** |
| Cáp console (roll-over) | Đảo ngược 1↔8 | PC vào cổng console của router/switch |

- T568A: trắng-xanh lá, xanh lá, trắng-cam, xanh dương, trắng-xanh dương, cam, trắng-nâu, nâu.
- T568B: trắng-cam, cam, trắng-xanh lá, xanh dương, trắng-xanh dương, xanh lá, trắng-nâu, nâu.
- UTP Cat5/5e: 4 đôi, đầu nối RJ-45, đoạn tối đa 100 m. Cáp đồng trục: BNC. Cáp quang: không nhiễu điện từ, khó nghe trộm.

## 8. Mô hình tầng và PDU

| OSI (7) | TCP/IP của slide (4) | Kurose (5) | PDU | Giao thức tiêu biểu |
|---|---|---|---|---|
| Ứng dụng, trình diễn, phiên | Ứng dụng | Ứng dụng | Thông điệp (message) | HTTP, DNS, SMTP, FTP |
| Giao vận | Giao vận (host-to-host) | Giao vận | Đoạn (segment) | TCP, UDP |
| Mạng | Internet | Mạng | Gói (datagram, packet) | IP, ICMP, ARP*, OSPF |
| Liên kết dữ liệu, vật lý | Truy nhập mạng | Liên kết, vật lý | Khung (frame), bit | Ethernet, 802.11 |

⚠️ Slide và ngân hàng dùng TCP/IP **4 tầng**; Kurose dùng **5 tầng**. ARP có tài liệu xếp ở tầng mạng, có tài liệu xếp ở tầng liên kết. Câu 1.234 (hỏi theo OSI) chọn tầng liên kết dữ liệu theo Kurose §6.4.1; khi đề hỏi giao thức tầng Internet của TCP/IP thì chọn IP trước.

## 9. Lệnh công cụ (Phần 8 ngân hàng)

| Lệnh | Dùng để |
|---|---|
| ipconfig /all, /release, /renew, /flushdns | Xem cấu hình IP, MAC; xin lại IP từ DHCP; xóa cache DNS |
| ping | Kiểm tra kết nối bằng ICMP Echo request/reply |
| tracert (Windows) / traceroute | Liệt kê router trên đường đi (TTL tăng dần, ICMP Time Exceeded) |
| netstat -an | Xem các kết nối và cổng đang mở |
| nslookup | Truy vấn DNS |
| arp -a | Xem bảng ARP |
| route print | Xem bảng định tuyến |
| Wireshark | Bắt và phân tích gói tin |
