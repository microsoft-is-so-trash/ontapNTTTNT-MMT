---
title: Flashcard Mạng máy tính
tong_so_the: 426
decks: [c1, c2, c3, c4, c5, c6, c7, c8]
types: [dinh-nghia, so-sanh, so-lieu, co-che, tinh, bay, bang, lenh]
---

# Flashcard Mạng máy tính (INT1336)

Mỗi thẻ là một khối `::: card`. Lý thuyết của thẻ nằm ở mục có id ghi trong dòng SEE của file tom-tat-kien-thuc.md.

## Danh mục

| deck | tên chương | số thẻ | số thẻ priority 3 |
|---|---|---|---|
| c1 | Tổng quan mạng | 54 | 36 |
| c2 | Mô hình OSI và TCP/IP | 33 | 25 |
| c3 | Tầng ứng dụng | 57 | 38 |
| c4 | Tầng giao vận | 73 | 53 |
| c5 | Tầng mạng và địa chỉ IP | 91 | 65 |
| c6 | Tầng liên kết dữ liệu và vật lý | 80 | 47 |
| c7 | An toàn mạng | 14 | 8 |
| c8 | Công cụ mạng | 24 | 13 |
| **Tổng** | | **426** | **285** |

## c1 · Tổng quan mạng

::: card id=c1-001 deck=c1 type=dinh-nghia priority=3 tags=khai-niem
Q: Kiến trúc mạng máy tính gồm hai thành phần nào?
A: Hình trạng mạng (topology), tức cấu trúc vật lý, và giao thức (protocol), tức quy tắc truyền thông.
SEE: c1-khai-niem
SRC: chuong 1 tr. 3–5
:::

::: card id=c1-002 deck=c1 type=dinh-nghia priority=3 tags=topology
Q: Thuật ngữ nào chỉ cấu trúc vật lý của mạng?
A: Hình trạng mạng (topology).
SEE: c1-khai-niem
SRC: chuong 1 tr. 3–9
:::

::: card id=c1-003 deck=c1 type=dinh-nghia priority=3 tags=khai-niem
Q: Mạng máy tính được thiết kế và cài đặt theo quan điểm nào?
A: Có cấu trúc đa tầng (phân tầng).
SEE: c1-khai-niem
SRC: chuong 1 tr. 20
:::

::: card id=c1-004 deck=c1 type=dinh-nghia priority=3 tags=giao-thuc
Q: Giao thức (protocol) định nghĩa những gì?
A: Định dạng và thứ tự các thông điệp gửi/nhận giữa các thực thể mạng, và hành động khi truyền hoặc nhận thông điệp.
SEE: c1-khai-niem
SRC: chuong 1 tr. 10–11 · Kurose §1.1.3
:::

::: card id=c1-005 deck=c1 type=dinh-nghia priority=2 tags=giao-thuc
Q: Các quy tắc điều khiển việc truyền thông giữa các máy tính gọi là gì?
A: Các giao thức (protocol).
SEE: c1-khai-niem
SRC: chuong 1 tr. 10–11
:::

::: card id=c1-006 deck=c1 type=dinh-nghia priority=2 tags=giao-thuc
Q: Điều kiện để hai kiểu máy tính khác nhau truyền thông được với nhau?
A: Chúng dùng cùng một giao thức, ví dụ cùng TCP/IP.
SEE: c1-khai-niem
SRC: chuong 1 tr. 10–11
:::

::: card id=c1-007 deck=c1 type=so-lieu priority=3 tags=don-vi
Q: Đơn vị cơ bản đo tốc độ truyền dữ liệu là gì?
A: bps (bit per second), không phải Byte hay Bit.
SEE: c1-khai-niem
SRC: chuong 1 tr. 29–33 · Kurose §1.1.1
:::

::: card id=c1-008 deck=c1 type=dinh-nghia priority=3 tags=dong-goi
Q: Dữ liệu đi từ máy này sang máy khác phải qua quá trình gì ở mỗi tầng?
A: Đóng gói (encapsulation): mỗi tầng thêm header của mình.
SEE: c2-osi-tang
SRC: chuong 1 tr. 23
:::

::: card id=c1-009 deck=c1 type=dinh-nghia priority=3 tags=topology,bus
Q: Đặc điểm của mạng hình Bus là gì?
A: Mọi nút nối trên cùng một đường truyền vật lý chung; các trạm truy nhập ngẫu nhiên vào đường truyền chung.
SEE: c1-topology
SRC: chuong 1 tr. 9
:::

::: card id=c1-010 deck=c1 type=dinh-nghia priority=3 tags=topology,star
Q: Mạng hình sao (star) được mô tả thế nào?
A: Có một nút trung tâm (hub/switch), các nút khác đều nối vào nút đó.
SEE: c1-topology
SRC: chuong 1 tr. 9
:::

::: card id=c1-011 deck=c1 type=co-che priority=3 tags=topology,star
Q: Trong mạng hình sao, một trạm bị sự cố thì mạng thế nào?
A: Các trạm khác vẫn hoạt động bình thường; sự cố chỉ ảnh hưởng trạm đó.
SEE: c1-topology
SRC: chuong 1 tr. 9
:::

::: card id=c1-012 deck=c1 type=so-sanh priority=3 tags=topology,star
Q: Nhược điểm hay được chọn của mạng hình sao là gì?
A: Cần nhiều cáp để nối từng nút về nút trung tâm (và hỏng nút trung tâm thì sập mạng).
SEE: c1-topology
SRC: chuong 1 tr. 9
:::

::: card id=c1-013 deck=c1 type=dinh-nghia priority=3 tags=topology,mesh
Q: Topology nào cho mọi cặp thiết bị có một đường nối vật lý trực tiếp?
A: Mesh (dạng lưới).
SEE: c1-topology
SRC: chuong 1 tr. 9
:::

::: card id=c1-014 deck=c1 type=so-sanh priority=3 tags=topology,thiet-bi
Q: Thiết bị nào đặt ở trung tâm mạng hình sao?
A: Switch hoặc hub (ngân hàng: "Switch, Bridge" / "Switch/Hub").
SEE: c1-topology
SRC: chuong 1 tr. 9 · Bai-7_Thiet-bi-mang tr. 7, 10
:::

::: card id=c1-015 deck=c1 type=dinh-nghia priority=3 tags=lan,phan-loai
Q: Kiểu mạng nào giới hạn trong một tòa nhà hay công sở?
A: LAN (mạng cục bộ).
SEE: c1-phan-loai
SRC: chuong 1 tr. 12–16
:::

::: card id=c1-016 deck=c1 type=so-sanh priority=3 tags=wan,phan-loai
Q: Xét tỷ lệ lỗi đường truyền, loại mạng nào cao nhất: LAN, MAN hay WAN?
A: WAN.
SEE: c1-phan-loai
SRC: chuong 1 tr. 12–16
:::

::: card id=c1-017 deck=c1 type=bang priority=2 tags=phan-loai
Q: Xếp LAN, MAN, WAN, GAN theo phạm vi địa lý.
A:
| Mạng | Phạm vi |
|---|---|
| LAN | Tòa nhà, trường học |
| MAN | Một đô thị |
| WAN | Quốc gia, lục địa |
| GAN | Toàn cầu (Internet) |
SEE: c1-phan-loai
SRC: chuong 1 tr. 12–16
:::

::: card id=c1-018 deck=c1 type=dinh-nghia priority=3 tags=diem-diem
Q: Mạng có cấu trúc điểm-điểm là gì?
A: Mạng nối từng cặp node theo một hình học xác định; node trung gian nhận, lưu tạm rồi gửi tiếp (lưu và chuyển tiếp).
SEE: c1-phan-loai
SRC: chuong 1 tr. 12–16
:::

::: card id=c1-019 deck=c1 type=so-sanh priority=3 tags=diem-diem
Q: Nhược điểm của mạng điểm-điểm là gì?
A: Độ trễ lớn, tốn thời gian thiết lập đường truyền và xử lý tại các node; hiệu suất đường truyền thấp.
SEE: c1-phan-loai
SRC: chuong 1 tr. 12–16
:::

::: card id=c1-020 deck=c1 type=dinh-nghia priority=3 tags=quang-ba
Q: Đặc trưng của mạng quảng bá là gì?
A: Tất cả các node cùng truy nhập chung một đường truyền vật lý.
SEE: c1-phan-loai
SRC: chuong 1 tr. 12–16
:::

::: card id=c1-021 deck=c1 type=co-che priority=3 tags=chuyen-mach-kenh
Q: Chuyển mạch kênh trải qua những giai đoạn nào?
A: Thiết lập liên kết vật lý → truyền dữ liệu → giải phóng liên kết.
SEE: c1-chuyen-mach
SRC: chuong 1 tr. 17 · Kurose §1.3.2
:::

::: card id=c1-022 deck=c1 type=co-che priority=3 tags=chuyen-mach-kenh
Q: Trước khi trao đổi, chuyển mạch kênh thiết lập cái gì giữa hai thực thể?
A: Một đường truyền vật lý (kênh) dành riêng.
SEE: c1-chuyen-mach
SRC: chuong 1 tr. 17 · Kurose §1.3.2
:::

::: card id=c1-023 deck=c1 type=co-che priority=3 tags=chuyen-mach-goi
Q: Đặc điểm của mạng chuyển mạch gói?
A: Dữ liệu chia thành gói nhỏ; mỗi gói đi độc lập theo hướng đích, có thể khác đường; các nút lưu và chuyển tiếp.
SEE: c1-chuyen-mach
SRC: chuong 1 tr. 19 · Kurose §1.3.1
:::

::: card id=c1-024 deck=c1 type=so-sanh priority=2 tags=chuyen-mach
Q: Ví dụ điển hình của chuyển mạch kênh và chuyển mạch gói?
A: Kênh: mạng điện thoại truyền thống. Gói: Internet.
SEE: c1-chuyen-mach
SRC: chuong 1 tr. 17–19
:::

::: card id=c1-025 deck=c1 type=so-sanh priority=3 tags=atm,cell
Q: Đặc tính nào phân biệt tế bào (cell) ATM với gói tin?
A: Tế bào có độ dài cố định (53 byte).
SEE: c1-chuyen-mach
SRC: Ngân hàng 1.42 · Kurose §1.3
:::

::: card id=c1-026 deck=c1 type=dinh-nghia priority=2 tags=phan-manh
Q: Phân mảnh gói tin ảnh hưởng thế nào tới mạng?
A: Làm chậm tốc độ trao đổi dữ liệu (tốn thời gian chia và ghép).
SEE: c5-phan-manh
SRC: Ngân hàng 1.18 · Kurose §4.3.1
:::

::: card id=c1-027 deck=c1 type=dinh-nghia priority=3 tags=internet
Q: Theo slide, Internet là gì?
A: "Mạng của các mạng": các mạng con kết nối lại với nhau.
SEE: c1-internet
SRC: chuong 1 tr. 29 · Kurose §1.1.1
:::

::: card id=c1-028 deck=c1 type=dinh-nghia priority=3 tags=rfc,ietf
Q: Các chuẩn Internet được gọi là gì và do tổ chức nào ban hành?
A: RFC (Request for Comments), do IETF ban hành.
SEE: c1-internet
SRC: chuong 1 tr. 29–33 · Kurose §1.1.1
:::

::: card id=c1-029 deck=c1 type=so-sanh priority=2 tags=forwarding,routing
Q: Hai chức năng chính của phần lõi mạng là gì?
A: Chuyển tiếp (forwarding): cục bộ, theo bảng. Định tuyến (routing): toàn cục, tính đường từ nguồn tới đích.
SEE: c1-internet
SRC: chuong 1 tr. 40 · Kurose §1.3
:::

::: card id=c1-030 deck=c1 type=dinh-nghia priority=1 tags=isp,ixp
Q: IXP là gì?
A: Điểm trao đổi Internet (Internet exchange point), nơi nhiều ISP kết nối với nhau.
SEE: c1-internet
SRC: chuong 1 tr. 43–51 · Kurose §1.3.3
:::

::: card id=c1-031 deck=c1 type=so-lieu priority=2 tags=lich-su,viet-nam
Q: Việt Nam chính thức kết nối Internet năm nào?
A: 1997.
SEE: c1-lich-su
SRC: chuong 1 tr. 76–77
:::

::: card id=c1-032 deck=c1 type=bang priority=3 tags=tre
Q: Bốn thành phần trễ nút (d_nodal) và nguyên nhân?
A:
| Trễ | Nguyên nhân |
|---|---|
| d_proc | Kiểm lỗi, chọn cổng ra |
| d_queue | Chờ trong hàng đợi |
| d_trans = L/R | Đẩy bit lên đường truyền |
| d_prop = d/s | Bit lan truyền trên đường |
SEE: c1-tre
SRC: chuong 1 tr. 54–55 · Kurose §1.4.1
:::

::: card id=c1-033 deck=c1 type=so-sanh priority=3 tags=tre
Q: Trễ truyền (transmission) và trễ lan truyền (propagation) phụ thuộc vào gì?
A: Trễ truyền phụ thuộc kích thước gói L và băng thông R, không phụ thuộc khoảng cách. Trễ lan truyền phụ thuộc khoảng cách d và tốc độ s.
SEE: c1-tre
SRC: chuong 1 tr. 54–55 · Kurose §1.4.1
:::

::: card id=c1-034 deck=c1 type=tinh priority=3 tags=tre
Q: Gói 1.000 byte qua liên kết 1 Mbps. Trễ truyền bao nhiêu?
A: 8 ms. d_trans = 8.000 bit / 10⁶ bps.
NOTE: Đổi byte sang bit (× 8) trước khi chia.
SEE: c1-tre
SRC: chuong 1 tr. 55 · Kurose §1.4.1
:::

::: card id=c1-035 deck=c1 type=tinh priority=3 tags=tre
Q: Gói 1.500 byte qua liên kết 10 Mbps. Trễ truyền bao nhiêu?
A: 1,2 ms. 12.000 bit / 10⁷ bps.
SEE: c1-tre
SRC: chuong 1 tr. 55 · Kurose §1.4.1
:::

::: card id=c1-036 deck=c1 type=tinh priority=3 tags=tre
Q: Liên kết dài 2.000 km, tốc độ lan truyền 2×10⁸ m/s. Trễ lan truyền bao nhiêu?
A: 10 ms. d_prop = 2×10⁶ m / 2×10⁸ m/s.
SEE: c1-tre
SRC: chuong 1 tr. 55 · Kurose §1.4.1
:::

::: card id=c1-037 deck=c1 type=tinh priority=3 tags=tre
Q: Liên kết dài 4.000 km, s = 2×10⁸ m/s, gói 1.000 byte, R = 2 Mbps. Tổng trễ truyền + lan truyền?
A: 24 ms. d_trans = 8.000 / 2×10⁶ = 4 ms; d_prop = 4×10⁶ / 2×10⁸ = 20 ms.
SEE: c1-tre
SRC: chuong 1 tr. 55 · Kurose §1.4.1
:::

::: card id=c1-038 deck=c1 type=co-che priority=2 tags=tre,hang-doi
Q: Khi cường độ lưu lượng L·a/R tiến tới 1 thì trễ hàng đợi thế nào?
A: Tăng rất nhanh; vượt 1 thì hàng đợi tăng vô hạn và mất gói.
SEE: c1-tre
SRC: chuong 1 tr. 53 · Kurose §1.4.2
:::

::: card id=c1-039 deck=c1 type=dinh-nghia priority=3 tags=thong-luong
Q: Thông lượng đầu-cuối giữa server và client qua nhiều liên kết bằng bao nhiêu?
A: min(R1, R2, …): tốc độ của liên kết nhỏ nhất, gọi là liên kết nút cổ chai.
SEE: c1-thong-luong
SRC: chuong 1 tr. 58–59 · Kurose §1.4.4
:::

::: card id=c1-040 deck=c1 type=tinh priority=2 tags=thong-luong
Q: Rs = 2 Mbps, Rc = 1 Mbps, tải tệp 32 Mbit. Thông lượng và thời gian?
A: Thông lượng 1 Mbps; thời gian ≈ 32 s.
SEE: c1-thong-luong
SRC: chuong 1 tr. 58 · Kurose §1.4.4
:::

::: card id=c1-041 deck=c1 type=co-che priority=2 tags=mat-goi
Q: Vì sao gói tin bị mất trong router?
A: Bộ đệm (hàng đợi) có dung lượng hữu hạn; gói đến khi bộ đệm đầy bị bỏ.
SEE: c1-thong-luong
SRC: chuong 1 tr. 42, 57 · Kurose §1.4.2
:::

::: card id=c1-042 deck=c1 type=dinh-nghia priority=3 tags=bandwidth
Q: Theo ngân hàng đề, giải thông (bandwidth) là gì?
A: Độ đo phạm vi tần số mà đường truyền có thể đáp ứng.
SEE: c1-duong-truyen
SRC: Bai-5_Moi-truong-truyen-dan tr. 9
:::

::: card id=c1-043 deck=c1 type=dinh-nghia priority=3 tags=throughput
Q: Theo ngân hàng đề, thông lượng (throughput) là gì?
A: Tốc độ truyền dữ liệu thực tế trên đường truyền.
SEE: c1-duong-truyen
SRC: Bai-5_Moi-truong-truyen-dan tr. 9
:::

::: card id=c1-044 deck=c1 type=dinh-nghia priority=3 tags=suy-hao
Q: Độ suy hao (attenuation) là gì?
A: Độ đo sự yếu đi của tín hiệu trên đường truyền.
SEE: c1-duong-truyen
SRC: Bai-5_Moi-truong-truyen-dan tr. 10
:::

::: card id=c1-045 deck=c1 type=dinh-nghia priority=3 tags=nhieu
Q: Độ nhiễu điện từ (EMI) là gì?
A: Độ đo ảnh hưởng của tiếng ồn điện từ bên ngoài lên đường truyền.
SEE: c1-duong-truyen
SRC: Bai-5_Moi-truong-truyen-dan tr. 10
:::

::: card id=c1-046 deck=c1 type=dinh-nghia priority=3 tags=baseband
Q: Truyền dẫn dải cơ sở (baseband) là gì?
A: Toàn bộ khả năng đường truyền dành cho một kênh truyền thông.
SEE: c1-duong-truyen
SRC: Bai-5_Moi-truong-truyen-dan tr. 9
:::

::: card id=c1-047 deck=c1 type=dinh-nghia priority=3 tags=broadband
Q: Truyền dẫn dải rộng (broadband) là gì?
A: Nhiều kênh truyền thông cùng chia sẻ giải thông của đường truyền.
SEE: c1-duong-truyen
SRC: Bai-5_Moi-truong-truyen-dan tr. 9
:::

::: card id=c1-048 deck=c1 type=tinh priority=2 tags=nhi-phan
Q: Đổi 125 (thập phân) sang nhị phân 8 bit.
A: 01111101 (64 + 32 + 16 + 8 + 4 + 1).
SEE: c1-nhi-phan
SRC: Ngân hàng 1.37
:::

::: card id=c1-049 deck=c1 type=tinh priority=2 tags=nhi-phan
Q: Số nhị phân nào có giá trị 164?
A: 10100100 (128 + 32 + 4).
SEE: c1-nhi-phan
SRC: Ngân hàng 1.38
:::

::: card id=c1-050 deck=c1 type=tinh priority=2 tags=nhi-phan
Q: 111 thập phân đổi sang nhị phân là gì?
A: 01101111 (64 + 32 + 8 + 4 + 2 + 1). Đáp án 01110011 là sai (= 115).
SEE: c1-nhi-phan
SRC: Ngân hàng 1.27
:::

::: card id=c1-051 deck=c1 type=tinh priority=2 tags=nhi-phan,hex
Q: 11101101₂ bằng bao nhiêu trong hệ 16?
A: ED. 1110 = E, 1101 = D.
SEE: c1-nhi-phan
SRC: Ngân hàng 1.46
:::

::: card id=c1-052 deck=c1 type=dinh-nghia priority=2 tags=gateway
Q: Kết nối các mạng dùng giao thức khác nhau bằng thiết bị gì?
A: Cổng giao tiếp (gateway), có khả năng chuyển đổi giao thức.
SEE: c6-thiet-bi-mang
SRC: Bai-7_Thiet-bi-mang tr. 21
:::

::: card id=c1-053 deck=c1 type=dinh-nghia priority=2 tags=router
Q: Liên kết các mạng LAN, MAN, WAN độc lập bằng thiết bị có chức năng gì?
A: Định tuyến (router).
SEE: c5-forwarding-routing
SRC: Bai-7_Thiet-bi-mang tr. 17 · Kurose §4.1
:::

::: card id=c1-054 deck=c1 type=dinh-nghia priority=1 tags=lich-su
Q: Năm 1983 Internet có hai sự kiện kỹ thuật nào?
A: Triển khai TCP/IP trên ARPAnet và ra đời DNS.
SEE: c1-lich-su
SRC: chuong 1 tr. 71–75 · Kurose §1.7
:::

## c2 · Mô hình OSI và TCP/IP

::: card id=c2-001 deck=c2 type=so-lieu priority=3 tags=osi
Q: Mô hình OSI có mấy tầng và do tổ chức nào đưa ra?
A: 7 tầng, do ISO đưa ra.
SEE: c2-osi-tang
SRC: chuong 1 tr. 20–21
:::

::: card id=c2-002 deck=c2 type=so-lieu priority=3 tags=osi,thu-tu
Q: Thứ tự các tầng OSI từ dưới lên?
A: Vật lý, Liên kết dữ liệu, Mạng, Giao vận, Phiên, Trình diễn, Ứng dụng.
SEE: c2-osi-tang
SRC: chuong 1 tr. 21
:::

::: card id=c2-003 deck=c2 type=so-lieu priority=3 tags=osi,thu-tu
Q: Thứ tự các tầng OSI từ trên xuống (tên tiếng Anh)?
A: Application, Presentation, Session, Transport, Network, Data Link, Physical ("All People Seem To Need Data Processing").
SEE: c2-osi-tang
SRC: chuong 1 tr. 21
:::

::: card id=c2-004 deck=c2 type=co-che priority=3 tags=osi,quan-he-tang
Q: Trong OSI, tầng N quan hệ thế nào với tầng N+1?
A: Tầng N cung cấp dịch vụ cho tầng N+1 (và dùng dịch vụ của tầng N−1).
SEE: c2-osi-tang
SRC: chuong 1 tr. 20–23 · Kurose §1.5.1
:::

::: card id=c2-005 deck=c2 type=dinh-nghia priority=3 tags=ung-dung
Q: Tầng nào xác định giao diện giữa người sử dụng và môi trường OSI?
A: Tầng ứng dụng (Application).
SEE: c2-osi-chuc-nang
SRC: chuong 1 tr. 22
:::

::: card id=c2-006 deck=c2 type=dinh-nghia priority=3 tags=ung-dung
Q: Chức năng của tầng ứng dụng là gì?
A: Cung cấp phương tiện để người dùng truy nhập môi trường mạng và các dịch vụ mạng.
SEE: c2-osi-chuc-nang
SRC: chuong 1 tr. 22
:::

::: card id=c2-007 deck=c2 type=dinh-nghia priority=3 tags=trinh-dien
Q: Tầng trình diễn (Presentation) làm nhiệm vụ gì?
A: Chuyển đổi cú pháp: đổi ngôn ngữ người dùng về ngôn ngữ chung của mạng, mã hóa và nén dữ liệu.
SEE: c2-osi-chuc-nang
SRC: chuong 1 tr. 22
:::

::: card id=c2-008 deck=c2 type=dinh-nghia priority=3 tags=trinh-dien
Q: Tầng nào trong OSI chịu trách nhiệm mã hóa dữ liệu?
A: Tầng trình diễn (Presentation).
SEE: c2-osi-chuc-nang
SRC: chuong 1 tr. 22
:::

::: card id=c2-009 deck=c2 type=dinh-nghia priority=3 tags=trinh-dien,jpg
Q: Theo OSI, định dạng ảnh JPG nằm ở tầng nào?
A: Tầng trình diễn.
SEE: c2-osi-chuc-nang
SRC: chuong 1 tr. 22
:::

::: card id=c2-010 deck=c2 type=bay priority=3 tags=unicode,tcpip
Q: Trong mô hình Internet (TCP/IP), chuẩn Unicode mã hóa ký tự thuộc tầng nào?
A: Tầng ứng dụng.
NOTE: Mô hình TCP/IP không có tầng trình diễn nên chức năng mã hóa gộp vào tầng ứng dụng; theo OSI thì là tầng trình diễn.
SEE: c2-tcpip
SRC: Ngân hàng 1.78
:::

::: card id=c2-011 deck=c2 type=dinh-nghia priority=3 tags=phien
Q: Tầng nào thiết lập, duy trì, hủy các phiên (hội thoại) giữa các ứng dụng?
A: Tầng phiên (Session).
SEE: c2-osi-chuc-nang
SRC: chuong 1 tr. 22
:::

::: card id=c2-012 deck=c2 type=dinh-nghia priority=3 tags=phien
Q: "Điều khiển các cuộc liên lạc" là chức năng của tầng nào?
A: Tầng phiên.
SEE: c2-osi-chuc-nang
SRC: chuong 1 tr. 22
:::

::: card id=c2-013 deck=c2 type=dinh-nghia priority=3 tags=giao-van
Q: Chức năng của tầng giao vận là gì?
A: Vận chuyển thông tin giữa các máy (end-to-end), chuyển thông điệp giữa các tiến trình.
SEE: c2-osi-chuc-nang
SRC: chuong 1 tr. 22 · Kurose §3.1
:::

::: card id=c2-014 deck=c2 type=dinh-nghia priority=3 tags=mang
Q: Tầng nào trong OSI chọn đường và chuyển tiếp gói?
A: Tầng mạng (Network).
SEE: c2-osi-chuc-nang
SRC: chuong 1 tr. 22
:::

::: card id=c2-015 deck=c2 type=dinh-nghia priority=3 tags=lien-ket
Q: Chức năng đặc trưng của tầng liên kết dữ liệu?
A: Tạo khung thông tin (frame); kiểm soát lỗi và luồng trên từng chặng.
SEE: c2-osi-chuc-nang
SRC: chuong 1 tr. 22
:::

::: card id=c2-016 deck=c2 type=dinh-nghia priority=3 tags=lien-ket
Q: Theo OSI, kiểm soát lỗi và kiểm soát luồng giữa hai nút kề do tầng nào thực hiện?
A: Tầng liên kết dữ liệu.
SEE: c2-osi-chuc-nang
SRC: Ngân hàng 1.219
:::

::: card id=c2-017 deck=c2 type=dinh-nghia priority=3 tags=vat-ly
Q: Chức năng của tầng vật lý?
A: Truyền/nhận chuỗi bit qua môi trường vật lý; làm việc với tín hiệu điện.
SEE: c2-osi-chuc-nang
SRC: chuong 1 tr. 22
:::

::: card id=c2-018 deck=c2 type=dinh-nghia priority=2 tags=vat-ly,modem
Q: Nối máy tính từ nhà vào ISP qua đường dây điện thoại thuộc tầng nào?
A: Tầng vật lý.
SEE: c2-osi-chuc-nang
SRC: Ngân hàng 1.67
:::

::: card id=c2-019 deck=c2 type=bang priority=3 tags=pdu
Q: PDU của từng tầng (từ ứng dụng xuống vật lý)?
A:
| Tầng | PDU |
|---|---|
| Ứng dụng/trình diễn/phiên | Data (message) |
| Giao vận | Segment |
| Mạng/Internet | Packet (datagram) |
| Liên kết | Frame |
| Vật lý | Bit |
SEE: c2-pdu
SRC: chuong 1 tr. 22, 27 · Kurose §1.5.2
:::

::: card id=c2-020 deck=c2 type=so-lieu priority=3 tags=pdu
Q: Thứ tự đúng các đơn vị dữ liệu trong TCP/IP khi đi xuống?
A: Data → Segment → Packet → Frame → Bit.
SEE: c2-pdu
SRC: Ngân hàng 1.60
:::

::: card id=c2-021 deck=c2 type=so-lieu priority=3 tags=pdu
Q: Đơn vị dữ liệu ở tầng Internet (TCP/IP) là gì?
A: Datagram (gói, packet).
SEE: c2-pdu
SRC: chuong 1 tr. 27
:::

::: card id=c2-022 deck=c2 type=so-lieu priority=3 tags=pdu
Q: Đơn vị dữ liệu ở tầng Data link là gì?
A: Frame (khung).
SEE: c2-pdu
SRC: chuong 1 tr. 22
:::

::: card id=c2-023 deck=c2 type=so-lieu priority=2 tags=pdu
Q: Đơn vị dữ liệu ở tầng trình diễn (Presentation) là gì?
A: Data.
SEE: c2-pdu
SRC: chuong 1 tr. 22
:::

::: card id=c2-024 deck=c2 type=so-lieu priority=2 tags=pdu
Q: Đơn vị dữ liệu của tầng ứng dụng gọi là gì?
A: Message (thông điệp).
SEE: c2-pdu
SRC: chuong 2 · Kurose §2.1
:::

::: card id=c2-025 deck=c2 type=bay priority=3 tags=tcpip,so-tang
Q: Mô hình TCP/IP chia thành mấy tầng?
A: 4 tầng (theo slide và ngân hàng đề).
NOTE: Kurose dùng mô hình Internet 5 tầng. Thi chọn 4.
SEE: c2-tcpip
SRC: chuong 1 tr. 24–26 · Kurose §1.5.1
:::

::: card id=c2-026 deck=c2 type=so-lieu priority=3 tags=tcpip,thu-tu
Q: Các tầng TCP/IP từ cao xuống thấp?
A: Application, Transport, Internet, Network Access.
SEE: c2-tcpip
SRC: chuong 1 tr. 24–26
:::

::: card id=c2-027 deck=c2 type=so-lieu priority=3 tags=tcpip,thu-tu
Q: Các tầng TCP/IP từ thấp lên cao (tiếng Việt)?
A: Truy nhập mạng, Mạng (liên mạng), Giao vận, Ứng dụng.
SEE: c2-tcpip
SRC: chuong 1 tr. 24–26
:::

::: card id=c2-028 deck=c2 type=so-sanh priority=2 tags=tcpip,osi
Q: Tầng truy nhập mạng của TCP/IP tương ứng với những tầng OSI nào?
A: Tầng vật lý và tầng liên kết dữ liệu (1 và 2).
SEE: c2-tcpip
SRC: chuong 1 tr. 24–28
:::

::: card id=c2-029 deck=c2 type=so-sanh priority=2 tags=tcpip,osi
Q: Tầng ứng dụng TCP/IP tương ứng những tầng OSI nào?
A: Ứng dụng, trình diễn, phiên (5, 6, 7).
SEE: c2-tcpip
SRC: chuong 1 tr. 24–28
:::

::: card id=c2-030 deck=c2 type=bay priority=3 tags=tcpip,arp
Q: Theo ngân hàng đề, những giao thức nào thuộc tầng Internet của TCP/IP?
A: IP, ICMP và ARP.
NOTE: Kurose xếp ARP ở tầng liên kết. Câu hỏi theo OSI "xác định địa chỉ vật lý từ địa chỉ logic" thì chọn tầng liên kết dữ liệu.
SEE: c2-tcpip
SRC: Ngân hàng 1.180 · Kurose §6.4.1
:::

::: card id=c2-031 deck=c2 type=dinh-nghia priority=2 tags=giao-van,host-to-host
Q: Tầng giao vận Host-to-Host của TCP/IP hoạt động bởi giao thức nào (chọn tin cậy)?
A: TCP (cùng với UDP).
SEE: c2-tcpip
SRC: Ngân hàng 1.136
:::

::: card id=c2-032 deck=c2 type=so-sanh priority=2 tags=thiet-bi,tang
Q: Switch và router xử lý dữ liệu tới tầng nào?
A: Switch tới tầng 2 (liên kết); router tới tầng 3 (mạng). Host xử lý mọi tầng.
SEE: c2-pdu
SRC: chuong 1 tr. 27 · Kurose Fig 1.24
:::

::: card id=c2-033 deck=c2 type=dinh-nghia priority=2 tags=giao-thuc,lan
Q: Giao thức nào được dùng trong mạng LAN: TCP/IP, NetBEUI, IPX/SPX?
A: Tất cả đều dùng được trong LAN.
SEE: c2-tcpip
SRC: Ngân hàng 1.49, 1.262
:::

## c3 · Tầng ứng dụng

::: card id=c3-001 deck=c3 type=so-sanh priority=3 tags=client-server
Q: Đặc điểm của server trong kiến trúc client-server?
A: Luôn hoạt động, có địa chỉ IP cố định, thường đặt ở trung tâm dữ liệu.
SEE: c3-kien-truc
SRC: chuong 2 tr. 7 · Kurose §2.1.1
:::

::: card id=c3-002 deck=c3 type=so-sanh priority=3 tags=client-server
Q: Đặc điểm của client trong kiến trúc client-server?
A: Kết nối không liên tục, IP có thể thay đổi, không giao tiếp trực tiếp với client khác.
SEE: c3-kien-truc
SRC: chuong 2 tr. 7
:::

::: card id=c3-003 deck=c3 type=so-sanh priority=3 tags=p2p
Q: Đặc điểm kiến trúc P2P?
A: Không có server luôn bật; peer giao tiếp trực tiếp, vừa yêu cầu vừa phục vụ; tự mở rộng nhưng quản lý phức tạp.
SEE: c3-kien-truc
SRC: chuong 2 tr. 8 · Kurose §2.1.1
:::

::: card id=c3-004 deck=c3 type=so-sanh priority=3 tags=client-server,p2p
Q: Ứng dụng nào dùng client-server, ứng dụng nào là P2P: Web, Email, Skype, BitTorrent?
A: Client-server: Web (WWW), Email. P2P: Skype, BitTorrent.
SEE: c3-kien-truc
SRC: chuong 2 tr. 7–8
:::

::: card id=c3-005 deck=c3 type=co-che priority=2 tags=ung-dung
Q: Ứng dụng mạng chạy ở đâu?
A: Chỉ trên các hệ thống đầu cuối (host); router trong lõi không chạy ứng dụng người dùng.
SEE: c3-kien-truc
SRC: chuong 2 tr. 4–5 · Kurose §2.1
:::

::: card id=c3-006 deck=c3 type=dinh-nghia priority=3 tags=tien-trinh
Q: Định danh (identifier) của một tiến trình gồm những gì?
A: Địa chỉ IP của host và số hiệu cổng gắn với tiến trình.
SEE: c3-socket
SRC: chuong 2 tr. 11 · Kurose §2.1.2
:::

::: card id=c3-007 deck=c3 type=dinh-nghia priority=2 tags=socket
Q: Socket là gì?
A: "Cửa" giữa tiến trình ứng dụng và tầng giao vận.
SEE: c3-socket
SRC: chuong 2 tr. 10 · Kurose §2.1.2
:::

::: card id=c3-008 deck=c3 type=so-sanh priority=3 tags=tcp,ung-dung
Q: Nhóm ứng dụng nào dùng TCP?
A: Web, truyền file, Email (và Telnet).
SEE: c3-dich-vu-giao-van
SRC: chuong 2 tr. 16 · Kurose Fig 2.5
:::

::: card id=c3-009 deck=c3 type=so-sanh priority=3 tags=udp,ung-dung
Q: Nhóm ứng dụng nào dùng UDP?
A: Hội thảo từ xa, điện thoại Internet, streaming media (và DNS).
SEE: c3-dich-vu-giao-van
SRC: chuong 2 tr. 16 · Kurose Fig 2.5
:::

::: card id=c3-010 deck=c3 type=dinh-nghia priority=2 tags=tls
Q: TCP/UDP có mã hóa không? Bảo mật thêm bằng gì?
A: Không. Dùng TLS/SSL ở tầng ứng dụng (mã hóa, toàn vẹn, xác thực).
SEE: c3-dich-vu-giao-van
SRC: chuong 2 tr. 17 · Kurose §2.1.4
:::

::: card id=c3-011 deck=c3 type=bang priority=3 tags=cong
Q: Cổng của HTTP, HTTPS, FTP, SSH, Telnet, SMTP, DNS, POP3, IMAP?
A:
| Dịch vụ | Cổng |
|---|---|
| HTTP / HTTPS | 80 / 443 |
| FTP | 20, 21 |
| SSH / Telnet | 22 / 23 |
| SMTP | 25 |
| DNS | 53 |
| POP3 / IMAP | 110 / 143 |
SEE: c3-cong
SRC: chuong 2, chuong 3 · Kurose §2.2–2.4
:::

::: card id=c3-012 deck=c3 type=so-lieu priority=3 tags=cong,pop3
Q: POP3 dùng cổng nào?
A: 110 (TCP).
SEE: c3-cong
SRC: chuong 2 tr. 47–48
:::

::: card id=c3-013 deck=c3 type=so-lieu priority=3 tags=cong,smtp
Q: SMTP dùng cổng nào?
A: 25 (TCP).
SEE: c3-cong
SRC: chuong 2 tr. 43 · Kurose §2.3.1
:::

::: card id=c3-014 deck=c3 type=so-lieu priority=3 tags=cong,dns
Q: DNS dùng cổng nào và giao thức giao vận nào?
A: Cổng 53, UDP (TCP khi chuyển vùng).
SEE: c3-cong
SRC: chuong 2 tr. 51 · Kurose §2.4
:::

::: card id=c3-015 deck=c3 type=so-lieu priority=3 tags=cong,dns
Q: Cổng 53 là của dịch vụ nào?
A: DNS.
SEE: c3-cong
SRC: chuong 2 tr. 51
:::

::: card id=c3-016 deck=c3 type=so-lieu priority=3 tags=cong,http
Q: Web server mặc định chạy trên cổng nào?
A: Cổng 80 (TCP).
SEE: c3-cong
SRC: chuong 2 tr. 20
:::

::: card id=c3-017 deck=c3 type=bay priority=3 tags=cong,ftp
Q: Cặp "FTP: UDP port 22" đúng hay sai?
A: Sai. FTP dùng TCP cổng 20 và 21; cổng 22 là SSH.
SEE: c3-ftp
SRC: chuong 2 tr. 37–39
:::

::: card id=c3-018 deck=c3 type=co-che priority=2 tags=cong
Q: Người dùng gõ địa chỉ web có ":3000" ở cuối. Điều đó nghĩa là gì?
A: Web server không dùng cổng mặc định (80), mà dùng cổng 3000.
SEE: c3-cong
SRC: Ngân hàng 1.156
:::

::: card id=c3-019 deck=c3 type=so-lieu priority=2 tags=cong
Q: Dải cổng "well-known" là bao nhiêu?
A: 0–1023.
SEE: c3-cong
SRC: chuong 3 tr. 9
:::

::: card id=c3-020 deck=c3 type=dinh-nghia priority=3 tags=http
Q: HTTP là viết tắt của gì và thuộc tầng nào?
A: HyperText Transfer Protocol; giao thức tầng ứng dụng của Web.
SEE: c3-http
SRC: chuong 2 tr. 20 · Kurose §2.2.1
:::

::: card id=c3-021 deck=c3 type=dinh-nghia priority=3 tags=http
Q: HTTP làm nhiệm vụ gì?
A: Cung cấp cơ chế để lấy dữ liệu (đối tượng web) từ server chuyển đến client (trình duyệt).
SEE: c3-http
SRC: chuong 2 tr. 20 · Kurose §2.2.1
:::

::: card id=c3-022 deck=c3 type=dinh-nghia priority=3 tags=http,stateless
Q: Vì sao HTTP được gọi là "không trạng thái" (stateless)?
A: Server không lưu thông tin về các yêu cầu trước của client.
SEE: c3-http
SRC: chuong 2 tr. 21 · Kurose §2.2.1
:::

::: card id=c3-023 deck=c3 type=dinh-nghia priority=2 tags=http,browser
Q: Web client thường được gọi là gì?
A: Trình duyệt (browser).
SEE: c3-http
SRC: chuong 2 tr. 20
:::

::: card id=c3-024 deck=c3 type=dinh-nghia priority=2 tags=html,url
Q: Trang web gồm những gì và mỗi đối tượng được định vị bằng gì?
A: Tệp HTML cơ bản cùng các đối tượng tham chiếu; mỗi đối tượng có URL (tên host + đường dẫn).
SEE: c3-http
SRC: chuong 2 tr. 19 · Kurose §2.2
:::

::: card id=c3-025 deck=c3 type=dinh-nghia priority=2 tags=url
Q: Chuỗi nào là URL: www.someschool.edu/someDept/pic.gif hay 192.168.1.1:80?
A: www.someschool.edu/someDept/pic.gif (tên host + tên đường dẫn).
SEE: c3-http
SRC: chuong 2 tr. 19
:::

::: card id=c3-026 deck=c3 type=dinh-nghia priority=2 tags=html
Q: HTML dùng để làm gì?
A: Ngôn ngữ đánh dấu siêu văn bản để soạn thảo trang web hiển thị trên trình duyệt.
SEE: c3-http
SRC: Ngân hàng 1.98, 1.111
:::

::: card id=c3-027 deck=c3 type=dinh-nghia priority=3 tags=rtt
Q: RTT (Round Trip Time) là gì?
A: Thời gian một gói nhỏ đi từ client tới server và quay trở lại client.
SEE: c3-http
SRC: chuong 2 tr. 24 · Kurose §2.2.2
:::

::: card id=c3-028 deck=c3 type=so-sanh priority=3 tags=http,persistent
Q: HTTP không liên tục khác HTTP liên tục thế nào?
A: Không liên tục (HTTP/1.0): mỗi đối tượng một kết nối TCP, 2 RTT mỗi đối tượng. Liên tục (HTTP/1.1): giữ kết nối, khoảng 1 RTT mỗi đối tượng.
SEE: c3-http
SRC: chuong 2 tr. 22–26 · Kurose §2.2.2
:::

::: card id=c3-029 deck=c3 type=tinh priority=3 tags=http,rtt
Q: HTTP không liên tục, tải 1 đối tượng. Thời gian đáp ứng?
A: 2 RTT + thời gian truyền tệp (1 RTT bắt tay TCP, 1 RTT yêu cầu/đáp ứng).
SEE: c3-http
SRC: chuong 2 tr. 24 · Kurose §2.2.2
:::

::: card id=c3-030 deck=c3 type=tinh priority=3 tags=http,rtt
Q: Trang HTML có 10 ảnh, HTTP không liên tục, tuần tự, bỏ qua d_trans. Bao nhiêu RTT?
A: 22 RTT = 2 (HTML) + 10 × 2.
SEE: c3-http
SRC: Kurose §2.2.2
:::

::: card id=c3-031 deck=c3 type=tinh priority=3 tags=http,rtt
Q: Trang HTML có 10 ảnh, HTTP liên tục không pipelining. Bao nhiêu RTT?
A: 12 RTT = 2 (HTML, gồm bắt tay) + 10 × 1.
SEE: c3-http
SRC: Kurose §2.2.2
:::

::: card id=c3-032 deck=c3 type=so-lieu priority=3 tags=http,ma-trang-thai
Q: Mã 404 trong đáp ứng HTTP nghĩa là gì?
A: Not Found: đối tượng client yêu cầu không có trên server.
SEE: c3-http-thong-diep
SRC: chuong 2 tr. 30 · Kurose §2.2.3
:::

::: card id=c3-033 deck=c3 type=bang priority=3 tags=http,ma-trang-thai
Q: Ý nghĩa các mã HTTP 200, 301, 304, 400, 404, 505?
A:
| Mã | Ý nghĩa |
|---|---|
| 200 | OK |
| 301 | Moved Permanently |
| 304 | Not Modified |
| 400 | Bad Request (không hiểu yêu cầu) |
| 404 | Not Found |
| 505 | HTTP Version Not Supported |
SEE: c3-http-thong-diep
SRC: chuong 2 tr. 30 · Kurose §2.2.3
:::

::: card id=c3-034 deck=c3 type=so-lieu priority=2 tags=http,phuong-thuc
Q: Phương thức HTTP/1.0 và các phương thức HTTP/1.1 thêm vào?
A: HTTP/1.0: GET, POST, HEAD. HTTP/1.1 thêm PUT, DELETE.
SEE: c3-http-thong-diep
SRC: chuong 2 tr. 29
:::

::: card id=c3-035 deck=c3 type=dinh-nghia priority=2 tags=http,thong-diep
Q: Thông điệp HTTP viết theo dạng gì? Dòng yêu cầu ví dụ?
A: Dạng ASCII (người đọc được). Ví dụ: GET /index.html HTTP/1.1 (có trường phiên bản).
SEE: c3-http-thong-diep
SRC: chuong 2 tr. 27–28
:::

::: card id=c3-036 deck=c3 type=co-che priority=3 tags=cache,get-dieu-kien
Q: Cơ chế nào dùng để cài đặt web cache kiểm tra bản sao còn mới?
A: GET có điều kiện: cache gửi "If-Modified-Since", server dựa trên "Last-Modified", trả 304 Not Modified nếu chưa đổi.
SEE: c3-cookie-cache
SRC: Kurose §2.2.5 tr. 112
:::

::: card id=c3-037 deck=c3 type=dinh-nghia priority=2 tags=cache,proxy
Q: Hai lợi ích của web cache (proxy)?
A: Giảm thời gian đáp ứng cho client và giảm lưu lượng trên liên kết truy nhập của tổ chức.
SEE: c3-cookie-cache
SRC: chuong 2 tr. 34–35
:::

::: card id=c3-038 deck=c3 type=dinh-nghia priority=2 tags=cookie
Q: Cookie dùng để làm gì và gồm những thành phần nào?
A: Giữ trạng thái người dùng. Gồm: dòng Set-cookie trong đáp ứng, dòng Cookie trong yêu cầu, tệp cookie ở trình duyệt, CSDL ở website.
SEE: c3-cookie-cache
SRC: chuong 2 tr. 31–33
:::

::: card id=c3-039 deck=c3 type=dinh-nghia priority=3 tags=ftp
Q: FTP là viết tắt của gì và dùng để làm gì?
A: File Transfer Protocol: truyền file giữa hai máy.
SEE: c3-ftp
SRC: chuong 2 tr. 37
:::

::: card id=c3-040 deck=c3 type=so-lieu priority=3 tags=ftp,cong
Q: FTP dùng mấy kết nối TCP, cổng nào cho việc gì?
A: Hai kết nối: cổng 21 cho điều khiển (lệnh), cổng 20 cho dữ liệu.
SEE: c3-ftp
SRC: chuong 2 tr. 38
:::

::: card id=c3-041 deck=c3 type=so-sanh priority=2 tags=ftp,http
Q: FTP khác HTTP về trạng thái và cách gửi điều khiển?
A: FTP giữ trạng thái, điều khiển "ngoài băng" (kết nối riêng). HTTP không trạng thái, điều khiển "trong băng".
SEE: c3-ftp
SRC: chuong 2 tr. 38–39
:::

::: card id=c3-042 deck=c3 type=dinh-nghia priority=3 tags=email,smtp
Q: Giao thức nào truyền thư giữa các mail server?
A: SMTP (Simple Mail Transfer Protocol), TCP cổng 25.
SEE: c3-email
SRC: chuong 2 tr. 43 · Kurose §2.3.1
:::

::: card id=c3-043 deck=c3 type=co-che priority=3 tags=email,smtp
Q: Email gửi từ máy nguồn bằng cách mở kết nối TCP tới cổng nào của mail server?
A: Cổng 25 (SMTP).
NOTE: 110 là POP3, dùng để lấy thư về, không dùng để gửi.
SEE: c3-email
SRC: chuong 2 tr. 43–46
:::

::: card id=c3-044 deck=c3 type=so-sanh priority=2 tags=smtp,http
Q: SMTP khác HTTP thế nào về kiểu truyền?
A: SMTP đẩy (push), bắt buộc ASCII 7-bit. HTTP kéo (pull).
SEE: c3-email
SRC: chuong 2 tr. 45 · Kurose §2.3.1
:::

::: card id=c3-045 deck=c3 type=so-sanh priority=3 tags=pop3,imap
Q: POP3 và IMAP khác nhau thế nào?
A: POP3 (110): tải thư về, không giữ trạng thái giữa phiên. IMAP (143): giữ thư và thư mục trên server, có trạng thái.
SEE: c3-email
SRC: chuong 2 tr. 47–49 · Kurose §2.3.3
:::

::: card id=c3-046 deck=c3 type=co-che priority=2 tags=pop3
Q: Các giai đoạn của một phiên POP3?
A: Cấp phép (user, pass) → giao dịch (list, retr, dele) → cập nhật (quit).
SEE: c3-email
SRC: chuong 2 tr. 48
:::

::: card id=c3-047 deck=c3 type=dinh-nghia priority=2 tags=email,mail-server
Q: Máy chủ cung cấp dịch vụ thư điện tử gọi là gì?
A: Mail Server.
SEE: c3-email
SRC: chuong 2 tr. 41–42
:::

::: card id=c3-048 deck=c3 type=dinh-nghia priority=3 tags=dns
Q: Chức năng chính của DNS?
A: Phân giải tên miền ↔ địa chỉ IP (CSDL phân tán, phân cấp).
SEE: c3-dns
SRC: chuong 2 tr. 51 · Kurose §2.4.1
:::

::: card id=c3-049 deck=c3 type=co-che priority=3 tags=dns,tap-trung
Q: Vì sao không xây DNS theo mô hình tập trung?
A: Một điểm lỗi duy nhất, lưu lượng quá lớn, CSDL ở xa, khó bảo trì: không mở rộng được.
SEE: c3-dns
SRC: chuong 2 tr. 53 · Kurose §2.4.2
:::

::: card id=c3-050 deck=c3 type=so-sanh priority=3 tags=dns,truy-van
Q: Truy vấn DNS lặp khác truy vấn đệ quy thế nào?
A: Lặp: server trả lời "hãy hỏi server kia". Đệ quy: server được hỏi tự đi hỏi tiếp và trả kết quả cuối.
SEE: c3-dns
SRC: chuong 2 tr. 57–58 · Kurose §2.4.2
:::

::: card id=c3-051 deck=c3 type=so-lieu priority=2 tags=dns,phan-cap
Q: Các cấp server trong hệ thống DNS?
A: Root → TLD (.com, .vn…) → server có thẩm quyền; cộng server cục bộ của ISP làm proxy và cache.
SEE: c3-dns
SRC: chuong 2 tr. 54–56
:::

::: card id=c3-052 deck=c3 type=co-che priority=3 tags=dns,isp
Q: Chỉ khách hàng của một ISP truy cập web bị chuyển sang trang lạ. Nghi lỗi ở đâu?
A: DNS server của ISP đó (cache bị đầu độc hoặc lỗi).
SEE: c3-dns
SRC: chuong 2 tr. 64 · Ngân hàng 1.108
:::

::: card id=c3-053 deck=c3 type=so-lieu priority=3 tags=dns,rr
Q: Bản ghi tài nguyên DNS (RR) có định dạng nào?
A: (name, value, type, ttl).
SEE: c3-dns-rr
SRC: chuong 2 tr. 60 · Kurose §2.4.3
:::

::: card id=c3-054 deck=c3 type=bay priority=3 tags=dns,cname
Q: Bản ghi (cnn.com, r1.infor.cnn.com, CNAME) nghĩa là gì?
A: cnn.com là bí danh (tên rút gọn) của tên chuẩn r1.infor.cnn.com.
SEE: c3-dns-rr
SRC: chuong 2 tr. 60
:::

::: card id=c3-055 deck=c3 type=bay priority=3 tags=dns,ns
Q: Bản ghi (alpha.com, 123.4.5.7, NS) có hợp lệ không?
A: Không. Value của bản ghi NS phải là tên host của server có thẩm quyền, không phải IP.
SEE: c3-dns-rr
SRC: chuong 2 tr. 60
:::

::: card id=c3-056 deck=c3 type=bang priority=3 tags=dns,rr
Q: Value của các bản ghi A, NS, CNAME, MX là gì?
A:
| Type | Value |
|---|---|
| A | Địa chỉ IP |
| NS | Tên server có thẩm quyền |
| CNAME | Tên chuẩn |
| MX | Tên mail server |
SEE: c3-dns-rr
SRC: chuong 2 tr. 60
:::

::: card id=c3-057 deck=c3 type=so-lieu priority=1 tags=bittorrent
Q: BitTorrent chia file thành chunk bao nhiêu và chọn chunk nào để xin trước?
A: Chunk 256 KB; xin chunk hiếm nhất trước (rarest first).
SEE: c3-p2p
SRC: chuong 2 tr. 67–69 · Kurose §2.5
:::

## c4 · Tầng giao vận

::: card id=c4-001 deck=c4 type=dinh-nghia priority=3 tags=giao-van
Q: Tầng giao vận cung cấp truyền thông logic giữa cái gì? Tầng mạng thì sao?
A: Giao vận: giữa các tiến trình trên các host. Tầng mạng: giữa các host.
SEE: c4-dich-vu
SRC: chuong 3 tr. 4 · Kurose §3.1
:::

::: card id=c4-002 deck=c4 type=dinh-nghia priority=3 tags=giao-van
Q: Các giao thức tầng giao vận kiểm soát việc gì?
A: Kiểm soát việc truyền tin giữa hai tiến trình trên mạng máy tính.
SEE: c4-dich-vu
SRC: Ngân hàng 1.154
:::

::: card id=c4-003 deck=c4 type=so-lieu priority=3 tags=tcp,udp,tang
Q: TCP và UDP hoạt động ở tầng nào của OSI? TCP cùng tầng với giao thức nào?
A: Tầng 4, giao vận (Transport). TCP cùng tầng với UDP.
SEE: c4-dich-vu
SRC: chuong 3 tr. 4–6 · Kurose §3.1
:::

::: card id=c4-004 deck=c4 type=co-che priority=2 tags=giao-van
Q: Giao thức giao vận chạy ở đâu?
A: Ở hệ thống đầu cuối (host), không chạy trên router.
SEE: c4-dich-vu
SRC: chuong 3 tr. 4 · Kurose §3.1
:::

::: card id=c4-005 deck=c4 type=so-sanh priority=2 tags=tcp,udp
Q: Dịch vụ nào cả TCP và UDP đều không đảm bảo?
A: Độ trễ (thời gian) và băng thông tối thiểu.
SEE: c4-dich-vu
SRC: chuong 3 tr. 4–6
:::

::: card id=c4-006 deck=c4 type=dinh-nghia priority=2 tags=ghep-kenh
Q: Ghép kênh và phân kênh ở tầng giao vận là gì?
A: Ghép kênh (bên gửi): gom dữ liệu từ nhiều socket, thêm header. Phân kênh (bên nhận): dùng số cổng đưa segment tới đúng socket.
SEE: c4-ghep-kenh
SRC: chuong 3 tr. 9 · Kurose §3.2
:::

::: card id=c4-007 deck=c4 type=so-lieu priority=3 tags=udp,socket
Q: UDP socket được xác định bởi những gì?
A: Địa chỉ IP đích và số cổng đích.
SEE: c4-ghep-kenh
SRC: chuong 3 tr. 11 · Kurose §3.2
:::

::: card id=c4-008 deck=c4 type=so-lieu priority=3 tags=tcp,socket
Q: TCP socket được xác định bởi những gì?
A: Bộ 4: IP nguồn, cổng nguồn, IP đích, cổng đích.
SEE: c4-ghep-kenh
SRC: chuong 3 tr. 12 · Kurose §3.2
:::

::: card id=c4-009 deck=c4 type=co-che priority=2 tags=udp,socket
Q: Hai datagram UDP cùng IP và cổng đích nhưng khác nguồn đi vào socket nào?
A: Cùng một socket ở bên nhận.
SEE: c4-ghep-kenh
SRC: chuong 3 tr. 11
:::

::: card id=c4-010 deck=c4 type=so-lieu priority=2 tags=cong
Q: Trường số cổng trong header TCP/UDP dài bao nhiêu bit?
A: 16 bit (cổng 0–65535).
SEE: c4-ghep-kenh
SRC: chuong 3 tr. 9
:::

::: card id=c4-011 deck=c4 type=dinh-nghia priority=3 tags=udp
Q: Giao thức giao vận chạy trên IP mà không cần thiết lập kết nối là gì?
A: UDP.
SEE: c4-udp
SRC: chuong 3 tr. 16 · Kurose §3.3
:::

::: card id=c4-012 deck=c4 type=dinh-nghia priority=3 tags=udp
Q: Giao thức giao vận nào không đảm bảo dữ liệu tới được máy nhận?
A: UDP (best effort).
SEE: c4-udp
SRC: chuong 3 tr. 16
:::

::: card id=c4-013 deck=c4 type=dinh-nghia priority=3 tags=udp
Q: UDP thích hợp cho loại ứng dụng nào?
A: Ứng dụng không đòi hỏi độ tin cậy cao, chịu mất mát nhưng nhạy tốc độ (streaming, DNS, SNMP).
SEE: c4-udp
SRC: chuong 3 tr. 17
:::

::: card id=c4-014 deck=c4 type=so-lieu priority=3 tags=udp,header
Q: Header UDP dài bao nhiêu byte, gồm những trường nào?
A: 8 byte, 4 trường 16 bit: cổng nguồn, cổng đích, độ dài (length), checksum.
SEE: c4-udp
SRC: chuong 3 tr. 17 · Kurose §3.3.1
:::

::: card id=c4-015 deck=c4 type=so-lieu priority=3 tags=udp,header
Q: Trong UDP segment, dữ liệu thực sự bắt đầu từ byte thứ mấy?
A: Byte thứ 9 (sau 8 byte header).
SEE: c4-udp
SRC: Ngân hàng 1.137
:::

::: card id=c4-016 deck=c4 type=so-lieu priority=3 tags=udp,header
Q: Trong UDP segment, byte nào chứa cổng đích (xác định tiến trình nhận)?
A: Byte 3 và 4.
SEE: c4-udp
SRC: Ngân hàng 1.150
:::

::: card id=c4-017 deck=c4 type=tinh priority=3 tags=udp,length
Q: Trường Length của UDP là 150. Dữ liệu dài bao nhiêu byte?
A: 142 byte = 150 − 8 (Length tính cả header).
SEE: c4-udp
SRC: chuong 3 tr. 17
:::

::: card id=c4-018 deck=c4 type=tinh priority=3 tags=udp,length
Q: UDP mang 500 byte dữ liệu. Trường Length bằng bao nhiêu?
A: 508.
SEE: c4-udp
SRC: chuong 3 tr. 17
:::

::: card id=c4-019 deck=c4 type=so-lieu priority=3 tags=udp,checksum
Q: Checksum trong UDP dài bao nhiêu bit?
A: 16 bit.
SEE: c4-checksum
SRC: chuong 3 tr. 18
:::

::: card id=c4-020 deck=c4 type=bay priority=3 tags=udp
Q: Đẳng thức nào mô tả UDP theo ngân hàng đề?
A: UDP = ICMP (IP) + phân kênh theo địa chỉ cổng.
NOTE: UDP chỉ thêm ghép/phân kênh theo cổng và checksum lên trên dịch vụ IP.
SEE: c4-udp
SRC: Ngân hàng 1.138
:::

::: card id=c4-021 deck=c4 type=co-che priority=3 tags=checksum
Q: Cách tính Internet checksum?
A: Cộng các số 16 bit, cộng vòng bit nhớ tràn vào kết quả, rồi lấy bù 1.
SEE: c4-checksum
SRC: chuong 3 tr. 18–19 · Kurose §3.3.2
:::

::: card id=c4-022 deck=c4 type=tinh priority=3 tags=checksum
Q: Tính checksum của 1110011001100110 và 1101010101010101.
A: Tổng 1 1011101110111011 → cộng vòng: 1011101110111100 → bù 1: 0100010001000011.
SEE: c4-checksum
SRC: chuong 3 tr. 19
:::

::: card id=c4-023 deck=c4 type=co-che priority=2 tags=checksum
Q: Bên nhận kiểm tra checksum thế nào?
A: Cộng mọi số 16 bit kể cả checksum; ra toàn bit 1 thì không phát hiện lỗi, khác thì có lỗi.
SEE: c4-checksum
SRC: chuong 3 tr. 18
:::

::: card id=c4-024 deck=c4 type=dinh-nghia priority=3 tags=checksum
Q: Kỹ thuật nào dùng để phát hiện lỗi trong gói tin ở tầng giao vận?
A: Checksum.
SEE: c4-checksum
SRC: Ngân hàng 1.139
:::

::: card id=c4-025 deck=c4 type=dinh-nghia priority=3 tags=rdt
Q: Giao thức truyền tin cậy (rdt) cần dùng khi nào? Độ phức tạp phụ thuộc gì?
A: Khi kênh bên dưới không tin cậy. Độ phức tạp phụ thuộc đặc tính của kênh truyền.
SEE: c4-rdt
SRC: chuong 3 tr. 21 · Kurose §3.4
:::

::: card id=c4-026 deck=c4 type=bang priority=2 tags=rdt
Q: Cơ chế mới của rdt2.0, 2.1, 2.2, 3.0?
A:
| Phiên bản | Thêm |
|---|---|
| rdt2.0 | Checksum, ACK/NAK |
| rdt2.1 | Số thứ tự 0/1 |
| rdt2.2 | Bỏ NAK, dùng ACK trùng |
| rdt3.0 | Timer, xử lý mất gói |
SEE: c4-rdt
SRC: chuong 3 tr. 21–41 · Kurose §3.4.1
:::

::: card id=c4-027 deck=c4 type=tinh priority=3 tags=hieu-suat
Q: Dừng-và-chờ: R = 1 Gbps, L = 8.000 bit, RTT = 30 ms. Hiệu suất bên gửi?
A: U = 0,008 / 30,008 ≈ 0,00027. L/R = 8 μs.
SEE: c4-hieu-suat
SRC: chuong 3 tr. 42 · Kurose §3.4.2
:::

::: card id=c4-028 deck=c4 type=tinh priority=3 tags=hieu-suat
Q: Cùng số liệu trên, pipeline 3 gói thì hiệu suất bao nhiêu?
A: U = 3 × 0,008 / 30,008 ≈ 0,0008 (gấp 3 lần).
SEE: c4-hieu-suat
SRC: chuong 3 tr. 45
:::

::: card id=c4-029 deck=c4 type=so-sanh priority=3 tags=gbn,sr
Q: Khi timeout, Go-Back-N và Selective Repeat gửi lại những gói nào?
A: GBN: gói đó và mọi gói sau nó trong cửa sổ. SR: chỉ gói bị timeout.
SEE: c4-gbn-sr
SRC: chuong 3 tr. 47–55 · Kurose §3.4.3–3.4.4
:::

::: card id=c4-030 deck=c4 type=so-sanh priority=3 tags=gbn,sr
Q: Bên nhận GBN và SR xử lý gói đến sai thứ tự thế nào?
A: GBN hủy gói, gửi lại ACK của gói đúng thứ tự cao nhất. SR đệm gói lại và ACK riêng gói đó.
SEE: c4-gbn-sr
SRC: chuong 3 tr. 47–55
:::

::: card id=c4-031 deck=c4 type=so-sanh priority=2 tags=gbn,sr
Q: GBN và SR dùng bao nhiêu bộ định thời?
A: GBN: một bộ cho gói cũ nhất chưa ACK. SR: mỗi gói một bộ.
SEE: c4-gbn-sr
SRC: chuong 3 tr. 47–55
:::

::: card id=c4-032 deck=c4 type=tinh priority=3 tags=gbn
Q: GBN cửa sổ 4, gửi pkt0–5, mất pkt2. Khi timeout gửi lại gì?
A: pkt2, pkt3, pkt4, pkt5. Bên nhận đã hủy pkt3–5 và gửi lại ack1.
SEE: c4-gbn-sr
SRC: chuong 3 tr. 50
:::

::: card id=c4-033 deck=c4 type=tinh priority=3 tags=sr
Q: SR cửa sổ 4, gửi pkt0–5, mất pkt2. Khi timeout gửi lại gì?
A: Chỉ pkt2. pkt3–5 đã được đệm và ACK.
SEE: c4-gbn-sr
SRC: chuong 3 tr. 54
:::

::: card id=c4-034 deck=c4 type=bay priority=2 tags=sr,cua-so
Q: Điều kiện kích thước cửa sổ của Selective Repeat?
A: Cửa sổ ≤ một nửa không gian số thứ tự.
SEE: c4-gbn-sr
SRC: chuong 3 tr. 55
:::

::: card id=c4-035 deck=c4 type=dinh-nghia priority=3 tags=tcp
Q: Giao thức giao vận nào cung cấp truyền gói tin có độ tin cậy cao?
A: TCP.
SEE: c4-tcp-segment
SRC: chuong 3 tr. 57 · Kurose §3.5.1
:::

::: card id=c4-036 deck=c4 type=dinh-nghia priority=2 tags=tcp
Q: TCP xử lý được những gì: lỗi, mất gói, trùng lặp, sai thứ tự?
A: Tất cả: TCP là dòng byte tin cậy, đúng thứ tự.
SEE: c4-tcp-segment
SRC: chuong 3 tr. 57
:::

::: card id=c4-037 deck=c4 type=so-lieu priority=3 tags=tcp,header
Q: Header TCP tối thiểu bao nhiêu byte? Seq và ACK mỗi trường bao nhiêu bit?
A: 20 byte. Sequence number 32 bit, acknowledgement number 32 bit.
SEE: c4-tcp-segment
SRC: chuong 3 tr. 58 · Kurose §3.5.2
:::

::: card id=c4-038 deck=c4 type=so-lieu priority=2 tags=tcp,co
Q: Sáu cờ trong header TCP?
A: URG, ACK, PSH, RST, SYN, FIN.
SEE: c4-tcp-segment
SRC: chuong 3 tr. 58
:::

::: card id=c4-039 deck=c4 type=bay priority=3 tags=tcp,header
Q: Trong segment TCP, dữ liệu bắt đầu từ byte thứ mấy?
A: Không xác định cố định, vì header có trường options độ dài thay đổi.
SEE: c4-tcp-segment
SRC: Ngân hàng 1.144
:::

::: card id=c4-040 deck=c4 type=dinh-nghia priority=3 tags=tcp,window
Q: Trường Window trong header TCP liên quan đến điều gì?
A: Kích thước bộ nhớ đệm còn trống ở bên nhận (receive window, rwnd).
SEE: c4-dieu-khien-luong
SRC: chuong 3 tr. 58, 74
:::

::: card id=c4-041 deck=c4 type=dinh-nghia priority=3 tags=tcp,seq
Q: Sequence number của segment TCP là gì?
A: Số thứ tự trong dòng byte của byte đầu tiên trong segment (đếm theo byte).
SEE: c4-seq-ack
SRC: chuong 3 tr. 59 · Kurose §3.5.2
:::

::: card id=c4-042 deck=c4 type=dinh-nghia priority=3 tags=tcp,ack
Q: SYNACK có Acknowledgement Number = 100. Bên gửi SYNACK muốn nói gì?
A: Nó mong nhận tiếp dữ liệu bắt đầu bằng byte có số thứ tự 100.
SEE: c4-seq-ack
SRC: chuong 3 tr. 59
:::

::: card id=c4-043 deck=c4 type=tinh priority=3 tags=tcp,seq
Q: A gửi 1.500 byte cho B; segment 1 có Seq = 100 và 1.000 byte dữ liệu. Seq của segment 2?
A: 1.100 = 100 + 1.000.
SEE: c4-seq-ack
SRC: Ngân hàng 1.145
:::

::: card id=c4-044 deck=c4 type=tinh priority=3 tags=tcp,seq
Q: Segment Seq = 2.000 mang 500 byte, đến đúng thứ tự. Bên nhận gửi ACK số mấy?
A: 2.500 (byte tiếp theo mong đợi).
SEE: c4-seq-ack
SRC: chuong 3 tr. 59
:::

::: card id=c4-045 deck=c4 type=tinh priority=3 tags=tcp,bat-tay
Q: TCP gửi SYN với Seq = 100. ACK number trong SYNACK trả về bằng bao nhiêu?
A: 101 (SYN tiêu tốn một số thứ tự).
SEE: c4-bat-tay
SRC: Ngân hàng 1.147
:::

::: card id=c4-046 deck=c4 type=tinh priority=2 tags=tcp,telnet
Q: Telnet: A gửi Seq=42, ACK=79, ký tự 'C'. B trả lời với Seq và ACK bằng bao nhiêu?
A: Seq = 79, ACK = 43.
SEE: c4-seq-ack
SRC: chuong 3 tr. 60
:::

::: card id=c4-047 deck=c4 type=tinh priority=3 tags=tcp,overhead
Q: Thông điệp 60 byte đi qua TCP rồi IP (không options). Dữ liệu chiếm bao nhiêu phần trăm datagram?
A: 60% = 60 / (60 + 20 TCP + 20 IP).
SEE: c4-tcp-segment
SRC: Ngân hàng 1.148
:::

::: card id=c4-048 deck=c4 type=so-lieu priority=3 tags=rtt,cong-thuc
Q: Công thức EstimatedRTT, DevRTT và TimeoutInterval của TCP?
A: EstRTT = 0,875·EstRTT + 0,125·SampleRTT. DevRTT = 0,75·DevRTT + 0,25·|SampleRTT − EstRTT|. Timeout = EstRTT + 4·DevRTT.
SEE: c4-rtt-timeout
SRC: chuong 3 tr. 61–63 · Kurose §3.5.3
:::

::: card id=c4-049 deck=c4 type=tinh priority=3 tags=rtt
Q: EstRTT = 100 ms, SampleRTT mới = 120 ms. EstimatedRTT mới?
A: 102,5 ms = 0,875·100 + 0,125·120.
SEE: c4-rtt-timeout
SRC: chuong 3 tr. 62 · Kurose §3.5.3
:::

::: card id=c4-050 deck=c4 type=tinh priority=3 tags=rtt,timeout
Q: EstRTT mới = 102,5 ms, DevRTT cũ = 5 ms, SampleRTT = 120 ms. DevRTT và Timeout?
A: DevRTT = 0,75·5 + 0,25·17,5 = 8,125 ms. Timeout = 102,5 + 4·8,125 = 135 ms.
SEE: c4-rtt-timeout
SRC: chuong 3 tr. 63 · Kurose §3.5.3
:::

::: card id=c4-051 deck=c4 type=tinh priority=3 tags=rtt
Q: EstRTT = 80 ms, SampleRTT = 160 ms. EstimatedRTT mới?
A: 90 ms = 0,875·80 + 0,125·160 = 70 + 20.
SEE: c4-rtt-timeout
SRC: chuong 3 tr. 62
:::

::: card id=c4-052 deck=c4 type=co-che priority=2 tags=timeout
Q: Timeout quá ngắn hoặc quá dài gây hậu quả gì?
A: Quá ngắn: truyền lại không cần thiết. Quá dài: phản ứng chậm khi mất segment.
SEE: c4-rtt-timeout
SRC: chuong 3 tr. 61
:::

::: card id=c4-053 deck=c4 type=co-che priority=3 tags=fast-retransmit
Q: Truyền lại nhanh (fast retransmit) của TCP hoạt động khi nào?
A: Khi nhận 3 ACK trùng lặp: gửi lại ngay segment chưa ACK có số thứ tự nhỏ nhất, không chờ timeout.
SEE: c4-truyen-tin-cay
SRC: chuong 3 tr. 71–72 · Kurose §3.5.4
:::

::: card id=c4-054 deck=c4 type=co-che priority=2 tags=ack-tre
Q: Bên nhận TCP nhận segment đúng thứ tự, mọi dữ liệu trước đã ACK. Nó làm gì?
A: ACK trễ: chờ tối đa 500 ms xem có segment tiếp không, nếu không thì gửi ACK.
SEE: c4-truyen-tin-cay
SRC: chuong 3 tr. 70
:::

::: card id=c4-055 deck=c4 type=dinh-nghia priority=3 tags=dieu-khien-luong
Q: Mục đích của điều khiển luồng TCP?
A: Không để bên gửi làm tràn bộ đệm bên nhận; bên nhận báo chỗ trống qua rwnd.
SEE: c4-dieu-khien-luong
SRC: chuong 3 tr. 74 · Kurose §3.5.5
:::

::: card id=c4-056 deck=c4 type=dinh-nghia priority=3 tags=dieu-khien-luong
Q: Bên nhận TCP thông báo cho bên gửi lượng dữ liệu nó còn nhận được qua trường nào?
A: Receive window (rwnd), ngân hàng gọi là "Rcvr Number".
SEE: c4-dieu-khien-luong
SRC: Ngân hàng 1.146
:::

::: card id=c4-057 deck=c4 type=dinh-nghia priority=3 tags=cua-so-dong
Q: Kỹ thuật nào giúp dùng băng thông hiệu quả bằng cách thay đổi kích thước cửa sổ?
A: Điều khiển luồng cửa sổ động (cửa sổ trượt).
SEE: c4-dieu-khien-luong
SRC: Ngân hàng 1.132
:::

::: card id=c4-058 deck=c4 type=bay priority=3 tags=tcp,syn
Q: Gói TCP yêu cầu kết nối (bước 1 bắt tay) có cờ SYN và ACK thế nào?
A: SYN = 1, ACK = 0.
NOTE: Bước 2 (SYNACK): SYN = 1, ACK = 1. Bước 3: SYN = 0, ACK = 1.
SEE: c4-bat-tay
SRC: chuong 3 tr. 80
:::

::: card id=c4-059 deck=c4 type=co-che priority=3 tags=tcp,bat-tay
Q: Ba bước bắt tay TCP với Seq ban đầu client x, server y?
A: SYN(Seq=x) → SYNACK(Seq=y, ACK=x+1) → ACK(ACK=y+1). Bước 3 có thể mang dữ liệu.
SEE: c4-bat-tay
SRC: chuong 3 tr. 80–81 · Kurose §3.5.6
:::

::: card id=c4-060 deck=c4 type=co-che priority=2 tags=tcp,dong
Q: Đóng kết nối TCP dùng cờ gì?
A: Mỗi bên gửi segment FIN = 1, bên kia trả ACK; client chờ TIME_WAIT rồi đóng.
SEE: c4-bat-tay
SRC: chuong 3 tr. 82–83
:::

::: card id=c4-061 deck=c4 type=so-sanh priority=3 tags=luong,tac-nghen
Q: Điều khiển luồng khác điều khiển tắc nghẽn thế nào?
A: Luồng bảo vệ bên nhận (rwnd trong header). Tắc nghẽn bảo vệ mạng (cwnd, biến ở bên gửi).
SEE: c4-tac-nghen
SRC: chuong 3 tr. 85 · Kurose §3.6
:::

::: card id=c4-062 deck=c4 type=dinh-nghia priority=2 tags=tac-nghen
Q: Hai biểu hiện của tắc nghẽn mạng?
A: Mất gói (tràn bộ đệm router) và trễ lớn (hàng đợi dài).
SEE: c4-tac-nghen
SRC: chuong 3 tr. 85
:::

::: card id=c4-063 deck=c4 type=so-sanh priority=2 tags=tac-nghen
Q: TCP điều khiển tắc nghẽn theo cách nào trong hai cách?
A: End-to-end: suy ra tắc nghẽn từ mất gói và trễ, không cần mạng báo.
SEE: c4-tac-nghen
SRC: chuong 3 tr. 95 · Kurose §3.6.2
:::

::: card id=c4-064 deck=c4 type=co-che priority=3 tags=slow-start
Q: Khởi động chậm (slow start) tăng cwnd thế nào?
A: Bắt đầu 1 MSS, gấp đôi mỗi RTT (tăng 1 MSS mỗi ACK) cho tới ssthresh.
SEE: c4-cwnd
SRC: chuong 3 tr. 99 · Kurose §3.7.1
:::

::: card id=c4-065 deck=c4 type=co-che priority=3 tags=aimd
Q: AIMD là gì?
A: Tăng cộng: +1 MSS mỗi RTT. Giảm nhân: mất gói thì giảm cwnd một nửa.
SEE: c4-cwnd
SRC: chuong 3 tr. 97
:::

::: card id=c4-066 deck=c4 type=so-sanh priority=3 tags=tahoe,reno
Q: Nhận 3 ACK trùng, TCP Tahoe và Reno đặt cwnd thế nào?
A: Cả hai: ssthresh = cwnd/2. Tahoe: cwnd = 1 MSS. Reno: cwnd = ssthresh (+3 MSS), khôi phục nhanh.
SEE: c4-cwnd
SRC: chuong 3 tr. 100–102 · Kurose §3.7.1
:::

::: card id=c4-067 deck=c4 type=co-che priority=3 tags=timeout,cwnd
Q: Khi timeout, TCP (Tahoe và Reno) làm gì với ssthresh và cwnd?
A: ssthresh = cwnd/2, cwnd = 1 MSS, khởi động chậm lại.
SEE: c4-cwnd
SRC: chuong 3 tr. 100–102
:::

::: card id=c4-068 deck=c4 type=tinh priority=3 tags=cwnd
Q: ssthresh = 8 MSS, cwnd = 1. Giá trị cwnd qua các RTT đầu?
A: 1, 2, 4, 8 (đạt ssthresh), rồi tăng tuyến tính 9, 10, 11…
SEE: c4-cwnd
SRC: chuong 3 tr. 100–102
:::

::: card id=c4-069 deck=c4 type=tinh priority=3 tags=cwnd,reno
Q: cwnd = 12 MSS thì nhận 3 ACK trùng (Reno). ssthresh và cwnd mới?
A: ssthresh = 6, cwnd = 6 (hoặc 9 nếu tính +3), sau đó tăng tuyến tính.
SEE: c4-cwnd
SRC: chuong 3 tr. 100–102
:::

::: card id=c4-070 deck=c4 type=tinh priority=2 tags=cwnd,tahoe
Q: cwnd = 16 MSS thì timeout. ssthresh, cwnd mới và giai đoạn tiếp theo?
A: ssthresh = 8, cwnd = 1, khởi động chậm: 1, 2, 4, 8 rồi tuyến tính.
SEE: c4-cwnd
SRC: chuong 3 tr. 100–102
:::

::: card id=c4-071 deck=c4 type=so-lieu priority=2 tags=thong-luong-tcp
Q: Thông lượng trung bình của TCP theo kích thước cửa sổ W lúc mất gói?
A: ≈ 0,75·W / RTT.
SEE: c4-cwnd
SRC: chuong 3 tr. 104
:::

::: card id=c4-072 deck=c4 type=dinh-nghia priority=1 tags=cong-bang
Q: Vì sao UDP bị coi là "không công bằng" với TCP?
A: UDP không điều khiển tắc nghẽn, gửi tốc độ cố định, chiếm băng thông của các luồng TCP.
SEE: c4-cwnd
SRC: chuong 3 tr. 106–108 · Kurose §3.7.3
:::

::: card id=c4-073 deck=c4 type=bang priority=3 tags=tcp,udp
Q: So sánh TCP và UDP theo 4 tiêu chí: kết nối, tin cậy, kiểm soát tắc nghẽn, header.
A:
| | TCP | UDP |
|---|---|---|
| Kết nối | Có (bắt tay 3 bước) | Không |
| Tin cậy | Có | Không |
| Kiểm soát tắc nghẽn | Có | Không |
| Header | ≥ 20 byte | 8 byte |
SEE: c4-tcp-vs-udp
SRC: chuong 3 tr. 8 · Kurose §3.3
:::

## c5 · Tầng mạng và địa chỉ IP

::: card id=c5-001 deck=c5 type=so-sanh priority=3 tags=forwarding,routing
Q: Chuyển tiếp (forwarding) khác định tuyến (routing) thế nào?
A: Chuyển tiếp: cục bộ, chuyển gói từ cổng vào sang cổng ra theo bảng (data plane). Định tuyến: toàn mạng, tính đường đi để lập bảng (control plane).
SEE: c5-forwarding-routing
SRC: chuong 4 tr. 4–5 · Kurose §4.1.1
:::

::: card id=c5-002 deck=c5 type=dinh-nghia priority=3 tags=router
Q: Hai chức năng chính của router?
A: Chạy giao thức định tuyến (tạo bảng) và chuyển tiếp datagram.
SEE: c5-forwarding-routing
SRC: Bai-7_Thiet-bi-mang tr. 17 · Ngân hàng 1.197, 1.201
:::

::: card id=c5-003 deck=c5 type=dinh-nghia priority=3 tags=tang-mang
Q: Tầng Network chọn đường cho gói dựa vào thông tin nào?
A: Địa chỉ IP đích trong packet.
SEE: c5-forwarding-routing
SRC: Ngân hàng 1.200
:::

::: card id=c5-004 deck=c5 type=dinh-nghia priority=2 tags=best-effort
Q: Mô hình dịch vụ của tầng mạng Internet là gì?
A: Best effort: không đảm bảo băng thông, không mất mát, thứ tự hay thời gian.
SEE: c5-forwarding-routing
SRC: chuong 4 tr. 9 · Kurose §4.1.2
:::

::: card id=c5-005 deck=c5 type=co-che priority=2 tags=lpm
Q: Longest prefix match là gì?
A: Khi địa chỉ đích khớp nhiều mục trong bảng chuyển tiếp, chọn mục có tiền tố dài nhất.
SEE: c5-router
SRC: Kurose §4.2.1 tr. 316
:::

::: card id=c5-006 deck=c5 type=so-lieu priority=2 tags=switching-fabric
Q: Ba loại trường chuyển mạch (switching fabric) trong router?
A: Qua bộ nhớ, qua bus, qua mạng kết nối (crossbar).
SEE: c5-router
SRC: chuong 4 tr. 13–16 · Kurose §4.2.2
:::

::: card id=c5-007 deck=c5 type=dinh-nghia priority=3 tags=ip
Q: IP là giao thức có liên kết hay không liên kết?
A: Không liên kết (connectionless), best effort.
SEE: c5-ipv4-header
SRC: chuong 4 tr. 19
:::

::: card id=c5-008 deck=c5 type=dinh-nghia priority=3 tags=ip,tang-mang
Q: Giao thức nào thuộc tầng mạng: TCP, Telnet, FTP hay IP?
A: IP. TCP thuộc tầng giao vận; Telnet, FTP thuộc tầng ứng dụng.
SEE: c5-ipv4-header
SRC: chuong 4 tr. 19 · Ngân hàng 1.193
:::

::: card id=c5-009 deck=c5 type=so-lieu priority=3 tags=ip,header
Q: Header IP packet chứa địa chỉ nào?
A: Cả địa chỉ IP nguồn và địa chỉ IP đích.
SEE: c5-ipv4-header
SRC: chuong 4 tr. 20 · Kurose §4.3.1
:::

::: card id=c5-010 deck=c5 type=so-lieu priority=3 tags=ip,header
Q: Header IPv4 không có options dài bao nhiêu byte?
A: 20 byte.
SEE: c5-ipv4-header
SRC: chuong 4 tr. 20 · Kurose §4.3.1
:::

::: card id=c5-011 deck=c5 type=so-lieu priority=2 tags=ttl
Q: Trường TTL trong IPv4 hoạt động thế nào?
A: Giảm 1 qua mỗi router; về 0 thì router bỏ gói và gửi ICMP "TTL hết hạn".
SEE: c5-ipv4-header
SRC: chuong 4 tr. 20
:::

::: card id=c5-012 deck=c5 type=so-lieu priority=2 tags=protocol
Q: Trường protocol của IPv4: giá trị 6, 17, 1 là gì?
A: 6 = TCP, 17 = UDP, 1 = ICMP.
SEE: c5-ipv4-header
SRC: chuong 4 tr. 20
:::

::: card id=c5-013 deck=c5 type=dinh-nghia priority=3 tags=mtu
Q: Liên kết có MTU 1.500 byte. Kích thước gói IP lớn nhất đi qua được?
A: 1.500 byte (MTU là kích thước datagram lớn nhất khung mang được).
SEE: c5-phan-manh
SRC: Ngân hàng 1.212 · Kurose §4.3.1
:::

::: card id=c5-014 deck=c5 type=co-che priority=2 tags=phan-manh
Q: Các mảnh IPv4 được ghép lại ở đâu? Offset tính theo đơn vị gì?
A: Chỉ ghép ở host đích. Offset tính theo đơn vị 8 byte.
SEE: c5-phan-manh
SRC: Kurose §4.3.1 tr. 332
:::

::: card id=c5-015 deck=c5 type=tinh priority=3 tags=phan-manh
Q: Datagram 4.000 byte (header 20) qua MTU 1.500. Số mảnh, dữ liệu, offset?
A: 3 mảnh; dữ liệu 1.480, 1.480, 1.020; offset 0, 185, 370; cờ MF 1, 1, 0.
SEE: c5-phan-manh
SRC: Kurose §4.3.1 tr. 332
:::

::: card id=c5-016 deck=c5 type=tinh priority=3 tags=phan-manh
Q: Datagram 2.400 byte (header 20) qua MTU 1.000. Số mảnh và offset?
A: 3 mảnh; dữ liệu 976, 976, 428; offset 0, 122, 244.
NOTE: 1.000 − 20 = 980, làm tròn xuống bội của 8 là 976.
SEE: c5-phan-manh
SRC: Kurose §4.3.1
:::

::: card id=c5-017 deck=c5 type=dinh-nghia priority=3 tags=ip,giao-dien
Q: Địa chỉ IP gắn với cái gì? Router có bao nhiêu IP?
A: Gắn với giao diện (interface). Router có nhiều giao diện, mỗi giao diện một IP: máy làm router cần ít nhất 2 IP.
SEE: c5-dia-chi-ip
SRC: chuong 4 tr. 21–22 · Kurose §4.3.2
:::

::: card id=c5-018 deck=c5 type=dinh-nghia priority=3 tags=cidr
Q: Trong 200.23.16.0/23, số 23 là gì?
A: Số bit trong phần mạng (subnet) của địa chỉ.
SEE: c5-dia-chi-ip
SRC: chuong 4 tr. 27 · Kurose §4.3.2
:::

::: card id=c5-019 deck=c5 type=so-lieu priority=3 tags=ipv4
Q: IPv4 có bao nhiêu địa chỉ?
A: 2³² (khoảng 4,3 tỷ).
SEE: c5-dia-chi-ip
SRC: chuong 4 tr. 21
:::

::: card id=c5-020 deck=c5 type=co-che priority=3 tags=subnet,and
Q: Tính địa chỉ mạng của một IP thế nào?
A: IP AND subnet mask.
SEE: c5-dia-chi-ip
SRC: 05-Subnet%26Supernet
:::

::: card id=c5-021 deck=c5 type=co-che priority=2 tags=hub,ip
Q: 4 PC nối với nhau qua hub cần bao nhiêu địa chỉ IP?
A: 4. Hub là thiết bị tầng vật lý, không cần IP.
SEE: c5-dia-chi-ip
SRC: Ngân hàng 1.196
:::

::: card id=c5-022 deck=c5 type=co-che priority=3 tags=lop
Q: Căn cứ vào đâu để biết một IP thuộc lớp nào?
A: Giá trị của octet (byte) đầu tiên.
SEE: c5-lop-dia-chi
SRC: 04-Danh dia chi IP tr. 2–7
:::

::: card id=c5-023 deck=c5 type=bang priority=3 tags=lop
Q: Dải octet đầu và bit đầu của các lớp A, B, C, D, E?
A:
| Lớp | Bit đầu | Octet đầu |
|---|---|---|
| A | 0 | 1–126 |
| B | 10 | 128–191 |
| C | 110 | 192–223 |
| D | 1110 | 224–239 (multicast) |
| E | 1111 | 240–255 |
SEE: c5-lop-dia-chi
SRC: 04-Danh dia chi IP tr. 2–7
:::

::: card id=c5-024 deck=c5 type=so-lieu priority=3 tags=lop-c
Q: Lớp C có dải địa chỉ nào?
A: 192.0.0.0 tới 223.255.255.255.
SEE: c5-lop-dia-chi
SRC: 04-Danh dia chi IP
:::

::: card id=c5-025 deck=c5 type=tinh priority=3 tags=lop
Q: Byte đầu 11100001 thuộc lớp nào?
A: Lớp D (1110xxxx = 224–239, multicast).
SEE: c5-lop-dia-chi
SRC: 04-Danh dia chi IP
:::

::: card id=c5-026 deck=c5 type=tinh priority=3 tags=lop
Q: 203.162.0.11 và 10.1.1.1 thuộc lớp nào?
A: 203.162.0.11: lớp C. 10.1.1.1: lớp A.
SEE: c5-lop-dia-chi
SRC: 04-Danh dia chi IP
:::

::: card id=c5-027 deck=c5 type=tinh priority=2 tags=lop
Q: Địa chỉ nhị phân bắt đầu 01111010… thuộc lớp nào?
A: Lớp A (bit đầu là 0).
SEE: c5-lop-dia-chi
SRC: Ngân hàng 1.202
:::

::: card id=c5-028 deck=c5 type=so-lieu priority=3 tags=lop-a
Q: Khuôn dạng địa chỉ lớp A?
A: Bit 1 = 0; bit 2–8 là NetID; bit 9–32 là HostID.
SEE: c5-lop-dia-chi
SRC: 04-Danh dia chi IP · Bai-4_Dia-chi-IP
:::

::: card id=c5-029 deck=c5 type=so-lieu priority=3 tags=lop-b
Q: Khuôn dạng địa chỉ lớp B?
A: Bit 1–2 = 10; bit 3–16 là NetID; bit 17–32 là HostID.
SEE: c5-lop-dia-chi
SRC: 04-Danh dia chi IP · Bai-4_Dia-chi-IP
:::

::: card id=c5-030 deck=c5 type=bay priority=3 tags=lop-b
Q: Lớp B có bao nhiêu NetID / HostID sử dụng được?
A: 2¹⁴ mạng / 2¹⁶ − 2 host mỗi mạng.
NOTE: Bài 4 tr. 13 ghi số mạng lớp B là 2¹⁶ − 2. Thi theo slide 04 và ngân hàng: 2¹⁴.
SEE: c5-lop-dia-chi
SRC: 04-Danh dia chi IP tr. 5 · Bai-4_Dia-chi-IP tr. 13
:::

::: card id=c5-031 deck=c5 type=so-lieu priority=2 tags=mask-mac-dinh
Q: Mask mặc định của lớp A, B, C?
A: A: 255.0.0.0 (/8). B: 255.255.0.0 (/16). C: 255.255.255.0 (/24).
SEE: c5-lop-dia-chi
SRC: 04-Danh dia chi IP
:::

::: card id=c5-032 deck=c5 type=so-lieu priority=2 tags=lop-c
Q: Một mạng lớp C có bao nhiêu host dùng được?
A: 254 = 2⁸ − 2.
SEE: c5-lop-dia-chi
SRC: 04-Danh dia chi IP
:::

::: card id=c5-033 deck=c5 type=tinh priority=2 tags=lop,muon-bit
Q: Lớp nào cho phép mượn 15 bit để chia subnet?
A: Lớp A (24 bit host, mượn 15 còn 9 bit). Lớp B chỉ có 16 bit host.
SEE: c5-chia-subnet
SRC: Ngân hàng 1.179
:::

::: card id=c5-034 deck=c5 type=so-lieu priority=3 tags=vn,apnic
Q: APNIC cấp cho Việt Nam chủ yếu địa chỉ lớp nào (theo ngân hàng đề)?
A: Lớp C.
SEE: c5-lop-dia-chi
SRC: Ngân hàng 1.181
:::

::: card id=c5-035 deck=c5 type=bang priority=3 tags=dac-biet
Q: Bốn loại địa chỉ IP đặc biệt và dạng của chúng?
A:
| Loại | Dạng |
|---|---|
| Địa chỉ mạng | HostID toàn 0 |
| Quảng bá trực tiếp | HostID toàn 1 |
| Quảng bá giới hạn | 255.255.255.255 |
| Loopback | 127.x.y.z |
SEE: c5-dia-chi-dac-biet
SRC: 04-Danh dia chi IP tr. 8–12
:::

::: card id=c5-036 deck=c5 type=so-sanh priority=3 tags=broadcast
Q: Quảng bá trực tiếp khác quảng bá giới hạn thế nào? Router chuyển tiếp loại nào?
A: Trực tiếp: NetID cụ thể, HostID toàn 1, tới mọi máy của một mạng khác. Giới hạn: 255.255.255.255, chỉ trong mạng hiện tại. Router chuyển tiếp loại trực tiếp, chặn loại giới hạn.
SEE: c5-dia-chi-dac-biet
SRC: 04-Danh dia chi IP tr. 9–10
:::

::: card id=c5-037 deck=c5 type=tinh priority=3 tags=broadcast
Q: Địa chỉ broadcast của mạng lớp B 149.6.0.0?
A: 149.6.255.255.
SEE: c5-dia-chi-dac-biet
SRC: 04-Danh dia chi IP
:::

::: card id=c5-038 deck=c5 type=so-lieu priority=3 tags=private
Q: Ba dải địa chỉ IP riêng (private)?
A: 10.0.0.0/8; 172.16.0.0–172.31.255.255; 192.168.0.0/16.
SEE: c5-dia-chi-dac-biet
SRC: 04-Danh dia chi IP tr. 12–13
:::

::: card id=c5-039 deck=c5 type=bay priority=3 tags=private
Q: 172.200.25.55/16 có phải địa chỉ riêng không?
A: Về kỹ thuật thì không: dải riêng lớp B chỉ là 172.16–172.31.
NOTE: Ngân hàng 1.209 lại cho đáp án "là địa chỉ riêng"; đề có vấn đề. Nếu không có lựa chọn "công cộng lớp B", chọn theo ngân hàng.
SEE: c5-dia-chi-dac-biet
SRC: 04-Danh dia chi IP tr. 12–13
:::

::: card id=c5-040 deck=c5 type=tinh priority=3 tags=hop-le
Q: IP nào hợp lệ để gán cho host: 230.1.1.1, 255.255.255.255, 192.168.1.2, 127.0.0.1?
A: 192.168.1.2. 230.x là lớp D, 255.255.255.255 là quảng bá, 127.x là loopback.
SEE: c5-dia-chi-dac-biet
SRC: Ngân hàng 1.171
:::

::: card id=c5-041 deck=c5 type=co-che priority=2 tags=loopback
Q: Gói gửi tới 127.0.0.1 đi đâu?
A: Không ra mạng; quay về chính máy gửi (lặp vòng, loopback).
SEE: c5-dia-chi-dac-biet
SRC: 04-Danh dia chi IP tr. 11
:::

::: card id=c5-042 deck=c5 type=co-che priority=3 tags=subnet
Q: Chia mạng con (subnetting) làm thế nào?
A: Mượn các bit đầu của HostID làm SubnetID; mask có bit 1 ở NetID và SubnetID.
SEE: c5-chia-subnet
SRC: 05-Subnet%26Supernet tr. 2–5
:::

::: card id=c5-043 deck=c5 type=bay priority=3 tags=subnet,classful
Q: Mạng lớp B cần chia ít nhất 12 mạng con dùng được (theo slide). Subnet mask là gì?
A: 255.255.240.0. Cần 2^s − 2 ≥ 12 → s = 4 bit mượn → /20.
NOTE: Slide trừ 2 (bỏ subnet toàn 0 và toàn 1). Kurose/CIDR không trừ 2. Đề hỏi "theo lớp" thì làm theo slide.
SEE: c5-chia-subnet
SRC: 05-Subnet%26Supernet tr. 12 · Kurose §4.3.2
:::

::: card id=c5-044 deck=c5 type=tinh priority=3 tags=subnet
Q: Mạng lớp B cần chia 3 mạng con. Subnet mask (theo slide)?
A: 255.255.224.0. 3 + 2 = 5 → 3 bit (2³ = 8 ≥ 5).
NOTE: Nếu theo 2^s thì 2 bit → 255.255.192.0. Ngân hàng chọn 224.
SEE: c5-chia-subnet
SRC: 05-Subnet%26Supernet · Ngân hàng 1.164
:::

::: card id=c5-045 deck=c5 type=tinh priority=3 tags=subnet
Q: Mạng lớp C chia thành 5 mạng con. Mask là gì?
A: 255.255.255.224. 5 + 2 = 7 → 3 bit → /27.
SEE: c5-chia-subnet
SRC: 05-Subnet%26Supernet · Ngân hàng 1.169
:::

::: card id=c5-046 deck=c5 type=tinh priority=3 tags=subnet
Q: Lớp A 10.0.0.0 cần 1.000 mạng con (theo slide). Mask?
A: 255.255.192.0. 1.002 → 10 bit (2¹⁰ = 1.024) → /18.
SEE: c5-chia-subnet
SRC: 05-Subnet%26Supernet tr. 8–10
:::

::: card id=c5-047 deck=c5 type=tinh priority=3 tags=subnet
Q: 192.64.10.0/28: số mạng con và số host mỗi mạng (theo slide)?
A: 14 mạng con, 14 host. Lớp C mượn 4 bit: 2⁴ − 2 = 14; còn 4 bit host: 2⁴ − 2 = 14.
SEE: c5-chia-subnet
SRC: Ngân hàng 1.163
:::

::: card id=c5-048 deck=c5 type=bay priority=3 tags=subnet
Q: Lớp B chia subnet với mask 255.255.240.0. Có bao nhiêu subnet?
A: 16 (2⁴), đáp án có trong đề.
NOTE: Theo slide 05 là 14, nhưng đề chỉ có 2, 6, 30, 16 nên chọn 16 theo cách 2^s (Bài 4).
SEE: c5-chia-subnet
SRC: Ngân hàng 1.203 · Bai-4_Dia-chi-IP tr. 15
:::

::: card id=c5-049 deck=c5 type=tinh priority=3 tags=subnet,host
Q: 192.168.10.0/26: mask, số host dùng được, địa chỉ broadcast của mạng đầu?
A: 255.255.255.192; 62 host (2⁶ − 2); broadcast 192.168.10.63.
SEE: c5-chia-subnet
SRC: 05-Subnet%26Supernet
:::

::: card id=c5-050 deck=c5 type=tinh priority=3 tags=subnet
Q: 192.168.5.39/28 thuộc địa chỉ mạng nào?
A: 192.168.5.32. Bước nhảy 16, 39 nằm trong khối 32–47.
SEE: c5-chia-subnet
SRC: Ngân hàng 1.172
:::

::: card id=c5-051 deck=c5 type=tinh priority=3 tags=subnet
Q: Các địa chỉ cùng mạng con với 131.107.2.56/28?
A: 131.107.2.48 tới 131.107.2.63 (mạng .48, broadcast .63, host .49–.62).
SEE: c5-chia-subnet
SRC: Ngân hàng 1.166
:::

::: card id=c5-052 deck=c5 type=tinh priority=3 tags=subnet
Q: Mạng 192.168.0.32/27 có dải host dùng được nào?
A: 192.168.0.33 tới 192.168.0.62 (broadcast .63).
SEE: c5-chia-subnet
SRC: Ngân hàng 1.187
:::

::: card id=c5-053 deck=c5 type=tinh priority=3 tags=subnet
Q: Mask 255.255.255.224, mạng 192.168.1.0. Địa chỉ broadcast của subnet đầu?
A: 192.168.1.31 (khối 32: .0–.31).
SEE: c5-chia-subnet
SRC: Ngân hàng 1.194
:::

::: card id=c5-054 deck=c5 type=tinh priority=2 tags=subnet
Q: Mask 255.255.255.0, mạng 192.168.15.0. Host đầu và cuối dùng được?
A: 192.168.15.1 và 192.168.15.254.
SEE: c5-chia-subnet
SRC: Ngân hàng 1.162
:::

::: card id=c5-055 deck=c5 type=tinh priority=2 tags=subnet
Q: Mask 255.255.255.240: 203.29.100.100, .100.110, .103.113 — địa chỉ nào khác mạng?
A: 203.29.103.113: octet thứ ba khác (103 so với 100).
SEE: c5-chia-subnet
SRC: Ngân hàng 1.207
:::

::: card id=c5-056 deck=c5 type=so-lieu priority=2 tags=subnet,buoc-nhay
Q: Bước nhảy của /26, /27, /28 (octet cuối) là bao nhiêu?
A: /26: 64. /27: 32. /28: 16 (= 256 − byte mask).
SEE: c5-chia-subnet
SRC: Bai-4_Dia-chi-IP tr. 14–15
:::

::: card id=c5-057 deck=c5 type=tinh priority=2 tags=sieu-mang
Q: Gộp 4 mạng lớp C X.Y.32.0 tới X.Y.35.0 thành siêu mạng. Kết quả?
A: X.Y.32.0/22, mask 255.255.252.0.
SEE: c5-sieu-mang
SRC: 05-Subnet%26Supernet tr. 16–18
:::

::: card id=c5-058 deck=c5 type=co-che priority=2 tags=sieu-mang
Q: Siêu mạng (supernetting) thay đổi mask thế nào?
A: Bớt bit 1 của mask (mượn bit NetID) để gộp nhiều mạng liền nhau; Kurose gọi là tổng hợp tuyến.
SEE: c5-sieu-mang
SRC: 05-Subnet%26Supernet tr. 16
:::

::: card id=c5-059 deck=c5 type=co-che priority=3 tags=dhcp
Q: Bốn bước DHCP để host tự lấy IP?
A: Discover (host broadcast) → Offer (server đề nghị IP) → Request → ACK (DORA).
SEE: c5-dhcp
SRC: chuong 4 tr. 28 · Kurose §4.3.2
:::

::: card id=c5-060 deck=c5 type=so-lieu priority=2 tags=dhcp
Q: DHCP discover dùng IP nguồn, IP đích và cổng nào?
A: Nguồn 0.0.0.0:68, đích 255.255.255.255:67, UDP.
SEE: c5-dhcp
SRC: Kurose §4.3.2 Fig 4.24
:::

::: card id=c5-061 deck=c5 type=dinh-nghia priority=2 tags=dhcp
Q: Ngoài địa chỉ IP, DHCP còn cấp những thông tin gì?
A: Subnet mask, default gateway (router đầu tiên), địa chỉ DNS server.
SEE: c5-dhcp
SRC: chuong 4 tr. 28
:::

::: card id=c5-062 deck=c5 type=co-che priority=3 tags=nat
Q: NAT hoạt động thế nào?
A: Mọi máy trong mạng riêng ra ngoài bằng một IP công cộng, phân biệt bằng số cổng; router giữ bảng chuyển đổi NAT.
SEE: c5-nat
SRC: chuong 4 tr. 30 · Kurose §4.3.3
:::

::: card id=c5-063 deck=c5 type=dinh-nghia priority=3 tags=khan-hiem-ip
Q: Giải pháp nào giải quyết khan hiếm địa chỉ IPv4?
A: NAT, CIDR (chia subnet không theo lớp) và IPv6: tất cả đều đúng.
SEE: c5-nat
SRC: Ngân hàng 1.191
:::

::: card id=c5-064 deck=c5 type=dinh-nghia priority=3 tags=icmp
Q: Giao thức nào router/máy tính dùng để thông báo lỗi khi gửi gói tin?
A: ICMP.
SEE: c5-icmp
SRC: chuong 4 tr. 31 · Kurose §5.6
:::

::: card id=c5-065 deck=c5 type=bay priority=3 tags=icmp
Q: Thông điệp ICMP được đặt trong gói dữ liệu nào?
A: IP datagram (protocol = 1).
NOTE: Không nằm trong TCP hay UDP.
SEE: c5-icmp
SRC: chuong 4 tr. 31 · Kurose §5.6
:::

::: card id=c5-066 deck=c5 type=dinh-nghia priority=3 tags=icmp,ping
Q: Dịch vụ mạng nào phải dựa trên ICMP?
A: Ping (echo request type 8, echo reply type 0).
SEE: c5-icmp
SRC: chuong 4 tr. 31
:::

::: card id=c5-067 deck=c5 type=so-lieu priority=2 tags=icmp
Q: ICMP type 11 và type 3 code 3 nghĩa là gì?
A: Type 11: TTL hết hạn. Type 3 code 3: cổng đích không tới được.
SEE: c5-icmp
SRC: chuong 4 tr. 31
:::

::: card id=c5-068 deck=c5 type=co-che priority=3 tags=traceroute
Q: Traceroute dùng những giao thức nào?
A: UDP và ICMP: gửi UDP với TTL tăng dần, router trả ICMP TTL hết hạn, đích trả ICMP port unreachable.
SEE: c5-icmp
SRC: chuong 4 tr. 32 · Kurose §5.6
:::

::: card id=c5-069 deck=c5 type=so-lieu priority=3 tags=ipv6
Q: Không gian địa chỉ IPv6 và độ dài header IPv6?
A: 128 bit; header cố định 40 byte.
SEE: c5-ipv6
SRC: chuong 4 tr. 34 · Kurose §4.3.4
:::

::: card id=c5-070 deck=c5 type=so-sanh priority=3 tags=ipv4,ipv6
Q: IPv6 bỏ những gì so với IPv4?
A: Bỏ checksum, bỏ phân mảnh tại router, options đưa ra ngoài header (next header).
SEE: c5-ipv6
SRC: chuong 4 tr. 33–36 · Kurose §4.3.4
:::

::: card id=c5-071 deck=c5 type=tinh priority=3 tags=ipv6
Q: Biểu diễn IPv6 nào hợp lệ: 1080:0000:0000:0000:0008:0800:200C:417A hay 1080::8::417A?
A: Cái đầu (đủ 8 nhóm). "::" chỉ được dùng một lần.
SEE: c5-ipv6
SRC: Ngân hàng 1.216
:::

::: card id=c5-072 deck=c5 type=tinh priority=3 tags=ipv6
Q: Rút gọn 2001:0F68:0000:0000:0000:0000:1986:69AF?
A: 2001:F68:0:0:0:0:1986:69AF hoặc 2001:F68::1986:69AF (cả hai đều đúng).
SEE: c5-ipv6
SRC: Ngân hàng 1.217
:::

::: card id=c5-073 deck=c5 type=dinh-nghia priority=2 tags=tunneling
Q: Tunneling trong chuyển đổi IPv4 sang IPv6 là gì?
A: Datagram IPv6 được mang làm payload trong datagram IPv4 khi đi qua các router chỉ hỗ trợ IPv4.
SEE: c5-ipv6
SRC: chuong 4 tr. 37–38
:::

::: card id=c5-074 deck=c5 type=bang priority=3 tags=ls,dv
Q: So sánh link state và distance vector.
A:
| | Link state | Distance vector |
|---|---|---|
| Thông tin | Toàn cục | Hàng xóm |
| Thuật toán | Dijkstra | Bellman-Ford |
| Giao thức | OSPF | RIP |
SEE: c5-thuat-toan-dinh-tuyen
SRC: chuong 4 tr. 46–47 · Kurose §5.2
:::

::: card id=c5-075 deck=c5 type=so-lieu priority=3 tags=ospf
Q: OSPF dùng thuật toán tìm đường nào?
A: Link state (trạng thái liên kết), tính bằng Dijkstra.
SEE: c5-ospf
SRC: chuong 4 tr. 64 · Kurose §5.3
:::

::: card id=c5-076 deck=c5 type=so-lieu priority=3 tags=rip
Q: RIP dùng thuật toán tìm đường nào?
A: Distance vector (vector khoảng cách), tính theo Bellman-Ford.
SEE: c5-rip
SRC: chuong 4 tr. 62
:::

::: card id=c5-077 deck=c5 type=so-lieu priority=3 tags=rip
Q: Độ đo và giới hạn của RIP?
A: Số hop, tối đa 15 (16 = vô hạn); cập nhật mỗi 30 s; 180 s không nghe thì coi hàng xóm hỏng.
SEE: c5-rip
SRC: chuong 4 tr. 62–63
:::

::: card id=c5-078 deck=c5 type=dinh-nghia priority=3 tags=rip
Q: Giao thức RIP được triển khai tại đâu?
A: Router.
SEE: c5-rip
SRC: Ngân hàng 1.192
:::

::: card id=c5-079 deck=c5 type=so-sanh priority=2 tags=ospf,rip
Q: OSPF có ưu điểm gì so với RIP?
A: Xác thực (bảo mật), nhiều đường cùng chi phí, nhiều độ đo, phân cấp 2 mức (vùng và backbone).
SEE: c5-ospf
SRC: chuong 4 tr. 65
:::

::: card id=c5-080 deck=c5 type=bay priority=2 tags=ospf,bgp,rip
Q: OSPF, RIP, BGP chạy trên giao thức gì?
A: OSPF trực tiếp trên IP; RIP trên UDP (cổng 520); BGP trên TCP (cổng 179).
SEE: c5-ospf
SRC: Kurose §5.3–5.4
:::

::: card id=c5-081 deck=c5 type=co-che priority=3 tags=dijkstra
Q: Công thức cập nhật của Dijkstra mỗi bước?
A: Thêm nút w có D nhỏ nhất vào N', rồi với mỗi v kề w: D(v) = min(D(v), D(w) + c(w,v)).
SEE: c5-dijkstra
SRC: chuong 4 tr. 49–50 · Kurose §5.2.1
:::

::: card id=c5-082 deck=c5 type=tinh priority=3 tags=dijkstra
Q: Ví dụ slide tr. 51 (nguồn u): đường ngắn nhất u → z và chi phí?
A: u → w → v → y → z, chi phí 12.
SEE: c5-dijkstra
SRC: chuong 4 tr. 51
:::

::: card id=c5-083 deck=c5 type=tinh priority=3 tags=dijkstra
Q: Đồ thị: c(u,v)=2, c(u,x)=1, c(x,v)=2, c(x,y)=1, c(y,z)=2, c(v,z)=5. Đường ngắn nhất u → z?
A: u → x → y → z, chi phí 4. (u→v→z tốn 7.)
SEE: c5-dijkstra
SRC: Kurose §5.2.1
:::

::: card id=c5-084 deck=c5 type=tinh priority=3 tags=bellman-ford
Q: c(u,v)=2, c(u,x)=1, c(u,w)=5; d_v(z)=5, d_x(z)=3, d_w(z)=3. Tính d_u(z) và hop kế tiếp.
A: d_u(z) = min{2+5, 1+3, 5+3} = 4, hop kế tiếp là x.
SEE: c5-bellman-ford
SRC: chuong 4 tr. 54 · Kurose §5.2.2
:::

::: card id=c5-085 deck=c5 type=dinh-nghia priority=2 tags=count-to-infinity
Q: Count-to-infinity là gì và chữa bằng gì?
A: Khi chi phí liên kết tăng, DV hội tụ rất chậm ("tin xấu đi chậm"). Chữa bằng poisoned reverse (báo ∞ cho hàng xóm mình đi qua).
SEE: c5-bellman-ford
SRC: Kurose §5.2.2 tr. 394–395
:::

::: card id=c5-086 deck=c5 type=dinh-nghia priority=3 tags=as
Q: Vì sao định tuyến Internet phân cấp thành các AS?
A: Vì quy mô (không thể lưu mọi đích) và tự quản (mỗi tổ chức tự điều khiển mạng mình).
SEE: c5-as
SRC: chuong 4 tr. 56–58 · Kurose §5.3
:::

::: card id=c5-087 deck=c5 type=bay priority=3 tags=gateway-router
Q: Gateway router ở biên AS chạy thuật toán định tuyến nào?
A: Cả intra-AS và inter-AS.
SEE: c5-as
SRC: chuong 4 tr. 58 · Ngân hàng 1.210
:::

::: card id=c5-088 deck=c5 type=so-sanh priority=3 tags=intra,inter
Q: RIP, OSPF, BGP: cái nào intra-AS, cái nào inter-AS?
A: Intra-AS (IGP): RIP, OSPF. Inter-AS: BGP.
SEE: c5-as
SRC: chuong 4 tr. 59–61
:::

::: card id=c5-089 deck=c5 type=dinh-nghia priority=2 tags=bgp
Q: eBGP và iBGP khác nhau thế nào?
A: eBGP lấy thông tin tới subnet từ AS hàng xóm; iBGP lan truyền thông tin đó tới mọi router trong AS.
SEE: c5-bgp
SRC: chuong 4 tr. 68–69 · Kurose §5.4
:::

::: card id=c5-090 deck=c5 type=so-lieu priority=1 tags=bgp
Q: BGP chọn đường theo thứ tự tiêu chí nào?
A: Ưu tiên cục bộ (chính sách) → AS-PATH ngắn nhất → NEXT-HOP gần nhất (hot potato) → tiêu chí khác.
SEE: c5-bgp
SRC: chuong 4 tr. 71–72 · Kurose §5.4.3
:::

::: card id=c5-091 deck=c5 type=dinh-nghia priority=3 tags=router
Q: Thiết bị nào duy trì, trao đổi thông tin định tuyến và định tuyến được gói giữa các mạng?
A: Router.
SEE: c5-forwarding-routing
SRC: Bai-7_Thiet-bi-mang tr. 17 · Ngân hàng 1.197, 1.201
:::

## c6 · Tầng liên kết dữ liệu và vật lý

::: card id=c6-001 deck=c6 type=so-lieu priority=3 tags=frame
Q: Frame là đơn vị dữ liệu ở tầng nào?
A: Tầng liên kết dữ liệu (Data Link).
SEE: c6-dich-vu-lien-ket
SRC: chuong 5 tr. 3
:::

::: card id=c6-002 deck=c6 type=dinh-nghia priority=3 tags=lien-ket,dong-khung
Q: Dịch vụ bắt buộc mà tầng liên kết dữ liệu phải cung cấp?
A: Đặt gói tin tầng mạng vào các frame (tạo khung, thêm header và trailer).
SEE: c6-dich-vu-lien-ket
SRC: chuong 5 tr. 5 · Kurose §6.1.1
:::

::: card id=c6-003 deck=c6 type=dinh-nghia priority=2 tags=lien-ket
Q: Tầng liên kết truyền datagram giữa những thực thể nào?
A: Giữa hai nút kề nhau (node-to-node) qua một liên kết.
SEE: c6-dich-vu-lien-ket
SRC: chuong 5 tr. 4 · Kurose §6.1
:::

::: card id=c6-004 deck=c6 type=dinh-nghia priority=3 tags=nic
Q: Tầng liên kết được cài đặt ở đâu trong host?
A: Trong adapter, tức card mạng (NIC), gồm cả tầng liên kết và tầng vật lý.
SEE: c6-dich-vu-lien-ket
SRC: Bai-7_Thiet-bi-mang tr. 3
:::

::: card id=c6-005 deck=c6 type=so-lieu priority=3 tags=ieee802,llc
Q: IEEE 802 chia tầng liên kết dữ liệu thành hai tầng con nào?
A: LLC (Logical Link Control, 802.2) và MAC (Media Access Control).
SEE: c6-dich-vu-lien-ket
SRC: Ngân hàng 1.252 · Kurose §6.4.2
:::

::: card id=c6-006 deck=c6 type=co-che priority=3 tags=parity
Q: Parity đơn phát hiện được loại lỗi nào?
A: Số lẻ bit lỗi (ví dụ 1 bit). Không phát hiện được số chẵn bit lỗi, không sửa được.
SEE: c6-phat-hien-loi
SRC: chuong 5 tr. 10 · Kurose §6.2.1
:::

::: card id=c6-007 deck=c6 type=bay priority=3 tags=parity
Q: Dùng parity lẻ; chuỗi nhận 1000101010001 có 5 bit 1. Kết luận?
A: Không xác định được lỗi (khớp parity lẻ).
NOTE: Không được kết luận "chắc chắn đúng", vì 2 bit đổi vẫn giữ parity.
SEE: c6-phat-hien-loi
SRC: Ngân hàng 1.236
:::

::: card id=c6-008 deck=c6 type=co-che priority=2 tags=parity-2-chieu
Q: Parity hai chiều hơn parity đơn ở điểm nào?
A: Phát hiện và sửa được lỗi 1 bit (bit ở giao của hàng và cột sai parity).
SEE: c6-phat-hien-loi
SRC: chuong 5 tr. 10 · Kurose §6.2.1
:::

::: card id=c6-009 deck=c6 type=tinh priority=2 tags=crc
Q: CRC: D = 101110, G = 1001. Tính R.
A: R = 011. Chia 101110000 cho 1001 theo XOR, lấy phần dư; gửi 101110011.
SEE: c6-phat-hien-loi
SRC: Kurose §6.2.3 Fig 6.7
:::

::: card id=c6-010 deck=c6 type=so-lieu priority=2 tags=crc,ethernet
Q: Ethernet phát hiện lỗi bằng gì, ở đâu trong khung?
A: CRC 4 byte (CRC-32) ở cuối khung; khung lỗi bị hủy.
SEE: c6-phat-hien-loi
SRC: chuong 5 tr. 41–42 · Kurose §6.4.2
:::

::: card id=c6-011 deck=c6 type=bang priority=2 tags=mac-protocol
Q: Ba loại giao thức đa truy nhập và ví dụ?
A:
| Loại | Ví dụ |
|---|---|
| Phân chia kênh | TDMA, FDMA, CDMA |
| Truy nhập ngẫu nhiên | ALOHA, CSMA, CSMA/CD |
| Xoay vòng | Polling, token passing |
SEE: c6-da-truy-nhap
SRC: chuong 5 tr. 15–26 · Kurose §6.3
:::

::: card id=c6-012 deck=c6 type=so-sanh priority=2 tags=tdma,fdma
Q: TDMA và FDMA chia kênh theo gì?
A: TDMA: theo khe thời gian. FDMA: theo dải tần số. Khe/dải không dùng thì bỏ phí.
SEE: c6-da-truy-nhap
SRC: chuong 5 tr. 16–17
:::

::: card id=c6-013 deck=c6 type=so-lieu priority=1 tags=aloha
Q: Hiệu suất tối đa của slotted ALOHA và ALOHA thuần?
A: Slotted ALOHA ≈ 37% (1/e). ALOHA thuần ≈ 18% (1/2e).
SEE: c6-da-truy-nhap
SRC: Kurose §6.3.2 tr. 468–470
:::

::: card id=c6-014 deck=c6 type=so-lieu priority=3 tags=csma-cd
Q: CSMA/CD là viết tắt của gì?
A: Carrier Sense Multiple Access / Collision Detection (đa truy nhập cảm nhận sóng mang, phát hiện đụng độ).
SEE: c6-csma
SRC: chuong 5 tr. 21 · Ngân hàng 1.223
:::

::: card id=c6-015 deck=c6 type=so-lieu priority=3 tags=csma-cd
Q: CSMA/CD thuộc kiểu truy cập nào?
A: Truy cập ngẫu nhiên (random access).
SEE: c6-csma
SRC: chuong 5 tr. 18–21
:::

::: card id=c6-016 deck=c6 type=so-lieu priority=3 tags=csma-cd,bus
Q: CSMA/CD dùng cho mạng có cấu trúc (topology) nào?
A: BUS.
SEE: c6-csma
SRC: chuong 5 tr. 21
:::

::: card id=c6-017 deck=c6 type=so-lieu priority=3 tags=csma-cd,ethernet
Q: Ethernet dùng phương pháp truy nhập đường truyền nào?
A: CSMA/CD.
SEE: c6-csma
SRC: chuong 5 tr. 21, 44 · Kurose §6.4.2
:::

::: card id=c6-018 deck=c6 type=co-che priority=3 tags=csma
Q: Phương pháp truy nhập nào lắng nghe đường truyền trước khi truyền (LAN có dây)?
A: CSMA/CD.
SEE: c6-csma
SRC: chuong 5 tr. 19
:::

::: card id=c6-019 deck=c6 type=so-sanh priority=3 tags=csma-cd,csma-ca
Q: CSMA/CD khác CSMA/CA thế nào?
A: CSMA/CD: phát hiện đụng độ, Ethernet có dây. CSMA/CA: tránh đụng độ, WiFi 802.11.
SEE: c6-csma
SRC: chuong 5 tr. 21–22 · Kurose §6.3.2, §7.3
:::

::: card id=c6-020 deck=c6 type=co-che priority=3 tags=collision
Q: Khi xảy ra đụng độ (collision), dữ liệu thế nào?
A: Bị phá hỏng, phải truyền lại.
SEE: c6-csma
SRC: Bai-7_Thiet-bi-mang tr. 8, 10 · Ngân hàng 1.242–1.243
:::

::: card id=c6-021 deck=c6 type=co-che priority=2 tags=csma,tre
Q: Vì sao CSMA vẫn có đụng độ dù đã nghe trước khi truyền?
A: Do trễ lan truyền: nút kia chưa kịp nghe thấy tín hiệu đã gửi.
SEE: c6-csma
SRC: chuong 5 tr. 20
:::

::: card id=c6-022 deck=c6 type=so-lieu priority=3 tags=mac
Q: Địa chỉ MAC dài bao nhiêu, viết thế nào?
A: 48 bit (6 byte), 6 nhóm hex, ví dụ 00-08-AC-41-5D-9F.
SEE: c6-mac
SRC: chuong 5 tr. 28 · Kurose §6.4.1
:::

::: card id=c6-023 deck=c6 type=dinh-nghia priority=3 tags=mac,oui
Q: Ba byte đầu của địa chỉ MAC cho biết gì?
A: Nhà sản xuất card mạng (OUI do IEEE cấp).
SEE: c6-mac
SRC: chuong 5 tr. 29
:::

::: card id=c6-024 deck=c6 type=dinh-nghia priority=3 tags=mac
Q: Địa chỉ MAC được lưu ở đâu?
A: Ghi sẵn trong ROM của card mạng (NIC).
SEE: c6-mac
SRC: chuong 5 tr. 28
:::

::: card id=c6-025 deck=c6 type=bay priority=3 tags=mac
Q: MAC nào sai: 00-00-12-34-FE-AA hay 00-4G-43-26-36-0D?
A: 00-4G-43-26-36-0D sai, vì G không phải chữ số hex.
SEE: c6-mac
SRC: Ngân hàng 1.226, 1.230
:::

::: card id=c6-026 deck=c6 type=so-sanh priority=2 tags=mac,ip
Q: Địa chỉ MAC và IP khác nhau thế nào?
A: MAC 48 bit, phẳng, mang theo khi đổi mạng (như số CMND). IP 32 bit, phân cấp, phụ thuộc subnet (như địa chỉ nhà).
SEE: c6-mac
SRC: chuong 5 tr. 30
:::

::: card id=c6-027 deck=c6 type=dinh-nghia priority=3 tags=arp
Q: Giao thức nào chuyển địa chỉ IP sang địa chỉ vật lý (MAC)?
A: ARP (Address Resolution Protocol).
SEE: c6-arp
SRC: chuong 5 tr. 31 · Kurose §6.4.1
:::

::: card id=c6-028 deck=c6 type=co-che priority=3 tags=arp
Q: A gửi ARP request tìm MAC của B. Ai nhận, ai trả lời?
A: Mọi máy trong LAN nhận (broadcast); chỉ B trả lời A bằng unicast.
SEE: c6-arp
SRC: chuong 5 tr. 32 · Kurose §6.4.1
:::

::: card id=c6-029 deck=c6 type=bay priority=3 tags=arp,router
Q: A và Z ở hai subnet khác nhau nối qua router. A gửi ARP hỏi MAC của Z thì sao?
A: Router trả lời với địa chỉ MAC của chính nó.
NOTE: Router không chuyển tiếp broadcast nên Z không nhận được ARP request.
SEE: c6-arp
SRC: Ngân hàng 1.232
:::

::: card id=c6-030 deck=c6 type=co-che priority=3 tags=arp,router
Q: Gửi datagram sang LAN khác qua router: địa chỉ nào giữ nguyên, địa chỉ nào đổi?
A: IP nguồn và đích giữ nguyên. MAC đổi theo từng chặng (MAC đích chặng đầu là MAC của router).
SEE: c6-arp
SRC: chuong 5 tr. 33–37 · Kurose §6.4.1
:::

::: card id=c6-031 deck=c6 type=so-lieu priority=1 tags=arp,ttl
Q: Mục trong bảng ARP tồn tại bao lâu?
A: Theo TTL, thường 20 phút (trạng thái mềm).
SEE: c6-arp
SRC: chuong 5 tr. 31
:::

::: card id=c6-032 deck=c6 type=bang priority=3 tags=ethernet,frame
Q: Các trường của khung Ethernet và kích thước?
A:
| Trường | Byte |
|---|---|
| Preamble | 8 |
| MAC đích, MAC nguồn | 6 + 6 |
| Type | 2 |
| Data | 46–1.500 |
| CRC | 4 |
SEE: c6-ethernet
SRC: chuong 5 tr. 41–42 · Kurose §6.4.2
:::

::: card id=c6-033 deck=c6 type=so-sanh priority=2 tags=ethernet
Q: Ethernet có hướng kết nối và tin cậy không?
A: Không: không bắt tay, không ACK/NAK; mất dữ liệu chỉ khôi phục nếu tầng trên (TCP) truyền lại.
SEE: c6-ethernet
SRC: chuong 5 tr. 43
:::

::: card id=c6-034 deck=c6 type=so-lieu priority=3 tags=ieee802.3
Q: Chuẩn IEEE nào đặc tả mạng cục bộ Ethernet?
A: IEEE 802.3.
SEE: c6-ethernet
SRC: chuong 5 tr. 44
:::

::: card id=c6-035 deck=c6 type=so-lieu priority=3 tags=fast-ethernet
Q: Fast Ethernet còn gọi là gì và tốc độ cơ bản bao nhiêu?
A: 100BaseT, 100 Mbps.
SEE: c6-chuan-lan
SRC: chuong 5 tr. 44 · Ngân hàng 1.253, 1.255
:::

::: card id=c6-036 deck=c6 type=so-lieu priority=2 tags=1000base-fx
Q: Tốc độ truyền của 1000Base-FX?
A: 1.000 Mbps (trên cáp quang).
SEE: c6-chuan-lan
SRC: chuong 5 tr. 44 · Ngân hàng 1.254
:::

::: card id=c6-037 deck=c6 type=so-lieu priority=3 tags=wifi
Q: Tốc độ của 802.11b/g và tần số của 802.11g?
A: 802.11b: 11 Mbps; 802.11g: 54 Mbps, ở 2,4 GHz.
SEE: c6-chuan-lan
SRC: Ngân hàng 1.256–1.257
:::

::: card id=c6-038 deck=c6 type=so-lieu priority=3 tags=atm
Q: Công nghệ nào có khung dữ liệu độ dài cố định? Dài bao nhiêu, tốc độ bao nhiêu?
A: ATM; tế bào 53 byte (5 header + 48 dữ liệu); 155–622 Mbps.
SEE: c6-chuan-lan
SRC: Ngân hàng 1.249–1.251
:::

::: card id=c6-039 deck=c6 type=so-sanh priority=2 tags=wan,lan
Q: Giao thức nào dùng được trong WAN: TCP/IP hay NetBEUI?
A: TCP/IP. NetBEUI không định tuyến được, chỉ dùng trong LAN.
SEE: c6-chuan-lan
SRC: Ngân hàng 1.261
:::

::: card id=c6-040 deck=c6 type=dinh-nghia priority=3 tags=switch
Q: Switch hoạt động ở tầng nào, dùng địa chỉ gì?
A: Tầng liên kết dữ liệu (Data Link), dùng địa chỉ vật lý (MAC).
SEE: c6-switch
SRC: chuong 5 tr. 46 · Kurose §6.4.3
:::

::: card id=c6-041 deck=c6 type=bay priority=3 tags=switch,mac
Q: Switch dùng địa chỉ nào để quyết định gửi frame ra cổng nào?
A: MAC đích (destination MAC).
NOTE: Switch học bảng từ MAC nguồn, nhưng chuyển tiếp theo MAC đích.
SEE: c6-switch
SRC: chuong 5 tr. 47–49 · Kurose §6.4.3
:::

::: card id=c6-042 deck=c6 type=co-che priority=3 tags=switch,tu-hoc
Q: Switch nhận frame có MAC đích chưa có trong bảng. Nó làm gì?
A: Tràn (flood): gửi ra mọi cổng trừ cổng đã nhận frame.
SEE: c6-switch
SRC: chuong 5 tr. 48–49
:::

::: card id=c6-043 deck=c6 type=co-che priority=2 tags=switch,tu-hoc
Q: Switch tự học bằng cách nào?
A: Ghi <MAC nguồn, cổng vào, TTL> của mỗi frame nhận được vào bảng chuyển mạch.
SEE: c6-switch
SRC: chuong 5 tr. 48
:::

::: card id=c6-044 deck=c6 type=so-sanh priority=3 tags=switch,router
Q: Switch khác router thế nào?
A: Switch: tầng 2, MAC, tự học, không chặn broadcast. Router: tầng 3, IP, thuật toán định tuyến, chặn broadcast.
SEE: c6-switch
SRC: chuong 5 tr. 51 · Kurose Fig 6.24
:::

::: card id=c6-045 deck=c6 type=so-lieu priority=2 tags=switch,chuyen-goi
Q: Ba kỹ thuật chuyển gói của switch?
A: Store-and-forward (nhận hết, kiểm CRC); cut-through (đọc xong MAC đích là gửi); fragment-free (đọc 64 byte đầu).
SEE: c6-thiet-bi-mang
SRC: Bai-7_Thiet-bi-mang tr. 11–13
:::

::: card id=c6-046 deck=c6 type=dinh-nghia priority=1 tags=vlan
Q: VLAN dùng để làm gì? Lưu lượng giữa hai VLAN đi qua đâu?
A: Chia một switch thành nhiều LAN ảo, cô lập broadcast. Giữa các VLAN phải qua router.
SEE: c6-vlan
SRC: chuong 5 tr. 52–55 · Kurose §6.4.4
:::

::: card id=c6-047 deck=c6 type=co-che priority=2 tags=web-request
Q: Laptop mới cắm mạng mở một trang web: thứ tự các giao thức?
A: DHCP → ARP (MAC của router) → DNS → TCP bắt tay → HTTP.
SEE: c6-web-request
SRC: chuong 5 tr. 68–74 · Kurose §6.7
:::

::: card id=c6-048 deck=c6 type=so-sanh priority=3 tags=simplex,duplex
Q: Đơn công, bán song công, song công khác nhau thế nào? Ví dụ?
A: Đơn công: một chiều (truyền hình). Bán song công: hai chiều luân phiên (bộ đàm). Song công: hai chiều cùng lúc (điện thoại).
SEE: c6-moi-truong
SRC: Bai-5_Moi-truong-truyen-dan tr. 10
:::

::: card id=c6-049 deck=c6 type=dinh-nghia priority=2 tags=moi-truong
Q: Môi trường truyền tin thông thường gồm những loại nào?
A: Hữu tuyến (cáp đồng trục, xoắn đôi, quang) và vô tuyến (radio, viba, vệ tinh, hồng ngoại).
SEE: c6-moi-truong
SRC: Bai-5_Moi-truong-truyen-dan tr. 3
:::

::: card id=c6-050 deck=c6 type=so-lieu priority=3 tags=utp,rj45
Q: Cáp UTP Cat 5/5e dùng đầu nối gì, có mấy đôi?
A: Đầu RJ-45; 4 đôi dây.
SEE: c6-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 15–16 · Ngân hàng 1.10–1.11
:::

::: card id=c6-051 deck=c6 type=so-lieu priority=3 tags=utp,100m
Q: Độ dài tối đa một đoạn cáp UTP (ví dụ 100Base-TX)?
A: 100 m.
SEE: c6-cap
SRC: Bai-5_Moi-truong-truyen-dan · Ngân hàng 1.29, 1.31
:::

::: card id=c6-052 deck=c6 type=so-lieu priority=3 tags=utp
Q: Loại cáp mạng nào phổ biến nhất hiện nay?
A: Cáp UTP (Cat 5/5e).
SEE: c6-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 15 · Ngân hàng 1.48
:::

::: card id=c6-053 deck=c6 type=so-sanh priority=2 tags=cat5,cat6
Q: Tốc độ của Cat 5, Cat 5e, Cat 6 theo Bài 5?
A: Cat 5: 100 Mbps half-duplex. Cat 5e: 100 Mbps full-duplex (thực tế 1 Gbps). Cat 6: 1.000 Mbps.
SEE: c6-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 16
:::

::: card id=c6-054 deck=c6 type=so-sanh priority=2 tags=utp,stp
Q: UTP khác STP ở điểm nào?
A: STP có lớp bọc chống nhiễu; UTP không bọc, rẻ hơn, phổ biến hơn.
SEE: c6-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 14–15
:::

::: card id=c6-055 deck=c6 type=so-lieu priority=2 tags=dong-truc
Q: Cáp đồng trục thinnet dùng đầu nối gì và cho topology nào?
A: Đầu BNC (kèm T-connector, terminator), dùng cho topology bus (10Base2).
SEE: c6-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 11–13
:::

::: card id=c6-056 deck=c6 type=so-sanh priority=2 tags=quang
Q: Cáp quang single-mode khác multi-mode thế nào?
A: Single-mode: lõi 8,3 μm, đi rất xa. Multi-mode: lõi 50 hoặc 62,5 μm, cự ly ngắn hơn. Cả hai miễn nhiễu điện từ.
SEE: c6-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 18–20
:::

::: card id=c6-057 deck=c6 type=so-sanh priority=3 tags=cap-thang,cap-cheo
Q: Khi nào dùng cáp thẳng, khi nào dùng cáp chéo?
A: Thẳng: nối khác loại thiết bị (PC–switch, PC–hub). Chéo: nối cùng loại (PC–PC, switch–switch, hub–hub) và PC–router.
SEE: c6-bam-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 22–26
:::

::: card id=c6-058 deck=c6 type=co-che priority=3 tags=cap-cheo
Q: Nối trực tiếp hai máy tính bằng cáp UTP dùng loại cáp nào, bấm thế nào?
A: Cáp chéo: một đầu T568A, đầu kia T568B.
SEE: c6-bam-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 24, 26
:::

::: card id=c6-059 deck=c6 type=co-che priority=3 tags=cap-thang
Q: Sợi cáp nối card mạng với hub bấm thế nào?
A: Cáp thẳng: thứ tự hai đầu giống nhau (cùng T568B hoặc cùng T568A).
SEE: c6-bam-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 22–23, 26
:::

::: card id=c6-060 deck=c6 type=co-che priority=2 tags=ket-noi-2-may
Q: Để kết nối hai máy tính với nhau có thể dùng hub, switch hay nối cáp trực tiếp?
A: Cả ba đều được: qua hub/switch bằng cáp thẳng, hoặc nối trực tiếp bằng cáp chéo.
SEE: c6-bam-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 26 · Ngân hàng 1.36
:::

::: card id=c6-061 deck=c6 type=so-lieu priority=2 tags=t568b
Q: Thứ tự màu chuẩn T568B (chân 1→8)?
A: Trắng-cam, cam, trắng-xanh lá, xanh dương, trắng-xanh dương, xanh lá, trắng-nâu, nâu.
SEE: c6-bam-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 21
:::

::: card id=c6-062 deck=c6 type=so-lieu priority=1 tags=chan
Q: Cáp 10/100 Mbps dùng những chân nào để truyền và nhận?
A: Chân 1, 2 truyền; chân 3, 6 nhận. Chân 4, 5, 7, 8 không dùng.
SEE: c6-bam-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 21–24
:::

::: card id=c6-063 deck=c6 type=dinh-nghia priority=2 tags=console
Q: Cáp console (roll-over) bấm thế nào, dùng để làm gì?
A: Đảo ngược thứ tự 1↔8 giữa hai đầu; nối PC vào cổng console của router/switch.
SEE: c6-bam-cap
SRC: Bai-5_Moi-truong-truyen-dan tr. 25
:::

::: card id=c6-064 deck=c6 type=so-lieu priority=3 tags=hub,repeater
Q: Thiết bị nào hoạt động ở tầng vật lý?
A: Hub và repeater (cả modem).
SEE: c6-thiet-bi-mang
SRC: Bai-7_Thiet-bi-mang tr. 5, 7
:::

::: card id=c6-065 deck=c6 type=dinh-nghia priority=3 tags=router,tang
Q: Router hoạt động ở tầng nào của OSI?
A: Tầng mạng (Network Layer, tầng 3).
SEE: c6-thiet-bi-mang
SRC: Bai-7_Thiet-bi-mang tr. 17
:::

::: card id=c6-066 deck=c6 type=dinh-nghia priority=3 tags=hub
Q: Hub cho phép làm gì?
A: Kết nối nhiều máy tính lại thành một nhánh mạng (repeater nhiều cổng, khuếch đại tín hiệu).
SEE: c6-thiet-bi-mang
SRC: Bai-7_Thiet-bi-mang tr. 7
:::

::: card id=c6-067 deck=c6 type=dinh-nghia priority=2 tags=repeater
Q: Repeater làm gì?
A: Khuếch đại (tái tạo) tín hiệu để kéo dài đoạn mạng; một cổng vào, một cổng ra.
SEE: c6-thiet-bi-mang
SRC: Bai-7_Thiet-bi-mang tr. 5
:::

::: card id=c6-068 deck=c6 type=dinh-nghia priority=3 tags=bridge
Q: Bridge cho phép làm gì?
A: Kết nối 2 mạng LAN và đóng vai trò bộ lọc: chỉ chuyển frame có đích ở nhánh bên kia.
SEE: c6-thiet-bi-mang
SRC: Bai-7_Thiet-bi-mang tr. 8
:::

::: card id=c6-069 deck=c6 type=dinh-nghia priority=3 tags=router
Q: Router cho phép làm gì với các LAN và broadcast?
A: Liên kết nhiều LAN với nhau, đồng thời ngăn broadcast truyền từ mạng này sang mạng khác.
SEE: c6-thiet-bi-mang
SRC: Bai-7_Thiet-bi-mang tr. 17 · Ngân hàng 1.199
:::

::: card id=c6-070 deck=c6 type=dinh-nghia priority=2 tags=modem
Q: Modem dùng để làm gì?
A: Điều chế/giải điều chế: chuyển tín hiệu số ↔ tương tự để nối máy tính qua đường điện thoại.
SEE: c6-thiet-bi-mang
SRC: Bai-7_Thiet-bi-mang tr. 4
:::

::: card id=c6-071 deck=c6 type=dinh-nghia priority=2 tags=nic
Q: Card mạng (NIC) có chức năng gì?
A: Nối máy tính với cáp mạng, đưa dữ liệu lên mạng, mang địa chỉ MAC.
SEE: c6-thiet-bi-mang
SRC: Bai-7_Thiet-bi-mang tr. 3
:::

::: card id=c6-072 deck=c6 type=bay priority=2 tags=nic
Q: NIC hoạt động ở tầng nào?
A: Bài 7: thiết bị tầng 2 (liên kết).
NOTE: Kurose: NIC cài đặt cả tầng liên kết và vật lý. Câu "thiết bị tầng vật lý" thì đáp án là hub và repeater.
SEE: c6-thiet-bi-mang
SRC: Bai-7_Thiet-bi-mang tr. 3 · Kurose §6.1.2
:::

::: card id=c6-073 deck=c6 type=dinh-nghia priority=2 tags=proxy
Q: Chức năng của proxy là gì?
A: Máy đại diện cho một nhóm máy đi thực hiện một dịch vụ client (ví dụ truy cập Internet).
SEE: c6-thiet-bi-mang
SRC: Bai-7_Thiet-bi-mang tr. 21
:::

::: card id=c6-074 deck=c6 type=dinh-nghia priority=2 tags=driver
Q: Trình điều khiển (driver) là phần cứng hay phần mềm?
A: Phần mềm.
SEE: c6-thiet-bi-mang
SRC: Ngân hàng 1.260
:::

::: card id=c6-075 deck=c6 type=so-sanh priority=3 tags=collision-domain
Q: Hub và switch khác nhau thế nào về miền xung đột (collision domain)?
A: Hub: mọi cổng chung một miền xung đột. Switch: mỗi cổng là một miền xung đột riêng.
SEE: c6-domain
SRC: Bai-7_Thiet-bi-mang tr. 7, 10
:::

::: card id=c6-076 deck=c6 type=dinh-nghia priority=3 tags=collision
Q: Thiết bị nào làm giảm xung đột (collision) trên mạng?
A: Switch (và bridge).
SEE: c6-domain
SRC: Bai-7_Thiet-bi-mang tr. 8, 10 · Ngân hàng 1.242–1.243
:::

::: card id=c6-077 deck=c6 type=dinh-nghia priority=3 tags=broadcast-domain
Q: Thiết bị nào nối các mạng và kiểm soát được broadcast?
A: Router.
SEE: c6-domain
SRC: Ngân hàng 1.225
:::

::: card id=c6-078 deck=c6 type=tinh priority=3 tags=domain
Q: Hai LAN segment nối với nhau qua một router. Có bao nhiêu broadcast domain?
A: 2 (mỗi cổng router một miền quảng bá).
SEE: c6-domain
SRC: Bai-7_Thiet-bi-mang tr. 10, 17 · Kurose §6.4.3
:::

::: card id=c6-079 deck=c6 type=tinh priority=3 tags=domain
Q: Router 2 cổng, mỗi cổng nối 1 switch, mỗi switch 5 PC. Số broadcast và collision domain?
A: 2 broadcast domain. Collision = cổng switch đang dùng = (5 + 1) × 2 = 12.
SEE: c6-domain
SRC: Bai-7_Thiet-bi-mang tr. 10, 17 · Kurose §6.4.3
:::

::: card id=c6-080 deck=c6 type=tinh priority=2 tags=domain,hub
Q: 1 switch nối 3 PC và 1 hub; hub có 4 PC. Bao nhiêu collision domain?
A: 4: mỗi cổng switch một miền; cả hub và 4 PC chỉ là 1 miền.
SEE: c6-domain
SRC: Bai-7_Thiet-bi-mang tr. 7, 10 · Kurose §6.4.3
:::

## c7 · An toàn mạng

::: card id=c7-001 deck=c7 type=dinh-nghia priority=3 tags=an-toan
Q: Vì sao bảo vệ tài nguyên thông tin trên mạng là cấp bách?
A: Vì mạng có nhiều người sử dụng và phân tán về mặt vật lý.
SEE: c7-khai-niem
SRC: Ngân hàng 1.263
:::

::: card id=c7-002 deck=c7 type=dinh-nghia priority=3 tags=an-toan
Q: An toàn mạng là bảo vệ và đảm bảo an toàn cho cái gì?
A: Tài nguyên của mạng.
SEE: c7-khai-niem
SRC: Ngân hàng 1.264
:::

::: card id=c7-003 deck=c7 type=dinh-nghia priority=3 tags=vi-pham
Q: Vi phạm an toàn thông tin hiểu theo nghĩa nào?
A: Nội dung thông tin và luồng thông tin bị thay đổi.
SEE: c7-khai-niem
SRC: Ngân hàng 1.265
:::

::: card id=c7-004 deck=c7 type=so-sanh priority=3 tags=chung-thuc,toan-ven
Q: Chứng thực (authentication) khác toàn vẹn thông điệp (integrity) thế nào?
A: Chứng thực: người gửi và nhận xác định, nhận ra nhau. Toàn vẹn: đảm bảo thông điệp không bị thay đổi trên đường đi.
SEE: c7-khai-niem
SRC: Kurose §8.1
:::

::: card id=c7-005 deck=c7 type=bang priority=2 tags=thuoc-tinh
Q: Bốn thuộc tính của truyền thông an toàn?
A:
| Thuộc tính | Ý nghĩa |
|---|---|
| Bảo mật | Chỉ hai bên hiểu nội dung |
| Toàn vẹn | Không bị thay đổi |
| Chứng thực | Hai bên nhận ra nhau |
| Sẵn sàng | Dịch vụ dùng được |
SEE: c7-khai-niem
SRC: Kurose §8.1
:::

::: card id=c7-006 deck=c7 type=dinh-nghia priority=3 tags=mat-ma
Q: Mật mã là quá trình chuyển thông tin từ bản rõ sang dạng gì?
A: Dạng mã hóa (bản mã, ciphertext).
SEE: c7-mat-ma
SRC: Kurose §8.2
:::

::: card id=c7-007 deck=c7 type=so-sanh priority=3 tags=des,rsa
Q: DES và RSA thuộc loại mã hóa nào?
A: DES: mã hóa khóa đối xứng (khóa 56 bit). RSA: mã hóa khóa công khai.
SEE: c7-mat-ma
SRC: Kurose §8.2.1–8.2.2
:::

::: card id=c7-008 deck=c7 type=so-sanh priority=2 tags=doi-xung,cong-khai
Q: Mã hóa khóa đối xứng khác khóa công khai thế nào?
A: Đối xứng: hai bên dùng chung một khóa. Công khai: khóa công khai để mã hóa, khóa riêng để giải mã.
SEE: c7-mat-ma
SRC: Kurose §8.2
:::

::: card id=c7-009 deck=c7 type=dinh-nghia priority=3 tags=firewall
Q: Firewall là hệ thống kiểm soát, ngăn chặn điều gì?
A: Đột nhập bất hợp pháp từ bên ngoài vào hệ thống.
SEE: c7-firewall
SRC: Kurose §8.9.1
:::

::: card id=c7-010 deck=c7 type=co-che priority=3 tags=firewall,packet-filter
Q: Bộ lọc gói chặn mọi segment TCP từ ngoài vào có ACK = 0. Hệ quả?
A: Chỉ máy bên trong mới khởi tạo được kết nối TCP ra ngoài.
SEE: c7-firewall
SRC: Kurose §8.9.1 · Ngân hàng 1.268
:::

::: card id=c7-011 deck=c7 type=so-sanh priority=2 tags=virus,worm
Q: Virus khác worm thế nào?
A: Virus lây khi người dùng nhận và thực thi tệp. Worm tự lây, không cần người dùng thực thi.
SEE: c7-tan-cong
SRC: chuong 1 tr. 66 · Kurose §1.6
:::

::: card id=c7-012 deck=c7 type=dinh-nghia priority=2 tags=dos
Q: Tấn công DoS/DDoS là gì?
A: Làm cạn tài nguyên (server, băng thông) bằng lưu lượng giả; DDoS dùng nhiều máy (botnet).
SEE: c7-tan-cong
SRC: chuong 1 tr. 67 · Kurose §1.6
:::

::: card id=c7-013 deck=c7 type=dinh-nghia priority=2 tags=sniffing,spoofing
Q: Packet sniffing và IP spoofing là gì?
A: Sniffing: nghe lén gói trên đường truyền quảng bá. Spoofing: gửi gói với địa chỉ IP nguồn giả.
SEE: c7-tan-cong
SRC: chuong 1 tr. 68–69 · Kurose §1.6
:::

::: card id=c7-014 deck=c7 type=dinh-nghia priority=1 tags=dns-poisoning
Q: Đầu độc DNS là gì?
A: Gửi trả lời DNS giả để server cache lại ánh xạ tên → IP sai.
SEE: c7-tan-cong
SRC: chuong 2 tr. 64
:::

## c8 · Công cụ mạng

::: card id=c8-001 deck=c8 type=lenh priority=3 tags=ipconfig
Q: Lệnh ipconfig dùng để làm gì?
A: Xem trạng thái cấu hình TCP/IP của máy: địa chỉ IP, subnet mask, default gateway, DNS.
SEE: c8-ipconfig
SRC: Ngân hàng 1.273, 1.282
:::

::: card id=c8-002 deck=c8 type=lenh priority=3 tags=ipconfig
Q: Lệnh nào cho biết địa chỉ IP của máy tính?
A: ipconfig.
SEE: c8-ipconfig
SRC: Ngân hàng 1.282
:::

::: card id=c8-003 deck=c8 type=lenh priority=2 tags=ipconfig
Q: ipconfig /release, /renew, /flushdns, /all làm gì?
A: Trả IP cho DHCP; xin lại IP; xóa cache DNS; hiện đủ cấu hình (cả MAC).
SEE: c8-ipconfig
SRC: Ngân hàng Phần 8
:::

::: card id=c8-004 deck=c8 type=lenh priority=3 tags=ping
Q: Lệnh ping dùng để làm gì?
A: Kiểm tra các máy trong mạng có liên thông (kết nối được) với nhau không.
SEE: c8-ping
SRC: Ngân hàng 1.283, 1.285
:::

::: card id=c8-005 deck=c8 type=lenh priority=3 tags=ping,output
Q: Output "Reply from 74.125.128.102: bytes=32 time=50ms TTL=45" là của lệnh nào?
A: ping.
SEE: c8-ping
SRC: Ngân hàng 1.278
:::

::: card id=c8-006 deck=c8 type=lenh priority=2 tags=ping,ttl
Q: Lệnh ping trả về "TTL=118". TTL ở đây cho biết điều gì?
A: Giá trị TTL còn lại trong gói trả lời; mỗi router giảm 1, nên số chặng ≈ TTL ban đầu (thường 128) − 118 = 10.
SEE: c8-ping
SRC: Ngân hàng Phần 8 · Kurose §4.3.1
:::

::: card id=c8-007 deck=c8 type=lenh priority=2 tags=ping,icmp
Q: Ping dùng thông điệp gì?
A: ICMP echo request (type 8) và echo reply (type 0).
SEE: c8-ping
SRC: chuong 4 tr. 31
:::

::: card id=c8-008 deck=c8 type=lenh priority=3 tags=tracert
Q: Lệnh tracert dùng để làm gì?
A: Xác định đường đi (các router trung gian) của gói từ nguồn tới đích.
SEE: c8-tracert
SRC: Ngân hàng 1.274, 1.284
:::

::: card id=c8-009 deck=c8 type=lenh priority=3 tags=tracert,output
Q: Output có các dòng đánh số 1, 2, 3…, mỗi dòng 3 cột thời gian và tên/IP router là của lệnh nào?
A: tracert (traceroute).
SEE: c8-tracert
SRC: Ngân hàng 1.281
:::

::: card id=c8-010 deck=c8 type=lenh priority=3 tags=traceroute
Q: Chương trình traceroute dùng những giao thức nào?
A: UDP và ICMP.
SEE: c8-tracert
SRC: Kurose §5.6 · Ngân hàng 1.291
:::

::: card id=c8-011 deck=c8 type=lenh priority=3 tags=netstat
Q: Lệnh netstat dùng để làm gì?
A: Liệt kê tất cả các kết nối vào/ra máy tính (và cổng đang nghe).
SEE: c8-netstat
SRC: Ngân hàng 1.275
:::

::: card id=c8-012 deck=c8 type=lenh priority=3 tags=netstat,output
Q: Output có cột "Proto, Local Address, Foreign Address, State" là của lệnh nào?
A: netstat.
SEE: c8-netstat
SRC: Ngân hàng 1.279
:::

::: card id=c8-013 deck=c8 type=lenh priority=2 tags=route-print
Q: Lệnh route print hiển thị gì? Cột Interface cho biết gì?
A: Bảng định tuyến của máy. Cột Interface là địa chỉ IP của máy (giao diện gửi ra).
SEE: c8-cong-cu-khac
SRC: Ngân hàng 1.165
:::

::: card id=c8-014 deck=c8 type=lenh priority=2 tags=arp
Q: Lệnh arp -a hiển thị gì?
A: Bảng ARP: ánh xạ địa chỉ IP ↔ địa chỉ MAC.
SEE: c8-cong-cu-khac
SRC: Ngân hàng Phần 8
:::

::: card id=c8-015 deck=c8 type=lenh priority=2 tags=nslookup
Q: Lệnh nslookup dùng để làm gì?
A: Truy vấn DNS: tra địa chỉ IP của một tên miền (và ngược lại).
SEE: c8-cong-cu-khac
SRC: Ngân hàng Phần 8
:::

::: card id=c8-016 deck=c8 type=lenh priority=3 tags=telnet
Q: Trong cú pháp "telnet ip/host port", các tham số nghĩa là gì?
A: ip là IP của thiết bị đầu cuối, host là tên thiết bị đầu cuối, port là cổng giao tiếp với thiết bị đó.
SEE: c8-cong-cu-khac
SRC: Ngân hàng 1.276
:::

::: card id=c8-017 deck=c8 type=lenh priority=3 tags=wireshark
Q: Wireshark là công cụ để làm gì?
A: Bắt và phân tích gói tin để giải quyết vấn đề cụ thể của mạng.
SEE: c8-cong-cu-khac
SRC: Ngân hàng 1.277 · Kurose §1.8
:::

::: card id=c8-018 deck=c8 type=lenh priority=3 tags=wireshark,output
Q: Màn hình có cây "Frame / Ethernet II / Internet Protocol / User Datagram Protocol" là của công cụ nào?
A: Wireshark.
SEE: c8-cong-cu-khac
SRC: Ngân hàng 1.280
:::

::: card id=c8-019 deck=c8 type=lenh priority=2 tags=ftp
Q: Đang trong FTP ở Command Prompt, muốn tạo thư mục "test" trên máy cục bộ thì gõ gì?
A: !md test (dấu ! chạy lệnh trên máy cục bộ).
SEE: c8-cong-cu-khac
SRC: Ngân hàng 1.294
:::

::: card id=c8-020 deck=c8 type=dinh-nghia priority=3 tags=adsl
Q: ADSL là công nghệ đường dây thuê bao số kiểu gì?
A: Không đối xứng (Asymmetric): tốc độ tải xuống lớn hơn tải lên.
SEE: c8-adsl
SRC: Ngân hàng 1.287 · Kurose §1.2.1
:::

::: card id=c8-021 deck=c8 type=lenh priority=2 tags=adsl,reset
Q: Quên mật khẩu ADSL router thì khôi phục thế nào?
A: Cấp điện cho router và ấn giữ nút Reset một lúc để về cấu hình gốc.
SEE: c8-adsl
SRC: Ngân hàng 1.288
:::

::: card id=c8-022 deck=c8 type=lenh priority=2 tags=adsl,cau-hinh
Q: Thông số cơ bản khi cấu hình ADSL router để vào Internet?
A: VPI/VCI, địa chỉ IP LAN, tài khoản ISP (username, password).
SEE: c8-adsl
SRC: Ngân hàng 1.289
:::

::: card id=c8-023 deck=c8 type=dinh-nghia priority=1 tags=adsl,mo-hinh
Q: Các mô hình kết nối của ADSL?
A: PPPoA, PPPoE, IP over ATM (RFC 1483R): tất cả đều dùng được.
SEE: c8-adsl
SRC: Ngân hàng 1.286
:::

::: card id=c8-024 deck=c8 type=dinh-nghia priority=2 tags=dial-up
Q: Đường truyền tín hiệu tương tự, đường âm thoại chuẩn được gọi là kiểu kết nối gì?
A: Quay số (dial-up).
SEE: c8-adsl
SRC: Ngân hàng 1.258
:::
