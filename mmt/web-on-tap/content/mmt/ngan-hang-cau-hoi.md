---
tieu_de: Ngân hàng câu hỏi thi Mạng máy tính (gộp 2 bộ)
phien_ban_dinh_dang: 1
tong_so_cau: 610
bo_A: {ten: "Ngan hang cau hoi thi_Mang may tinh1.pdf", so_cau: 296}
bo_B: {ten: "Ngân hàng đề thi môn học Mạng máy tính.pdf", so_cau: 314}
dap_an: "Hai file gốc không có đáp án. Toàn bộ đáp án là gợi ý của Claude; 85 câu đánh dấu độ tin cậy thấp."
---

# Ngân hàng câu hỏi thi Mạng máy tính

File này gộp nguyên văn hai ngân hàng đề trong dự án thành một nguồn dữ liệu duy nhất, viết theo một định dạng cố định để code web có thể đọc tự động.

- **Bộ A** (296 câu): *Ngan hang cau hoi thi_Mang may tinh1.pdf*, chia 8 phần theo chủ đề, đánh số gốc 1.1 → 1.296.
- **Bộ B** (314 câu): *Ngân hàng đề thi môn học Mạng máy tính.pdf* (PTIT, hệ ĐHTX), không chia phần, đánh số gốc 1 → 314. Câu 255–314 là câu **so khớp** (ghép Phần 1 với Phần 2); bảng so khớp vốn là ảnh trong PDF và đã được gõ lại thành bảng chữ.

> **Lưu ý về đáp án:** cả hai file gốc **không có đáp án**. Mọi đáp án trong file này là **gợi ý của Claude** (dựa trên slide môn học và giáo trình Kurose & Ross), không phải đáp án chính thức. 85 câu được đánh dấu `_(chưa chắc chắn)_` và `"do_tin_cay":"thap"` vì đề mơ hồ, có nhiều lựa chọn cùng đúng, hoặc kiến thức nằm ngoài giáo trình (X.25, ISDN, FDDI, NGN…). 17 câu dạng "Những khẳng định nào…" có nhiều đáp án đúng.

## Quy ước định dạng (dùng để parse)

Mỗi câu hỏi là một khối bắt đầu bằng heading cấp 3 (dòng bắt đầu bằng `### `) và kết thúc ngay trước heading tiếp theo. Mẫu dưới đây được thụt lề 4 dấu cách để parser không nhận nhầm; trong dữ liệu thật, mọi dòng bắt đầu từ cột 0.

~~~~
    ### <ID>
    <!-- {"id":"<ID>","bo":"A|B","so_goc":"<số gốc>","phan":<số phần|null>,"loai":"mot-dap-an|nhieu-dap-an|so-khop","dap_an":"C" hoặc ["A","B"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"cao|thap"} -->
    <đề bài: một hoặc nhiều đoạn; có thể kèm khối ``` cho kết quả lệnh/bảng>
    [chỉ câu so-khop: bảng "| Phần 1 | Nội dung |" và bảng "| Phần 2 | Nội dung |"]
    - A. <lựa chọn>
    - B. <lựa chọn>
    ...
    **Đáp án:** <chữ cái, nhiều đáp án cách nhau bởi ", "> [_(chưa chắc chắn)_]
~~~~

- `ID` có dạng `A-001` … `A-296` và `B-001` … `B-314`; luôn duy nhất.
- Dòng chú thích HTML chứa JSON metadata trên **một dòng**: regex `^<!-- (\{.*\}) -->$`.
- Lựa chọn: regex `^- ([A-E])\. (.*)$`. Đa số câu có 4 lựa chọn A–D; câu B-060 và B-102 có 5 lựa chọn (A–E).
- Đáp án: regex `^\*\*Đáp án:\*\* ([A-E](?:, [A-E])*)`. Nên đọc đáp án từ trường `dap_an` trong JSON metadata (chuỗi nếu một đáp án, mảng nếu nhiều đáp án) và `do_tin_cay` (`cao` hoặc `thap`) để web có thể hiện cảnh báo cho câu chưa chắc.
- Heading cấp 1 (`# Bộ …`) và cấp 2 (`## Phần …`) chỉ để nhóm; metadata JSON đã có đủ thông tin bộ và phần.
- Ký tự `<` trong văn bản thường được viết là `\<` (escape Markdown); khi hiển thị dạng text thuần thì bỏ dấu `\`.

# Bộ A: Ngân hàng câu hỏi thi Mạng máy tính (296 câu)

## Phần 1. Các khái niệm cơ bản

### A-001
<!-- {"id":"A-001","bo":"A","so_goc":"1.1","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các mạng máy tính được thiết kế và cài đặt theo quan điểm:

- A. Có cấu trúc đa tầng
- B. Nhiều tầng
- C. Theo lớp
- D. Tập hợp

**Đáp án:** A

### A-002
<!-- {"id":"A-002","bo":"A","so_goc":"1.2","phan":1,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khi sử dụng mạng máy tính ta sẽ thu được các lợi ích:

- A. Chia sẻ tài nguyên (ổ cứng, cơ sở dữ liệu, máy in, các phần mềm tiện ích...)
- B. Quản lý tập trung
- C. Tận dụng năng lực xử lý của các máy tính rỗi kết hợp lại để thực hiện các công việc lớn
- D. Tất cả đều đúng

**Đáp án:** D

### A-003
<!-- {"id":"A-003","bo":"A","so_goc":"1.3","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Đơn vị cơ bản đo tốc độ truyền dữ liệu là:

- A. Bit
- B. Byte
- C. Bps (bit per second)
- D. Hz

**Đáp án:** C

### A-004
<!-- {"id":"A-004","bo":"A","so_goc":"1.4","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Quá trình dữ liệu di chuyển từ hệ thống máy tính này sang hệ thống máy tính khác phải trải qua giai đoạn nào:

- A. Phân tích dữ liệu
- B. Nén dữ liệu
- C. Đóng gói
- D. Lọc dữ liệu

**Đáp án:** C

### A-005
<!-- {"id":"A-005","bo":"A","so_goc":"1.5","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kết nối mạng sử dụng các giao thức khác nhau bằng các:

- A. Bộ chuyển tiếp
- B. Cổng giao tiếp
- C. SONET
- D. Bộ định tuyến

**Đáp án:** B

### A-006
<!-- {"id":"A-006","bo":"A","so_goc":"1.6","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Nhược điểm của mạng dạng hình sao (Star) là:

- A. Khó cài đặt và bảo trì
- B. Khó khắc phục khi lỗi cáp xảy ra, và ảnh hưởng tới các nút mạng khác
- C. Cần quá nhiều cáp để kết nối tới nút mạng trung tâm
- D. Không có khả năng thay đổi khi đã lắp đặt

**Đáp án:** C

### A-007
<!-- {"id":"A-007","bo":"A","so_goc":"1.7","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Đặc điểm của mạng dạng Bus:

- A. Tất cả các nút mạng kết nối vào nút mạng trung tâm (ví dụ như Hub)
- B. Tất cả các nút kết nối trên cùng một đường truyền vật lý
- C. Tất cả các nút mạng đều kết nối trực tiếp với nhau
- D. Mỗi nút mạng kết nối với 2 nút mạng còn lại

**Đáp án:** B

### A-008
<!-- {"id":"A-008","bo":"A","so_goc":"1.8","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong kỹ thuật chuyển mạch kênh, trước khi trao đổi thông tin, hệ thống sẽ thiết lập kết nối giữa 2 thực thể bằng một:

- A. Đường truyền vật lý
- B. Kết nối ảo
- C. Đường ảo
- D. Đường truyền logic

**Đáp án:** A

### A-009
<!-- {"id":"A-009","bo":"A","so_goc":"1.9","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kết nối liên mạng các mạng LAN, WAN, MAN độc lập với nhau bằng các thiết bị có chức năng:

- A. Kiểm soát lỗi, kiểm soát luồng
- B. Định tuyến
- C. Điều khiển liên kết
- D. Điều khiển lưu lượng và đồng bộ hoá

**Đáp án:** B

### A-010
<!-- {"id":"A-010","bo":"A","so_goc":"1.10","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Cáp UTP Cat5e sử dụng đầu nối:

- A. RJ - 58
- B. BNC
- C. RJ - 45
- D. ST

**Đáp án:** C

### A-011
<!-- {"id":"A-011","bo":"A","so_goc":"1.11","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Cáp UTP Cat 5 có bao nhiêu đôi cáp:

- A. 2
- B. 4
- C. 6
- D. 8

**Đáp án:** B

### A-012
<!-- {"id":"A-012","bo":"A","so_goc":"1.12","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Đặc điểm quan trọng của kiến trúc mạng client/server (khách/chủ):

- A. Client/server là kiến trúc phân cấp, client đóng vai trò yêu cầu và server đáp ứng lại các yêu cầu đó.
- B. Server là host luôn hoạt động, thường có IP cố định, có nhóm các server để chia sẻ công việc. Client có kết nối không liên tục, địa chỉ IP có thể thay đổi, truyền thông với server và thường không truyền thông trực tiếp với client khác.
- C. Câu A và B đều đúng
- D. Câu A và B đều sai

**Đáp án:** C

### A-013
<!-- {"id":"A-013","bo":"A","so_goc":"1.13","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về mạng có cấu trúc điểm- điểm:

- A. Mạng quảng bá
- B. Nối từng cặp node lại với nhau theo một hình học xác định
- C. Mạng lưu và chuyển tiếp (Store - and - Forward)
- D. Các node trung gian: tiếp nhận, lưu trữ tạm thời và gửi tiếp thông tin

**Đáp án:** B _(chưa chắc chắn)_

### A-014
<!-- {"id":"A-014","bo":"A","so_goc":"1.14","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về nhược điểm của mạng có cấu trúc điểm- điểm:

- A. Khả năng đụng độ thông tin (collision) thấp
- B. Hiệu suất sử dụng đường truyền thấp, chiếm dụng nhiều tài nguyên
- C. Độ trễ lớn, tốn nhiều thời gian để thiết lập đường truyền và xử lý tại các node
- D. Tốc độ trao đổi thông tin thấp

**Đáp án:** B _(chưa chắc chắn)_

### A-015
<!-- {"id":"A-015","bo":"A","so_goc":"1.15","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về đặc trưng của mạng quảng bá:

- A. Tất cả các node cùng truy nhập chung trên một đường truyền vật lý
- B. Nối từng cặp node lại với nhau theo một hình học xác định
- C. Các node trung gian: tiếp nhận, lưu trữ tạm thời và gửi tiếp thông tin
- D. Khả năng đụng độ thông tin (collision) thấp

**Đáp án:** A

### A-016
<!-- {"id":"A-016","bo":"A","so_goc":"1.16","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về mạng chuyển mạch kênh:

- A. Thiết lập liên kết vật lý, truyền dữ liệu và giải phóng liên kết giữa 2 thực thể
- B. Thiết lập liên kết logic, truyền dữ liệu và giải phóng liên kết giữa 2 thực thể
- C. Truyền dữ liệu giữa 2 thực thể
- D. Thiết lập liên kết và giải phóng liên kết giữa 2 thực thể

**Đáp án:** A

### A-017
<!-- {"id":"A-017","bo":"A","so_goc":"1.17","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về mạng chuyển mạch gói:

- A. Gói tin lưu chuyển trên các kết nối logic
- B. Gói tin lưu chuyển trên các kết nối vật lý
- C. Gói tin lưu chuyển độc lập hướng đích
- D. Gói tin lưu chuyển trên các kết nối logic hướng đích và trên một đường có thể có nhiều gói tin cùng lưu chuyển

**Đáp án:** C _(chưa chắc chắn)_

### A-018
<!-- {"id":"A-018","bo":"A","so_goc":"1.18","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về quá trình phân mảnh gói tin:

- A. Làm giảm thời gian xử lý
- B. Làm tăng tính linh hoạt của mạng
- C. Ảnh hưởng đến tốc độ trao đổi dữ liệu trong mạng
- D. Tăng tốc độ trao đổi thông tin trong mạng

**Đáp án:** C

### A-019
<!-- {"id":"A-019","bo":"A","so_goc":"1.19","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về truyền dữ liệu theo phương thức hướng liên kết:

- A. Có độ tin cậy cao, đảm bảo chất lượng dịch vụ và có xác nhận
- B. Không cần độ tin cậy cao, chất lượng dịch vụ thấp
- C. Có xác nhận, không kiểm soát lỗi, kiểm soát luồng
- D. Độ tin cậy cao, không xác nhận

**Đáp án:** A

### A-020
<!-- {"id":"A-020","bo":"A","so_goc":"1.20","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng nói về cấu trúc vật lý của mạng:

- A. Giao thức mạng (Protocol)
- B. Hình trạng mạng (Topology )
- C. Phương tiện truyền
- D. Các dịch vụ mạng

**Đáp án:** B

### A-021
<!-- {"id":"A-021","bo":"A","so_goc":"1.21","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mạng Internet là:

- A. Mạng của các máy tính toàn cầu kết nối lại với nhau theo giao thức TCP/IP
- B. Mạng diện rộng
- C. Mạng máy tính toàn cầu
- D. Mạng của các mạng con kết nối lại với nhau

**Đáp án:** A

### A-022
<!-- {"id":"A-022","bo":"A","so_goc":"1.22","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong mạng hình BUS, tất cả các trạm truy nhập ngẫu nhiên vào:

- A. Đường truyền chung
- B. Máy chủ mạng
- C. Bộ nhớ đệm
- D. Các thiết bị kết nối mạng

**Đáp án:** A

### A-023
<!-- {"id":"A-023","bo":"A","so_goc":"1.23","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mạng LAN hình sao (STAR) khi có sự cố:

- A. Sẽ ngừng hoạt động toàn bộ hệ thống
- B. Không ảnh hưởng tới hoạt động toàn bộ hệ thống
- C. Chỉ ảnh hướng đến trạm có sự cố
- D. Chỉ ảnh hướng đến một phần của hệ thống

**Đáp án:** C

### A-024
<!-- {"id":"A-024","bo":"A","so_goc":"1.24","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Với kiểu kết nối mạng theo dạng hình sao (Star), khi một trạm trong mạng ngưng hoạt động thì các trạm còn lại:

- A. Hoạt động bình thường
- B. Đều ngưng hoạt động
- C. Hoạt động không ổn định
- D. Các câu trên đều sai

**Đáp án:** A

### A-025
<!-- {"id":"A-025","bo":"A","so_goc":"1.25","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hình trạng mạng nào cho phép tất cả các cặp thiết bị đều có 1 đường nối vật lý trực tiếp:

- A. Star (dạng sao)
- B. Bus (dạng đường trục)
- C. Mesh (dạng lưới)
- D. Hierarchical (dạng phân cấp)

**Đáp án:** C

### A-026
<!-- {"id":"A-026","bo":"A","so_goc":"1.26","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Về nguyên tắc cơ bản, dùng cáp UTP Cat5e nào sau đây để kết nối trực tiếp giữa 2 PC với nhau:

- A. Cáp thẳng
- B. Cáp chéo
- C. Cáp cuộn
- D. Cả 3 loại trên

**Đáp án:** B

### A-027
<!-- {"id":"A-027","bo":"A","so_goc":"1.27","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kết quả nào sau đây không đúng:

- A. 163 chuyển sang nhị phân sẽ có giá trị là: 10100011
- B. 111 chuyển sang nhị phân sẽ có giá trị là : 01110011
- C. 125 chuyển sang nhị phân sẽ có giá trị là : 01111101
- D. 178 chuyển sang nhị phân sẽ có giá trị là : 10110010

**Đáp án:** B

### A-028
<!-- {"id":"A-028","bo":"A","so_goc":"1.28","phan":1,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kiểu mạng nào được hạn chế ở cấp tòa cao ốc hay một công sở:

- A. GAN
- B. WAN
- C. MAN
- D. LAN

**Đáp án:** D

### A-029
<!-- {"id":"A-029","bo":"A","so_goc":"1.29","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chiều dài tối đa của một đoạn trong kiến trúc 100Base-TX:

- A. 3 km
- B. 100 mét
- C. 550 mét
- D. 25 mét

**Đáp án:** B

### A-030
<!-- {"id":"A-030","bo":"A","so_goc":"1.30","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Xét về tỷ lệ lỗi trên đường truyền dữ liệu thì loại mạng nào cao nhất:

- A. MAN
- B. WAN
- C. Internet
- D. LAN

**Đáp án:** B _(chưa chắc chắn)_

### A-031
<!-- {"id":"A-031","bo":"A","so_goc":"1.31","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Độ dài tối đa cho phép khi sử dụng dây cáp mạng UTP là bao nhiêu mét:

- A. 100
- B. 200
- C. 350
- D. 400

**Đáp án:** A

### A-032
<!-- {"id":"A-032","bo":"A","so_goc":"1.32","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Quá trình dữ liệu di chuyển từ hệ thống máy tính này sang hệ thống máy tính khác phải trải qua giai đoạn nào:

- A. Phân tích dữ liệu
- B. Lọc dữ liệu
- C. Đóng gói dữ liệu
- D. Kiểm thử dữ liệu

**Đáp án:** C

### A-033
<!-- {"id":"A-033","bo":"A","so_goc":"1.33","phan":1,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khi nối mạng giữa 2 máy tính, thường sử dụng loại cáp nào để nối trực tiếp giữa chúng:

- A. Cáp quang
- B. Cáp UTP thẳng
- C. Cáp STP
- D. Cáp UTP chéo

**Đáp án:** D

### A-034
<!-- {"id":"A-034","bo":"A","so_goc":"1.34","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các quy tắc điều quản việc truyền thông máy tính được gọi là:

- A. Các giao thức
- B. Các dịch vụ
- C. Các hệ điều hành mạng
- D. Các thiết bị mang tải

**Đáp án:** A

### A-035
<!-- {"id":"A-035","bo":"A","so_goc":"1.35","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hai kiểu máy tính khác nhau có thể truyền thông nếu:

- A. Chúng cài đặt cùng hệ điều hành mạng
- B. Chúng tuân thủ theo mô hình OSI
- C. Chúng cùng dùng giao thức TCP/IP
- D. Chúng có phần cứng giống nhau

**Đáp án:** C _(chưa chắc chắn)_

### A-036
<!-- {"id":"A-036","bo":"A","so_goc":"1.36","phan":1,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Để kết nối hai máy tính với nhau ta có thể sử dụng:

- A. Hub
- B. Switch
- C. Nối cáp trực tiếp
- D. Tất cả đều đúng

**Đáp án:** D

### A-037
<!-- {"id":"A-037","bo":"A","so_goc":"1.37","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Biễu diễn số 125 từ cơ số decimal sang cơ số binary:

- A. 01111101
- B. 01101111
- C. 01011111
- D. 1111101

**Đáp án:** A

### A-038
<!-- {"id":"A-038","bo":"A","so_goc":"1.38","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Số nhị phân nào dưới đây có giá trị là 164:

- A. 10100100
- B. 10010010
- C. 11000100
- D. 10101010

**Đáp án:** A

### A-039
<!-- {"id":"A-039","bo":"A","so_goc":"1.39","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thiết bị nào hoạt động ở tầng Vật lý:

- A. Switch
- B. Card mạng
- C. Hub và repeater
- D. Router

**Đáp án:** C

### A-040
<!-- {"id":"A-040","bo":"A","so_goc":"1.40","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Môi trường truyền tin thông thuờng trong mạng máy tính là:

- A. Các loại cáp như: UTP, STP, cáp điện thoại, cáp quang,...
- B. Sóng hồng ngoại
- C. Tất cả môi trườngng nêu trên
- D. Không cái gì đúng

**Đáp án:** C

### A-041
<!-- {"id":"A-041","bo":"A","so_goc":"1.41","phan":1,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các thành phần tạo nên mạng là:

- A. Máy tính, hub, switch
- B. Network adapter, cable
- C. Protocol
- D. Tất cả đều đúng

**Đáp án:** D

### A-042
<!-- {"id":"A-042","bo":"A","so_goc":"1.42","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về đặc tính để phân biệt một tế bào (cell) và một gói tin:

- A. Các tế bào nhỏ hơn một gói tin
- B. Các tế bào không có địa chỉ vật lý
- C. Các tế bào có độ dài cố định
- D. Các gói tin có độ dài cố định

**Đáp án:** C

### A-043
<!-- {"id":"A-043","bo":"A","so_goc":"1.43","phan":1,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Protocol là:

- A. Các qui tắc để cho phép các máy tính có thể giao tiếp được với nhau
- B. Một trong những thành phần không thể thiếu trong hệ thống mạng
- C. A và B sai
- D. A và B đúng

**Đáp án:** D

### A-044
<!-- {"id":"A-044","bo":"A","so_goc":"1.44","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thiết bị nào sau đây được sử dụng tại trung tâm của mạng hình sao:

- A. Switch, Brigde
- B. Netcard
- C. Port
- D. Repeater

**Đáp án:** A

### A-045
<!-- {"id":"A-045","bo":"A","so_goc":"1.45","phan":1,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kiến trúc một mạng LAN có thể là:

- A. RING
- B. BUS
- C. STAR
- D. Có thể sử dụng riêng hoặc phối hợp cả A, B và C

**Đáp án:** D

### A-046
<!-- {"id":"A-046","bo":"A","so_goc":"1.46","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giá trị của 11101101 (giá trị các bit nhị phân) trong cơ số 16 là:

- A. CB
- B. ED
- C. CF
- D. EC

**Đáp án:** B

### A-047
<!-- {"id":"A-047","bo":"A","so_goc":"1.47","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mô tả nào sau đây dành cho mạng hình sao (star):

- A. Truyền dữ liệu qua cáp đồng trục
- B. Mỗi nút mạng đều kết nối trực tiếp với tất cả các nút khác
- C. Có một nút trung tâm và các nút mạng khác kết nối đến
- D. Các nút mạng sử dụng chung một đường cáp

**Đáp án:** C

### A-048
<!-- {"id":"A-048","bo":"A","so_goc":"1.48","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Loại cáp nào được sử dụng phổ biến nhất hiện nay:

- A. Cáp đồng trục
- B. Cáp STP
- C. Cáp UTP (CAT 5)
- D. Cáp quang

**Đáp án:** C

### A-049
<!-- {"id":"A-049","bo":"A","so_goc":"1.49","phan":1,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức mạng nào dưới đây được sử dụng trong mạng cục bộ LAN:

- A. TCP/IP
- B. NetBIOS
- C. IPX
- D. Tất cả các câu trên

**Đáp án:** D

### A-050
<!-- {"id":"A-050","bo":"A","so_goc":"1.50","phan":1,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về giao thức sử dụng trên cáp sợi quang:

- A. Frame Relay
- B. FDDI
- C. SONET
- D. Cả B và C đều đúng

**Đáp án:** D

### A-051
<!-- {"id":"A-051","bo":"A","so_goc":"1.51","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các chuẩn Internet là:

- A. TCP và UDP
- B. ACK và NAK
- C. RFC và IETF
- D. FDM và TDM

**Đáp án:** C

### A-052
<!-- {"id":"A-052","bo":"A","so_goc":"1.52","phan":1,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giải thông (bandwidth) là:

- A. Tốc độ truyền dữ liệu trên đường truyền
- B. Độ đo phạm vi tần số mà đường truyền có thể đáp ứng được
- C. Độ đo sự yếu đi của tín hiệu trên đường truyền
- D. Độ đo sự ảnh hưởng của tiếng ồn điện từ bên ngoài đến tín hiệu đường truyền

**Đáp án:** B

### A-053
<!-- {"id":"A-053","bo":"A","so_goc":"1.53","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thông lượng (throughput) là:

- A. Tốc độ truyền dữ liệu trên đường truyền
- B. Độ đo phạm vi tần số mà đường truyền có thể đáp ứng được
- C. Độ đo sự yếu đi của tín hiệu trên đường truyền
- D. Độ đo sự ảnh hưởng của tiếng ồn điện từ bên ngoài đến tín hiệu đường truyền

**Đáp án:** A

### A-054
<!-- {"id":"A-054","bo":"A","so_goc":"1.54","phan":1,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Độ suy hao là:

- A. Tốc độ truyền dữ liệu trên đường truyền
- B. Độ đo phạm vi tần số mà đường truyền có thể đáp ứng được
- C. Độ đo sự yếu đi của tín hiệu trên đường truyền
- D. Độ đo sự ảnh hưởng của tiếng ồn điện từ bên ngoài đến tín hiệu đường truyền

**Đáp án:** C

### A-055
<!-- {"id":"A-055","bo":"A","so_goc":"1.55","phan":1,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Độ nhiễu điện từ là:

- A. Tốc độ truyền dữ liệu trên đường truyền
- B. Độ đo phạm vi tần số mà đường truyền có thể đáp ứng được
- C. Độ đo sự yếu đi của tín hiệu trên đường truyền
- D. Độ đo sự ảnh hưởng của tiếng ồn điện từ bên ngoài đến tín hiệu đường truyền

**Đáp án:** D

### A-056
<!-- {"id":"A-056","bo":"A","so_goc":"1.56","phan":1,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Truyền dẫn theo dải cơ sở (baseband):

- A. Toàn bộ khả năng đường truyền được dành cho một kênh thông duy nhất
- B. Hai kênh truyền thông cùng phân chia giải thông của đường truyền
- C. Ba kênh truyền thông cùng phân chia giải thông của đường truyền
- D. Nhiều kênh truyền thông cùng phân chia giải thông của đường truyền

**Đáp án:** A

### A-057
<!-- {"id":"A-057","bo":"A","so_goc":"1.57","phan":1,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Truyền dẫn theo dải rộng (broadband):

- A. Toàn bộ khả năng đường truyền được dành cho một kênh thông duy nhất
- B. Hai kênh truyền thông cùng phân chia giải thông của đường truyền
- C. Ba kênh truyền thông cùng phân chia giải thông của đường truyền
- D. Nhiều kênh truyền thông cùng phân chia giải thông của đường truyền

**Đáp án:** D

## Phần 2. Mô hình OSI và mô hình TCP/IP

### A-058
<!-- {"id":"A-058","bo":"A","so_goc":"1.58","phan":2,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thứ tự của các tầng trong mô hình tham chiếu OSI:

- A. Physical, Data Link, Network, Transport, System, Presentation, Application
- B. Physical, Data Link, Network, Transport, Session, Presentation, Application
- C. Physical, Data Link, Network, Transform, Session, Presentation, Application
- D. Presentation, Data Link, Network, Transport, Session, Physical, Application

**Đáp án:** B

### A-059
<!-- {"id":"A-059","bo":"A","so_goc":"1.59","phan":2,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thứ tự các tầng từ cao đến thấp trong mô hình TCP/IP:

- A. Application, Internet, Transport, Network Access
- B. Application, Network Access, Transport, Internet
- C. Application, Transport, Internet, Network Access
- D. Transport, Internet, Application, Network Access

**Đáp án:** C

### A-060
<!-- {"id":"A-060","bo":"A","so_goc":"1.60","phan":2,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thứ tự đúng của các đơn vị dữ liệu trong mô hình TCP/IP:

- A. Data, Frame, Segment, Packet, Bit
- B. Data, Segment, Frame, Packet, Bit
- C. Data, Packet, Frame, Segment, Bit
- D. Data, Segment, Packet, Frame, Bit

**Đáp án:** D

### A-061
<!-- {"id":"A-061","bo":"A","so_goc":"1.61","phan":2,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thứ tự các tầng của mô hình OSI theo thứ tự từ trên xuống là:

- A. Ứng dụng, Trình diễn, Phiên, Giao vận, Liên kết, Mạng, Vật lý
- B. Ứng dụng, Trình diễn, Phiên, Mạng, Giao vận, Liên kết, Vật lý
- C. Ứng dụng, Trình diễn, Phiên, Giao vận, Mạng, Liên kết, Vật lý
- D. Ứng dụng, Trình diễn, Giao vận, Phiên, Liên kết, Mạng, Vật lý

**Đáp án:** C

### A-062
<!-- {"id":"A-062","bo":"A","so_goc":"1.62","phan":2,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng của tầng trình diễn là chuyển đổi:

- A. Ngôn ngữ người sử dụng về ngôn ngữ chung của mạng
- B. Cấu trúc thông tin về cấu trúc khung
- C. Khuôn dạng của gói tin
- D. Các phiên truyền thông giữa các thực thể

**Đáp án:** A

### A-063
<!-- {"id":"A-063","bo":"A","so_goc":"1.63","phan":2,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng của tầng giao vận là:

- A. Vận chuyển thông tin giữa các máy chủ (End to End)
- B. Kiểm soát lỗi và luồng dữ liệu
- C. Đóng gói và vận chuyển thông tin
- D. Phân mảnh và đóng gói dữ liệu

**Đáp án:** A

### A-064
<!-- {"id":"A-064","bo":"A","so_goc":"1.64","phan":2,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng của tầng mạng là:

- A. Thực hiện chọn đường
- B. Thực hiện chuyển mạch
- C. Kiểm soát lỗi và luồng dữ liệu
- D. Đóng gói dữ liệu

**Đáp án:** A

### A-065
<!-- {"id":"A-065","bo":"A","so_goc":"1.65","phan":2,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng của tầng liên kết dữ liệu là:

- A. Tạo khung thông tin (Frame)
- B. Đóng gói dữ liệu
- C. Chọn đường
- D. Vận chuyển thông tin giữa các máy chủ (End to End)

**Đáp án:** A

### A-066
<!-- {"id":"A-066","bo":"A","so_goc":"1.66","phan":2,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng của tầng vật lý là:

- A. Đảm bảo các yêu cầu truyền/nhận các chuỗi bit qua các phương tiện vật lý
- B. Kiểm soát lỗi và luồng dữ liệu
- C. Tạo khung thông tin
- D. Phân mảnh và đóng gói dữ liệu

**Đáp án:** A

### A-067
<!-- {"id":"A-067","bo":"A","so_goc":"1.67","phan":2,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khi kết nối máy tính từ nhà vào ISP thông qua đường dây điện thoại, tín hiệu trên đường điện thoại sẽ thuộc về tầng:

- A. Giao vận
- B. Mạng
- C. Liên kết dữ liệu
- D. Vật lý

**Đáp án:** D

### A-068
<!-- {"id":"A-068","bo":"A","so_goc":"1.68","phan":2,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Theo mô hình OSI, định dạng ảnh JPG nằm ở tầng:

- A. Ứng dụng
- B. Phiên
- C. Trình diễn
- D. Mạng

**Đáp án:** C

### A-069
<!-- {"id":"A-069","bo":"A","so_goc":"1.69","phan":2,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mô hình OSI chia hoạt động truyền thông thành mấy tầng:

- A. 7 tầng
- B. 5 tầng.
- C. 4 tầng
- D. 3 tầng.

**Đáp án:** A

### A-070
<!-- {"id":"A-070","bo":"A","so_goc":"1.70","phan":2,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các tầng của mô hình OSI theo thứ tự từ dưới lên là:

- A. Vật lý, TCP, IP, Mạng, Giao vận, Phiên, Trình diễn và Ứng dụng
- B. Vật lý, Liên kết dữ liệu, Giao vận, Mạng, Phiên, Trình diễn và Ứng dụng.
- C. Vật lý, Liên kết dữ liệu, Mạng, Giao vận, Phiên, Trình diễn và Ứng dụng.
- D. Vật lý, Liên kết dữ liệu, Mạng, TCP, IP, Phiên và Ứng dụng.

**Đáp án:** C

### A-071
<!-- {"id":"A-071","bo":"A","so_goc":"1.71","phan":2,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng nào xác định giao diện giữa người sử dụng và môi trường OSI:

- A. Tầng ứng dụng
- B. Tầng trình diễn
- C. Tầng phiên
- D. Tầng vận chuyển

**Đáp án:** A

### A-072
<!-- {"id":"A-072","bo":"A","so_goc":"1.72","phan":2,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng nào dưới đây thiết lập, duy trì, huỷ bỏ "các giao dịch" giữa các thực thể đầu cuối:

- A. Tầng mạng
- B. Tầng liên kết dữ liệu
- C. Tầng phiên
- D. Tầng vật lý

**Đáp án:** C

### A-073
<!-- {"id":"A-073","bo":"A","so_goc":"1.73","phan":2,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng nào thực hiện việc chuyển giao các thông điệp giữa các tiến trình trên các thiết bị:

- A. Tầng mạng
- B. Tầng giao vận
- C. Tầng liên kết dữ liệu
- D. Tầng phiên

**Đáp án:** B

### A-074
<!-- {"id":"A-074","bo":"A","so_goc":"1.74","phan":2,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Điều khiển các cuộc liên lạc là chức năng của tầng nào:

- A. Vật lý
- B. Tầng mạng
- C. Tầng phiên
- D. Tầng trình diễn

**Đáp án:** C

### A-075
<!-- {"id":"A-075","bo":"A","so_goc":"1.75","phan":2,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong mô hình OSI, tầng nào thực hiện việc chọn đường và chuyển tiếp thông tin:

- A. Network
- B. Transport
- C. Session
- D. Data link

**Đáp án:** A

### A-076
<!-- {"id":"A-076","bo":"A","so_goc":"1.76","phan":2,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong mô hình OSI, việc mở và đóng các cuộc hội thoại giữa các máy tính là trách nhiệm của:

- A. Tầng phiên
- B. Tầng giao vận
- C. Tầng liên kết dữ liệu
- D. Tầng vật lý

**Đáp án:** A

### A-077
<!-- {"id":"A-077","bo":"A","so_goc":"1.77","phan":2,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong mô hình OSI, đâu là mối quan hệ của một tầng (N) đối với tầng bên trên nó (N+1):

- A. Tầng N cung cấp các dịch vụ cho tầng N+1
- B. Tầng N+1 bổ sung một phần đầu vào thông tin nhận được từ tầng N
- C. Tầng N vận dụng các dịch vụ do tầng N+1 cung cấp
- D. Tầng N không có tác động gì lên tầng N+1

**Đáp án:** A

### A-078
<!-- {"id":"A-078","bo":"A","so_goc":"1.78","phan":2,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong mô hình mạng Internet, chuẩn UNICODE (cho việc mã hoá các ký tự) sẽ nằm ở tầng:

- A. Ứng dụng
- B. Giao vận
- C. Mạng
- D. Liên kết dữ liệu

**Đáp án:** A

### A-079
<!-- {"id":"A-079","bo":"A","so_goc":"1.79","phan":2,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Theo mô hình OSI, định dạng ảnh JPG nằm ở tầng:

- A. Ứng dụng
- B. Phiên
- C. Trình diễn
- D. Mạng

**Đáp án:** C

### A-080
<!-- {"id":"A-080","bo":"A","so_goc":"1.80","phan":2,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Đơn vị dữ liệu ở tầng presentation là:

- A. Byte
- B. Data
- C. Frame
- D. Packet

**Đáp án:** B _(chưa chắc chắn)_

### A-081
<!-- {"id":"A-081","bo":"A","so_goc":"1.81","phan":2,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chọn chức năng của tầng Presentation:

- A. Mã hoá dữ liệu và nén dữ liệu
- B. Cung cấp các dịch vụ mạng người dùng
- C. Đánh địa chỉ
- D. Tất cả đều sai

**Đáp án:** A

### A-082
<!-- {"id":"A-082","bo":"A","so_goc":"1.82","phan":2,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng nào trong mô hình OSI chịu trách nhiệm mã hoá dữ liệu:

- A. Application
- B. Presentation
- C. Session
- D. Transport

**Đáp án:** B

### A-083
<!-- {"id":"A-083","bo":"A","so_goc":"1.83","phan":2,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng nào trong mô hình OSI làm việc với các tín hiệu điện:

- A. Data Link
- B. Network
- C. Physical
- D. Transport

**Đáp án:** C

### A-084
<!-- {"id":"A-084","bo":"A","so_goc":"1.84","phan":2,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mô hình TCP/IP chia hoạt động truyền thông thành mấy tầng:

- A. 7 tầng
- B. 6 tầng.
- C. 4 tầng
- D. 3 tầng.

**Đáp án:** C

### A-085
<!-- {"id":"A-085","bo":"A","so_goc":"1.85","phan":2,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thứ tự các tầng từ thấp đến cao trong mô hình TCP/IP:

- A. Ứng dụng, Mạng, Giao vận, Truy nhập mạng
- B. Mạng, Giao vận, Truy nhập mạng, Ứng dụng
- C. Truy nhập mạng, Mạng, Giao vận, Ứng dụng
- D. Truy nhập mạng, Giao vận, Mạng, Ứng dụng

**Đáp án:** C

### A-086
<!-- {"id":"A-086","bo":"A","so_goc":"1.86","phan":2,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Đơn vị dữ liệu ở tầng Data link là:

- A. Byte
- B. Data
- C. Frame
- D. Packet

**Đáp án:** C

### A-087
<!-- {"id":"A-087","bo":"A","so_goc":"1.87","phan":2,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Đơn vị dữ liệu ở tầng Internet là:

- A. Byte
- B. Data
- C. Frame
- D. Datagram

**Đáp án:** D

### A-088
<!-- {"id":"A-088","bo":"A","so_goc":"1.88","phan":2,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng của tầng ứng dụng là:

- A. Tạo khung thông tin (Frame)
- B. Đóng gói dữ liệu
- C. Cung cấp các phương tiện để người dùng có thể truy nhập được vào môi trường mạng
- D. Vận chuyển thông tin giữa các máy chủ (End to End)

**Đáp án:** C

## Phần 3. Tầng ứng dụng

### A-089
<!-- {"id":"A-089","bo":"A","so_goc":"1.89","phan":3,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
FTP là từ viết tắt của:

- A. File Transfer Protocol
- B. Folder Transfer Protocol
- C. Protocol Transfer Program
- D. Protocol Transfer Folder

**Đáp án:** A

### A-090
<!-- {"id":"A-090","bo":"A","so_goc":"1.90","phan":3,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
HTTP là từ viết tắt của:

- A. HyperText Transmision Protocol
- B. HyperText Transit Protocol
- C. HyperText Transfer Protocol
- D. HyperText Treat Protocol

**Đáp án:** C

### A-091
<!-- {"id":"A-091","bo":"A","so_goc":"1.91","phan":3,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức POP3 sử dụng cổng dịch vụ số:

- A. 53
- B. 23
- C. 25
- D. 110

**Đáp án:** D

### A-092
<!-- {"id":"A-092","bo":"A","so_goc":"1.92","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Dịch vụ DNS có chức năng chính là gì:

- A. Phân giải tên netbios
- B. Phân giải tên miền (IP sang tên và ngược lại)
- C. Phân giải địa chỉ MAC
- D. Tất cả đều sai

**Đáp án:** B

### A-093
<!-- {"id":"A-093","bo":"A","so_goc":"1.93","phan":3,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Nhược điểm nếu xây dựng hệ thống dịch vụ tên miền (DNS) theo mô hình tập trung là:

- A. Nếu điểm tập trung bị hỏng, toàn bộ hệ thống sẽ bị tê liệt
- B. Số lượng yêu cầu phục vụ tại điểm tập trung duy nhất sẽ rất lớn
- C. Chi phí bảo trì hệ thống rất lớn
- D. Tất cả câu trả lời trên

**Đáp án:** D

### A-094
<!-- {"id":"A-094","bo":"A","so_goc":"1.94","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Số hiệu cổng (port) của giao thức truyền mail SMTP là:

- A. 23
- B. 25
- C. 21
- D. 110

**Đáp án:** B

### A-095
<!-- {"id":"A-095","bo":"A","so_goc":"1.95","phan":3,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức truyền thông trong DNS sử dụng cổng dịch vụ số:

- A. 21
- B. 25
- C. 53
- D. 110

**Đáp án:** C

### A-096
<!-- {"id":"A-096","bo":"A","so_goc":"1.96","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong số các cặp giao thức và cổng dịch vụ sau, cặp nào là sai:

- A. SMTP:TCP Port 25
- B. FTP:UDP Port 22
- C. HTTP:TCP Port 80
- D. DNS:UDP Port 53

**Đáp án:** B

### A-097
<!-- {"id":"A-097","bo":"A","so_goc":"1.97","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào sau đây hoạt động trên nền giao thức UDP:

- A. ARP
- B. DNS
- C. Telnet
- D. Tất cả các câu trên đều đúng

**Đáp án:** B

### A-098
<!-- {"id":"A-098","bo":"A","so_goc":"1.98","phan":3,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về ngôn ngữ đánh dấu siêu văn bản HTML:

- A. Là một thủ tục World Wide Web
- B. Phương thức liên kết các file văn bản
- C. Là công cụ soạn thảo trang thông tin Web
- D. Giao diện Web

**Đáp án:** C _(chưa chắc chắn)_

### A-099
<!-- {"id":"A-099","bo":"A","so_goc":"1.99","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về tên gọi loại máy chủ cung cấp dịch vụ thư điện tử:

- A. Web Server
- B. Mail Server
- C. FTP Server
- D. Proxy

**Đáp án:** B

### A-100
<!-- {"id":"A-100","bo":"A","so_goc":"1.100","phan":3,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về đơn vị dữ liệu của tầng Ứng dụng (Application):

- A. Message (Thông điệp)
- B. Segment/ Datagram (Đoạn/Bó dữ liệu)
- C. Packet (Gói dữ liệu)
- D. Frame (Khung dữ liệu)

**Đáp án:** A

### A-101
<!-- {"id":"A-101","bo":"A","so_goc":"1.101","phan":3,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
HTTP (Hypertex Transfer Protocol) là:

- A. Giao thức ứng dụng cho phép các máy tính giao tiếp với nhau qua Web và có khả năng liên kết các trang Web với nhau.
- B. Giao thức tầng vận chuyển cho phép truyền tải các trang Web.
- C. Một thành phần tên miền.
- D. Giao diện Web.

**Đáp án:** A

### A-102
<!-- {"id":"A-102","bo":"A","so_goc":"1.102","phan":3,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các giao thức ứng dụng hoạt động trên:

- A. Tầng trình diễn
- B. Tầng phiên
- C. Tầng ứng dụng
- D. Tầng liên kết dữ liệu

**Đáp án:** C

### A-103
<!-- {"id":"A-103","bo":"A","so_goc":"1.103","phan":3,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
HTTP làm nhiệm vụ gì:

- A. Cung cấp một cơ chế để lấy dữ liệu từ server chuyển đến client
- B. Hiển thị các trang Web từ xa trên màn hình và giúp người dùng tương tác với chúng
- C. Cung cấp giao diện người dùng như các nút bấm, thanh trượt,…
- D. Cung cấp dữ liệu từ server sử dụng giao thức chuyển file (File Transport Protocol)

**Đáp án:** A

### A-104
<!-- {"id":"A-104","bo":"A","so_goc":"1.104","phan":3,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trên Internet, email được gửi từ máy nguồn bằng cách thiết lập một kết nối TCP đến một cổng cụ thể trên máy đích. Cổng đó là:

- A. 80
- B. 110
- C. 25
- D. 404

**Đáp án:** C

### A-105
<!-- {"id":"A-105","bo":"A","so_goc":"1.105","phan":3,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giả sử có một bản ghi của dịch vụ DNS là (cnn.com, r1.infor.cnn.com, CNAME)

- A. cnn.com là tên viết tắt (rút gọn) của r1.infor.cnn.com
- B. r1.infor.cnn.com là tên viết tắt (rút gọn) của cnn.com
- C. Cả A và B đều đúng
- D. Cả A và B đều sai

**Đáp án:** A

### A-106
<!-- {"id":"A-106","bo":"A","so_goc":"1.106","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức được sử dụng để 2 bên truyền file là:

- A. HTTP
- B. FTP
- C. SMTP
- D. SNMP

**Đáp án:** B

### A-107
<!-- {"id":"A-107","bo":"A","so_goc":"1.107","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Giả sử có một bản ghi của dịch vụ DNS là (alpha.com, 123.4.5.7, NS). Chọn câu trả lời đúng:

- A. 123.4.5.7 là địa chỉ IP của máy alpha.com
- B. alpha.com là một tên miền, không phải là một máy
- C. 123.4.5.7 là địa chỉ IP của máy phục vụ thư (mail server) có tên miền là google.com
- D. Tất cả đều sai

**Đáp án:** B _(chưa chắc chắn)_

### A-108
<!-- {"id":"A-108","bo":"A","so_goc":"1.108","phan":3,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giả sử tất cả các máy tính thuê bao Internet của FPT khi truy cập vào website google.com đều bị chuyển hướng sang một trang web khác. Các máy tính thuê bao các ISP khác không gặp tình huống này. Nguyên nhân gây ra lỗi lớn nhất sẽ là:

- A. Các máy tính bị nhiễm virus
- B. Website google bị lỗi
- C. DNS server của FPT bị lỗi
- D. Router ra ngoài của ISP FPT bị lỗi

**Đáp án:** C

### A-109
<!-- {"id":"A-109","bo":"A","so_goc":"1.109","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các Web client thường được gọi là gì:

- A. Netscape Navigator
- B. Browers
- C. Mosaic
- D. HTML interpreter (trình thông dịch HTML)

**Đáp án:** B

### A-110
<!-- {"id":"A-110","bo":"A","so_goc":"1.110","phan":3,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Web server thường sử dụng phần mềm chạy trên:

- A. Cổng 25
- B. Cổng 404
- C. Cổng 125
- D. Cổng 80

**Đáp án:** D

### A-111
<!-- {"id":"A-111","bo":"A","so_goc":"1.111","phan":3,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Để thiết kế một trang Web như chúng ta vẫn thấy trên màn hình (các định dạng font chữ, màu sắc, các hiệu ứng đồ họa, các đường liên kết), người ta đã phát triển một kiểu định dạng đặc biệt. Định dạng trang chuẩn được dùng trong Web là:

- A. HTTP
- B. Mosaic
- C. HTML
- D. Netscape

**Đáp án:** C

### A-112
<!-- {"id":"A-112","bo":"A","so_goc":"1.112","phan":3,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Phát biểu nào sau đây đúng về giao thức HTTP:

- A. Phiên bản giao thức luôn được đặt trong tất cả thông điệp
- B. Tất cả các tiêu đề đều dưới dạng text
- C. Tất cả dữ liệu đều truyền dưới dạng văn bản (text)
- D. A và B

**Đáp án:** D

### A-113
<!-- {"id":"A-113","bo":"A","so_goc":"1.113","phan":3,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong những thông điệp HTTP trả lời dưới đây, thông điệp nào đúng:

- A. 200 "OK"
- B. 201 "Moved Permanently"
- C. 404 "Not Modified"
- D. 20 "Not Implemented"

**Đáp án:** A

### A-114
<!-- {"id":"A-114","bo":"A","so_goc":"1.114","phan":3,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Những thông điệp nào dưới đây được giao thức POP3 hỗ trợ:

- A. Kiểm chứng (Authorization)
- B. Đọc một thư (Retrieving a message)
- C. Xoá một thư
- D. Tất cả đều đúng

**Đáp án:** D

### A-115
<!-- {"id":"A-115","bo":"A","so_goc":"1.115","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào thuộc tầng Application:

- A. IP
- B. HTTP
- C. NFS
- D. TCP

**Đáp án:** B

### A-116
<!-- {"id":"A-116","bo":"A","so_goc":"1.116","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Cho biết ứng dụng nào thuộc loại Client/Server:

- A. WinWord
- B. WWW (World Wide Web)
- C. Excel
- D. Photoshop

**Đáp án:** B

### A-117
<!-- {"id":"A-117","bo":"A","so_goc":"1.117","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mã 404 trong thông điệp trả lời từ Web server cho Web client có ý nghĩa:

- A. Server không hiểu yêu cầu của client
- B. Đối tượng client yêu cầu không có
- C. Không có câu trả lời nào đúng
- D. Yêu cầu của Client không hợp lệ

**Đáp án:** B

### A-118
<!-- {"id":"A-118","bo":"A","so_goc":"1.118","phan":3,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức được sử dụng để truyền thư giữa các máy chủ phục vụ thư (Mail server) là:

- A. HTTP
- B. FTP
- C. SMTP
- D. POP

**Đáp án:** C

### A-119
<!-- {"id":"A-119","bo":"A","so_goc":"1.119","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Ứng dụng nào sử dụng mô hình client/server:

- A. Bit Torrent
- B. Email, Web
- C. Skype
- D. KaZaA

**Đáp án:** B

### A-120
<!-- {"id":"A-120","bo":"A","so_goc":"1.120","phan":3,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Ứng dụng nào sử dụng mô hình P2P:

- A. Telnet
- B. Email
- C. Web
- D. Skype

**Đáp án:** D

### A-121
<!-- {"id":"A-121","bo":"A","so_goc":"1.121","phan":3,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các ứng dụng dùng giao thức TCP:

- A. Web, truyền file, Email
- B. Web, DNS, điện thoại Internet
- C. Hội thảo từ xa, điện thoại Internet, streaming media
- D. Telnet, DNS, Email

**Đáp án:** A

### A-122
<!-- {"id":"A-122","bo":"A","so_goc":"1.122","phan":3,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các ứng dụng dùng giao thức UDP:

- A. Web, truyền file, Email
- B. Web, DNS, điện thoại Internet
- C. Hội thảo từ xa, điện thoại Internet, streaming media
- D. Telnet, DNS, Email

**Đáp án:** C

### A-123
<!-- {"id":"A-123","bo":"A","so_goc":"1.123","phan":3,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Định danh (identifier) của tiến trình bao gồm:

- A. Địa chỉ IP của host
- B. Địa chỉ IP và số hiệu cổng liên kết với tiến trình trên host
- C. Địa chỉ IP nguồn và địa chỉ IP đích
- D. Địa chỉ IP nguồn, số hiệu cổng nguồn, địa chỉ IP đích, số hiệu cổng đích

**Đáp án:** B

### A-124
<!-- {"id":"A-124","bo":"A","so_goc":"1.124","phan":3,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Đâu là một URL:

- A. www.someschool.edu
- B. 192.168.1.1
- C. …/someDept/pic.gif
- D. www.someschool.edu/someDept/pic.gif

**Đáp án:** D

### A-125
<!-- {"id":"A-125","bo":"A","so_goc":"1.125","phan":3,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
RTT (Round Trip Time) là:

- A. Thời gian khởi tạo kết nối TCP
- B. Thời gian để gửi một gói nhỏ đi từ client đến server
- C. Thời gian để gửi một gói nhỏ đi từ client đến server và quay lại
- D. Thời gian truyền file

**Đáp án:** C

### A-126
<!-- {"id":"A-126","bo":"A","so_goc":"1.126","phan":3,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong cơ sở dữ liệu của DNS lưu trữ các resource record (RR) có dạng:

- A. (name, value, type, ttl)
- B. (value, name, ttl, type)
- C. (value, ttl, name, type)
- D. (name, type, ttl, value)

**Đáp án:** A

## Phần 4. Tầng giao vận

### A-127
<!-- {"id":"A-127","bo":"A","so_goc":"1.127","phan":4,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Những giao thức nào sau đây thuộc tầng vận chuyển (Transport Layer) trong mô hình TCP/IP:

- A. UDP
- B. IP
- C. TCP
- D. Cả A và C đều đúng

**Đáp án:** D

### A-128
<!-- {"id":"A-128","bo":"A","so_goc":"1.128","phan":4,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào cung cấp tính năng vận chuyển gói tin có độ tin cậy cao:

- A. UDP
- B. TCP
- C. ARP
- D. IP

**Đáp án:** B

### A-129
<!-- {"id":"A-129","bo":"A","so_goc":"1.129","phan":4,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trường Window trong header của gói TCP liên quan đến:

- A. Kích thước bộ nhớ khả dụng
- B. Hệ điều hành
- C. Kích thước màn hình
- D. Tất cả đều sai

**Đáp án:** A

### A-130
<!-- {"id":"A-130","bo":"A","so_goc":"1.130","phan":4,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Gói tin TCP yêu cầu kết nối sẽ có giá trị của các cờ:

- A. RST=1, SYN=1
- B. ACK=1, SYN=1
- C. ACK=0, SYN=1
- D. FIN=1, SYN=0

**Đáp án:** C

### A-131
<!-- {"id":"A-131","bo":"A","so_goc":"1.131","phan":4,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
TCP và UDP hoạt động ở tầng nào trong mô hình OSI:

- A. Session (Tầng 5)
- B. Transport (Tầng 4)
- C. Network (Tầng 3)
- D. Data Link (Tầng 2)

**Đáp án:** B

### A-132
<!-- {"id":"A-132","bo":"A","so_goc":"1.132","phan":4,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về kỹ thuật sử dụng băng thông hiệu quả:

- A. Điều khiển luồng cửa sổ tĩnh
- B. Điều khiển luồng tốc độ đảm bảo
- C. Điều khiển luồng cửa sổ động
- D. Điều khiển luồng tốc độ động

**Đáp án:** C _(chưa chắc chắn)_

### A-133
<!-- {"id":"A-133","bo":"A","so_goc":"1.133","phan":4,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức TCP hoạt động cùng tầng với những giao thức nào:

- A. ARP, RARP
- B. UDP
- C. TELNET, FTP
- D. IP, ARP

**Đáp án:** B

### A-134
<!-- {"id":"A-134","bo":"A","so_goc":"1.134","phan":4,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các giao thức TCP và UDP hoạt động ở tầng nào:

- A. Application
- B. Network
- C. Transport
- D. Presentation

**Đáp án:** C

### A-135
<!-- {"id":"A-135","bo":"A","so_goc":"1.135","phan":4,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức UDP được sử dụng cho những ứng dụng:

- A. Có yêu cầu liên kết
- B. Đòi hỏi độ tin cậy cao
- C. Yêu cầu độ trễ nhỏ
- D. Không đòi hỏi độ tin cậy cao

**Đáp án:** D

### A-136
<!-- {"id":"A-136","bo":"A","so_goc":"1.136","phan":4,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng giao vận Host to Host hoạt động bởi giao thức:

- A. TCP
- B. IP
- C. ICMP
- D. ARP

**Đáp án:** A

### A-137
<!-- {"id":"A-137","bo":"A","so_goc":"1.137","phan":4,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong gói dữ liệu UDP (UDP segment), vùng dữ liệu thực sự bắt đầu từ byte thứ:

- A. 4
- B. 5
- C. 8
- D. 9

**Đáp án:** D

### A-138
<!-- {"id":"A-138","bo":"A","so_goc":"1.138","phan":4,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Đẳng thức nào sau đây mô tả chính xác nhất giao thức UDP:

- A. UDP = IP
- B. UDP = TCP - (tính tin cậy)
- C. UDP = ICMP + (phân kênh theo địa chỉ cổng)
- D. UDP = TCP – IP

**Đáp án:** B _(chưa chắc chắn)_

### A-139
<!-- {"id":"A-139","bo":"A","so_goc":"1.139","phan":4,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Để phát hiện lỗi trong gói tin, người ta sử dụng kỹ thuật:

- A. Số thứ tự (sequence number)
- B. Số thứ tự ghi nhận (acknowledgement number)
- C. Bộ định thời (timer)
- D. Checksum

**Đáp án:** D

### A-140
<!-- {"id":"A-140","bo":"A","so_goc":"1.140","phan":4,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khi thực thể TCP gửi một gói SYNACK segment với trường Acknowledgement Number = 100, điều này có nghĩa là:

- A. Gói dữ liệu nó gửi đi bắt đầu bằng byte thứ 100 trong dòng dữ liệu
- B. Byte dữ liệu đầu tiên trong dòng dữ liệu sẽ gửi đi có số thứ tự là 100
- C. Nó sẽ gửi từ byte thứ 100
- D. Nó hy vọng nhận được dữ liệu bắt đầu bằng byte có số thứ tự 100

**Đáp án:** D

### A-141
<!-- {"id":"A-141","bo":"A","so_goc":"1.141","phan":4,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức giao vận chạy phía trên IP mà không cần thiết lập kết nối trước khi truyền là:

- A. UDP
- B. TCP
- C. HTTP
- D. FTP

**Đáp án:** A

### A-142
<!-- {"id":"A-142","bo":"A","so_goc":"1.142","phan":4,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức TCP có thể xử lý:

- A. Gói tin bị mất
- B. Các gói tin bị trùng lặp
- C. Các gói tin không theo thứ tự
- D. Tất cả các phương án trên

**Đáp án:** D

### A-143
<!-- {"id":"A-143","bo":"A","so_goc":"1.143","phan":4,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Checksum trong gói dữ liệu UDP có độ dài:

- A. 4 bit
- B. 8 bit
- C. 16 bit
- D. 32 bit

**Đáp án:** C

### A-144
<!-- {"id":"A-144","bo":"A","so_goc":"1.144","phan":4,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Vị trí dữ liệu thực sự trong gói dữ liệu TCP bắt đầu từ byte:

- A. 40
- B. 32
- C. 5
- D. Không xác định

**Đáp án:** D _(chưa chắc chắn)_

### A-145
<!-- {"id":"A-145","bo":"A","so_goc":"1.145","phan":4,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giả sử thực thể TCP A cần gửi 1500 byte cho thực thể giao vận B. Gói thứ nhất chứa 1000 byte dữ liệu, trường Sequence Number của gói này là 100. Trường Sequence Number của gói thứ hai sẽ là:

- A. 1101
- B. 1100
- C. 500
- D. 501

**Đáp án:** B

### A-146
<!-- {"id":"A-146","bo":"A","so_goc":"1.146","phan":4,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Với giao thức TCP, bên nhận sẽ thông báo lại cho bên gửi về số lượng tối đa dữ liệu mà nó có thể nhận được. Giá trị này được xác định tại trường:

- A. Sequence Number
- B. Acknowledgement Number
- C. Rcvr Number
- D. Header length

**Đáp án:** C

### A-147
<!-- {"id":"A-147","bo":"A","so_goc":"1.147","phan":4,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Sau khi thực thể TCP gửi đi gói SYN segment với trường Sequence Number = 100, nó nhận được gói ACKSYN với truờng Sequence Number = 200. Trường Acknowledgment Number của gói ACKSYN này sẽ là:

- A. 100
- B. 101
- C. 200
- D. 201

**Đáp án:** B

### A-148
<!-- {"id":"A-148","bo":"A","so_goc":"1.148","phan":4,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giả sử ứng dụng tạo ra một thông điệp 60 byte. Thông điệp này được đặt trong TCP segment rồi sau đó là IP datagram. Giả sử cả gói TCP lẫn gói IP không có trường dữ liệu đặc biệt (Optional = 0). Trong mỗi IP datagram sẽ chứa bao nhiêu phần trăm dữ liệu thật sự:

- A. 20%
- B. 40%
- C. 60%
- D. 80%

**Đáp án:** C

### A-149
<!-- {"id":"A-149","bo":"A","so_goc":"1.149","phan":4,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
TCP port mặc định được sử dụng cho FTP server có giá trị là bao nhiêu:

- A. 20 và 21
- B. 80 và 8080
- C. 110 và 80
- D. 8080 và 1080

**Đáp án:** A

### A-150
<!-- {"id":"A-150","bo":"A","so_goc":"1.150","phan":4,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong gói dữ liệu UDP (UDP segment), địa chỉ dùng để xác định tiến trình nhận nằm ở:

- A. Byte 1 và 2
- B. Byte 3 và 4
- C. Byte 5 và 6
- D. Không xác định

**Đáp án:** B

### A-151
<!-- {"id":"A-151","bo":"A","so_goc":"1.151","phan":4,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các protocol TCP và UDP hoạt động ở tầng nào trong các tầng sau đây:

- A. Transport
- B. Network
- C. Application
- D. Presentation

**Đáp án:** A

### A-152
<!-- {"id":"A-152","bo":"A","so_goc":"1.152","phan":4,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức TCP làm việc ở tầng nào của mô hình OSI:

- A. Tầng ứng dụng
- B. Tầng giao vận
- C. Tầng mạng
- D. Tầng liên kết dữ liệu

**Đáp án:** B

### A-153
<!-- {"id":"A-153","bo":"A","so_goc":"1.153","phan":4,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào dưới đây không đảm bảo dữ liệu gửi đi có tới máy nhận hoàn chỉnh hay không:

- A. TCP
- B. ASP
- C. UDP
- D. ARP

**Đáp án:** C

### A-154
<!-- {"id":"A-154","bo":"A","so_goc":"1.154","phan":4,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các giao thức của tầng giao vận (Transport):

- A. Kiểm soát việc truyền tin giữa hai tiến trình trên mạng máy tính
- B. Kiểm soát nội dung thông điệp trao đổi giữa hai tiến trình và hành vi của mỗi bên khi nhận được thông điệp
- C. Kiểm soát việc truyền tin giữa hai máy tính trên mạng máy tính
- D. Kiểm soát việc truyền dữ liệu giữa hai máy tính trên cùng một môi trường truyền

**Đáp án:** A

### A-155
<!-- {"id":"A-155","bo":"A","so_goc":"1.155","phan":4,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giả sử trường Length của một gói dữ liệu UDP có giá trị 150. Dữ liệu thực sự sẽ có:

- A. 67 byte
- B. 142 byte
- C. 150 byte
- D. 158 byte

**Đáp án:** B

### A-156
<!-- {"id":"A-156","bo":"A","so_goc":"1.156","phan":4,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Quan sát một người đang truy cập một trang web, thấy anh ta gõ đường dẫn như sau: http://www.tomang.net:3000. Hãy cho biết Server web mà trang web trên sử dụng TCP port như thế nào:

- A. Sử dụng port mặc định
- B. Không sử dụng port mặc định
- C. Sử dụng port chuẩn
- D. Sử dụng port dành riêng cho Web server

**Đáp án:** B

### A-157
<!-- {"id":"A-157","bo":"A","so_goc":"1.157","phan":4,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
UDP socket được xác định bởi:

- A. Địa chỉ IP nguồn, địa chỉ IP đích
- B. Địa chỉ IP nguồn, số port nguồn
- C. Địa chỉ IP đích, số port đích
- D. Địa chỉ IP nguồn, địa chỉ IP đích, số port nguồn, số port đích

**Đáp án:** C

### A-158
<!-- {"id":"A-158","bo":"A","so_goc":"1.158","phan":4,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
TCP socket được xác định bởi:

- A. Địa chỉ IP nguồn, địa chỉ IP đích
- B. Địa chỉ IP nguồn, số port nguồn, địa chỉ IP đích
- C. Địa chỉ IP nguồn, địa chỉ IP đích, số port đích
- D. Địa chỉ IP nguồn, số port nguồn, địa chỉ IP đích, số port đích

**Đáp án:** D

### A-159
<!-- {"id":"A-159","bo":"A","so_goc":"1.159","phan":4,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức truyền tin cậy (rdt-reliable data transfer protocol) cần được sử dụng trên:

- A. Các kênh truyền có độ tin cậy cao
- B. Các kênh truyền không tin cậy
- C. Cả hai trường hợp trên đều đúng
- D. Cả hai trường hợp trên đều sai

**Đáp án:** B

### A-160
<!-- {"id":"A-160","bo":"A","so_goc":"1.160","phan":4,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Độ phức tạp của giao thức truyền tin cậy (rdt-reliable data transfer protocol) phụ thuộc vào:

- A. Kiến trúc mạng
- B. Các thiết bị mạng (router, switch, hub, …)
- C. Các đặc tính của kênh truyền
- D. Khoảng cách giữa các hosts

**Đáp án:** C

## Phần 5. Tầng mạng

### A-161
<!-- {"id":"A-161","bo":"A","so_goc":"1.161","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Byte đầu tiên của một địa chỉ IP có dạng: 11100001. Vậy nó thuộc lớp nào:

- A. Lớp B
- B. Lớp C
- C. Lớp D
- D. Lớp E

**Đáp án:** C

### A-162
<!-- {"id":"A-162","bo":"A","so_goc":"1.162","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong mạng máy tính dùng giao thức TCP/IP và đều dùng Subnet Mask là 255.255.255.0 thì cặp máy tính nào sau đây liên thông:

- A. 192.168.1.3 và 192.168.100.1
- B. 192.168.15.1 và 192.168.15.254
- C. 192.168.100.15 và 192.186.100.16
- D. 172.25.11.1 và 172.26.11.2

**Đáp án:** B

### A-163
<!-- {"id":"A-163","bo":"A","so_goc":"1.163","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Cho địa chỉ 192.64.10.0/28. Hãy cho biết số lượng mạng con và số lượng máy trên mỗi mạng con:

- A. 6 mạng con, mỗi mạng con có 30 máy
- B. 14 mạng con, mỗi mạng con có 14 máy
- C. 16 mạng con, mỗi mạng con có 16 máy
- D. 8 mạng con, mỗi mạng con có 32 máy

**Đáp án:** B _(chưa chắc chắn)_

### A-164
<!-- {"id":"A-164","bo":"A","so_goc":"1.164","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Một mạng lớp B cần chia thành 3 mạng con sử dụng Subnet mask nào sau đây:

- A. 255.255.224.0
- B. 255.0.0.255
- C. 255.255.192.0
- D. 255.255.255.224

**Đáp án:** C

### A-165
<!-- {"id":"A-165","bo":"A","so_goc":"1.165","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Cho kết xuất lệnh route print trên máy X như sau:

```
Network Destination        Netmask          Gateway       Interface  Metric
          0.0.0.0          0.0.0.0       172.16.9.1     172.16.9.12      20
        127.0.0.0        255.0.0.0        127.0.0.1       127.0.0.1       1
       172.16.9.0    255.255.255.0      172.16.9.12     172.16.9.12      20
      172.16.9.12  255.255.255.255        127.0.0.1       127.0.0.1      20
```

Máy X có địa chỉ IP:

- A. 0.0.0.0
- B. 172.16.9.12
- C. 127.0.0.1
- D. 172.16.9.0

**Đáp án:** B

### A-166
<!-- {"id":"A-166","bo":"A","so_goc":"1.166","phan":5,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Các địa chỉ IP cùng mạng con với địa chỉ 131.107.2.56/28:

- A. Từ 131.107.2.48 đến 131.107.2.63
- B. Từ 131.107.2.49 đến 131.107.2.63
- C. Từ 131.107.2.48 đến 131.107.2.62
- D. Từ 131.107.2.55 đến 131.107.2.126

**Đáp án:** A _(chưa chắc chắn)_

### A-167
<!-- {"id":"A-167","bo":"A","so_goc":"1.167","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Địa chỉ IP nào sau đây cùng địa chỉ mạng (Subnet) với địa chỉ IP 192.168.1.10/24:

- A. 192.168.10.1/24
- B. 192.168.1.256/24
- C. 192.168.11.12/24
- D. 192.168.1.33/24

**Đáp án:** D

### A-168
<!-- {"id":"A-168","bo":"A","so_goc":"1.168","phan":5,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Để biết một địa chỉ IP thuộc lớp địa chỉ nào, căn cứ vào:

- A. Giá trị của octet (byte) đầu
- B. Giao thức ARP
- C. Số dấu chấm trong địa chỉ
- D. Địa chỉ của DHCP

**Đáp án:** A

### A-169
<!-- {"id":"A-169","bo":"A","so_goc":"1.169","phan":5,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Một địa chỉ mạng lớp C được chia thành 5 mạng con (subnet). Mặt nạ mạng (subnet mask) cần dùng:

- A. 255.255.255.224
- B. 255.255.255.252
- C. 255.255.255.240
- D. 255.255.255.248

**Đáp án:** A

### A-170
<!-- {"id":"A-170","bo":"A","so_goc":"1.170","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong địa chỉ IPv4, có 5 lớp tất cả: A, B, C, D, E. Lớp C là lớp có dãy địa chỉ:

- A. 224.0.0.0 tới 239.255.255.255
- B. 192.0.0.0 tới 223.255.255.255
- C. 128.0.0.0 tới 191.255.255.255
- D. 240.0.0.0 tới 255.255.255.255

**Đáp án:** B

### A-171
<!-- {"id":"A-171","bo":"A","so_goc":"1.171","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Địa chỉ IP nào sau đây là hợp lệ:

- A. 230.20.30.40
- B. 192.168.1.2
- C. 255.255.255.255
- D. Tất cả các câu trên

**Đáp án:** D _(chưa chắc chắn)_

### A-172
<!-- {"id":"A-172","bo":"A","so_goc":"1.172","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Cho địa chỉ IP: 192.168.5.39/28. Cho biết địa chỉ mạng của địa chỉ IP này:

- A. 192.168.5.39
- B. 192.168.5.32
- C. 192.168.5.0
- D. Tất cả đều sai

**Đáp án:** B

### A-173
<!-- {"id":"A-173","bo":"A","so_goc":"1.173","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
IPv4 có bao nhiêu địa chỉ IP:

- A. 2^12
- B. 2^22
- C. 2^32
- D. 2^42

**Đáp án:** C

### A-174
<!-- {"id":"A-174","bo":"A","so_goc":"1.174","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
IPv4, lớp B có số NetIDs/HostIDs sử dụng tương ứng là:

- A. 2^11 / 2^21 - 2
- B. 2^14 / 2^16 - 2
- C. 2^13 / 2^19 - 2
- D. 2^10 / 2^22 - 2

**Đáp án:** B

### A-175
<!-- {"id":"A-175","bo":"A","so_goc":"1.175","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức OSPF sử dụng thuật toán tìm đường đi nào:

- A. Flooding
- B. Distance vector routing
- C. Link state
- D. Bellman-Ford

**Đáp án:** C

### A-176
<!-- {"id":"A-176","bo":"A","so_goc":"1.176","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức RIP sử dụng thuật toán tìm đường đi nào:

- A. Flooding
- B. Distance vector routing
- C. Link state
- D. Bellman-Ford

**Đáp án:** B

### A-177
<!-- {"id":"A-177","bo":"A","so_goc":"1.177","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thông điệp ICMP được đặt trong gói dữ liệu:

- A. UDP
- B. TCP
- C. IP
- D. Không xác định

**Đáp án:** C

### A-178
<!-- {"id":"A-178","bo":"A","so_goc":"1.178","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Địa chỉ IP nào sau đây là hợp lệ:

- A. 192.168.1.2
- B. 255.255.255.254
- C. 10.20.30.40
- D. A và C đều đúng

**Đáp án:** D

### A-179
<!-- {"id":"A-179","bo":"A","so_goc":"1.179","phan":5,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Địa chỉ lớp nào cho phép mượn 15 bits để chia subnets:

- A. Lớp A
- B. Lớp B
- C. Lớp C
- D. Không câu nào đúng

**Đáp án:** A

### A-180
<!-- {"id":"A-180","bo":"A","so_goc":"1.180","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào sau đây thuộc tầng mạng (Internet Layer) trong mô hình TCP/IP:

- A. FTP
- B. IP
- C. ARP
- D. Cả B và C đều đúng

**Đáp án:** D

### A-181
<!-- {"id":"A-181","bo":"A","so_goc":"1.181","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Việt Nam được trung tâm thông tin Châu Á Thái bình dương APNIC phân địa chỉ IP thuộc lớp nào:

- A. Lớp A
- B. Lớp B
- C. Lớp C
- D. Lớp D

**Đáp án:** C _(chưa chắc chắn)_

### A-182
<!-- {"id":"A-182","bo":"A","so_goc":"1.182","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Địa chỉ IP 203.162.0.11 thuộc địa chỉ lớp nào:

- A. Lớp A
- B. Lớp B
- C. Lớp C
- D. Lớp D

**Đáp án:** C

### A-183
<!-- {"id":"A-183","bo":"A","so_goc":"1.183","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Những thuật ngữ nào dùng để mô tả các đơn vị dữ liệu tại tầng mạng:

- A. Datagram
- B. Khung (Frame)
- C. Gói tin (Packed).
- D. Cả A và C đều đúng

**Đáp án:** D

### A-184
<!-- {"id":"A-184","bo":"A","so_goc":"1.184","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức IP là giao thức:

- A. Hướng liên kết
- B. Không liên kết
- C. Đòi hỏi độ tin cậy cao trong quá trình trao đổi thông tin
- D. Yêu cầu kiểm soát luồng và kiểm soát lỗi

**Đáp án:** B

### A-185
<!-- {"id":"A-185","bo":"A","so_goc":"1.185","phan":5,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Cấu trúc khuôn dạng của địa chỉ IP lớp A là:

- A. Bit 1: 0, bit 2- 8: NetID, 9-32: HostID
- B. Bit 1: 0, bit 2- 16: NetID, 17-32: HostID
- C. Bit 1-2: 10, bit 3- 8: NetID, 9 - 32: HostID
- D. Bit 1-2: 10, bit 3- 16: NetID, 17 - 32: HostID

**Đáp án:** A

### A-186
<!-- {"id":"A-186","bo":"A","so_goc":"1.186","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Cấu trúc khuôn dạng của địa chỉ IP lớp B là:

- A. Bit 1: 0, bit 2- 8: NetID, 9-32: HostID
- B. Bit 1: 0, bit 2- 16: NetID, 17-32: HostID
- C. Bit 1-2: 10, bit 3- 8: NetID, 9 - 32: HostID
- D. Bit 1-2: 10, bit 3- 16: NetID, 17 - 32: HostID

**Đáp án:** D

### A-187
<!-- {"id":"A-187","bo":"A","so_goc":"1.187","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Địa chỉ mạng NetID: 192.168.0.32/27 có dãy địa chỉ máy HostIDs sử dụng tương ứng là:

- A. 192.168.0.33 => 192.168.0.63
- B. 192.168.0.32 => 192.168.0.64
- C. 192.168.0.32 => 192.168.0.62
- D. 192.168.0.33 => 192.168.0.62

**Đáp án:** D

### A-188
<!-- {"id":"A-188","bo":"A","so_goc":"1.188","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong Header của IP Packet có chứa:

- A. Địa chỉ nguồn
- B. Địa chỉ đích
- C. Không chứa địa chỉ nào cả
- D. Cả địa chỉ nguồn và địa chỉ đích

**Đáp án:** D

### A-189
<!-- {"id":"A-189","bo":"A","so_goc":"1.189","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào được router hay máy tính sử dụng để thông báo cho các máy tính khác về tình trạng lỗi:

- A. TCP
- B. UDP
- C. IP
- D. ICMP

**Đáp án:** D

### A-190
<!-- {"id":"A-190","bo":"A","so_goc":"1.190","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Dịch vụ mạng nào sau đây phải dựa trên ICMP:

- A. DNS
- B. Ping
- C. SMTP
- D. X Windows

**Đáp án:** B

### A-191
<!-- {"id":"A-191","bo":"A","so_goc":"1.191","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giải pháp nào sau đây có thể giải quyết tình trạng khan hiếm địa chỉ IP:

- A. IPv6
- B. Network Address Translation
- C. Subnet mask
- D. Tất cả các phương án trên

**Đáp án:** D

### A-192
<!-- {"id":"A-192","bo":"A","so_goc":"1.192","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức RIP được triển khai tại:

- A. Máy tính đầu cuối
- B. Router
- C. Hub
- D. Switch

**Đáp án:** B

### A-193
<!-- {"id":"A-193","bo":"A","so_goc":"1.193","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào trong số các giao thức sau thuộc tầng mạng:

- A. TCP
- B. Telnet
- C. FTP
- D. IP

**Đáp án:** D

### A-194
<!-- {"id":"A-194","bo":"A","so_goc":"1.194","phan":5,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong mạng máy tính dùng giao thức TCP/IP và Subnet Mask là 255.255.255.224 hãy xác định địa chỉ broadcast của mạng nếu biết rằng một máy tính trong mạng có địa chỉ là 192.168.1.1:

- A. 192.168.1.31
- B. 192.168.1.255
- C. 192.168.1.15
- D. 192.168.1.96

**Đáp án:** A

### A-195
<!-- {"id":"A-195","bo":"A","so_goc":"1.195","phan":5,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Router hoạt động tại tầng nào trong mô hình OSI:

- A. Network Layer
- B. Data Link Layer
- C. Transport Layer
- D. Application Layer

**Đáp án:** A

### A-196
<!-- {"id":"A-196","bo":"A","so_goc":"1.196","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Nếu 4 PCs kết nối với nhau thông qua HUB thì cần bao nhiêu địa chỉ IP cho 5 trang thiếi bị mạng này:

- A. 1
- B. 3
- C. 4
- D. 2

**Đáp án:** C

### A-197
<!-- {"id":"A-197","bo":"A","so_goc":"1.197","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các thiết bị mạng nào sau đây có khả năng duy trì và trao đổi thông tin với nhau về hiện trạng kết nối của toàn bộ mạng trong một xí nghiệp hoặc một khuôn viên:

- A. Bridge
- B. Router
- C. Repeater
- D. Connector

**Đáp án:** B

### A-198
<!-- {"id":"A-198","bo":"A","so_goc":"1.198","phan":5,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Router là một thiết bị dùng để:

- A. Định tuyến giữa các mạng
- B. Lọc các gói tin dư thừa
- C. Mở rộng một hệ thống mạng
- D. Cả 3 đều đúng

**Đáp án:** A _(chưa chắc chắn)_

### A-199
<!-- {"id":"A-199","bo":"A","so_goc":"1.199","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thiết bị Router cho phép:

- A. Kéo dài 1 nhánh LAN thông qua việc khuyếch đại tín hiệu truyền đến nó
- B. Kết nối nhiều máy tính lại với nhau
- C. Liên kết nhiều mạng LAN lại với nhau, đồng thời ngăn không cho các packet thuộc loại broadcast đi qua nó và giúp việc định tuyến cho các packet
- D. Định tuyến cho các packet, chia nhỏ các Collision Domain nhưng không chia nhỏ các Broadcast Domain

**Đáp án:** C

### A-200
<!-- {"id":"A-200","bo":"A","so_goc":"1.200","phan":5,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng Network chịu trách nhiệm:

- A. Dựa trên địa chỉ IP đích có trong packet mà quyết định chọn đường thích hợp cho packet
- B. Quyết định đích đến của packet
- C. Phát hiện packet bị mất và cho gửi lại packet mất
- D. Chia nhỏ packet thành các frame

**Đáp án:** A

### A-201
<!-- {"id":"A-201","bo":"A","so_goc":"1.201","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các thiết bị mạng nào sau đây có khả năng định tuyến cho một gói tin (chuyển gói tin sang một mạng kế khác nằm trên đường đến mạng đích) bằng cách dựa vào địa chỉ IP của máy đích có trong gói tin và thông tin hiện thời về tình trạng mạng được thể hiện trong bảng định tuyến có trong thiết bị:

- A. Bridge
- B. Router
- C. Switch
- D. Cả A, B và C

**Đáp án:** B

### A-202
<!-- {"id":"A-202","bo":"A","so_goc":"1.202","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Địa chỉ nào thuộc về lớp A:

- A. 10001100 11001100 11111111 01011010
- B. 11001111 11110000 10101010 01010101
- C. 01111010 10100101 11000011 11100011
- D. 11011010 10101010 01010101 11110011

**Đáp án:** C

### A-203
<!-- {"id":"A-203","bo":"A","so_goc":"1.203","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Nếu lấy một địa chỉ lớp B để chia subnet với netmask là 255.255.240.0 thì có bao nhiêu subnets có thể sử dụng được:

- A. 2
- B. 6
- C. 30
- D. 16

**Đáp án:** D _(chưa chắc chắn)_

### A-204
<!-- {"id":"A-204","bo":"A","so_goc":"1.204","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Địa chỉ nào sau đây thuộc lớp A:

- A. 172.29.14.10
- B. 10.1.1.1
- C. 140.8.8.8
- D. 203.5.6.7

**Đáp án:** B

### A-205
<!-- {"id":"A-205","bo":"A","so_goc":"1.205","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Máy tính đóng vai trò Router có bao nhiêu địa chỉ IP:

- A. 1
- B. 2
- C. 3
- D. 4

**Đáp án:** B

### A-206
<!-- {"id":"A-206","bo":"A","so_goc":"1.206","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng chính của router là:

- A. Kết nối network với network
- B. Chia nhỏ broadcast domain
- C. A và B đều đúng
- D. A và B đều sai

**Đáp án:** C

### A-207
<!-- {"id":"A-207","bo":"A","so_goc":"1.207","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong các địa chỉ sau, chọn địa chỉ không nằm cùng mạng với các địa chỉ còn lại:

- A. 203.29.100.100/255.255.255.240
- B. 203.29.100.110/255.255.255.240
- C. 203.29.103.113/255.255.255.240
- D. 203.29.100.98/255.255.255.240

**Đáp án:** C

### A-208
<!-- {"id":"A-208","bo":"A","so_goc":"1.208","phan":5,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Địa chỉ nào sau đây là địa chỉ broadcast của mạng lớp B:

- A. 149.255.255.255
- B. 149.6.255.255
- C. 149.6.7.255
- D. Tất cả đều đúng

**Đáp án:** B

### A-209
<!-- {"id":"A-209","bo":"A","so_goc":"1.209","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Địa chỉ IP 172.200.25.55/255.255.0.0

- A. Thuộc lớp A
- B. Thuộc lớp C
- C. Là địa chỉ riêng
- D. Là địa chỉ broadcast

**Đáp án:** C _(chưa chắc chắn)_

### A-210
<!-- {"id":"A-210","bo":"A","so_goc":"1.210","phan":5,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thuật toán chạy trên gateway router là:

- A. Inter-routing
- B. Intra-routing
- C. Cả hai đều sai
- D. Cả hai đều đúng

**Đáp án:** D

### A-211
<!-- {"id":"A-211","bo":"A","so_goc":"1.211","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng chính của Router:

- A. Đẩy các gói tin từ kết nối vào đến kết nối ra
- B. Thực hiện các giao thức/giải thuật định tuyến
- C. Cả hai chức năng A và B
- D. Không thực hiện chức năng nào ở trên

**Đáp án:** C

### A-212
<!-- {"id":"A-212","bo":"A","so_goc":"1.212","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kết nối mạng có giá trị MTU là 1500 bytes. Kích thước gói dữ liệu lớn nhất có thể truyền qua kết nối này là:

- A. 1400 bytes
- B. 1480 bytes
- C. 1500 bytes
- D. 1600 bytes

**Đáp án:** C

### A-213
<!-- {"id":"A-213","bo":"A","so_goc":"1.213","phan":5,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Có địa chỉ 200.23.16.0/23, giá trị 23 là:

- A. Số bit trong phần subnet của địa chỉ
- B. Số bit trong phần hostID của địa chỉ
- C. Số bit xác định lớp A, B, C, D, E
- D. Không là giá trị nào trong các trường hợp trên

**Đáp án:** A _(chưa chắc chắn)_

### A-214
<!-- {"id":"A-214","bo":"A","so_goc":"1.214","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
IPv6 có không gian địa chỉ là:

- A. 32 bit
- B. 64 bit
- C. 128 bit
- D. 256 bit

**Đáp án:** C

### A-215
<!-- {"id":"A-215","bo":"A","so_goc":"1.215","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Gói tin IPv6 có bao nhiêu byte trong phần tiêu đề:

- A. 20 byte
- B. 30 byte
- C. 40 byte
- D. 50 byte

**Đáp án:** C

### A-216
<!-- {"id":"A-216","bo":"A","so_goc":"1.216","phan":5,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Đâu là biểu diễn của một địa chỉ IPv6:

- A. 1080:0000:0000:0000:0008:0800:200C:417A
- B. 1080:0000:0000:0008:0800:200C:417A
- C. 1080:0000:0000:0000:0000:0008:0800:200C:417A
- D. 1080::0008:0800:200C::417A

**Đáp án:** A

### A-217
<!-- {"id":"A-217","bo":"A","so_goc":"1.217","phan":5,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Đâu là biểu diễn dạng rút gọn của địa chỉ IPv6: 2001:0F68:0000:0000:0000:0000:1986:69AF

- A. 2001:F68:0:0:0:0:1986:69AF
- B. 2001:F68::1986:69AF
- C. Cả hai biểu diễn trên đều đúng
- D. Cả hai biểu diễn trên đều sai

**Đáp án:** C

## Phần 6. Tầng liên kết dữ liệu và tầng vật lý

### A-218
<!-- {"id":"A-218","bo":"A","so_goc":"1.218","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Frame là dữ liệu ở tầng:

- A. Physical
- B. Network
- C. Data Link
- D. Transport

**Đáp án:** C

### A-219
<!-- {"id":"A-219","bo":"A","so_goc":"1.219","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kiểm soát lỗi và kiểm soát luồng dữ liệu được thực hiện bởi:

- A. Tầng mạng
- B. Tầng liên kết dữ liệu
- C. Tầng vật lý
- D. Tầng phiên

**Đáp án:** B

### A-220
<!-- {"id":"A-220","bo":"A","so_goc":"1.220","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào dùng để chuyển đổi từ địa chỉ IP sang địa chỉ vật lý MAC:

- A. ARP
- B. RARP
- C. ICMP
- D. TCP

**Đáp án:** A

### A-221
<!-- {"id":"A-221","bo":"A","so_goc":"1.221","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tiến trình cho phép host tự động lấy địa chỉ IP cho nó từ server khi kết nối vào mạng:

- A. Host broadcasts thông điệp "DHCP discover" --> DHCP server đáp ứng với "DHCP offer" --> host gửi thông điệp "DHCP request" --> DHCP server gửi "DHCP ack"
- B. Host gửi thông điệp "DHCP request" --> DHCP server gửi "DHCP ack" --> host broadcasts thông điệp "DHCP discover" --> DHCP server đáp ứng với "DHCP offer"
- C. Host broadcasts thông điệp "DHCP discover"--> DHCP server gửi "DHCP ack" --> host gửi thông điệp "DHCP request" --> DHCP server đáp ứng với "DHCP offer"
- D. Host gửi thông điệp "DHCP request" --> DHCP server đáp ứng với "DHCP offer" --> host broadcasts thông điệp "DHCP discover" --> DHCP server gửi "DHCP ack"

**Đáp án:** A

### A-222
<!-- {"id":"A-222","bo":"A","so_goc":"1.222","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
CSMA/CD là phương pháp truy nhập ngẫu nhiên sử dụng cho mạng có cấu trúc hình:

- A. Sao (STAR)
- B. BUS
- C. Vòng (RING)
- D. Lai ghép BUS-STAR

**Đáp án:** B

### A-223
<!-- {"id":"A-223","bo":"A","so_goc":"1.223","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
CSMA/CD là viết tắt của:

- A. Collision Sense Multiple Access/ Collision Detection
- B. Carrier Sense Multiple Access/ Collision Deterence
- C. Carrier Sense Multiple Access/ Collision Detection
- D. Collision Sense Multiple Access/ Carrier Detection

**Đáp án:** C

### A-224
<!-- {"id":"A-224","bo":"A","so_goc":"1.224","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Ba byte đầu tiên của địa chỉ MAC cho biết thông tin gì:

- A. Tên nhà sản xuất card mạng (NIC)
- B. Vùng địa lý của card mạng
- C. Số hiệu phiên bản của card mạng
- D. Tất cả các câu trên đều sai

**Đáp án:** A

### A-225
<!-- {"id":"A-225","bo":"A","so_goc":"1.225","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trang thiết bị mạng nào dùng để nối các mạng và kiểm soát được broadcast:

- A. Ethernet switch
- B. Bridge
- C. Router
- D. Hub

**Đáp án:** C

### A-226
<!-- {"id":"A-226","bo":"A","so_goc":"1.226","phan":6,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Địa chỉ nào dưới đây là địa chỉ tầng 2 (địa chỉ MAC):

- A. 192.201.63.251
- B. 0000.1234.FEG
- C. 19-22-01-63-25
- D. 00-00-12-34-FE-AA

**Đáp án:** D

### A-227
<!-- {"id":"A-227","bo":"A","so_goc":"1.227","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
CSMA/CD là kiểu truy cập nào trong các kiểu sau đây:

- A. Phân chia kênh truyền (channel partitioning)
- B. Truy cập ngẫu nhiên (random access)
- C. Lần lượt (taking turn)
- D. Tất cả đều sai

**Đáp án:** B

### A-228
<!-- {"id":"A-228","bo":"A","so_goc":"1.228","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Phương pháp truy nhập nào dưới đây lắng nghe lưu thông mạng trên đường truyền trước khi truyền dữ liệu:

- A. CSMA/CD
- B. CSMA/CA
- C. Token RING
- D. Token BUS

**Đáp án:** A _(chưa chắc chắn)_

### A-229
<!-- {"id":"A-229","bo":"A","so_goc":"1.229","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chuẩn nào dưới đây đặc tả về chuẩn kiến trúc mạng cục bộ cho Ethernet, bao gồm các chuẩn tầng vật lý và tầng con MAC:

- A. IEEE802.2
- B. IEEE802.3
- C. Token Bus
- D. Token Ring

**Đáp án:** B

### A-230
<!-- {"id":"A-230","bo":"A","so_goc":"1.230","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Địa chỉ vật lý (MAC Address) nào sau đây là không đúng:

- A. 00-2A-43-16-23-A8
- B. 00-2A-43-3E-33-A0
- C. 00-4G-43-26-36-0D
- D. 00-C0-9F-C3-27-F6

**Đáp án:** C

### A-231
<!-- {"id":"A-231","bo":"A","so_goc":"1.231","phan":6,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thiết bị Hub cho phép:

- A. Kéo dài 1 nhánh LAN thông qua việc khuyếch đại tín hiệu truyền đến nó
- B. Ngăn không cho các packet thuộc loại Broadcast đi qua nó
- C. Giúp định tuyến cho các packet
- D. Kết nối nhiều máy tính lại với nhau để tạo thành một nhánh LAN (segment)

**Đáp án:** D

### A-232
<!-- {"id":"A-232","bo":"A","so_goc":"1.232","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Máy tính A và Z có địa chỉ trên 2 SUBNET khác nhau. Điều gì xảy ra khi máy tính A gửi broadcasts (ARP request) đi tìm địa chỉ MAC của máy tính Z:

- A. Không có trả lời (no response)
- B. Router sẽ trả lời với địa chỉ MAC của Z
- C. Router sẽ trả lời với địa chỉ MAC của mình
- D. Router sẽ gửi tiếp yêu cầu (ARP request) tới subnet của Z và lúc đó Z có thể trả lời A

**Đáp án:** A _(chưa chắc chắn)_

### A-233
<!-- {"id":"A-233","bo":"A","so_goc":"1.233","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Điều gì xảy ra khi máy tính A gửi broadcasts (ARP request) đi tìm địa chỉ MAC của máy tính B trên cùng một mạng:

- A. Máy chủ DNS sẽ trả lời A với địa chỉ MAC của B
- B. Tất cả các máy tính trong mạng đều nhận được yêu cầu (ARP request) và tất cả sẽ trả lời A với địa chỉ MAC của B
- C. Tất cả các máy tính trong mạng đều nhận được yêu cầu (ARP request) nhưng chỉ có B mới trả lời A với địa chỉ MAC của mình
- D. Các Router gần nhất nhận được yêu cầu (ARP request) sẽ trả lời A với địa chỉ MAC của B hoặc sẽ gửi tiếp yêu cầu này tới các router khác (forwards the request to another router)

**Đáp án:** C

### A-234
<!-- {"id":"A-234","bo":"A","so_goc":"1.234","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Trong mô hình OSI, việc xác định địa chỉ vật lý từ địa chỉ logic là trách nhiệm của:

- A. Tầng ứng dụng
- B. Tầng liên kết dữ liệu
- C. Tầng mạng
- D. Tầng giao vận

**Đáp án:** C _(chưa chắc chắn)_

### A-235
<!-- {"id":"A-235","bo":"A","so_goc":"1.235","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Dịch vụ nào sau đây mà tầng liên kết dữ liệu phải cung cấp:

- A. Đặt gói tin tầng mạng vào các Frame
- B. Mã hoá các bit thành các tín hiệu vật lý
- C. Tạo đường truyền tin cậy
- D. Câu A và B đều đúng

**Đáp án:** A _(chưa chắc chắn)_

### A-236
<!-- {"id":"A-236","bo":"A","so_goc":"1.236","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Giả sử người ta sẽ bổ sung 1 bit kiểm tra vào cuối của dòng dữ liệu gửi đi sao cho tổng số bit 1 trong chuỗi mới là một số lẻ. Bên nhận nhận được chuỗi 1000101010001 thì:

- A. Chuỗi nhận được bị lỗi
- B. Chuỗi nhận được đúng hoàn toàn
- C. Có thể phát hiện và sửa được lỗi trong chuỗi bit này
- D. Không xác định lỗi trong chuỗi nhận được

**Đáp án:** B _(chưa chắc chắn)_

### A-237
<!-- {"id":"A-237","bo":"A","so_goc":"1.237","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Switch là thiết bị hoạt động ở tầng:

- A. Vật lý
- B. Liên kết dữ liệu
- C. Mạng
- D. Vận chuyển

**Đáp án:** B

### A-238
<!-- {"id":"A-238","bo":"A","so_goc":"1.238","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Công nghệ Ethernet sử dụng phương pháp truy nhập đường truyền nào sau đây:

- A. CSMA
- B. ALOHA
- C. CSMA/CD
- D. TDMA

**Đáp án:** C

### A-239
<!-- {"id":"A-239","bo":"A","so_goc":"1.239","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Phát biểu nào sau đây là đúng nhất cho Switch:

- A. Sử dụng địa chỉ vật lý và hoạt động tại tầng Physical của mô hình OSI
- B. Sử dụng địa chỉ vật lý và hoạt động tại tầng Network của mô hình OSI
- C. Sử dụng địa chỉ vật lý và hoạt động tại tầng DataLink của mô hình OSI
- D. Sử dụng địa chỉ IP và hoạt động tại tầng Network của mô hình OSI

**Đáp án:** C

### A-240
<!-- {"id":"A-240","bo":"A","so_goc":"1.240","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Điều gì sẽ xảy ra với dữ liệu khi có xung đột (collision) trong quá trình truyền dữ liệu:

- A. Hub/Switch sẽ gửi lại dữ liệu
- B. Dữ liệu sẽ bị phá hỏng
- C. Dữ liệu sẽ được khôi phục lại tại máy nhận
- D. Cả A và C đúng

**Đáp án:** B

### A-241
<!-- {"id":"A-241","bo":"A","so_goc":"1.241","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Công nghệ LAN nào sử dụng kỹ thuật CSMA/CD:

- A. Token Ring
- B. Ethernet
- C. FDDI
- D. Tất cả các câu trên

**Đáp án:** B

### A-242
<!-- {"id":"A-242","bo":"A","so_goc":"1.242","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trang thiết bị mạng nào sau đây làm giảm bớt sự xung đột (collisions):

- A. Hub
- B. NIC
- C. Switch
- D. Transceiver

**Đáp án:** C

### A-243
<!-- {"id":"A-243","bo":"A","so_goc":"1.243","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Để hạn chế sự đụng độ (collision) của các gói tin trên mạng, người ta chia mạng thành các mạng nhỏ hơn và nối kết chúng lại bằng các thiết bị:

- A. Repeater
- B. Hub
- C. Switch
- D. Card mạng (NIC)

**Đáp án:** C

### A-244
<!-- {"id":"A-244","bo":"A","so_goc":"1.244","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chuỗi số "00-08-ac-41-5d-9f" có thể là:

- A. Địa chỉ IP
- B. Địa chỉ port
- C. Địa chỉ MAC
- D. Tất cả đều sai

**Đáp án:** C

### A-245
<!-- {"id":"A-245","bo":"A","so_goc":"1.245","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Địa chỉ nào được Switch sử dụng khi quyết định gửi data sang cổng (port) nào:

- A. Source MAC address
- B. Destination MAC address
- C. Network address
- D. Subnetwork address

**Đáp án:** B

### A-246
<!-- {"id":"A-246","bo":"A","so_goc":"1.246","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Dịch vụ nào sau đây mà tầng liên kết dữ liệu phải cung cấp:

- A. Đặt gói tin tầng mạng vào các Frame
- B. Định tuyến
- C. Mã hoá các bit thành các tín hiệu vật lý
- D. Tạo đường truyền tin cậy

**Đáp án:** A

### A-247
<!-- {"id":"A-247","bo":"A","so_goc":"1.247","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giả sử có một Hệ thống 2 LAN segment được nối với nhau qua một router là máy tính. Máy tính đóng vai trò Router có bao nhiêu card mạng:

- A. 1
- B. 2
- C. 3
- D. 4

**Đáp án:** B

### A-248
<!-- {"id":"A-248","bo":"A","so_goc":"1.248","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chọn định nghĩa đúng về địa chỉ MAC:

- A. Được ghi sẵn trên card mạng (NIC)
- B. Do người quản trị mạng khai báo
- C. Câu A và B đúng
- D. Tất cả đều đúng

**Đáp án:** A

### A-249
<!-- {"id":"A-249","bo":"A","so_goc":"1.249","phan":6,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Công nghệ nào sau đây có độ đài của khung dữ liệu cố định:

- A. X25
- B. Frame Relay
- C. ISDN
- D. ATM

**Đáp án:** D

### A-250
<!-- {"id":"A-250","bo":"A","so_goc":"1.250","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Độ dài của khung dữ liệu của ATM là:

- A. 53 byte
- B. 128 byte
- C. 512 byte
- D. 1500 byte

**Đáp án:** A

### A-251
<!-- {"id":"A-251","bo":"A","so_goc":"1.251","phan":6,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
ATM có tốc độ trao đổi thông tin từ:

- A. 2 Mbps đến 8 Mbps
- B. 155 Mbps đến 1 Gbps
- C. 100 Mbps đến 155 Mbps
- D. 155 Mbps đến 622 Mbps

**Đáp án:** D

### A-252
<!-- {"id":"A-252","bo":"A","so_goc":"1.252","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chuẩn IEEE 802 chia tầng Liên kết dữ liệu của mô hình OSI thành 2 tầng con:

- A. LLC và MAC
- B. TCP và UDP
- C. TCP và IP
- D. ARP và RARP

**Đáp án:** A

### A-253
<!-- {"id":"A-253","bo":"A","so_goc":"1.253","phan":6,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Fast Ethernet còn được gọi là:

- A. 10BaseT
- B. 100BaseFX
- C. 10BaseFX
- D. 100BaseT

**Đáp án:** D

### A-254
<!-- {"id":"A-254","bo":"A","so_goc":"1.254","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tốc độ truyền dữ liệu của topology 1000Base-FX là:

- A. 10 Mbps
- B. 100 Mbps
- C. 1000 Mbps
- D. 10 Gbps

**Đáp án:** C

### A-255
<!-- {"id":"A-255","bo":"A","so_goc":"1.255","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kỹ thuật mạng LAN Fast Ethernet có tốc độ truyền dữ liệu cơ bản là:

- A. 10 Mbps
- B. 100 Mbps
- C. 1.000 Mbps
- D. 10.000 Mbps

**Đáp án:** B

### A-256
<!-- {"id":"A-256","bo":"A","so_goc":"1.256","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chuẩn WLAN 802.11b/g có tốc độ truyền dữ liệu tương ứng là:

- A. 11/100 Mbps
- B. 11/54 Mbps
- C. 11/108 Mbps
- D. 2/54 Mbps

**Đáp án:** B

### A-257
<!-- {"id":"A-257","bo":"A","so_goc":"1.257","phan":6,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tần số hoạt động của chuẩn WLAN 802.11g là:

- A. 5 Ghz
- B. 2,3 Ghz
- C. 2,4 Ghz
- D. 2,5 Ghz

**Đáp án:** C

### A-258
<!-- {"id":"A-258","bo":"A","so_goc":"1.258","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Đường truyền tín hiệu tương tự, đường truyền âm thoại chuẩn được sử dụng trong các cuộc giao tiếp qua điện thoại gọi là đường truyền:

- A. Quay số
- B. Tín hiệu số trực tiếp
- C. Any-to-any
- D. Chuyên dụng (thuê bao)

**Đáp án:** A

### A-259
<!-- {"id":"A-259","bo":"A","so_goc":"1.259","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng của Proxy là gì:

- A. Là máy đại diện cho một nhóm máy đi thực hiện một dịch vụ máy khách (client service) nào đó
- B. Là một thiết bị thống kê lưu lượng mạng
- C. Tất cả đều đúng
- D. Tất cả đều sai

**Đáp án:** A

### A-260
<!-- {"id":"A-260","bo":"A","so_goc":"1.260","phan":6,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trình điều khiển (driver) là:

- A. Phần cứng
- B. Phần mềm
- C. Thiết bị ngoại vi
- D. Card

**Đáp án:** B

### A-261
<!-- {"id":"A-261","bo":"A","so_goc":"1.261","phan":6,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào trong các giao thức sau dùng trong mô hình mạng WAN:

- A. TCP/IP
- B. NetBEUI
- C. DLC
- D. Tất cả phương án trên

**Đáp án:** A

### A-262
<!-- {"id":"A-262","bo":"A","so_goc":"1.262","phan":6,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào trong các giao thức sau dùng trong mô hình mạng LAN:

- A. TCP/IP
- B. IPX/SPX
- C. NetBEUI
- D. Tất cả

**Đáp án:** D

## Phần 7. An toàn và bảo mật mạng

### A-263
<!-- {"id":"A-263","bo":"A","so_goc":"1.263","phan":7,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Bảo vệ các tài nguyên thông tin trên mạng là cần thiết và cấp bách, vì:

- A. Các máy tính được nối thành mạng
- B. Nhiều người sử dụng và phân tán về mặt vật lý
- C. Bảo vệ các máy chủ
- D. Chống nghe trộm thông tin.

**Đáp án:** B

### A-264
<!-- {"id":"A-264","bo":"A","so_goc":"1.264","phan":7,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
An toàn mạng theo nghĩa là bảo vệ và đảm bảo an toàn:

- A. Phần mềm trên mạng
- B. Tài nguyên của mạng
- C. Phần cứng của mạng
- D. Kho dữ liệu

**Đáp án:** B

### A-265
<!-- {"id":"A-265","bo":"A","so_goc":"1.265","phan":7,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Vi phạm an toàn thông tin hiểu theo nghĩa:

- A. Can thiệp vào các hoạt động của mạng
- B. Can thiệp vào các hoạt động của người sử dụng
- C. Nội dung thông tin và luồng thông tin thay đổi
- D. Từ chối dịch vụ

**Đáp án:** C _(chưa chắc chắn)_

### A-266
<!-- {"id":"A-266","bo":"A","so_goc":"1.266","phan":7,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mật mã là quá trình chuyển đối thông tin từ bản rõ sang:

- A. Dạng mã hóa
- B. Dạng từ chối dịch vụ
- C. Phủ nhận
- D. Không được quyền truy xuất

**Đáp án:** A

### A-267
<!-- {"id":"A-267","bo":"A","so_goc":"1.267","phan":7,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Firewall là một hệ thống kiểm soát, ngăn chặn:

- A. Đột nhập bất hợp pháp từ bên ngoài vào hệ thống
- B. Sử dụng tài nguyên của mạng
- C. Quyền truy xuất thông tin
- D. Gián điệp

**Đáp án:** A

### A-268
<!-- {"id":"A-268","bo":"A","so_goc":"1.268","phan":7,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Một bộ lọc packet (cài đặt trên firewall) có thể:

- A. Chỉ các máy tính phía trong mới có khả năng khởi tạo các kết nối TCP ra các máy tính ở bên ngoài mạng
- B. Cho phép FTP client ở bên trong có thể truy cập tới FTP server bên ngoài mà máy tính bên trong không bị hack
- C. Cho phép FTP client ở bên ngoài có thể truy cập tới FTP server bên trong mà máy tính bên trong không bị hack
- D. Tất cả đều đúng

**Đáp án:** A _(chưa chắc chắn)_

### A-269
<!-- {"id":"A-269","bo":"A","so_goc":"1.269","phan":7,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chứng thực là:

- A. Người gửi mã hóa thông điệp, người nhận giải mã thông điệp
- B. Người gửi và người nhận xác định là nhận ra nhau
- C. Người gửi và người nhận muốn đảm bảo thông điệp không bị thay đổi
- D. Các dịch vụ phải có khả năng truy nhập và sẵn sàng với người dùng

**Đáp án:** B

### A-270
<!-- {"id":"A-270","bo":"A","so_goc":"1.270","phan":7,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Sự toàn vẹn thông điệp là:

- A. Người gửi mã hóa thông điệp, người nhận giải mã thông điệp
- B. Người gửi và người nhận xác định là nhận ra nhau
- C. Người gửi và người nhận muốn đảm bảo thông điệp không bị thay đổi
- D. Các dịch vụ phải có khả năng truy nhập và sẵn sàng với người dùng

**Đáp án:** C

### A-271
<!-- {"id":"A-271","bo":"A","so_goc":"1.271","phan":7,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
DES (Data Encryption Standard) được sử dụng trong:

- A. Mã hóa khóa đối xứng
- B. Mã hóa khóa công khai
- C. Cả mã hóa khóa đối xứng và mã hóa khóa công khai
- D. Tất cả các phương án trên đều sai

**Đáp án:** A

### A-272
<!-- {"id":"A-272","bo":"A","so_goc":"1.272","phan":7,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giải thuật RSA được sử dụng trong:

- A. Mã hóa khóa đối xứng
- B. Mã hóa khóa công khai
- C. Cả mã hóa khóa đối xứng và mã hóa khóa công khai
- D. Tất cả các phương án trên đều sai

**Đáp án:** B

## Phần 8. Các công cụ mạng (liên quan đến phần thực hành môn học)

### A-273
<!-- {"id":"A-273","bo":"A","so_goc":"1.273","phan":8,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Sử dụng lệnh IPconfig khi muốn:

- A. Xác định đường đi của các gói tin từ nguồn đến đích
- B. Biết trạng thái cấu hình TCP/IP của máy tính (cấu hình về các card mạng)
- C. Phân tích gói tin nhằm giải quyết một vấn đề cụ thể của mạng
- D. Kiểm tra lỗi mạng

**Đáp án:** B

### A-274
<!-- {"id":"A-274","bo":"A","so_goc":"1.274","phan":8,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Lệnh Tracert dùng để:

- A. Xác định đường đi của các gói tin từ nguồn đến đích (qua các nút mạng nào)
- B. Biết trạng thái cấu hình TCP/IP của máy tính (cấu hình về các card mạng)
- C. Phân tích gói tin nhằm giải quyết một vấn đề cụ thể của mạng
- D. Kiểm tra lỗi mạng

**Đáp án:** A

### A-275
<!-- {"id":"A-275","bo":"A","so_goc":"1.275","phan":8,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Lệnh Netstat dùng để:

- A. Biết trạng thái cấu hình TCP/IP của máy tính (cấu hình về các card mạng)
- B. Phân tích gói tin nhằm giải quyết một vấn đề cụ thể của mạng
- C. Xác định đường đi của các gói tin từ nguồn đến đích
- D. Liệt kê tất cả các kết nối vào ra máy tính

**Đáp án:** D

### A-276
<!-- {"id":"A-276","bo":"A","so_goc":"1.276","phan":8,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong cú pháp lệnh telnet ip/host port bao gồm các tham số:

- A. ip là địa chỉ IP của thiết bị nguồn, host là tên thiết bị đầu cuối, port là cổng giao tiếp với thiết bị đầu cuối
- B. ip là địa chỉ IP của thiết bị đầu cuối, host là tên thiết bị đầu cuối, port là cổng để giao tiếp với thiết bị đầu cuối
- C. ip là địa chỉ IP của thiết bị nguồn, host là tên thiết bị nguồn, port là cổng nguồn
- D. ip là địa chỉ IP của thiết bị nguồn, host là tên thiết bị đầu cuối, port là cổng nguồn

**Đáp án:** B

### A-277
<!-- {"id":"A-277","bo":"A","so_goc":"1.277","phan":8,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Wireshark là một công cụ để:

- A. Cho biết trạng thái cấu hình của mạng
- B. Xác định đường đi của các gói tin từ nguồn đến đích
- C. Phân tích gói tin nhằm giải quyết một vấn đề cụ thể của mạng
- D. Truy nhập từ xa

**Đáp án:** C

### A-278
<!-- {"id":"A-278","bo":"A","so_goc":"1.278","phan":8,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Lệnh nào sẽ hiển thị kết quả dưới đây:

```
Reply from 74.125.128.102: byte=32 time=50ms TTL=45
Reply from 74.125.128.102: byte=32 time=51ms TTL=45
Reply from 74.125.128.102: byte=32 time=56ms TTL=45
Reply from 74.125.128.102: byte=32 time=52ms TTL=45
Packets: Sent = 4, Received = 4, Lost = 0 <0% lost>
Approximate round trip times in milli-seconds:
Minimum = 50ms, Maximum = 56ms, Average = 52ms
```

- A. Ping
- B. Tracert
- C. Telnet
- D. Ipconfig

**Đáp án:** A

### A-279
<!-- {"id":"A-279","bo":"A","so_goc":"1.279","phan":8,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Lệnh nào sẽ hiển thị kết quả dưới đây:

```
Proto Local Address             Foreign Address         State
TCP   0.0.0.0:7                 nam-PC:0                LISTENING
TCP   0.0.0.0:9                 nam-PC:0                LISTENING
TCP   0.0.0.0:13                nam-PC:0                LISTENING
TCP   0.0.0.0:17                nam-PC:0                LISTENING
```

- A. Ping
- B. Tracert
- C. Netstat
- D. Ipconfig

**Đáp án:** C

### A-280
<!-- {"id":"A-280","bo":"A","so_goc":"1.280","phan":8,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Công cụ nào sẽ hiển thị các thông tin như dưới đây:

```
+ Frame 2 (228 bytes on wire, 228 bytes captured)
+ Ethernet II, Src: Microsof_2a:45:d2 (00:03:ff:2a:45:d2), Dst: Broadcast (ff:ff:ff:ff:ff:ff)
+ Internet Protocol, Src: 192.168.0.122 (192.168.0.122), Dst: 192.168.0.255 (192.168.0.255)
+ User Datagram Protocol, Src Port: netbios-dgm (138), Dst Port: netbios-dgm (138)
- NetBIOS Datagram Service
    Message Type: Direct_group datagram (17)
    More fragments follow: No
    This is first fragment: Yes
    Node Type: B node (0)
    Datagram ID: 0x8050
    Source IP: 192.168.0.122 (192.168.0.122)
    Source Port: 138
    Datagram length: 172 bytes
```

- A. Ping
- B. Tracert
- C. Netstat
- D. Wireshark

**Đáp án:** D

### A-281
<!-- {"id":"A-281","bo":"A","so_goc":"1.281","phan":8,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Lệnh nào sẽ hiển thị kết quả dưới đây:

```
1    <1 ms    <1 ms    <1 ms  routerA [172.16.9.1]
2     1 ms     1 ms     1 ms  routerB [203.162.39.97]
3    30 ms     9 ms    47 ms  serverX [203.162.204.21]
```

- A. Ping
- B. Ping –a
- C. Tracert
- D. Netstat

**Đáp án:** C

### A-282
<!-- {"id":"A-282","bo":"A","so_goc":"1.282","phan":8,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Lệnh nào sau đây cho biết địa chỉ IP của máy tính:

- A. IP
- B. IPCONFIG
- C. TCP_IP
- D. FTP

**Đáp án:** B

### A-283
<!-- {"id":"A-283","bo":"A","so_goc":"1.283","phan":8,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Lệnh PING dùng để:

- A. Kiểm tra các máy tính có đĩa cứng hay không
- B. Kiểm tra các máy tính trong mạng có liên thông không
- C. Kiểm tra các máy tính có hoạt động tốt hay không
- D. Kiểm tra các máy tính có truy cập vào Internet không

**Đáp án:** B

### A-284
<!-- {"id":"A-284","bo":"A","so_goc":"1.284","phan":8,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Lệnh nào dưới đây được dùng để xác định đường truyền (trong hệ điều hành Windows):

- A. Nslookup
- B. ipconfig
- C. Route
- D. Tracert

**Đáp án:** D

### A-285
<!-- {"id":"A-285","bo":"A","so_goc":"1.285","phan":8,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tiện ích TCP/IP nào dùng để kiểm tra sự kết nối mạng:

- A. Route
- B. ARP
- C. Ping
- D. Netstat

**Đáp án:** C

### A-286
<!-- {"id":"A-286","bo":"A","so_goc":"1.286","phan":8,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Những khẳng định nào sau đây là đúng khi nói về các mô hình kết nối ADSL:

- A. Mô hình PPPoA (Point to Point over ATM)
- B. Mô hình PPPoE (Point to Point over Ethernet) RFC 2516
- C. Mô hình IP over ATM (RFC 1483R)
- D. Tất cả đều đúng

**Đáp án:** D

### A-287
<!-- {"id":"A-287","bo":"A","so_goc":"1.287","phan":8,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Công nghệ ADSL là công nghệ đường dây thuê bao số truy nhập:

- A. Không đối xứng
- B. Ngẫu nhiên
- C. Tuần tự
- D. Đối xứng

**Đáp án:** A

### A-288
<!-- {"id":"A-288","bo":"A","so_goc":"1.288","phan":8,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khi quên mật khẩu của ADSL Router, làm cách nào để khôi phục mật khẩu mặc định:

- A. Tra cứu trong cuốn hướng dẫn sử dụng của nhà cung cấp
- B. Cấp điện cho ADSL Router và ấn giữ nút Reset trong một khoảng thời gian nhất định
- C. Dùng software để dò Username và Password
- D. Không thể khôi phục mật khẩu mặc định

**Đáp án:** B

### A-289
<!-- {"id":"A-289","bo":"A","so_goc":"1.289","phan":8,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Thực hiện cấu hình ADSL Router để kết nối Internet, những thông số cơ bản cần thiết lập là:

- A. VCI/VPI, LAN IP Address, Tài khoản kết nối đến nhà cung cấp dịch vụ (user, password)
- B. DHCP Service
- C. Câu a và b đúng
- D. Tất cả các câu trên đều sai

**Đáp án:** A _(chưa chắc chắn)_

### A-290
<!-- {"id":"A-290","bo":"A","so_goc":"1.290","phan":8,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trang thiết bị mạng trung tâm dùng để kết nối các máy tính trong mạng hình sao (STAR):

- A. Switch/Hub
- B. Router
- C. Repeater
- D. NIC

**Đáp án:** A

### A-291
<!-- {"id":"A-291","bo":"A","so_goc":"1.291","phan":8,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chương trình Traceroute sử dụng các giao thức nào:

- A. UDP
- B. UDP và ICMP
- C. TCP và ICMP
- D. IGMP

**Đáp án:** B

### A-292
<!-- {"id":"A-292","bo":"A","so_goc":"1.292","phan":8,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thiết bị Bridge cho phép:

- A. Giúp định tuyến cho các packet
- B. Kết nối 2 mạng LAN lại với nhau đồng thời đóng vai trò như một bộ lọc (filter): chỉ cho phép các packet, mà địa chỉ đích nằm ngoài nhánh LAN mà packet xuất phát, đi qua.
- C. Tăng cường tín hiệu điện để mở rộng đoạn mạng
- D. Cả A, B, C đều đúng

**Đáp án:** B

### A-293
<!-- {"id":"A-293","bo":"A","so_goc":"1.293","phan":8,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Modem dùng để:

- A. Giao tiếp với mạng
- B. Truyền dữ liệu đi xa
- C. Truyền dữ liệu trong mạng LAN
- D. A và B đều đúng

**Đáp án:** D

### A-294
<!-- {"id":"A-294","bo":"A","so_goc":"1.294","phan":8,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Bạn đang sử dụng FTP trong Command Promt, bạn muốn tạo một thư mục mang tên "Test" trên máy cục bộ của bạn (bạn vẫn không thoát khỏi FTP). Bạn sẽ sử dụng lệnh gì:

- A. #md test
- B. !md test
- C. Md Test
- D. Mkdir test

**Đáp án:** B

### A-295
<!-- {"id":"A-295","bo":"A","so_goc":"1.295","phan":8,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong các cơ chế sau đây, cơ chế nào được sử dụng để cài đặt Web cache:

- A. Kiểm chứng và Mã kiểm chứng 401 Authorization require
- B. Trường tiêu đề "Last-Modified" và "If-Modified-Since"
- C. Phương thức yêu cầu POST
- D. A và B

**Đáp án:** B

### A-296
<!-- {"id":"A-296","bo":"A","so_goc":"1.296","phan":8,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Sợi cáp xoắn nối giữa card mạng với hub thì:

- A. Bấm thứ tự 2 đầu cáp giống nhau
- B. Đổi vị trí các sợi 1, 2 với sợi 3, 6
- C. Một đầu bấm theo chuẩn TIA/EIA T-568A, đầu kia theo chuẩn TIA/EIA T568-B
- D. Tất cả đều sai

**Đáp án:** A

# Bộ B: Ngân hàng đề thi môn Mạng máy tính, PTIT (314 câu)

### B-001
<!-- {"id":"B-001","bo":"B","so_goc":"1","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong quá trình truyền thông, các thực thể trong mạng máy tính khi trao đổi thông tin với nhau phải tuân theo

- A. Tập các quy tắc quy ước.
- B. Liên kết.
- C. Tập các dịch vụ.
- D. Không liên kết

**Đáp án:** A

### B-002
<!-- {"id":"B-002","bo":"B","so_goc":"2","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kết nối các máy tính lại với nhau thành mạng với mục đích

- A. Chia sẻ tài nguyên, chinh phục khoảng cách và nâng cao độ tin cậy của mạng.
- B. Đáp ứng nhu cầu người sử dụng.
- C. Đơn giản hoá thiết kế mạng.
- D. Cung cấp đa dịch vụ, đa phương tiện.

**Đáp án:** A

### B-003
<!-- {"id":"B-003","bo":"B","so_goc":"3","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong mạng hình STAR, khi một máy tính có sự cố thì

- A. Chỉ ngừng hoạt động một vài máy tính.
- B. Toàn bộ hệ thống ngừng hoạt động.
- C. Không ảnh hưởng đến hoạt động của hệ thống.
- D. Chỉ ngừng hoạt động máy tính đó.

**Đáp án:** D

### B-004
<!-- {"id":"B-004","bo":"B","so_goc":"4","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mạng kiểu điểm- điểm gọi là mạng

- A. Chuyển mạch gói.
- B. Chuyển tiếp khung.
- C. Chuyển mạch kênh.
- D. Lưu và gửi tiếp (Store - and - Forward).

**Đáp án:** D

### B-005
<!-- {"id":"B-005","bo":"B","so_goc":"5","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Loại cáp xoắn đôi phổ biến nhất được sử dụng trong các mạng LAN là

- A. UTP (10BaseT).
- B. Cấp sợi quang
- C. Cấp đồng trục.
- D. 10 Base T

**Đáp án:** A

### B-006
<!-- {"id":"B-006","bo":"B","so_goc":"6","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thông tin điều khiển bao gồm

- A. Datagram.
- B. Thông báo.
- C. Gói tin.
- D. Địa chỉ nguồn và đích, mã phát hiện lỗi và các thông tin điều khiển khác.

**Đáp án:** D

### B-007
<!-- {"id":"B-007","bo":"B","so_goc":"7","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Cáp nối có khoảng cách xa, sử dụng Repeater để

- A. Giảm độ trễ.
- B. Chống suy hao
- C. Triệt tiếng vọng.
- D. Khuếch đại tín hiệu.

**Đáp án:** D _(chưa chắc chắn)_

### B-008
<!-- {"id":"B-008","bo":"B","so_goc":"8","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mạng máy tính là

- A. Các máy tính kết nối với nhau bằng các đường truyền vật lý và hoạt động theo một kiến trúc mạng xác định
- B. Các máy tính kết nối với nhau chia sẻ nguồn thông tin chung.
- C. Các máy tính trao đổi thông tin với nhau tuân theo tập giao thức.
- D. Các máy tính kết nối với nhau bằng đường truyền vật lý.

**Đáp án:** A

### B-009
<!-- {"id":"B-009","bo":"B","so_goc":"9","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mục tiêu kết nối máy tính thành mạng là

- A. Cung cấp các dịch vụ mạng đa dạng, chia sẻ tài nguyên, nâng cao độ tin cậy, chinh phục khoảng cách và giảm bớt các chi phí về đầu tư.
- B. Chia sẻ thông tin, nâng cao độ tin cậy, chinh phục khoảng cách.
- C. Chia sẻ phần cứng, phần mềm, nâng cao độ tin cậy, chinh phục khoảng cách.
- D. Chia sẻ tài nguyên mạng, nâng cao độ tin cậy, chinh phục khoảng cách.

**Đáp án:** A

### B-010
<!-- {"id":"B-010","bo":"B","so_goc":"10","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Xu hướng phát triển các dịch vụ mạng máy tính là

- A. Phát triển các dịch vụ truyền số liệu
- B. Cung cấp các dịch vụ truy nhập vào các nguồn thông tin ở xa
- C. Phát triển các dịch vụ thoại.
- D. Xu hướng phát triển các dịch vụ giải trí trực tuyến (Online) hiện đại.

**Đáp án:** B _(chưa chắc chắn)_

### B-011
<!-- {"id":"B-011","bo":"B","so_goc":"11","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Quá trình chia dữ liệu thành các gói có kích thước quy định gọi là quá trình

- A. Đóng gói dữ liệu.
- B. Truyền số liệu.
- C. Phân mảnh
- D. Phân mảnh và đóng gói.

**Đáp án:** C

### B-012
<!-- {"id":"B-012","bo":"B","so_goc":"12","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Quá trình thêm thông tin điều khiển vào đầu mỗi gói tin, được gọi là quá trình

- A. Phân mảnh dữ liệu
- B. Mã hoá và nén dữ liệu
- C. Đóng gói dữ liệu.
- D. Truyền số liệu.

**Đáp án:** C

### B-013
<!-- {"id":"B-013","bo":"B","so_goc":"13","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Mạng hình BUS sử dụng các

- A. T-Connector
- B. Router
- C. Repeater.
- D. Terminator.

**Đáp án:** D _(chưa chắc chắn)_

### B-014
<!-- {"id":"B-014","bo":"B","so_goc":"14","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các mạng máy tính được thiết kế và cài đặt theo quan điểm ...

- A. Có cấu trúc đa tầng.
- B. Nhiều tầng.
- C. Theo lớp.
- D. Tập hợp.

**Đáp án:** A

### B-015
<!-- {"id":"B-015","bo":"B","so_goc":"15","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Dữ liệu truyền từ tầng thứ i của hệ thống phát sang tầng thứ i của hệ thống nhận (trừ tầng thấp nhất- tầng vật lý) bằng cách truyền ...

- A. Qua giao diện giữa 2 tầng
- B. Gián tiếp
- C. Tại bộ nhớ đệm
- D. Trực tiếp

**Đáp án:** B

### B-016
<!-- {"id":"B-016","bo":"B","so_goc":"16","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng kề dưới cung cấp dịch vụ cho tầng kề trên qua ...

- A. Trên các giao diện tầng.
- B. Các cổng dịch vụ.
- C. Các điểm truy cập dịch vụ SAP (Service Access Points)
- D. Giao tiếp người sử dụng với mạng

**Đáp án:** C

### B-017
<!-- {"id":"B-017","bo":"B","so_goc":"17","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng của tầng trình bày là chuyển đổi...

- A. Cấu trúc thông tin về cấu trúc khung.
- B. Khuôn dạng của gói tin.
- C. Ngôn ngữ người sử dụng về ngôn ngữ chung của mạng
- D. Các phiên truyền thông giữa các thực thể.

**Đáp án:** C

### B-018
<!-- {"id":"B-018","bo":"B","so_goc":"18","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng của tầng vận chuyển là ....

- A. Đóng gói và vận chuyển thông tin
- B. Vận chuyển thông tin giữa các máy chủ (End to End).
- C. Phân mảnh và đóng gói dữ liệu.
- D. Kiểm soát lỗi và luồng dữ liệu.

**Đáp án:** B

### B-019
<!-- {"id":"B-019","bo":"B","so_goc":"19","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng của tầng mạng là ....

- A. Thực hiện chuyển mạch.
- B. Đóng gói dữ liệu
- C. Thực hiện chọn đường
- D. Kiểm soát lỗi và luồng dữ liệu.

**Đáp án:** C

### B-020
<!-- {"id":"B-020","bo":"B","so_goc":"20","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng của tầng liên kết dữ liệu là ....

- A. Đóng gói dữ liệu
- B. Vận chuyển thông tin giữa các máy chủ (End to End).
- C. Chọn đường
- D. Tạo khung thông tin (Frame),

**Đáp án:** D

### B-021
<!-- {"id":"B-021","bo":"B","so_goc":"21","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chức năng của tầng vật lý là ...

- A. Đảm bảo các yêu cầu truyền/nhận các chuỗi bít qua các phương tiện vật lý.
- B. Kiểm soát lỗi và luồng dữ liệu.
- C. Phân mảnh và đóng gói dữ liệu.
- D. Tạo khung thông tin

**Đáp án:** A

### B-022
<!-- {"id":"B-022","bo":"B","so_goc":"22","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kiểm soát lỗi và kiểm soát luồng dữ liệu được thực hiện bởi ...

- A. Tầng liên kết dữ liệu.
- B. Tầng vật lý.
- C. Tầng vận chuyển
- D. Tầng mạng.

**Đáp án:** A

### B-023
<!-- {"id":"B-023","bo":"B","so_goc":"23","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các giao thức ứng dụng hoạt động trên...

- A. Tầng phiên.
- B. Tầng trình bày.
- C. Tầng liên kết dữ liệu.
- D. Tầng ứng dụng.

**Đáp án:** D

### B-024
<!-- {"id":"B-024","bo":"B","so_goc":"24","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức UDP được sử dụng cho những ứng dụng....

- A. Không đòi hỏi độ tin cậy cao
- B. Đòi hỏi độ tin cậy cao
- C. Có yêu cầu liên kết.
- D. Yêu cầu độ trễ nhỏ.

**Đáp án:** A

### B-025
<!-- {"id":"B-025","bo":"B","so_goc":"25","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
00023 Tầng vận chuyển Host to Host hoạt động bởi các giao thức ...

- A. IP
- B. ICMP
- C. TCP
- D. ARP

**Đáp án:** C

### B-026
<!-- {"id":"B-026","bo":"B","so_goc":"26","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức TCP là giao thức....

- A. Trao đổi dữ liệu giữa các thành phần của mạng
- B. Đảm bảo độ tin cậy cao
- C. Hướng liên kết
- D. Không liên kết.

**Đáp án:** C

### B-027
<!-- {"id":"B-027","bo":"B","so_goc":"27","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức UDP được sử dụng cho những ứng dụng...

- A. Yêu cầu kiểm soát luồng và kiểm soát lỗi
- B. Đòi hỏi độ tin cậy cao
- C. Không yêu cầu độ tin cậy cao
- D. Yêu cầu liên kết.

**Đáp án:** C

### B-028
<!-- {"id":"B-028","bo":"B","so_goc":"28","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức IP là giao thức....

- A. Hướng liên kết
- B. Không liên kết
- C. Yêu cầu kiểm soát luồng và kiểm soát lỗi
- D. Đòi hỏi độ tin cậy cao trong quá trình trao đổi thông tin

**Đáp án:** B

### B-029
<!-- {"id":"B-029","bo":"B","so_goc":"29","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Cấu trúc khuôn dạng của địa chỉ IP lớp A là....

- A. Bit 1-2: 10, bit 3- 8: NetID, 9 - 32: HostID
- B. Bit 1: 0, bit 2- 16: NetID, 17-32: HostID
- C. Bit 1: 0, bit 2- 8: NetID, 9-32: HostID
- D. Bit 1-2: 10, bit 3- 16: NetID, 17 - 32: HostID

**Đáp án:** C

### B-030
<!-- {"id":"B-030","bo":"B","so_goc":"30","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Cấu trúc khuôn dạng của địa chỉ IP lớp B là....

- A. Bit 1-2: 10, bit 3- 16: NetID, 17 - 32: HostID
- B. Bit 1-2: 10, bit 3- 16: NetID, 17-32: HostID
- C. Bit 1: 0, bit 2- 16: NetID, 17-32: HostID
- D. Bit 1-2: 10, bit 3- 8: NetID, 9-32: HostID

**Đáp án:** A

### B-031
<!-- {"id":"B-031","bo":"B","so_goc":"31","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Cấu trúc khuôn dạng của địa chỉ IP lớp C là....

- A. Bit 1-3: 110, bit 4- 16: NetID, 17-32: HostID
- B. Bit 1-3: 110, bit 4- 24: NetID, 25-32: HostID
- C. Bit 1-2: 10, bit 3- 16: NetID, 17-32: HostID
- D. Bit 1-2: 10, bit 3- 24: NetID, 25 - 32: HostID

**Đáp án:** B

### B-032
<!-- {"id":"B-032","bo":"B","so_goc":"32","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
ICMP là giao thức điều khiển của tầng IP, sử dụng để thông báo...

- A. Lỗi và các thông tin trạng thái khác.
- B. Độ tin cậy của giao thức.
- C. Kiểm soát luồng,
- D. Khi các gói tin không theo thứ tự

**Đáp án:** A

### B-033
<!-- {"id":"B-033","bo":"B","so_goc":"33","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
ARP tìm địa chỉ vật lý của trạm đích để tầng ....

- A. Mạng phân đoạn dữ liệu.
- B. Vật lý chuyển đổi khung thông tin thành chuỗi bit.
- C. Liên kết dữ liệu xây dựng khung thông tin (Frame).
- D. Liên kết dữ liệu điều khiển liên kết logic

**Đáp án:** C

### B-034
<!-- {"id":"B-034","bo":"B","so_goc":"34","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Internet là :

- A. Mạng máy tính toàn cầu
- B. Mạng của các máy tính toàn cầu kết nối lại với nhau theo giao thức TCP/IP
- C. Mạng của các mạng con kết nối lại với nhau
- D. Mạng diện rộng

**Đáp án:** B

### B-035
<!-- {"id":"B-035","bo":"B","so_goc":"35","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong mạng hình BUS, tất cả các trạm truy nhập ngẫu nhiên vào....

- A. Bộ nhớ đệm
- B. Máy chủ mạng
- C. Các thiết bị kết nối mạng
- D. Đường truyền chung

**Đáp án:** D

### B-036
<!-- {"id":"B-036","bo":"B","so_goc":"36","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
CSMA/CD là phương pháp truy nhập ngẫu nhiên sử dụng cho mạng có cấu trúc hình ...

- A. Vòng (RING)
- B. Lai ghép BUS-STAR
- C. Sao (STARR).
- D. BUS.

**Đáp án:** D

### B-037
<!-- {"id":"B-037","bo":"B","so_goc":"37","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Thẻ bài (Token) là một đơn vị dữ liệu đặc biệt, có kích thước và nội dung gồm các thông tin ....

- A. Dữ liệu của người sử dụng.
- B. Về kiểm soát lỗi và luồng dữ liệu
- C. Điều khiển được quy định riêng cho mỗi phương pháp
- D. Bảng chọn đường

**Đáp án:** C

### B-038
<!-- {"id":"B-038","bo":"B","so_goc":"38","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong kỹ thuật Token Ring, một thẻ bài lưu chuyển trên vòng vật lý để cấp phát .....

- A. Quyền truy nhập đường truyền cho các trạm.
- B. Quyền điều khiển kiểm soát lỗi
- C. Các gói tin đến đích
- D. Quyền điều khiển sử dụng tài nguyên mạng.

**Đáp án:** A

### B-039
<!-- {"id":"B-039","bo":"B","so_goc":"39","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mô hình 802 chia tầng ứng dụng của mô hình OSI thành 2 tầng con:

- A. TCP và UDP
- B. ARP và RARP
- C. LLC và MAC.
- D. TCP và IP

**Đáp án:** C

### B-040
<!-- {"id":"B-040","bo":"B","so_goc":"40","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Fast Ethernet còn được gọi là.....

- A. 10BaseFX
- B. 100BaseT
- C. 100BaseFX
- D. 10BaseT

**Đáp án:** B

### B-041
<!-- {"id":"B-041","bo":"B","so_goc":"41","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
FDDI không được sử dụng cho các mạng diện rộng WAN có bán kính lớn hơn

- A. 150 km
- B. 20 km
- C. 100 km
- D. 50 km

**Đáp án:** C _(chưa chắc chắn)_

### B-042
<!-- {"id":"B-042","bo":"B","so_goc":"42","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Các trạm của mạng cục bộ Token Ring hoạt động như là một bộ chuyển tiếp (Repeater) hỗ trợ cho sự ….

- A. Giảm thời gian trễ tín hiệu
- B. Giảm lưu lượng đường truyền
- C. Giảm khả năng suy hao
- D. Khuếch đại tín hiệu suy hao

**Đáp án:** D _(chưa chắc chắn)_

### B-043
<!-- {"id":"B-043","bo":"B","so_goc":"43","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Nếu thiết bị trung tâm trong mạng LAN hình sao (STAR) khi có sự cố......

- A. Sẽ ngừng hoạt động toàn bộ hệ thống.
- B. Chỉ ảnh hướng đến trạm có sự cố.
- C. Chỉ ảnh hướng đến một phần của hệ thống
- D. Không ảnh hưởng tới hoạt động toàn bộ hệ thống.

**Đáp án:** A

### B-044
<!-- {"id":"B-044","bo":"B","so_goc":"44","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
IEEE 802.5 qui định kích thước tối đa Frame là....

- A. 128 bit
- B. Không quy định
- C. 1500 bit
- D. 4096 bit

**Đáp án:** B _(chưa chắc chắn)_

### B-045
<!-- {"id":"B-045","bo":"B","so_goc":"45","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Liên mạng có thể được liên kết bởi LAN to LAN, LAN to WAN và .....

- A. Mạng chuyển mạch kênh
- B. Mạng ISDN
- C. Mạng chuyển gói
- D. WAN to WAN.

**Đáp án:** D

### B-046
<!-- {"id":"B-046","bo":"B","so_goc":"46","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
ISDN có 3 loại kênh cơ bản: kênh D, kênh B và kênh H, được phân biệt với nhau về:

- A. Cấu hình mạng.
- B. Chức năng các thành phần mạng
- C. Chức năng và tốc độ
- D. Tốc độ trao đổi thông tin

**Đáp án:** C

### B-047
<!-- {"id":"B-047","bo":"B","so_goc":"47","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mạng X25 có các cơ chế kiểm soát lỗi, điều khiển luồng, cung cấp các dịch vụ tin cậy, tốc độ trao đổi thông tin tối đa ....

- A. 128 Kbps
- B. 100 Mbps
- C. 2 Mbps.
- D. 64 Kbps

**Đáp án:** D

### B-048
<!-- {"id":"B-048","bo":"B","so_goc":"48","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
X.25 là giao thức của công nghệ chuyển mạch gói, đặc tả giao tiếp giữa ....

- A. Các giao diện người sử dụng
- B. DTE và DCE
- C. Các giao diện mạng
- D. Các thiết bị

**Đáp án:** B

### B-049
<!-- {"id":"B-049","bo":"B","so_goc":"49","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kích thước phần dữ liệu trong khung X.25 chỉ có thể đạt tối đa là :

- A. 1500 bytes.
- B. 128 bytes.
- C. 4096 bytes
- D. 256 bytes.

**Đáp án:** B

### B-050
<!-- {"id":"B-050","bo":"B","so_goc":"50","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mạng Frame Relay được gọi là mạng ......

- A. Chuyển mạch gói tốc độ cao.
- B. ISDN tốc độ cao
- C. Chuyển mach gói.
- D. Chuyển mạch kênh.

**Đáp án:** A

### B-051
<!-- {"id":"B-051","bo":"B","so_goc":"51","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Dữ liệu trong mạng Frame Relay được tổ chức thành các khung có độ dài.....

- A. 1500 byte
- B. Cố định
- C. 4096 byte.
- D. Không cố định

**Đáp án:** D

### B-052
<!-- {"id":"B-052","bo":"B","so_goc":"52","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
SMDS là một ....

- A. Phương pháp.
- B. Dịch vụ truyền số liệu
- C. Giải thuật
- D. Công nghệ truyền số liệu

**Đáp án:** B

### B-053
<!-- {"id":"B-053","bo":"B","so_goc":"53","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
ATM có tốc độ trao đổi thông tin từ .....

- A. 100 Mbps đến 155 Mbps
- B. 155 Mbps đến 1 Gbps
- C. 2 Mbps đến 8 Mbps
- D. 155 Mbps đến 622 Mbps

**Đáp án:** D

### B-054
<!-- {"id":"B-054","bo":"B","so_goc":"54","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Công nghệ nào sau đây có độ đài của khung dữ liệu cố định:

- A. X25
- B. ISDN
- C. ATM
- D. Frame Relay

**Đáp án:** C

### B-055
<!-- {"id":"B-055","bo":"B","so_goc":"55","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Độ dài của khung dữ liệu của ATM là.....

- A. 1500 byte
- B. 128 byte
- C. 512 byte
- D. 53 byte

**Đáp án:** D

### B-056
<!-- {"id":"B-056","bo":"B","so_goc":"56","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Công nghệ DSL cho phép tận dụng miền tần số cao để truyền tín hiệu tốc độ cao trên ...

- A. Các phương tiện vô tuyến
- B. Cáp đồng trục.
- C. Đôi dây cáp đồng thông thường.
- D. Cấp sợi quang

**Đáp án:** C

### B-057
<!-- {"id":"B-057","bo":"B","so_goc":"57","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Công nghệ ADSLlà công nghệ đường dây thuê bao số truy nhập......

- A. Không đối xứng
- B. Ngẫu nhiên.
- C. Tuần tự
- D. Đối xứng

**Đáp án:** A

### B-058
<!-- {"id":"B-058","bo":"B","so_goc":"58","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
VoPN là công nghệ truyền thoại thời gian thực sử dụng hệ thống.....

- A. Chuyển mạch đa giao thức MPLS
- B. Chuyển mạch kênh
- C. Chuyển mạch gói.
- D. Chuyển mạch ATM

**Đáp án:** C

### B-059
<!-- {"id":"B-059","bo":"B","so_goc":"59","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Nhằm đảm bảo chất lượng dịch vụ VoPN, yêu cầu tỉ lệ mất gói là.....

- A. Nhỏ hơn 20%.
- B. Nhỏ hơn 10%
- C. Nhỏ hơn 5%.
- D. Nhỏ hơn 2%.

**Đáp án:** C _(chưa chắc chắn)_

### B-060
<!-- {"id":"B-060","bo":"B","so_goc":"60","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Dịch vụ VoIP truyền thoại sử dụng giao thức.....

- A. IP
- B. Sai
- C. UDP
- D. HTTP
- E. TCP

**Đáp án:** C _(chưa chắc chắn)_

### B-061
<!-- {"id":"B-061","bo":"B","so_goc":"61","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Chuẩn H.323 là một tập các giao thức và thủ tục cung cấp các dịch vụ đa phương tiện với thời gian thực qua mạng......

- A. Mạng đường dài WAN
- B. LAN, MAN, WAN
- C. Chuyển mạch gói.
- D. Chuyển mạch kênh.

**Đáp án:** C _(chưa chắc chắn)_

### B-062
<!-- {"id":"B-062","bo":"B","so_goc":"62","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
MPLS cung cấp dịch vụ thống nhất cho mạng chuyển mạch kênh dựa trên các thiết bị .......

- A. Router
- B. Kết nối liên mạng
- C. Chuyển mạch tốc độ cao
- D. Gateway

**Đáp án:** C _(chưa chắc chắn)_

### B-063
<!-- {"id":"B-063","bo":"B","so_goc":"63","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Kích thước gói tin MPLS như thế nào so với kích thước tế bào ATM.

- A. Lớn hơn nhiều
- B. Nhỏ hơn nhiều.
- C. Cố định
- D. Bằng 53 byte

**Đáp án:** B _(chưa chắc chắn)_

### B-064
<!-- {"id":"B-064","bo":"B","so_goc":"64","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Cấu trúc của chuyển mạch mềm là.......

- A. Phân tán
- B. Phân tán, theo các chuẩn mở
- C. Tập trung
- D. Tập trung và theo các chuẩn mở

**Đáp án:** B

### B-065
<!-- {"id":"B-065","bo":"B","so_goc":"65","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Chuyển mạch mềm có khả năng tích hợp các ứng dụng....

- A. Của người sử dụng khác nhau
- B. Của người sử dụng và nhà cung cấp dịch vụ
- C. Của nhà sản xuất thiết bị khác nhau
- D. Của nhà cung cấp dịch vụ khác nhau

**Đáp án:** C _(chưa chắc chắn)_

### B-066
<!-- {"id":"B-066","bo":"B","so_goc":"66","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mạng hội tụ là một mạng .....

- A. Tích hợp cơ sở hạ tầng của các mạng truyền thông hiện có
- B. Chuyển mạch gói
- C. Truyền tín hiệu thoại
- D. Thông minh

**Đáp án:** A

### B-067
<!-- {"id":"B-067","bo":"B","so_goc":"67","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Mạng hội tụ sử dụng giao thức nào dưới đây để liên kết các mạng khác nhau:

- A. TCP và UDP
- B. TCP/IP
- C. IP over ATM
- D. IP

**Đáp án:** D _(chưa chắc chắn)_

### B-068
<!-- {"id":"B-068","bo":"B","so_goc":"68","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mạng NGN hội tụ những ưu điểm của công nghệ......

- A. Chuyển mạch kênh và chuyển mạch gói
- B. Chuyển mạch gói.
- C. Chuyển mạch đa giao thức MPLS
- D. Chuyển mạch kênh

**Đáp án:** A

### B-069
<!-- {"id":"B-069","bo":"B","so_goc":"69","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Bảo vệ các tài nguyên thông tin trên mạng là cần thiết và cấp bách, vì....

- A. Bảo vệ các máy vhủ.
- B. Nhiều người sử dụng và phân tán về mặt vật lý
- C. Chống nghe trộm thông tin.
- D. Các máy tính được nối thành mạng.

**Đáp án:** B

### B-070
<!-- {"id":"B-070","bo":"B","so_goc":"70","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
An toàn mạng theo nghĩa là bảo vệ và đảm bảo an toàn .....

- A. Tài nguyên của mạng.
- B. Phần cứng của mạng.
- C. Kho dữ liệu.
- D. Phần mềm trên mạng

**Đáp án:** A

### B-071
<!-- {"id":"B-071","bo":"B","so_goc":"71","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Vi phạm an toàn thông tin hiểu theo nghĩa ....

- A. Can thiệp vào các hoạt động của người sử dụng
- B. Can thiệp vào các hoạt động của mạng.
- C. Từ chối dịch vụ.
- D. Nội dung thông tin và luồng thông tin thay đổi

**Đáp án:** D

### B-072
<!-- {"id":"B-072","bo":"B","so_goc":"72","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Bảo mật là kỹ thuật che dấu thông tin không cho phép các thực thể...

- A. Không được quyền truy xuất
- B. Được phép từ chối dịch vụ.
- C. Từ chối dịch vụ
- D. Được quyền truy xuất.

**Đáp án:** A

### B-073
<!-- {"id":"B-073","bo":"B","so_goc":"73","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mật mã là quá trình chuyển đối thông tin bản rõ sang.....

- A. Không được quyền truy xuất
- B. Dạng mã hóa (Encryption).
- C. Phủ nhận.
- D. Dạng từ chối dịch vụ.

**Đáp án:** B

### B-074
<!-- {"id":"B-074","bo":"B","so_goc":"74","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tính không chối cãi (Nonreputation) nghĩa là trong quá trình trao đổi thông tin, các thực thể tham gia ....

- A. Không thể chối bỏ các thao tác đã được thực hiện.
- B. Không được quyền truy xuất.
- C. Phủ nhận các thao tác đã được thực hiện.
- D. Từ chối dịch vụ.

**Đáp án:** A

### B-075
<!-- {"id":"B-075","bo":"B","so_goc":"75","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Firewall là một hệ thống kiểm soát, ngăn chặn .....

- A. Quyền truy xuất thông tin.
- B. Đột nhập bất hợp pháp từ bên ngoài vào hệ thống
- C. Sử dụng tài nguyên của mạng.
- D. Gián điệp.

**Đáp án:** B

### B-076
<!-- {"id":"B-076","bo":"B","so_goc":"76","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về truyền dữ liệu theo phương thức liên kết là:

- A. Độ tin cậy thấp.
- B. Loại bỏ các gói tin trùng nhau khi nhận
- C. Kiểm soát luồng.
- D. Kiểm soát lỗi.

**Đáp án:** A _(chưa chắc chắn)_

### B-077
<!-- {"id":"B-077","bo":"B","so_goc":"77","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về truyền dữ liệu theo phương thức hướng liên kết:

- A. Độ tin cậy cao, không xác nhận.
- B. Có xác nhận, không kiểm soát lỗi, kiểm soát luồng.
- C. Không cần độ tin cậy cao, chất lượng dịch vụ thấp.
- D. Có độ tin cậy cao, đảm bảo chất lượng dịch vụ và có xác nhận

**Đáp án:** D

### B-078
<!-- {"id":"B-078","bo":"B","so_goc":"78","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng nói cấu trúc vật lý của mạng là:

- A. Các dịch vụ mạng.
- B. Cấu hình mạng (Topology )
- C. Phương tiện truyền
- D. Giao thức mạng (Protocol).

**Đáp án:** B

### B-079
<!-- {"id":"B-079","bo":"B","so_goc":"79","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói mạng có cấu trúc điểm- điểm là.

- A. Nối từng cặp node lại với nhau theo một hình học xác định.
- B. Mạng lưu và gửi tiếp (Store - and - Forward).
- C. Mạng quảng bá.
- D. Các node trung gian: tiếp nhận, lưu trữ tạm thời và gửi tiếp thông tin.

**Đáp án:** A

### B-080
<!-- {"id":"B-080","bo":"B","so_goc":"80","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về nhược điểm của mạng có cấu trúc điểm- điểm (Point to Point):

- A. Hiệu suất sử dụng đường truyền thấp. Chiếm dụng nhiều tài nguyên
- B. Độ trễ lớn, tốn nhiều thời gian để thiết lập đường truyền và xử lý tại các node.
- C. Tốc độ trao đổi thông tin thấp.
- D. Khả năng đụng độ thông tin (Collision) thấp.

**Đáp án:** A _(chưa chắc chắn)_

### B-081
<!-- {"id":"B-081","bo":"B","so_goc":"81","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về đặc trưng của mạng quảng bá.

- A. Nối từng cặp node lại với nhau theo một hình học xác định.
- B. Tất cả các node cùng truy nhập chung trên một đường truyền vật lý.
- C. Khả năng đụng độ thông tin (Collision) thấp.
- D. Các node trung gian: tiếp nhận, lưu trữ tạm thời và gửi tiếp thông tin.

**Đáp án:** B

### B-082
<!-- {"id":"B-082","bo":"B","so_goc":"82","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Những khẳng định nào sau đây là đúng khi nói về chức năng của giao thức:

- A. Điều khiển lưu lượng và điều khiển lỗi. Đồng bộ hoá và địa chỉ hoá.
- B. Đóng gói, phân đoạn và hợp lại. Điều khiển liên kết và giám sát.
- C. Tiếp nhận, lưu trữ, xử lý và trao đổi thông tin.
- D. Chia các tiến trình truyền thông thành nhiều lớp.

**Đáp án:** A _(chưa chắc chắn)_

### B-083
<!-- {"id":"B-083","bo":"B","so_goc":"83","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về mạng chuyển mạch kênh.

- A. Thiết lập liên kết và giải phóng liên kết giữa 2 thực thể.
- B. Thiết lập liên kết logic, truyền dữ liệu và giải phóng liên kết giữa 2 thực thể.
- C. Thiết lập liên kết vật lý, truyền dữ liệu và giải phóng liên kết giữa 2 thực thể.
- D. Truyền dữ liệu giữa 2 thực thể.

**Đáp án:** C

### B-084
<!-- {"id":"B-084","bo":"B","so_goc":"84","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về mạng chuyển mạch gói

- A. Gói tin lưu chuyển trên các kết nối vật lý.
- B. Gói tin lưu chuyển trên các kết nối logic.
- C. Gói tin lưu chuyển trên các kết nối logic hướng đích và trên một đường có thể có nhiều gói tin cùng lưu chuyển.
- D. Gói tin lưu chuyển độc lập hướng đích.

**Đáp án:** D _(chưa chắc chắn)_

### B-085
<!-- {"id":"B-085","bo":"B","so_goc":"85","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn khẳng định nào sau đây là đúng:

- A. Kỹ thuật datagram sử dụng trong các mạng chuyển mạch kênh.
- B. Kỹ thuật datagram sử dụng trong các mạng hướng liên kết
- C. Kỹ thuật datagram sử dụng trong các mạng không liên kết (Connectionless)
- D. Kỹ thuật datagram sử dụng trong các mạng X25.

**Đáp án:** C

### B-086
<!-- {"id":"B-086","bo":"B","so_goc":"86","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn các khẳng định nào sau đây là đúng:

- A. Kỹ thuật kênh ảo VC sử dụng trong các mạng chuyển gói X25.
- B. Kỹ thuật kênh ảo VC sử dụng trong các mạng chuyển mạch kênh.
- C. Kỹ thuật kênh ảo VC (Virtual Circuit) sử dụng trong các mạng không liên kết
- D. Kỹ thuật kênh ảo VC sử dụng trong các mạng hướng liên kết

**Đáp án:** D

### B-087
<!-- {"id":"B-087","bo":"B","so_goc":"87","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về độ dài gói tin cực đại MTU (Maximum Transfer Unit)....

- A. Có độ dài tuỳ ý.
- B. Trong các mạng khác nhau là khác nhau.
- C. Trong các mạng khác nhau là như nhau.
- D. Trong các mạng không quan tâm đến độ dài gói tin

**Đáp án:** B

### B-088
<!-- {"id":"B-088","bo":"B","so_goc":"88","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong kỹ thuật chuyển mạch kênh, trước khi trao đổi thông tin, hệ thống sẽ thiết lập kết nối giữa 2 thực thể bằng một.......

- A. Đường truyền logic.
- B. Đường ảo.
- C. Đường truyền vật lý.
- D. Kết nối ảo.

**Đáp án:** C

### B-089
<!-- {"id":"B-089","bo":"B","so_goc":"89","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kết nối liên mạng các mạng LAN, WAN, MAN độc lập với nhau bằng các thiết bị có chức năng........

- A. Định tuyến (Routing).
- B. Điều khiển liên kết.
- C. Kiểm soát lỗi, kiểm soát luồng.
- D. Điều khiển lưu lượng và đồng bộ hoá.

**Đáp án:** A

### B-090
<!-- {"id":"B-090","bo":"B","so_goc":"90","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong kỹ thuật kênh ảo, các gói tin lưu chuyển trên mạng sẽ nhanh hơn vì

- A. Thiết lập liên kết logic.
- B. Các gói tin được phân mảnh có độ dài phù hợp
- C. Các gói tin có thể được định tuyến ra khỏi vùng nghẽn
- D. Không cần phải định tuyến tại các node, nhưng sẽ khó thích ứng với nghẽn.

**Đáp án:** D

### B-091
<!-- {"id":"B-091","bo":"B","so_goc":"91","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong kỹ thuật datagram, nếu xẩy ra nghẽn thông tin.....

- A. Không cần phải định tuyến tại các node
- B. Các gói tin được đóng gói lại
- C. Có độ tin cậy cao, kiểm soát lỗi và kiểm soát luồng.
- D. Các gói tin có thể được định tuyến ra khỏi vùng nghẽn

**Đáp án:** D

### B-092
<!-- {"id":"B-092","bo":"B","so_goc":"92","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Các tầng của mô hình OSI theo thứ tự nào dưới đây ?.

- A. Vật lý, liên kết dữ liệu, mạng, vận tải, phiên, trình diễn và ứng dụng.
- B. Vật lý, liên kết dữ liệu, mạng, TCP, IP, phiên và ứng dụng.
- C. Vật lý, liên kết dữ liệu, vận tải, mạng, trình diễn, phiên và ứng dụng.
- D. Vật lý, liên kết dữ liệu, vận tải, mạng, phiên, trình diễn và ứng dụng.

**Đáp án:** A

### B-093
<!-- {"id":"B-093","bo":"B","so_goc":"93","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Gói dữ liệu trong một tầng bất kỳ gồm những thành phần nào ?.

- A. Một giao thức.
- B. Datagram
- C. Header.
- D. Dữ liệu của tầng kề trên.

**Đáp án:** C _(chưa chắc chắn)_

### B-094
<!-- {"id":"B-094","bo":"B","so_goc":"94","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Những thuật ngữ nào dùng để mô tả các đơn vị dữ liệu tại tầng mạng ?.

- A. Khung (Frame).
- B. Gói tin (Packet).
- C. Message
- D. Datagram.

**Đáp án:** D _(chưa chắc chắn)_

### B-095
<!-- {"id":"B-095","bo":"B","so_goc":"95","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng nào dưới đây cho phép nhiều thiết bị chia sẻ đường truyền ?.

- A. LLC
- B. MAC.
- C. Vật lý.
- D. Mạng.

**Đáp án:** B

### B-096
<!-- {"id":"B-096","bo":"B","so_goc":"96","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng nào dưới đây duy trì và giải phóng liên kết giữa các thiết bị truyền thông ?.

- A. LLC
- B. MAC
- C. Mạng.
- D. Vật lý.

**Đáp án:** A

### B-097
<!-- {"id":"B-097","bo":"B","so_goc":"97","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Điểm truy nhập dịch vụ SAP (Service Access Point) là gì ?

- A. Nơi hoạt động của các dịch vụ.
- B. Nơi trao cung cấp dịch vụ các tầng kề nhau.
- C. Giao diện của 2 tầng kề nhau
- D. Nơi cung cấp dịch vụ của tầng dưới cho các hoạt động tầng trên.

**Đáp án:** D

### B-098
<!-- {"id":"B-098","bo":"B","so_goc":"98","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng nào xác định giao diện giữa người sử dụng và môi trường OSI ?.

- A. Tầng ứng dụng
- B. Tầng vận chuyển
- C. Tầng trình bày
- D. Tầng phiên

**Đáp án:** A

### B-099
<!-- {"id":"B-099","bo":"B","so_goc":"99","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng nào dưới đây thiết lập, duy trì, huỷ bỏ “các giao dịch" giữa các thực thể đầu cuối ?.

- A. Tầng liên kết dữ liệu
- B. Tầng phiên
- C. Tầng mạng
- D. Tầng vật lý

**Đáp án:** B

### B-100
<!-- {"id":"B-100","bo":"B","so_goc":"100","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Tầng nào có liên quan đến các giao thức trao đổi dữ liệu ?.

- A. Tầng mạng
- B. Tầng vận chuyển
- C. Tầng liên kết dữ liệu
- D. Tầng vật lý

**Đáp án:** B _(chưa chắc chắn)_

### B-101
<!-- {"id":"B-101","bo":"B","so_goc":"101","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Phương pháp chuyển mạch nào sử dụng mạch ảo ?.

- A. Packet
- B. Message.
- C. Frame
- D. Bit

**Đáp án:** A

### B-102
<!-- {"id":"B-102","bo":"B","so_goc":"102","phan":null,"loai":"mot-dap-an","dap_an":"E","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng nào thực hiện việc chuyển giao các thông điệp giữa các tiến trình trên các thiết bị ?

- A. Tầng liên kết dữ liệu..
- B. Tầng phiên..
- C. Tầng ứng dụng.
- D. Tầng mạng.
- E. Tầng vận chuyển.

**Đáp án:** E

### B-103
<!-- {"id":"B-103","bo":"B","so_goc":"103","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào đúng:

- A. Băng thông mạng hiệu suất cao khi sử dụng phương thức truy nhập CSMA/CD
- B. Hiệu suất băng thông mạng cao khi sử dụng kỹ thuật chọn đường DIJKTRA.
- C. Hiệu suất băng thông mạng cao khi sử dụng kỹ thuật kết hợp 2 kỹ thuật trên..
- D. Hiệu suất băng thông mạng cao khi sử dụng kỹ thuật chọn đường BellMan Ford

**Đáp án:** C _(chưa chắc chắn)_

### B-104
<!-- {"id":"B-104","bo":"B","so_goc":"104","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Điều khiển các cuộc liên lạc là chức năng của tầng nào ?.

- A. Vật lý.
- B. Tầng trình bày.
- C. Tầng mạng.
- D. Tầng phiên.

**Đáp án:** D

### B-105
<!-- {"id":"B-105","bo":"B","so_goc":"105","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Trong các mạng quảng bá, tầng nào điều khiển việc truy nhập đường truyền.

- A. MAC (Medium Acces Sublayer)
- B. Tầng mạng (Network)
- C. LLC (Logical Link Control).
- D. Tầng liên kết dữ liệu (Data Link).

**Đáp án:** A

### B-106
<!-- {"id":"B-106","bo":"B","so_goc":"106","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kết nối nhiều mạng sử dụng các giao thức khác nhau bằng các.........

- A. Bộ chuyển tiếp
- B. Bộ định tuiyến.
- C. SONET.
- D. Cổng giao tiếp

**Đáp án:** D

### B-107
<!-- {"id":"B-107","bo":"B","so_goc":"107","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Mô hình OSI chia hoạt động truyền thông thành..... tầng.

- A. 3 tầng.
- B. 4 tầng
- C. 2 tầng.
- D. 7 tầng.

**Đáp án:** D

### B-108
<!-- {"id":"B-108","bo":"B","so_goc":"108","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về truyền dữ liệu theo phương thức không liên kết:

- A. Kiểm soát lỗi.
- B. Loại bỏ các gói tin trùng nhau khi nhận
- C. Kiểm soát luồng.
- D. Độ tin cậy thấp.

**Đáp án:** D

### B-109
<!-- {"id":"B-109","bo":"B","so_goc":"109","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về quá trình phân mảnh gói tin:

- A. Ảnh hưởng đến tốc độ trao đổi dữ liệu trong mạng.
- B. Làm tăng tính linh hoạt của mạng
- C. Làm giảm thời gian xử lý
- D. Tâng tốc độ trao đổi thông tin trong mạng

**Đáp án:** A

### B-110
<!-- {"id":"B-110","bo":"B","so_goc":"110","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về các loại thông báo lỗi của ICMP:

- A. Phát hiện và sửa lỗi
- B. Ảnh hưởng đến các bộ định tuyến khi xử lý gói IP
- C. Không ảnh hưởng gì đến các bộ định tuyến khi xử lý gói IP
- D. Ảnh hưởng đến tốc độ trao đổi dữ liệu trong mạng.

**Đáp án:** B _(chưa chắc chắn)_

### B-111
<!-- {"id":"B-111","bo":"B","so_goc":"111","phan":null,"loai":"nhieu-dap-an","dap_an":["C","D"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Những giao thức nào sau đây thuộc tầng vận chuyển (Transport Layer) trong mô hình TCP/IP ?

- A. IP
- B. ARP
- C. UDP
- D. TCP

**Đáp án:** C, D

### B-112
<!-- {"id":"B-112","bo":"B","so_goc":"112","phan":null,"loai":"nhieu-dap-an","dap_an":["A","B"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào sau đây thuộc tầng mạng (Internet Layer) trong mô hình TCP/IP ?

- A. ARP
- B. IP
- C. TCP
- D. FTP

**Đáp án:** A, B

### B-113
<!-- {"id":"B-113","bo":"B","so_goc":"113","phan":null,"loai":"nhieu-dap-an","dap_an":["A","B"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Giao thức IP có những chức năng nào sau đây ?

- A. Định tuyến các gói tin trên mạng
- B. Phân mảnh và hợp nhất các gói dữ liệu
- C. Kiểm soát luồng dữ liệu và kiểm soát lỗi
- D. Đóng gói và phân mảnh dữ liệu

**Đáp án:** A, B _(chưa chắc chắn)_

### B-114
<!-- {"id":"B-114","bo":"B","so_goc":"114","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Việt Nam được trung tâm thông tin Châu Á Thái bình dương APNIC phân địa chỉ IP thuộc lớp nào:

- A. Lớp C
- B. Lớp B
- C. Lớp D
- D. Lớp A

**Đáp án:** A

### B-115
<!-- {"id":"B-115","bo":"B","so_goc":"115","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức TCP hoạt động cùng tầng với những giao thức nào:

- A. ARP, RARP
- B. TELNET, FTP
- C. UDP
- D. IP, ARP

**Đáp án:** C

### B-116
<!-- {"id":"B-116","bo":"B","so_goc":"116","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Địa chỉ IP 203.162.0.11 thuộc địa chỉ lớp nào:

- A. Lớp C
- B. Lớp A
- C. Lớp B
- D. Lớp D

**Đáp án:** A

### B-117
<!-- {"id":"B-117","bo":"B","so_goc":"117","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
HTTP (Hypertex Transfer Protocol) là :

- A. Một thành phần tên miền.
- B. Giao thức ứng dụng cho phép các máy tính giao tiếp với nhau qua Web và có khả năng liên kết các trang Web với nhau.
- C. Giao diện Web.
- D. Giao thức tầng vận chuyển cho phép truyền tải các trang Web.

**Đáp án:** B

### B-118
<!-- {"id":"B-118","bo":"B","so_goc":"118","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào cung cấp tính năng vận chuyển gói tin có độ tin cậy cao :

- A. ARP
- B. TCP
- C. UDP
- D. IP

**Đáp án:** B

### B-119
<!-- {"id":"B-119","bo":"B","so_goc":"119","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về ngôn ngữ đánh dấu siêu văn bản (HyperText Markup Language):

- A. Giao diện Web.
- B. Là một thủ tục World Wide Web
- C. Phương thức liên kết các file văn bản.
- D. Là công cụ soạn thảo trang thông tin Web

**Đáp án:** D _(chưa chắc chắn)_

### B-120
<!-- {"id":"B-120","bo":"B","so_goc":"120","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về tên gọi loại máy chủ cung cấp dịch vụ thư điện tử:

- A. Web Server
- B. FTP Server
- C. Mail Server
- D. Proxy

**Đáp án:** C

### B-121
<!-- {"id":"B-121","bo":"B","so_goc":"121","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về đơn vị dữ liệu của tầng Process/Application:

- A. Packet (Gói dữ liệu)
- B. Segment/ Datagram (Đoạn/Bó dữ liệu)
- C. Message (Thông điệp )
- D. Frame (Khung dữ liệu).

**Đáp án:** C

### B-122
<!-- {"id":"B-122","bo":"B","so_goc":"122","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về kích thước lớn nhất của gói dữ liệu trong mạng.

- A. Thông điệp.
- B. Gói tin
- C. Thông tin điều khiển
- D. Đơn vị truyền cực đại MTU (Maximum Transfer Unit)

**Đáp án:** D

### B-123
<!-- {"id":"B-123","bo":"B","so_goc":"123","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Truyền dữ liệu theo phương thức không liên kết:

- A. Độ tin cậy thấp.
- B. Kiểm soát lỗi.
- C. Kiểm soát luồng.
- D. Loại bỏ các gói tin trùng nhau khi nhận

**Đáp án:** A

### B-124
<!-- {"id":"B-124","bo":"B","so_goc":"124","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về ưu điểm lớn nhất của các phương pháp dùng thẻ bài

- A. Khả năng phát hiện lỗi và kiểm soát luồng
- B. Cho phép truyền khối lượng dữ liệu khác nhau
- C. Có khả năng điều hoà lưu lượng trong mạng
- D. Lập chế độ ưu tiên cấp phát cho các trạm

**Đáp án:** C _(chưa chắc chắn)_

### B-125
<!-- {"id":"B-125","bo":"B","so_goc":"125","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về cơ chế điều khiển lỗi:

- A. LLC
- B. Tranh chấp.
- C. CRC
- D. Truyền đồng bộ.

**Đáp án:** C

### B-126
<!-- {"id":"B-126","bo":"B","so_goc":"126","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về kỹ thuật sử dụng băng thông hiệu quả :

- A. Điều khiển luồng tốc độ đảm bảo.
- B. Điều khiển luồng cửa sổ động
- C. Điều khiển luồng tốc độ động
- D. Điều khiển luồng cửa sổ tĩnh

**Đáp án:** B

### B-127
<!-- {"id":"B-127","bo":"B","so_goc":"127","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về tính năng điều khiển luồng:

- A. Hướng liên kết, không báo nhận.
- B. Không liên kết, có báo nhận.
- C. Không liên kết, không báo nhận.
- D. Hướng liên kết, có báo nhận

**Đáp án:** D _(chưa chắc chắn)_

### B-128
<!-- {"id":"B-128","bo":"B","so_goc":"128","phan":null,"loai":"nhieu-dap-an","dap_an":["A","B","C"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về chức năng của Token BUS

- A. Loại bỏ một trạm không còn nhu cầu truyền dữ liệu ra khỏi vòng logic.
- B. Quản lý lỗi, khởi tạo vòng logic, khôi phục dữ liệu bị mất do gẫy vòng logic.
- C. Bổ sung định kỳ các trạm ngoài vòng logic nếu có nhu cầu truyền dữ liệu.
- D. Thêm một trạm không còn nhu cầu truyền dữ liệu vào vòng logic.

**Đáp án:** A, B, C _(chưa chắc chắn)_

### B-129
<!-- {"id":"B-129","bo":"B","so_goc":"129","phan":null,"loai":"nhieu-dap-an","dap_an":["B","D"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về nguyên nhân phá vỡ hệ thống trong mạng Token RING:

- A. Khôi phục dữ liệu bị mất do gẫy vòng logic
- B. Thẻ bài “bận” lưu chuyển không dừng trên vòng
- C. Khởi tạo vòng logic
- D. Một là mất thẻ bài.

**Đáp án:** B, D

### B-130
<!-- {"id":"B-130","bo":"B","so_goc":"130","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về phương pháp truy nhập đường truyền có cơ chế xác nhận ACK:

- A. TOKEN RING
- B. TOKEN BUS
- C. CSMA/CA
- D. CSMA/CD

**Đáp án:** A _(chưa chắc chắn)_

### B-131
<!-- {"id":"B-131","bo":"B","so_goc":"131","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về hiệu quả của phương pháp truy nhập đường truyền trong trường hợp tải nhẹ:

- A. CSMA/CD
- B. TOKEN BUS
- C. Cả 3 phương pháp kia đều đúng.
- D. TOKEN RING

**Đáp án:** A

### B-132
<!-- {"id":"B-132","bo":"B","so_goc":"132","phan":null,"loai":"nhieu-dap-an","dap_an":["C","D"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về những đặc điểm kỹ thuật cơ bản của Ethernet:

- A. Vận tốc truyền tối đa 100Mbps
- B. Phương pháp truy nhập TOKEN RING
- C. Cấu hình Bus / Star hoặc lai ghép Bus -Star
- D. Sử dụng cáp đồng trục mảnh, cáp đồng trục dày, cáp xoắn đôi, cáp quang ...

**Đáp án:** C, D

### B-133
<!-- {"id":"B-133","bo":"B","so_goc":"133","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về chuẩn IEEE 802 định nghĩa tiêu chuẩn cho những tầng nào trong mô hình OSI ?.

- A. Tầng Transport và tầng Network
- B. Tầng Network và tầng Datalink
- C. Tầng Application và Presentation
- D. Tầng Physical và tầng Datalink

**Đáp án:** D

### B-134
<!-- {"id":"B-134","bo":"B","so_goc":"134","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Tầng con điều khiển truy nhập MAC là con của tầng nào trong OSI ?.

- A. Physical và tầng
- B. Datalink
- C. Network
- D. Application

**Đáp án:** B

### B-135
<!-- {"id":"B-135","bo":"B","so_goc":"135","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Phương pháp truy nhập nào dưới đây lắng nghe lưu thông mạng trên đường truyền trước khi truyền dữ liệu ?.

- A. CSMA/CD
- B. CSMA/CA
- C. Token RING
- D. Token BUS

**Đáp án:** A _(chưa chắc chắn)_

### B-136
<!-- {"id":"B-136","bo":"B","so_goc":"136","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Chuẩn nào dưới đây đặc tả về chuẩn kiến trúc mạng cục bộ cho Ethernet, bao gồm các chuẩn tầng vật lý và tầng con MAC.

- A. IEEE802.2.
- B. IEEE802.3.
- C. Token Bus
- D. Token Ring

**Đáp án:** B

### B-137
<!-- {"id":"B-137","bo":"B","so_goc":"137","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về giao diện ISDN:

- A. Giao diện giữa môi trường vật lý với môi trường mạng.
- B. Giao diện giữa các tầng, cung cấp các điểm truy nhập dịch vụ.
- C. Giao diện BRI (Basic Rate Interface); giao diện PRI (Primary Rate Interface).
- D. Giao diện giữa người sử dụng với môi trường mạng.

**Đáp án:** C

### B-138
<!-- {"id":"B-138","bo":"B","so_goc":"138","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hoạt động trong tầng Datalink của X25, có:

- A. Giao thức LAP-D và LAP - F
- B. Giao thức LAP-B
- C. Giao thức HDLC
- D. Giao thức LAP-B và LAP - F

**Đáp án:** B

### B-139
<!-- {"id":"B-139","bo":"B","so_goc":"139","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hoạt động trong tầng Datalink Frame Relay, có:

- A. Giao thức HDLC
- B. Giao thức LAP-D và LAP - F.
- C. Giao thức LAP-B và LAP - F
- D. Giao thức LAP- F

**Đáp án:** B _(chưa chắc chắn)_

### B-140
<!-- {"id":"B-140","bo":"B","so_goc":"140","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Cấu trúc khung thông tin của Frame Relay đơn giản hơn so với khung của X.25, vì :

- A. Không sử dụng các thủ tục điều khiển lưu lượng, điều khiển lỗi của tầng mạng.
- B. Không sử dụng các thủ tục kiểm soát lỗi, kiểm soát luồng và phân đoạn dữ liệu.
- C. Thực hiện việc chọn đường đơn giản.
- D. Sử dụng một phần các chức năng ở tầng 2 và không có Header của tầng mạng.

**Đáp án:** B _(chưa chắc chắn)_

### B-141
<!-- {"id":"B-141","bo":"B","so_goc":"141","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kích thước phần dữ liệu (User Data) trong khung Frame Relay tối đa

- A. 1500 bytes.
- B. 128 bytes.
- C. 4096 bytes
- D. 2048 byte

**Đáp án:** C

### B-142
<!-- {"id":"B-142","bo":"B","so_goc":"142","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Khẳng định nào sau đây là đúng khi nói về đặc trưng cơ bản SMDS:

- A. Dịch vụ chuyển mạch gói không liên kết, có tính bảo mật cao
- B. Là một mạng xương sồng.
- C. Là một công nghệ.
- D. Phát triển trên công nghệ chuyển mạch gói

**Đáp án:** A _(chưa chắc chắn)_

### B-143
<!-- {"id":"B-143","bo":"B","so_goc":"143","phan":null,"loai":"nhieu-dap-an","dap_an":["A","B","D"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Những thực thể nào dưới đây là giao thức của WAN

- A. SLIP
- B. Frame Relay
- C. IEEE 802.6
- D. X25

**Đáp án:** A, B, D _(chưa chắc chắn)_

### B-144
<!-- {"id":"B-144","bo":"B","so_goc":"144","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về đặc tính để phân biệt một tế bào và một gói tin.

- A. Các tế bào không có địa chỉ vật lý.
- B. Các gói tin có độ dài cố định
- C. Các tế bào nhỏ hơn một gói tin.
- D. Các tế bào có độ dài cố định

**Đáp án:** D

### B-145
<!-- {"id":"B-145","bo":"B","so_goc":"145","phan":null,"loai":"nhieu-dap-an","dap_an":["C","D"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về giao thức sử dụng trên cáp sợi quang.

- A. X25
- B. Frame Relay
- C. SONET
- D. FDDI

**Đáp án:** C, D

### B-146
<!-- {"id":"B-146","bo":"B","so_goc":"146","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Giao thức nào phù hợp nhất cho việc giao vận dữ liệu quan trọng về mặt thời gian:

- A. ATM
- B. X25.
- C. Frame Relay
- D. IEEE 802.5

**Đáp án:** A

### B-147
<!-- {"id":"B-147","bo":"B","so_goc":"147","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Kích thước tế bào ATM Cell là:

- A. 48 bytes
- B. 128 bytes
- C. 53 bytes
- D. 64 bytes

**Đáp án:** C

### B-148
<!-- {"id":"B-148","bo":"B","so_goc":"148","phan":null,"loai":"nhieu-dap-an","dap_an":["A","C"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Những khẳng định nào sau đây là đúng khi nói về họ các công nghệ xDSL:

- A. VDSL; ADSL
- B. Frame Relay.
- C. IDSL; HDSL
- D. ISDN

**Đáp án:** A, C

### B-149
<!-- {"id":"B-149","bo":"B","so_goc":"149","phan":null,"loai":"nhieu-dap-an","dap_an":["A","C"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Những khẳng định nào sau đây là đúng khi nói về các phương pháp mã hóa đường truyền sử dụng trong công nghệ xDSL:

- A. Phương pháp điều chế biên độ và pha triệt sóng mang CAP
- B. Phương pháp đa truy nhập
- C. Phương pháp đa âm tần rời rạc DMT
- D. Phương pháp phân chia theo thời gian.

**Đáp án:** A, C

### B-150
<!-- {"id":"B-150","bo":"B","so_goc":"150","phan":null,"loai":"nhieu-dap-an","dap_an":["A","D"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Những khẳng định nào sau đây là đúng khi nói về các phương pháp chống nhiễu trong kỹ thuật DSL

- A. Phương pháp triệt tiếng vọng
- B. Phương pháp chống suy hao
- C. Phương pháp chống suy hao
- D. Chống xuyên nhiễu

**Đáp án:** A, D _(chưa chắc chắn)_

### B-151
<!-- {"id":"B-151","bo":"B","so_goc":"151","phan":null,"loai":"nhieu-dap-an","dap_an":["A","B","D"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Những khẳng định nào sau đây là đúng khi nói về các ưu điểm của truyền thoại qua mạng chuyển mạch gói

- A. Kết hợp các dịch vụ thoại, số liệu, video trên một mạng duy nhất
- B. Sử dụng hiệu quả băng thông với chất lượng dịch vụ QoS chấp nhận được.
- C. Cung cấp đa dịch vụ, đa phương tiện.
- D. Tiết kiệm chi phí đầu tư hạ tầng mạng và chi phí sử dụng dịch vụ

**Đáp án:** A, B, D _(chưa chắc chắn)_

### B-152
<!-- {"id":"B-152","bo":"B","so_goc":"152","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về chất lượng dịch vụ QoS

- A. Suy hao , mất gói và nhiễu tín hiệu .
- B. Suy hao ,yêú tín hiệu, mất gói .
- C. Trễ , trượt , mất gói .
- D. Trễ , suy hao, mất gói .

**Đáp án:** C

### B-153
<!-- {"id":"B-153","bo":"B","so_goc":"153","phan":null,"loai":"nhieu-dap-an","dap_an":["A","B","D"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Những khẳng định nào sau đây là đúng khi nói về các mô hình truyền thoại qua mạng chuyển mạch gói:

- A. Voice over ATM - VoATM
- B. Voice over Internet Protocol - VoIP
- C. Voice over Ethernet Protocol
- D. Voice over Frame Relay - VoFR

**Đáp án:** A, B, D

### B-154
<!-- {"id":"B-154","bo":"B","so_goc":"154","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Những khẳng định nào sau đây là đúng khi nói về hạn chế của MPLS:

- A. Không cung cấp dịch vụ đầu cuối (End-Point)
- B. Chất lượng dịch vụ Qos không cao.
- C. Không cung cấp các dịch vụ đa phương tiện, đa dịch vụ.
- D. Lỗi đường truyền cao hơn các công nghệ khác, giảm đi độ tin cậy.

**Đáp án:** A _(chưa chắc chắn)_

### B-155
<!-- {"id":"B-155","bo":"B","so_goc":"155","phan":null,"loai":"nhieu-dap-an","dap_an":["C","D"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Những khẳng định nào sau đây là đúng khi nói về đặc trưng cơ bản của công nghệ chuyển mạch mềm:

- A. Dựa trên công nghệ chuyển mạch kênh.
- B. Dựa trên công nghệ lập trình hướng đối tượng
- C. Phần mềm không phụ thuộc vào phần cứng chuyển mạch
- D. Có khả năng liên kết các trình ứng dụng.

**Đáp án:** C, D _(chưa chắc chắn)_

### B-156
<!-- {"id":"B-156","bo":"B","so_goc":"156","phan":null,"loai":"nhieu-dap-an","dap_an":["B","C"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Những khẳng định nào sau đây là đúng khi nói về những ưu điểm của công nghệ chuyển mạch mềm:

- A. Liên kết các mạng LAN, MAN và WAN
- B. Tích hợp và phát triển các phần mềm thông minh
- C. Tích hợp các dịch vụ mới, cho phép người sử dụng có thể tự phát triển ứng dụng và dịch vụ.
- D. Kích thước các gói tin cố định

**Đáp án:** B, C _(chưa chắc chắn)_

### B-157
<!-- {"id":"B-157","bo":"B","so_goc":"157","phan":null,"loai":"nhieu-dap-an","dap_an":["A","B"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Những khẳng định nào sau đây là đúng khi nói về ưu điểm kiến trúc phân lớp NGN:

- A. Phát triển các dịch vụ mới không phụ thuộc vào các nhà khai thác mạng.
- B. Sự thay đổi hay nâng cấp công nghệ một lớp không ảnh hưởng đến mạng.
- C. Tích hợp và phát triển các phần mềm thông minh
- D. Chuyển mạch phân tán, xử lý vấn đề tắc nghẽn

**Đáp án:** A, B _(chưa chắc chắn)_

### B-158
<!-- {"id":"B-158","bo":"B","so_goc":"158","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về phương thức vi phạm an toàn thông tin:

- A. Bắt gói, thụ động.
- B. Thụ động, quyền truy nhập.
- C. Thụ động, chủ động.
- D. Chủ động, quyền truy nhập.

**Đáp án:** C

### B-159
<!-- {"id":"B-159","bo":"B","so_goc":"159","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Những khẳng định nào sau đây là đúng khi nói về đặc trưng kỹ thuật của an toàn mạng:

- A. Xác thực, tính khả dụng, tính bảo mật.
- B. Tính khống chế, tính chối cãi, tính toàn vẹn
- C. Tính khống chế, tính không thể chối cãi.
- D. Xác thực, tính khả dụng, tính bảo mật, tính toàn vẹn

**Đáp án:** D

### B-160
<!-- {"id":"B-160","bo":"B","so_goc":"160","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Những khẳng định nào sau đây là đúng khi nói về biện pháp bảo đảm tính toàn vẹn thông tin trên mạng:

- A. Các biện pháp bảo vệ vật lý.
- B. Kiểm tra sao chép, sửa đổi.
- C. Phương pháp phát hiện lỗi và sửa lỗi, biện pháp kiểm tra mật mã
- D. Chữ ký điện tử, tính xác thực của thông tin.

**Đáp án:** C _(chưa chắc chắn)_

### B-161
<!-- {"id":"B-161","bo":"B","so_goc":"161","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Những khẳng định nào sau đây là đúng khi nói về các loại lỗ hổng bảo mật an toàn hệ thống :

- A. Lổ hổng loại A, B, C, D
- B. Lỗ hổng loại từ chối dịch vụ
- C. Lỗ hổng loại DOS, DDOS
- D. Lỗ hổng loại A, B, C

**Đáp án:** D _(chưa chắc chắn)_

### B-162
<!-- {"id":"B-162","bo":"B","so_goc":"162","phan":null,"loai":"nhieu-dap-an","dap_an":["A","B","D"],"nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Những khẳng định nào sau đây là đúng khi nói về các phương thức tấn công mạng phổ biến:

- A. Bẻ khoá (Password Cracker), Trojans
- B. Sniffer có khả năng "đánh hơi" "tóm bắt" các thông tin lưu chuyển trên mạng.
- C. Xây dựng một chính sách bảo vệ mật khẩu
- D. Scanner đáp ứng (Response) phát hiện số hiệu cổng (Port) TCP/UDP

**Đáp án:** A, B, D

### B-163
<!-- {"id":"B-163","bo":"B","so_goc":"163","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Khẳng định nào sau đây là đúng khi nói về những chức năng của Firewall:

- A. Quản lý các giao dịch qua mạng
- B. Nội dung thông tin được lưu trữ trên bức tường lửa.
- C. Mã hoá dữ liệu
- D. Lọc gói dữ liệu vào/ra. Quản lý truy xuất thông tin thác đi vào/ra

**Đáp án:** D

### B-164
<!-- {"id":"B-164","bo":"B","so_goc":"164","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Mục tiêu kết nối các máy tính thành mạng là cung cấp các ......... đa dạng, chia sẻ tài nguyên chung và giảm bớt các chi phí về đầu tư trang thiết bị.

- A. Tài nguyên mạng.
- B. Mục tiêu mạng.
- C. Thiết bị mạng.
- D. Dịch vụ mạng.

**Đáp án:** D

### B-165
<!-- {"id":"B-165","bo":"B","so_goc":"165","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Loại cáp xoắn đôi có vỏ bọc ít bị .......và có tốc độ truyền cao với khoảng cách xa so với cáp xoắn đôi không vỏ bọc.

- A. Độ trễ.
- B. Nhiễu.
- C. Suy giảm tín hiệu.
- D. Mất tín hiệu.

**Đáp án:** B

### B-166
<!-- {"id":"B-166","bo":"B","so_goc":"166","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Cáp sợi quang truyền tín hiệu dữ liệu ........... dưới dạng xung ánh sáng..

- A. Số (Digital)
- B. Số và tương tự.
- C. Âm tần
- D. Tương tự (Analog).

**Đáp án:** A

### B-167
<!-- {"id":"B-167","bo":"B","so_goc":"167","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Cáp sợi quang không thể bị ..........

- A. Nhiễu.
- B. Đặt máy nghe trộm
- C. Suy hao
- D. Suy giảm tín hiệu

**Đáp án:** A _(chưa chắc chắn)_

### B-168
<!-- {"id":"B-168","bo":"B","so_goc":"168","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Cáp sợi quang có khả năng truyền dữ liệu với dung lượng lớn, tốc độ cao hơn so với các loại cáp ...........

- A. Cáp đồng trục đồng trục.
- B. Cáp xoắn đôi có vỏ bọc
- C. Cáp xoắn đôi không vỏ bọc.
- D. Cáp xoắn đôi có vỏ bọc, không vỏ bọc và cáp đồng trục đồng trục.

**Đáp án:** D

### B-169
<!-- {"id":"B-169","bo":"B","so_goc":"169","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Nhược điểm của mạng kiểu điểm - điểm là hiệu suất sử dụng đường truyền thấp. Chiếm dụng nhiều tài nguyên và .... để thiết lập đường truyền để xử lý tại các node. Vì vậy tốc độ trao đổi thông tin thấp.

- A. Đụng độ (Collision)
- B. Tài nguyên
- C. Tiêu tốn nhiều thời gian
- D. Độ trễ lớn.

**Đáp án:** C

### B-170
<!-- {"id":"B-170","bo":"B","so_goc":"170","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Trong mạng kiểu quảng bá (Point to Multipoint, Broadcasting) tất cả các node ....... chung trên một đường truyền vật lý.

- A. Tiếp nhận thông tin
- B. Nghẽn thông tin
- C. Đụng độ thông tin
- D. Truy nhập

**Đáp án:** D

### B-171
<!-- {"id":"B-171","bo":"B","so_goc":"171","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Trong quá trình trao đổi thông tin, tại bên phát, các gói dữ liệu được thêm vào một số thông tin điều khiển. Quá trình này gọi là quá trình .........

- A. Đóng gói (Encapsulation)
- B. Chia gói.
- C. Gỡ bỏ.
- D. Hợp nhất.

**Đáp án:** A

### B-172
<!-- {"id":"B-172","bo":"B","so_goc":"172","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Bên phát, dữ liệu được các giao thức ở các tầng thấp cắt hành những gói có kích thước cố định. Quá trình này gọi là quá trình ..... Ngược với bên phát, bên thu, dữ liệu cần phải được hợp lai thành thông điệp thích hợp ở tầng ứng dụng (Application).

- A. Hợp lại
- B. Đóng gói (Encapsulation)
- C. Gỡ bỏ.
- D. Phân đoạn

**Đáp án:** D

### B-173
<!-- {"id":"B-173","bo":"B","so_goc":"173","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Truyền dữ liệu theo phương thức .... không yêu cầu có độ tin cậy cao, không yêu cầu chất lượng dịch vụ và không yêu cầu xác nhận. Ngược lại, truyền theo phương thức kênh ảo yêu cầu có độ tin cậy cao, đảm bảo chất lượng dịch vụ và có xác nhận.

- A. Đường ảo (Virtual Path)
- B. Hướng liên kết
- C. Không liên kết
- D. Kênh ảo

**Đáp án:** C

### B-174
<!-- {"id":"B-174","bo":"B","so_goc":"174","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Trong mạng chuyển mạch gói, các gói tin của một thông điệp có thể truyền độc lập trên nhiều tuyến hướng đích và các gói tin của nhiều thông điệp khác nhau có thể cùng truyền ....... tuyến liên mạng.

- A. Trên nhiều
- B. Trên các tuyến vật lý
- C. Trên một số.
- D. Trên một

**Đáp án:** D

### B-175
<!-- {"id":"B-175","bo":"B","so_goc":"175","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Giải phóng liên kết nghĩa là giải phóng các tài nguyên của hệ thống được cấp phát cho quá trình ......và truyền dữ liệu, sẵn sàng cấp phát cho liên kết tiếp theo.

- A. Phân mảnh và hợp nhất
- B. Thiết lập liên kết
- C. Đóng gói dữ liệu
- D. Duy trì liên kết

**Đáp án:** B

### B-176
<!-- {"id":"B-176","bo":"B","so_goc":"176","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Tầng ứng dụng (Application Layer) gồm nhiều ..... cung cấp các phương tiện cho người sử dụng truy cập vào môi trường mạng và cung cấp các dịch vụ phân tán.

- A. Dịch vụ
- B. Giao thức ứng dụng
- C. Các phương thức truyền thông
- D. Datagram

**Đáp án:** B

### B-177
<!-- {"id":"B-177","bo":"B","so_goc":"177","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Chức năng của tầng phiên là quản lý các cuộc liên lạc giữa các thực thể bằng cách thiết lập, duy trì, đồng bộ hoá và huỷ bỏ các phiên truyền thông giữa.......

- A. Thiết bị kết nối mạng
- B. Máy chủ
- C. Thực thể
- D. Các ứng dụng.

**Đáp án:** D

### B-178
<!-- {"id":"B-178","bo":"B","so_goc":"178","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Chức năng của các tầng trong mô hình OSI là được cung cấp dịch vụ bởi......và che dấu hoạt động dịch vụ của tầng kề trên.

- A. Tầng kề trên và tầng kề dưới.
- B. Chồng các giao thức
- C. Tầng kề dưới.
- D. Tầng kề trên.

**Đáp án:** C

### B-179
<!-- {"id":"B-179","bo":"B","so_goc":"179","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Trong mỗi một tầng,......... được thêm vào đầu hay cuối các gói dữ liệu.

- A. Thông tin điều khiển.
- B. Địa chỉ nguồn/địa chỉ đích.
- C. Địa chỉ vật lý của thiết bị.
- D. Tất cả thông tin trên.

**Đáp án:** A

### B-180
<!-- {"id":"B-180","bo":"B","so_goc":"180","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Mục đích của mỗi một tầng là cung cấp các dịch vụ cho ..... và bảo vệ cho tầng kề dưới khỏi những chi tiết về cách thức dịch vụ được thực hiện.

- A. Tầng kề dưới.
- B. Tầng MAC
- C. Tầng con LLC
- D. Tầng kề trên.

**Đáp án:** D

### B-181
<!-- {"id":"B-181","bo":"B","so_goc":"181","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Khi dữ liệu được chuyển từ tầng trên xuống tầng dưới kề nó, gói dữ liệu được bổ sung thêm thông tin điều khiển trong phần ........

- A. Địa chỉ đích.
- B. Mã tập hợp.
- C. Địa chỉ nguồn
- D. Header (tiêu đề gói).

**Đáp án:** D

### B-182
<!-- {"id":"B-182","bo":"B","so_goc":"182","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Một trong những chức năng của ....là chọn đường đi của dữ liệu từ node nguồn đến node đích.

- A. Tầng liên kết dữ liệu.
- B. Tầng LLC
- C. Tầng mạng.
- D. Tầng MAC.

**Đáp án:** C

### B-183
<!-- {"id":"B-183","bo":"B","so_goc":"183","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Các tầng được chồng lên nhau, trong mỗi tầng có nhiều thực thể thực hiện một số chức năng nhằm cung cấp một số ........, thủ tục cho các thực thể tầng trên hoạt động.

- A. Giao thức.
- B. Dịch vụ.
- C. Truyền thông.
- D. Liên kết

**Đáp án:** B

### B-184
<!-- {"id":"B-184","bo":"B","so_goc":"184","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Mỗi một lớp giao thức có hai đặc trưng, đặc trưng dịch vụ và đặc trưng ..... Đặc trưng dịch vụ.là các tham số dịch vụ trong các hàm nguyên thủy. Đặc trưng giao thức bao gồm khuôn dạng PDU, các tham số dịch vụ sử dụng cho mỗi một loại PDU và phương thức hoạt động của thực thể giao thức.

- A. Quá trình đóng gói
- B. Giao thức
- C. Khung dữ liệu
- D. Dịch vụ

**Đáp án:** B

### B-185
<!-- {"id":"B-185","bo":"B","so_goc":"185","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Tầng phiên cho phép người sử dụng trên các máy khác nhau thiết lập, duy trì, huỷ bỏ và đồng bộ ........ truyền thông giữa họ với nhau.

- A. Đồng bộ hoá.
- B. Trình diễn.
- C. Phiên
- D. Liên kết dữ liệu.

**Đáp án:** C

### B-186
<!-- {"id":"B-186","bo":"B","so_goc":"186","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Tầng mạng (Network Layer) thực hiện các chức năng chọn đường (Routing) cho các ....từ nguồn tới đích có thể trong cùng một mạng hoặc giữa các mạng khác nhau.

- A. Khung dữ liệu
- B. Thông tin điều khiển.
- C. Gói tin
- D. Giao thức.

**Đáp án:** C

### B-187
<!-- {"id":"B-187","bo":"B","so_goc":"187","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Tầng 2 thực hiện việc tạo các.. ..dữ liệu, truyền các khung tuần tự và xử lý các thông điệp xác nhận từ bên máy thu gửi về. Tháo gỡ các khung thành chuỗi bít không cấu trúc chuyển xuống tầng vật lý.

- A. Gói tin
- B. Datagram
- C. Khung (Frame)
- D. Thông điêp (Message)

**Đáp án:** C

### B-188
<!-- {"id":"B-188","bo":"B","so_goc":"188","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Tầng 2 bên thu, tái tạo ..... thành các khung thông tin. Thực hiện kiểm soát lỗi , kiểm soát lưồng, kiểm soát lưu lượng, ngăn không để nút nguồn gây “ ngập lụt” dữ liệu cho bên thu có tốc độ thấp hơn.

- A. Gói tin
- B. Byte
- C. Khung dữ liệu
- D. Chuỗi bít

**Đáp án:** D

### B-189
<!-- {"id":"B-189","bo":"B","so_goc":"189","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Tập hợp các giao thức mạng chuyển mạch gói .....

- A. X25
- B. Bộ chuyển tiếp
- C. Cổng giao tiếp
- D. SONET.

**Đáp án:** A

### B-190
<!-- {"id":"B-190","bo":"B","so_goc":"190","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Đơn vị dữ liệu giao thưc PDU (Protocol Data Unit) bao gồm ...... được thêm vào đầu đơn vị dữ liệu dịch vụ SDU.

- A. Thông tin về hoạt đông yêu cầu cung cấp dịch vụ
- B. Thông tin chọn đường.
- C. Thông tin về trạng thái của mạng.
- D. Thông tin điều khiển PCI.

**Đáp án:** D

### B-191
<!-- {"id":"B-191","bo":"B","so_goc":"191","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Hàm Indication được một thực thể chỉ báo yêu cầu cung cấp ....

- A. Kết nối logic.
- B. Bảng chọn đường
- C. Dịch vụ.
- D. Giao thức.

**Đáp án:** C

### B-192
<!-- {"id":"B-192","bo":"B","so_goc":"192","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Hàm Confirm được thực thể cung cấp dịch vụ sử dụng để xác nhận hoàn tất các thủ tục đã được yêu cầu từ trước bởi hàm dịch vụ nguyên thủy .....

- A. Indication
- B. Response.
- C. Request
- D. Connection

**Đáp án:** C

### B-193
<!-- {"id":"B-193","bo":"B","so_goc":"193","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Chức năng của tầng liên kết dữ liệu là kiến tạo ......., kiểm soát luồng và kiểm soát lỗi.

- A. Khung thông tin (Frames),
- B. Datagram
- C. Gói tin (Packet)
- D. Thông điệp (Message)

**Đáp án:** A

### B-194
<!-- {"id":"B-194","bo":"B","so_goc":"194","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Chức năng tầng ....... là đảm bảo các yêu cầu truyền/nhận các chuỗi bít qua các phương tiện vật lý.

- A. Vận chuyển
- B. Mạng
- C. Vật lý
- D. Liên kết dữ liệu

**Đáp án:** C

### B-195
<!-- {"id":"B-195","bo":"B","so_goc":"195","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: IP Header được thêm vào đầu các gói tin và được...... tầng liên kết dữ liệu truyền theo dạng khung dữ liệu (Frame).

- A. Liên kết logic
- B. Giao thức.
- C. Dịch vụ
- D. Gói tin

**Đáp án:** C _(chưa chắc chắn)_

### B-196
<!-- {"id":"B-196","bo":"B","so_goc":"196","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: IP cung cấp các dịch vụ Datagram, kết nối các mạng con thành liên mạng, truyền dữ liệu theo phương thức.... Thực hiện định địa chỉ và chọn đường.

- A. Chuyển mạch kênh các bit không cấu trúc.
- B. Chuyển mạch gói IP Datagram
- C. Hướng liên kết, thực hiện 3 giai đoạn
- D. Không liên kết, thực hiện truyền sữ liệu

**Đáp án:** D _(chưa chắc chắn)_

### B-197
<!-- {"id":"B-197","bo":"B","so_goc":"197","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Một gói ARP Request gửi quảng bá cho tất cả các node yêu cầu tìm kiếm địa chỉ vật lý và trả lời.bằng một ....

- A. Gói tin có xác nhận và chứa địa chỉ IP
- B. Gói ARP Rely có chứa địa chỉ IP.
- C. Yêu cầu kết nối logic
- D. Gói ARP Rely có chứa địa chỉ vật lý.

**Đáp án:** D

### B-198
<!-- {"id":"B-198","bo":"B","so_goc":"198","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Mục tiêu kết nối các máy tính thành mạng là cung cấp các ..... đa dạng, chia sẻ tài nguyên chung và giảm bớt các chi phí về đầu tư trang thiết bị.

- A. Mục tiêu mạng.
- B. Tài nguyên mạng.
- C. Thiết bị mạng.
- D. Dịch vụ mạng.

**Đáp án:** D

### B-199
<!-- {"id":"B-199","bo":"B","so_goc":"199","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: TCP/IP (Transmission Control Protocol/Internet Protocol) là chồng ...... cùng hoạt động nhằm cung cấp các phương tiện truyền thông liên mạng.

- A. Dịch vụ.
- B. Truyền thông
- C. Ứng dụng.
- D. Giao thức.

**Đáp án:** D

### B-200
<!-- {"id":"B-200","bo":"B","so_goc":"200","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Tầng vận chuyển Host to Host thực hiện kết nối giữa hai máy chủ trên mạng bằng các giao thức....

- A. TCP và IP
- B. ARP và RARP
- C. TCP và UDP.
- D. TCP và ARP

**Đáp án:** C

### B-201
<!-- {"id":"B-201","bo":"B","so_goc":"201","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Giao thức TCP là giao thức hướng liên kết.....

- A. Truyền dữ liệu có không tin cậy
- B. Kiểm soát lỗi và kiểm soát luồng
- C. Truyền dữ liệu có độ tin cậy cao
- D. Truyền lại các gói tin đã mất

**Đáp án:** C

### B-202
<!-- {"id":"B-202","bo":"B","so_goc":"202","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Giao thức IP là giao thức không liên kết, cung cấp địa chỉ logic cho giao diện vật lý của mạng. Thực hiện việc....

- A. Thiết lập liên kết giữa các thực thể IP
- B. Chuyển đổi địa chỉ logic sang vật lý (MAC)
- C. Phân mảnh và đóng gói thông tin
- D. Thiết lập liên kết giữa các thực thể TCP

**Đáp án:** C

### B-203
<!-- {"id":"B-203","bo":"B","so_goc":"203","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Các tình huống bất thường trong quá trình IP hoạt động được giao thức... thống kê và báo cáo.

- A. TCP.
- B. RIP, OSPF, BGP
- C. TCP, UDP
- D. ICMP.

**Đáp án:** D

### B-204
<!-- {"id":"B-204","bo":"B","so_goc":"204","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Trong mô hình TCP/IP, dữ liệu chuyển từ tầng ứng dụng đến tầng vật lý, khi qua mỗi tầng ....được thêm vào trướcc phần dữ liệu.

- A. Header
- B. Hợp nhất
- C. Đóng gói
- D. Phân mảnh

**Đáp án:** A

### B-205
<!-- {"id":"B-205","bo":"B","so_goc":"205","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Quá trình thêm Header vào đầu gói tin khi qua mỗi tầng được gọi là.... Khi nhận dữ liệu sẽ diễn ra theo chiều ngược lại, qua mỗi tầng các gói tin sẽ tách bỏ Header thuộc nó trước khi chuyển dữ liệu lên tầng trên.

- A. Phân mảnh
- B. Đóng gói
- C. Hợp nhất
- D. Giao thức

**Đáp án:** B

### B-206
<!-- {"id":"B-206","bo":"B","so_goc":"206","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Trong quá trình đóng gói dữ liệu, nếu kích thước của một gói lớn hơn kích thước cho phép, tự động... ....thành nhiều gói nhỏ và thêm Header vào mỗi gói tin.

- A. Truyền lại các gói tin
- B. Hợp nhất
- C. Phân mảnh
- D. Đóng gói

**Đáp án:** C

### B-207
<!-- {"id":"B-207","bo":"B","so_goc":"207","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Nếu một mạng nhận dữ liệu từ một mạng khác, kích thước gói dữ liệu lớn hơn .... của nó, dữ liệu sẽ được chia thành nhiều gói nhỏ hơn để chuyển tiếp, quá trình này gọi là quá trình phân mảnh dữ liệu

- A. Đóng gói
- B. MTU
- C. Phân mảnh
- D. Thông điệp

**Đáp án:** B

### B-208
<!-- {"id":"B-208","bo":"B","so_goc":"208","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: UDP là giao thức ..... sử dụng cho các tiến trình không yêu cầu độ tin cậy cao, không có cơ chế xác nhận ACK, không đảm bảo chuyển giao các gói dữ liệu đến đích và theo đúng thứ tự và không thực hiện loại bỏ các gói tin trùng lặp.

- A. Hướng liên kết
- B. Không liên kết
- C. Không xác nhận
- D. Kiểm soat lỗi và kiểm soát luồng

**Đáp án:** B

### B-209
<!-- {"id":"B-209","bo":"B","so_goc":"209","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: TCP là một giao thức hướng liên kết, tức là trước khi truyền dữ liệu, thực thể … …thương lượng để thiết lập một kết nối logic tạm thời, tồn tại trong quá trình truyền số liệu.

- A. TCP phát và thực thể TCP thu
- B. TCP và UDP
- C. Không liên kết
- D. Hướng liên kết

**Đáp án:** A

### B-210
<!-- {"id":"B-210","bo":"B","so_goc":"210","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Thông thường, độ dài một gói dữ liệu IP lớn hơn nhiều lần độ dài khung dữ liệu trong tầng liên kết dữ liệu. Vì vậy cần thiết phải có cơ chế .. .

- A. Phân mảnh và đóng gói
- B. Phân mảnh khi phát và hợp nhất khi nhận.
- C. Kiểm soát luồng và kiểm soát lỗi
- D. Hợp nhất các gói tin

**Đáp án:** B

### B-211
<!-- {"id":"B-211","bo":"B","so_goc":"211","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Mục tiêu kết nối các máy tính thành mạng là cung cấp các ...... đa dạng, chia sẻ tài nguyên chung và giảm bớt các chi phí về đầu tư trang thiết bị.

- A. Tài nguyên mạng.
- B. Mục tiêu mạng.
- C. Dịch vụ mạng.
- D. Thiết bị mạng.

**Đáp án:** C

### B-212
<!-- {"id":"B-212","bo":"B","so_goc":"212","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: CSMA, giải thuật Non - Persistent tránh được ...... Tuy nhiên, có nhiều thời gian “chết” của đường truyền.

- A. Suy hao tín hiệu
- B. Tắc nghẽn .
- C. Xung đột
- D. Độ trễ

**Đáp án:** C

### B-213
<!-- {"id":"B-213","bo":"B","so_goc":"213","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Giải thuật 1- Persistent trong kỹ thuật CSMA giảm được...... nhưng khả năng xảy ra xung đột sẽ cao hơn.

- A. Tắc nghẽn trên đường truyền
- B. Suy hao tín hiệu
- C. Độ trễ các gói tin.
- D. Thời gian “chết” của đường truyền

**Đáp án:** D

### B-214
<!-- {"id":"B-214","bo":"B","so_goc":"214","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Giải thuật p- Persistent trong kỹ thuật CSMA có thể tối thiểu hoá được khả năng ...

- A. Xung đột và thời gian “chết” của đường truyền
- B. Giảm độ trễ và tránh xung đột
- C. Giảm xung đột và tránh được tắc nghẽn .
- D. Giảm độ trễ và thời gian “chết” của đường truyền

**Đáp án:** A

### B-215
<!-- {"id":"B-215","bo":"B","so_goc":"215","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Token BUS: để cấp phát đường truyền cho một trạm, một thẻ bài được lưu chuyển trên một....giữa các trạm có nhu cầu. Khi một trạm nhận được thẻ bài nó có quyền truy nhập đường truyền trong một thời gian xác định. Khi truyền hết dữ liệu hoặc hết thời gian cho phép, nó chuyển thẻ bài cho trạm tiếp theo.

- A. Kênh truyền logic
- B. Vòng logic
- C. Kênh truyền vật lý
- D. Vòng vật lý

**Đáp án:** B

### B-216
<!-- {"id":"B-216","bo":"B","so_goc":"216","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khảng định sau: Trong kỹ thuật Token BUS, một vòng logic được xác định bằng một chuỗi các trạm có........ Mỗi trạm được biết địa chỉ của trạm liền kề trước và kề sau nó. Trạm cuối cùng liền kề với trạm đầu tiên của vòng .Các trạm chưa có nhu cầu truyền thì không đưa vào vòng logic và chỉ có thể tiếp nhận dữ liệu.

- A. Thứ tự logic độc lập với thứ tự vật lý;
- B. Thư tự trạm liền kề trước và liền kề sau
- C. Thứ tự phụ thuộc với thứ tự vật lý.
- D. Một vòng vật lý độc lập với thứ tự logic

**Đáp án:** A

### B-217
<!-- {"id":"B-217","bo":"B","so_goc":"217","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Trong kỹ thuật Token Ring, sự quay về lại trạm nguồn của thẻ bài nhằm tạo ra ... Trạm đích gửi vào Header các thông tin về kết quả tiếp nhận: trạm đích không tồn tại hoặc không hoạt động; trạm đích không sao chép được dữ liệu; dữ liệu có lỗi.

- A. Cơ chế không xác nhận
- B. Cơ chế báo nhận tự nhiên
- C. Cơ chế kiểm soát lỗi và kiểm soát luồng
- D. Cơ tránh đụng độ thông tin và tắc nghẽn thông tin

**Đáp án:** B

### B-218
<!-- {"id":"B-218","bo":"B","so_goc":"218","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khảng định sau: Độ phức tạp của các các phương pháp Token lớn hơn nhiều so với CSMA/CD, xử lý đơn giản hơn. Trong điều kiện ..... hiệu suất của phương pháp thẻ bài không cao, vì trạm có thể đợi lâu mới đến lượt có thẻ bài. Ngược lại, phương pháp thẻ bài hiệu quả trong điều kiện tải nặng.

- A. Tải nhẹ
- B. Tải nặng.
- C. Không tải
- D. Có xung đột

**Đáp án:** A

### B-219
<!-- {"id":"B-219","bo":"B","so_goc":"219","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Ethernet có cấu hình Bus và Star - Bus, sử dụng phương pháp truy nhập ... Vận tốc truyền có thể đạt từ 10Mbps, 100Mbps đến 10Gbps với các loại cáp đồng trục mảnh, cáp đồng trục dày, cáp xoắn đôi, cáp quang ...

- A. CSMA/CD
- B. Bus và Ring
- C. Token Bus
- D. CSMA/CA

**Đáp án:** A

### B-220
<!-- {"id":"B-220","bo":"B","so_goc":"220","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Chuẩn ......đặc tả mạng cục bộ hình vòng (RING), sử dụng thẻ bài Token RING để điểu khiển truy nhập đường truyền. IEEE 802.5 bao gồm cả tầng vật lý và tầng con MAC.

- A. IEEE 802.3
- B. IEEE 802.5
- C. IEEE 802.4
- D. IEEE 802.2

**Đáp án:** B

### B-221
<!-- {"id":"B-221","bo":"B","so_goc":"221","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Mạng Ethernet theo chuẩn ……sử dụng cáp sợi quang, tốc độ truyền 10 Mb/s, phạm vi cáp 4km. Chuẩn này phân thành 3 dạng con: 10BASE-FL, 10BASE-FB và 10BASE-FP.

- A. 10BASE -F.
- B. 10BASE-FL
- C. 10BASE-FP.
- D. 10BASE-FB

**Đáp án:** A

### B-222
<!-- {"id":"B-222","bo":"B","so_goc":"222","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Chuẩn...... là chuẩn đặc tả mạng tích hợp dữ liệu và tiếng nói, giải thông tổng cộng là 16 Mb/s. Chuẩn này còn được gọi là Isochronous Ethernet (IsoEnet) và nó được thiết kế cho các môi trường có lượng lưu thông lớn.

- A. IEEE 802.9
- B. IEEE 802.3
- C. IEEE 802.5
- D. IEEE 802.11

**Đáp án:** A

### B-223
<!-- {"id":"B-223","bo":"B","so_goc":"223","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Cấu trúc mạng hình vòng là một chuỗi kết nối các node lại với nhau tạo thành vòng tròn. Vì vậy Ring LAN không phải là mạng ... như Ethernet. Công nghệ Ring LAN là số hoá, cơ chế cảm nhận sóng mang là tín hiệu tương tự. Ring LAN thường sử dụng chuẩn 802.5

- A. Số hoá (Digital)
- B. Tương tự (Analog).
- C. Quảng bá
- D. Điểm - điểm

**Đáp án:** C

### B-224
<!-- {"id":"B-224","bo":"B","so_goc":"224","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Khi đóng vai trò là một mạng xương sống (Backbone), FDDI liên kết các thiết bị mạng khác nhau như ... để tạo thành một mạng diện rộng WAN hoặc một mạng đô thi MAN

- A. Là một mạng WAN
- B. Các bộ tập trung
- C. Router, Switch, Brigde
- D. Các máy trạm và máy chủ

**Đáp án:** C

### B-225
<!-- {"id":"B-225","bo":"B","so_goc":"225","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Chức năng chủ yếu của một ..... là liên kết các mạng khác nhau về vật lý và chuyển đổi các gói tin từ mạng này sang mạng khác, quyết định đường đi của các gói đến node đích.

- A. Router
- B. Bridge
- C. Switched
- D. Repeater

**Đáp án:** A

### B-226
<!-- {"id":"B-226","bo":"B","so_goc":"226","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Mục tiêu chính của ISDN là chuẩn hoá tất cả các thiết bị đầu cuối, cho phép các phương tiện như âm thanh , hình ảnh, văn bản được tích hợp chung vào một mạng duy nhất. Nhằm sử dụng có hiệu quả các .. .. của mạng.

- A. Dịch vụ mạng
- B. Tài nguyên
- C. Đồng bộ hoá
- D. Chuẩn hoá;

**Đáp án:** B _(chưa chắc chắn)_

### B-227
<!-- {"id":"B-227","bo":"B","so_goc":"227","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: LAP-D thực hiện các chức năng cung cấp dịch vụ thiết lập một hay nhiều liên kết Data Link trên cùng kênh D cho các hoạt động của các thực thể .. .., tạo khung, kiểm soát đồng bộ, phát hiện lỗi và kiểm soát luồng

- A. Tầng mạng
- B. Giao thức mạng
- C. Dịch vụ
- D. Tầng vật lý

**Đáp án:** A

### B-228
<!-- {"id":"B-228","bo":"B","so_goc":"228","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Các giao thức tầng mạng X25 đảm bảo trao đổi thông tin có tỷ lệ lỗi thấp, với xác suất lớn các gói tin được gửi tới đích không có lỗi và đúng thứ tự. Công nghệ .... rất cần thiết đối với các đường truyền có độ tin cậy không cao.

- A. X25
- B. ATM
- C. Frame Relay
- D. Chuyển mạch gói

**Đáp án:** A

### B-229
<!-- {"id":"B-229","bo":"B","so_goc":"229","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Các giao thức mạng chuyển mạch gói X25 đặc tả các thủ tục quản lý lưu lượng, quản lý tắc nghẽn và xử lý lỗi, đảm bảo tính thống nhất, toàn vẹn thông tin trên đường truyền đã trở nên phức tạp, cồng kềnh, làm giảm .. .... trong mạng truyền dẫn quang.

- A. Quá trình xử lý lỗi
- B. Thông lượng
- C. Tắc nghẽn
- D. Tốc độ trao đổi thông tin

**Đáp án:** D _(chưa chắc chắn)_

### B-230
<!-- {"id":"B-230","bo":"B","so_goc":"230","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Dữ liệu trong tầng 3 của X.25 sẽ được chia thành các gói tin. Đầu mỗi gói được bổ sung phần Network Header. Các gói này sẽ được chuyển xuống tầng 2, các hàm chức năng của LAP-B sẽ bổ sung .. ....và các Flag vào mỗi gói tạo thành các khung LAP-B và các khung được chuyển xuống tầng vật lý để truyền đến đích.

- A. Khung
- B. Header
- C. Layer 2 Header .
- D. LAP-F

**Đáp án:** C

### B-231
<!-- {"id":"B-231","bo":"B","so_goc":"231","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Frame Relay loại bỏ hoàn toàn các thủ tục ở ...... trong mô hình OSI. Chỉ một số chức năng chính ở tầng 2 được thực hiện. Vì vậy tốc độ truyền trong mạng Frame Relay cao hơn nhiều so với X25.

- A. Tầng Vật lý
- B. Tầng liên kết dữ liệu
- C. Frame Relay
- D. Tầng mạng

**Đáp án:** D

### B-232
<!-- {"id":"B-232","bo":"B","so_goc":"232","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Mạng Frame Relay cung cấp ..... theo yêu cầu của người sử dụng, do đó cũng cho phép thuê bao có thể thực hiện được tất cả các loại truyền thông.

- A. Băng thông.
- B. Leseadline.
- C. Kênh truyền.
- D. Dịch vụ

**Đáp án:** A _(chưa chắc chắn)_

### B-233
<!-- {"id":"B-233","bo":"B","so_goc":"233","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: SMDS là một dịch vụ dữ liệu không liên kết. SMDS thiết lập một.......giữa thực thể nguồn và đích, các tế bào dữ liệu truyền đi một cách độc lập với nhau và không theo thứ tự.

- A. Hướng liên kết
- B. Liên kết vật lý
- C. Kênh ảo (Virtual Circuit)
- D. Kênh logic

**Đáp án:** D _(chưa chắc chắn)_

### B-234
<!-- {"id":"B-234","bo":"B","so_goc":"234","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Các Node mạng giao tiếp với thiết bị đầu cuối qua giao diện UNI và thiết bị chuyển mạch ATM giao tiếp với những thiết bị khác qua giao diện …..

- A. NNI (Network Network Interface).
- B. UNI (User Network Interface)
- C. PAD
- D. Router

**Đáp án:** A

### B-235
<!-- {"id":"B-235","bo":"B","so_goc":"235","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Kênh ảo và đường dẫn ảo có thể nhận diện qua các trường VCI và VPI trong Header của. ATM Trong một đường dẫn ảo có thể có nhiều kênh ảo và kênh ảo trong các đường dẫn ảo khác nhau có thể có cùng một VCI. Do đó một .... hoàn toàn có thể xác định bởi sự kết hợp giữa VPI và VCI.

- A. Kênh ảo
- B. Liên kết logic
- C. Gói tin
- D. Đường dẫn ảo.

**Đáp án:** A

### B-236
<!-- {"id":"B-236","bo":"B","so_goc":"236","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Ưu điểm nổi bật của ADSL là cho phép sử dụng đồng thời trên một đường dây thoại cho dịch vụ thoại và số liệu, vì ADSL truyền ở ..... (4400 Hz -1,1 MHz) không ảnh hưởng tới tín hiệu thoại.

- A. Miền tần số thoại
- B. Chế độ ưu tiên
- C. Miền tần số cao.
- D. Đồng thời

**Đáp án:** C

### B-237
<!-- {"id":"B-237","bo":"B","so_goc":"237","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Truyền thoại qua mạng chuyển mạch gói, tiết kiệm chi phí đầu tư hạ tầng mạng và chi phí sử dụng dịch vụ. Tận dụng được các mạng chuyển mạch gói có sẵn. Đặc biệt là mạng Internet để thực hiện các cuộc gọi đường dài có thể tiết kiệm được rất nhiều chi phí cuộc gọi so với việc thực hiện cuộc gọi thông qua mạng ...... thông thường.

- A. Chuyển mạch kênh.
- B. Frame Relay
- C. Chuyển mạch gói
- D. Mạng ISDN.

**Đáp án:** A

### B-238
<!-- {"id":"B-238","bo":"B","so_goc":"238","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Nguyên nhân gây trễ khi truyền thoại qua mạng chuyển mạch gói có thể do chờ đủ .... . để xử lý ở các bộ mã hóa; thời gian mã hóa và đóng gói dữ liệu; trễ khi truyền qua mạng và do các bộ đệm chống Jitter ở phía thu.

- A. Dữ liệu
- B. Mã hóa và đóng gói dữ liệu.
- C. Khung dữ liệu
- D. Gói tin;

**Đáp án:** A _(chưa chắc chắn)_

### B-239
<!-- {"id":"B-239","bo":"B","so_goc":"239","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Trượt là sự chênh lệch thời gian đến của các gói tin từ nguồn đến đích. Thời gian trượt tỷ lệ thuận với dung lượng của bộ đệm càng lớn thì thời gian gây trễ ra càng tăng. Việc tính toán dung lượng của bộ đệm thích hợp đối với từng hệ thống là rất cần thiết sao cho tránh được trượt mà thời gian trễ không làm giảm ....... của hệ thống.

- A. Độ trễ
- B. Thời gian
- C. Suy hao
- D. Chất lượng- QoS.

**Đáp án:** D

### B-240
<!-- {"id":"B-240","bo":"B","so_goc":"240","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Trong các mạng IP, không đảm bảo tất cả các gói tin đều đến đích an toàn và đúng thứ tự. Các gói tin có thể bị mất (Packet Loss) khi mạng bị quá tải .hay trong trường hợp.....hoặc do đường kết nối không đảm bảo.

- A. Chất lượng- QoS.
- B. Nghẽn mạng.
- C. Lưu thông.
- D. Quá tải

**Đáp án:** B

### B-241
<!-- {"id":"B-241","bo":"B","so_goc":"241","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Trong mạng VoFR, tổng đài PBX được kết nối với nhau bằng các kênh ảo. Tốc độ các kênh kết nối có thể thay đổi để thích ứng truyền thoại hay số liệu. Khi truyền thoại trong mạng. ... các gói dữ liệu thoại sẽ được ưu tiên hơn so với các gói dữ liệu khác.

- A. Mạng chuyển gói.
- B. Mạng chuyển mạch kênh
- C. Frame Relay
- D. Mạng ATM

**Đáp án:** C

### B-242
<!-- {"id":"B-242","bo":"B","so_goc":"242","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Chuẩn H.323 bao gồm các thành phần và giao thức sau : Báo hiệu cuộc gọi H.225; Điều khiển truyền thông H.245; Mã hoá và giải mã Audio G.711, G.722, G.723, G.728, G.729.; Mã hoá và giải mã Video H.271, H.263; chia sẻ dữ liệu- T.120 và Giao vận truyền thông........

- A. H.245; H.225
- B. RTP/RTCP.
- C. G.711, G.722
- D. H.271

**Đáp án:** B

### B-243
<!-- {"id":"B-243","bo":"B","so_goc":"243","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Nguyên tắc chuyển mạch nhãn MPLS như sau: Gói tin chưa được gán nhãn MPLS được chuyển đến LER để chuyển qua mạng ........; LER sẽ xác định và phân loại gói tin vào các lớp FEC. Header MPLS của gói tin sẽ được chèn thêm một hoặc nhiều nhãn trước gói tin. Sau đó, gói tin được chuyển đi trên hầm để đến Router tiếp theo trên đường đến đích.

- A. Chuyển mạch gói
- B. MPLS
- C. ATM
- D. Chuyển mạch kênh

**Đáp án:** B

### B-244
<!-- {"id":"B-244","bo":"B","so_goc":"244","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Cơ chế phân phối nhãn với mục đích trao đổi các thông tin liên kết nhãn trong mạng MPLS đảm bảo cho các bộ ... liền kề có thể cập nhật, duy trì và thống nhất với nhau về giá trị nhãn cho các FEC trong cơ sở dữ liệu nhãn.

- A. Gateway
- B. Bridge
- C. Định tuyến.
- D. Repeater

**Đáp án:** C

### B-245
<!-- {"id":"B-245","bo":"B","so_goc":"245","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Công nghệ chuyển mạch mềm có khả năng tích hợp và phát triển các phần mềm thông minh của các nhà cung cấp dịch vụ, khai thác tiềm năng của mạng trong tương lai. Và dễ dàng ...... dịch vụ mới từ nhà cung cấp thứ ba đồng thời cho phép người sử dụng có thể tự phát triển ứng dụng và dịch vụ.

- A. Tích hợp
- B. Phát triển
- C. Ứng dụng.
- D. Liên kết.

**Đáp án:** A _(chưa chắc chắn)_

### B-246
<!-- {"id":"B-246","bo":"B","so_goc":"246","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Hội tụ mạng là sự tích hợp nhiều công nghệ, phương tiện truy nhập và truyền thông, giao thức, tài nguyên dữ liệu và ứng dụng khác nhau trên một cơ sở hạ tầng và quản lý chung nhằm tạo ra ......., cung cấp đổng thời..nhiều loại hình dịch vụ với chất lượng cao, đáp ứng mọi nhu cầu của người sử dụng.

- A. Một cơ sở hạ tầng thông minh
- B. Mạng chuyển mạch gói mới
- C. Một mạng truyền thông mới.
- D. Mạng thông minh

**Đáp án:** C _(chưa chắc chắn)_

### B-247
<!-- {"id":"B-247","bo":"B","so_goc":"247","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Mô hình NGN của SIEMENS với tên gọi là SURPASS, có cấu trúc phân tán, có các cơ chế truy nhập đa dịch vụ, truyền tải trên IP/MPLS và giao diện quang, quản lý mạng SNMP trên nền JAVA/CORBA. Giao diện người sử dụng ...

- A. IP/MPLS
- B. Đa dịch vụ và đa phương tiện
- C. Đơn giản, dẽ sử dụng
- D. HTTP.

**Đáp án:** C _(chưa chắc chắn)_

### B-248
<!-- {"id":"B-248","bo":"B","so_goc":"248","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khảng định sau: Xác thực là các hoạt động kiểm tra tính xác thực của một thực thể giao tiếp trên mạng. Một thực thể có thể là ......

- A. Một phiên truyền thông.
- B. Password.
- C. Một người sử dụng
- D. Một người sử dụng, một chương trình, một thiết bị phần cứng.

**Đáp án:** D

### B-249
<!-- {"id":"B-249","bo":"B","so_goc":"249","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Toàn vẹn dữ liệu nghĩa là thông tin trong các kho dữ liệu hoặc trên đường truyền khi...... thì không thể tiến hành biến đổi một cách ngẫu nhiên hoặc cố ý.

- A. Được uỷ quyền
- B. Chưa được uỷ quyền
- C. Kiểm soát thao tác
- D. Được phép truy nhập

**Đáp án:** B

### B-250
<!-- {"id":"B-250","bo":"B","so_goc":"250","phan":null,"loai":"mot-dap-an","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Phương thức tấn công từ chối dịch vụ DoS (Dinal of Services). Mức nguy hiểm thấp, có thể làm ngưng trệ ........ hoặc chiếm quyền truy nhập.

- A. Phá hủy toàn bộ hệ thống.
- B. Không phá hỏng dữ liệu.
- C. Lộ thông tin
- D. Lộ thông tin.

**Đáp án:** B _(chưa chắc chắn)_

### B-251
<!-- {"id":"B-251","bo":"B","so_goc":"251","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Lổ hổng loại B cho phép người sử dụng ....... Mức nguy hiểm trung bình. Thường xuất hiện trong các ứng dụng, dẫn đến lộ thông tin.....

- A. Thêm các quyền không hợp lệ
- B. Có thể phá hủy hệ thống.
- C. Có tính bảo mật cao
- D. Có thể phá hỏng dữ liệu.

**Đáp án:** A

### B-252
<!-- {"id":"B-252","bo":"B","so_goc":"252","phan":null,"loai":"mot-dap-an","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Lỗ hổng loại A cho phép người sử dụng ........ Lỗ hổng loại này rất nguy hiểm, có thể làm phá hủy toàn bộ hệ thống.....

- A. Mã hoá thông tin
- B. Có thêm các quyền hợp lệ
- C. Bảo mật.
- D. Truy nhập từ xa bất hợp pháp vào hệ thống

**Đáp án:** D

### B-253
<!-- {"id":"B-253","bo":"B","so_goc":"253","phan":null,"loai":"mot-dap-an","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Các phương pháp mật mã dùng một khoá mã hoá và một khoá cho giải mã đòi hỏi người gửi và người nhận phải biết khoá và giữ ...... Phân phối khoá một cách an toàn trong môi trường nhiều người sử dụng là rất khó khăn.

- A. Bí mật.
- B. Mã hoá
- C. Khoá mã.
- D. Thông tin

**Đáp án:** A

### B-254
<!-- {"id":"B-254","bo":"B","so_goc":"254","phan":null,"loai":"mot-dap-an","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy chọn từ/cụm từ tương ứng để hoàn thiện khẳng định sau: Phương pháp mã hoá công khai: một khoá công khai để mã hoá và một ...... để giải mã. Không thể suy ra khoá bí mật từ khoá công khai và ngược lại nhờ các hàm toán học đặc biệt

- A. Khoá giải mã
- B. Khóa công khai.
- C. Khoá bí mật
- D. Khoá mã hoá

**Đáp án:** C

### B-255
<!-- {"id":"B-255","bo":"B","so_goc":"255","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Máy Client…… |
| 2 | Server…… |
| 3 | Trong mạng ngang hàng, Client…… |
| 4 | Phương tiện truyền (media)…… |

| Phần 2 | Nội dung |
|---|---|
| A | Hoạt động như là một Client và Server |
| B | Truy nhập tài nguyên dùng chung. |
| C | Nối các máy tính với nhau. |
| D | Hoạt động như là một Server. |
| E | Cung cấp tài nguyên dùng chung. |

- A. 1-D; 2-B; 3-A; 4-C
- B. 1-A; 2-B; 3-C; 4-D
- C. 1-B; 2-E; 3-A; 4-C
- D. 1-C; 2-B; 3-A; 4-D

**Đáp án:** C

### B-256
<!-- {"id":"B-256","bo":"B","so_goc":"256","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Terminator…… |
| 2 | Bộ lặp (Repeater)…… |
| 3 | Thẻ bài (Token)…… |
| 4 | Thiết bị trung tâm trong mạng hình Star có chức năng…… |

| Phần 2 | Nội dung |
|---|---|
| A | Khuếch đại tín hiệu. |
| B | Gửi tín hiệu lên phương tiện truyền. |
| C | Tập trung lưu lượng của mạng. |
| D | Ngăn chặn dội tín hiệu |
| E | Cung cấp tài nguyên dùng chung. |

- A. 1-C; 2-B; 3-A; 4-C
- B. 1-A; 2-B; 3-D; 4-C
- C. 1-D; 2-A; 3-B; 4-C
- D. 1-A; 2-E; 3-A; 4-C

**Đáp án:** C

### B-257
<!-- {"id":"B-257","bo":"B","so_goc":"257","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Truyền theo phương thức không liên kết…… |
| 2 | Phương thức hướng liên kết, thực hiện 3 giai đoạn…… |
| 3 | Truyền theo phương thức hướng liên kết…… |
| 4 | Phương thức không liên kết, thực hiện giai đoạn…… |

| Phần 2 | Nội dung |
|---|---|
| A | Yêu cầu có độ tin cậy cao, đảm bảo chất lượng dịch vụ và có xác nhận. |
| B | Không yêu cầu chất lượng dịch vụ và không yêu cầu xác nhận |
| C | Thiết lập liên kết, truyền dữ liệu và giải phóng liên kết. |
| D | Truyền dữ liệu, không thực hiện việc thiết lập và giải phóng liên kết |

- A. 1-B; 2-C; 3-A; 4-D
- B. 1-A; 2-E; 3-A; 4-C
- C. 1-C; 2-B; 3-A; 4-C
- D. 1-A; 2-B; 3-D; 4-C

**Đáp án:** A

### B-258
<!-- {"id":"B-258","bo":"B","so_goc":"258","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Liên mạng là mạng của các mạng con, kết nối…… |
| 2 | Kết nối liên mạng sẽ là giảm…… |
| 3 | Liên mạng hiệu quả hơn so với…… |
| 4 | Chức năng chủ yếu của các thiết bị kết nối liên mạng là…… |

| Phần 2 | Nội dung |
|---|---|
| A | Lưu thông trên mạng |
| B | Chức năng chọn đường (Routing) |
| C | Bằng các thiết bị kết nối liên mạng. |
| D | Mạng WAN có phạm vi hoạt động lớn. |

- A. 1-C; 2-A; 3-D; 4-B
- B. 1-A; 2-D; 3-A; 4-C
- C. 1-C; 2-B; 3-A; 4-C
- D. 1-A; 2-B; 3-D; 4-C

**Đáp án:** A

### B-259
<!-- {"id":"B-259","bo":"B","so_goc":"259","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Kết nối các mạng LAN không thuần nhất tại…… |
| 2 | Kết nối các mạng LAN thuần nhất tại tầng…… |
| 3 | Kết nối các mạng LAN các kiểu khác nhau tại…… |

| Phần 2 | Nội dung |
|---|---|
| A | Tầng Vật lý, tạo ra liên mạng rộng, tăng số lượng các node. |
| B | Tầng 3 (Network Layer) tạo ra một mạng WAN đơn theo một cấu trúc lưới. Các node cung cấp dịch vụ cho tập các thiết bị đầu cuối (DTE) |
| C | Tầng 2, liên kết dữ liệu. Tạo ra một liên mạng có các máy chủ tốc độ cao. |

- A. 1-A; 2-C; 3-B
- B. 1-A; 2-B; 3-C
- C. 1-C; 2-B; 3-A
- D. 1-C; 2-B; 3-A

**Đáp án:** C _(chưa chắc chắn)_

### B-260
<!-- {"id":"B-260","bo":"B","so_goc":"260","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Hai thực thể truyền dữ liệu trong mạng chuyển mạch kênh, cần thực hiện…… |
| 2 | Mạng chuyển mạch kênh là mạng…… |
| 3 | Mạng chuyển mạch kênh cần nhiều thời gian…… |
| 4 | Giải phóng kết nối, nghĩa là…… |

| Phần 2 | Nội dung |
|---|---|
| A | Thiết lập đường truyền, xác suất kết nối không cao. Hiệu suất mạng thấp |
| B | Hướng liên kết. |
| C | Thiết lập đường truyền vật lý, truyền dữ liệu và giải phóng đường truyền |
| D | Giải phóng các tài nguyên đã bị chiếm dụng để sẵn sàng phục vụ cho các yêu cầu kết nối khác. |

- A. 1-C; 2-B; 3-A; 4-D
- B. 1-C; 2-B; 3-A; 4-C
- C. 1-A; 2-B; 3-D; 4-C
- D. 1-A; 2-E; 3-A; 4-C

**Đáp án:** A

### B-261
<!-- {"id":"B-261","bo":"B","so_goc":"261","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Trong mạng chuyển mạch gói, thông điệp của người sử dụng…… |
| 2 | Các gói tin của một thông điệp có thể truyền…… |
| 3 | Tại các node, thời gian xử lý các gói tin nhanh. Vì vậy…… |
| 4 | Trên một tuyến đường, có thể có nhiều…… |

| Phần 2 | Nội dung |
|---|---|
| A | định tuyến các gói tin qua mạng nhanh hơn và hiệu quả hơn. |
| B | gói tin của các thông điệp khác nhau cùng lưu chuyển. |
| C | độc lập trên nhiều tuyến khác nhau. |
| D | được chia thành nhiều gói nhỏ (Packet) có độ dài quy định |

- A. 1-C; 2-B; 3-A; 4-C
- B. 1-A; 2-B; 3-D; 4-C
- C. 1-A; 2-E; 3-A; 4-C
- D. 1-D; 2-C; 3-A; 4-B

**Đáp án:** D

### B-262
<!-- {"id":"B-262","bo":"B","so_goc":"262","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Trong mạng chuyển mạch gói, các gói tin lưu chuyển hướng đích độc lập, trên một đường có thể chia sẻ cho nhiều gói tin…… |
| 2 | Trong mạng chuyển mạch gói, các gói tin được xếp hàng và…… |
| 3 | Trong mạng chuyển mạch kênh, khi lưu lượng tăng thì mạng…… |
| 4 | Trong mạng chuyển mạch gói, khi lưu lượng tăng, các gói tin…… |

| Phần 2 | Nội dung |
|---|---|
| A | được chấp nhận, nhưng trễ phân phát gói tin có thể tăng lên. |
| B | từ chối thêm các yêu cầu kết nối (do nghẽn) cho đến khi giảm xuống |
| C | truyền qua đường kết nối. |
| D | vì vậy hiệu suất đường truyền cao hơn. |

- A. 1-D; 2-C; 3-B; 4-A
- B. 1-C; 2-B; 3-A; 4-C
- C. 1-A; 2-E; 3-A; 4-C
- D. 1-A; 2-B; 3-D; 4-C

**Đáp án:** A

### B-263
<!-- {"id":"B-263","bo":"B","so_goc":"263","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Kỹ thuật datagram được…… |
| 2 | Kỹ thuật kênh ảo được…… |
| 3 | Mỗi gói tin được lưu chuyển và xử lý độc lập, …… |
| 4 | Phương thức datagram: Giai đoạn thiết lập và giải phóng kết nối sẽ được bỏ qua…… |

| Phần 2 | Nội dung |
|---|---|
| A | Không cần tham chiếu đến các gói tin đã gửi trước. Gói tin được gọi là datagram. |
| B | Phù hợp với yêu cầu truyền khối lượng dữ liệu không lớn trong thời gian ngắn. |
| C | Sử dụng trong các mạng chuyển mạch gói không liên kết (Connectionless) |
| D | Sử dụng trong các mạng chuyển mạch gói hướng liên kết (Connection-Oriented). |

- A. 1-C; 2-D; 3-A; 4-B
- B. 1-A; 2-E; 3-A; 4-C
- C. 1-A; 2-B; 3-D; 4-C
- D. 1-C; 2-B; 3-A; 4-C

**Đáp án:** A

### B-264
<!-- {"id":"B-264","bo":"B","so_goc":"264","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Trước khi trao đổi thông tin, hai thực thể tham gia truyền thông, một kênh ảo được thiết lập thông qua liên mạng…… |
| 2 | Tại một thời điểm, có thể có nhiều kênh ảo…… |
| 3 | Mạng cung cấp các dịch vụ kênh ảo, bao gồm việc điều khiển lỗi và thứ tự các gói tin…… |
| 4 | Nếu có node bị hỏng thì tất cả các kênh ảo qua node đó sẽ bị mất,…… |

| Phần 2 | Nội dung |
|---|---|
| A | Đi và đến từ nhiều hướng khác nhau. |
| B | Và tồn tại cho đến khi các thực thể ngừng trao đổi với nhau. |
| C | Việc phân phát datagram càng khó khăn hơn, độ tin cậy không cao |
| D | Điều khiển lỗi đảm bảo không chỉ các gói đến đích theo đúng thứ tự mà cho tất cả các gói không bị lỗi. |

- A. 1-C; 2-B; 3-A; 4-C
- B. 1-A; 2-E; 3-A; 4-C
- C. 1-A; 2-B; 3-D; 4-C
- D. 1-B; 2-A; 3-D; 4-C

**Đáp án:** D

### B-265
<!-- {"id":"B-265","bo":"B","so_goc":"265","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Các đồng tầng trước khi trao đổi thông tin với nhau phải…… |
| 2 | Các thực thể tầng N truyền thông với các thực thể tầng trên nó và các thực thể tầng dưới nó thông qua…… |
| 3 | Các thực thể phải biết nó cung cấp những dịch vụ gì cho các hoạt động tầng trên…… |
| 4 | Giữa các tầng kề nhau trong cùng một hệ thống, tồn tại giao diện xác định các thao tác nguyên thủy và các dịch vụ…… |

| Phần 2 | Nội dung |
|---|---|
| A | Tầng dưới cung cấp cho tầng trên. Được gọi là giao diện tầng. |
| B | kề nó và nó được sử dụng những dịch vụ gì do tầng kề dưới cung cấp thông qua các điểm truy nhập SAP. |
| C | Các điểm truy nhập dịch vụ trên các giao diện SAP (Service Access Point). |
| D | Bắt tay, hội thoại và thỏa thuận với nhau về các tham số, gọi là giao thức tầng. |

- A. 1-D; 2-B; 3-A; 4-C
- B. 1-C; 2-B; 3-A; 4-D
- C. 1-D; 2-C; 3-B; 4-A
- D. 1-A; 2-B; 3-C; 4-D

**Đáp án:** C

### B-266
<!-- {"id":"B-266","bo":"B","so_goc":"266","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Trong truyền thông đồng tầng, gói tin khi chuyển xuống qua các tầng sẽ được…… |
| 2 | Quá trình bên nhận sẽ diễn ra theo chiều ngược lại, khi đi qua các tầng, gói tin sẽ tách thông tin điều khiển thuộc nó trước…… |
| 3 | Thông tin điều khiển giao thức PCI (Protocol Control Information)…… |
| 4 | Việc thêm Header vào đầu các gói tin khi đi qua mỗi tầng trong quá trình truyền dữ liệu được gọi…… |

| Phần 2 | Nội dung |
|---|---|
| A | Là quá trình đóng gói Encapsulation. |
| B | Là thông tin được thêm vào đầu các gói tin trong quá trình hoạt động truyền thông của các thực thể. |
| C | Khi chuyển dữ liệu lên tầng trên. |
| D | Bổ sung thêm vào phần đầu bằng thông tin điều khiển của tầng (Header). |

- A. 1-D; 2-A; 3-B; 4-C
- B. 1-D; 2-B; 3-A; 4-C
- C. 1-D; 2-C; 3-B; 4-A
- D. 1-A; 2-B; 3-C; 4-D

**Đáp án:** C

### B-267
<!-- {"id":"B-267","bo":"B","so_goc":"267","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Chức năng tầng ứng dụng (Application Layer) là…… |
| 2 | Tầng trình bày giải quyết các vấn đề liên quan đến…… |
| 3 | Chức năng của tầng trình bày chuyển đổi…… |
| 4 | Các giao thức ứng dụng cung cấp các phương tiện…… |

| Phần 2 | Nội dung |
|---|---|
| A | Cho người sử dụng truy cập vào môi trường mạng và cung cấp các dịch vụ phân tán. |
| B | Dữ liệu gửi đi trên mạng từ một loại biểu diễn này sang một loại khác. |
| C | Cú pháp và ngữ nghĩa của thông tin được truyền. |
| D | Xác định giao diện giữa người sử dụng và môi trường OSI. Bao gồm nhiều giao thức ứng dụng. |

- A. 1-C; 2-B; 3-A; 4-D
- B. 1-D; 2-C; 3-B; 4-A
- C. 1-A; 2-B; 3-C; 4-D
- D. 1-D; 2-B; 3-A; 4-C

**Đáp án:** B

### B-268
<!-- {"id":"B-268","bo":"B","so_goc":"268","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Tầng phiên cho phép trên các máy khác nhau…… |
| 2 | Dịch vụ phiên cung cấp một…… |
| 3 | Tầng vận chuyển cung cấp các dịch vụ vận chuyển…… |
| 4 | Chức năng tầng vận chuyển (Transport Layer) là…… |

| Phần 2 | Nội dung |
|---|---|
| A | Kiểm soát việc truyền dữ liệu từ mút tới mút (End-to-End). |
| B | Hướng liên kết và không liên kết. |
| C | Liên kết giữa 2 đầu cuối sử dụng dịch vụ phiên. |
| D | Thiết lập, duy trì, huỷ bỏ và đồng bộ phiên truyền thông giữa người sử dụng. |

- A. 1-D; 2-C; 3-B; 4-A
- B. 1-D; 2-A; 3-B; 4-C
- C. 1-B; 2-A; 3-C; 4-D
- D. 1-C; 2-B; 3-A; 4-D

**Đáp án:** A

### B-269
<!-- {"id":"B-269","bo":"B","so_goc":"269","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Tầng mạng (Network Layer) thực hiện việc chọn…… |
| 2 | Nếu có quá nhiều gói tin cùng lưu chuyển trên cùng một đường thì có thể xảy ra tình trạng…… |
| 3 | Đường đi có thể cố định…… |
| 4 | Một chức năng quan trọng của tầng mạng là điều khiển…… |

| Phần 2 | Nội dung |
|---|---|
| A | Tắc nghẽn (Congestion Control). |
| B | Và có thể đường đi là động (Dynamic) có thể thay đổi với từng gói tin tuỳ theo trạng thái tải tức thời của mạng. |
| C | Thực hiện chức năng giao tiếp giữa các mạng khi các gói tin đi từ mạng này sang mạng khác để tới đích. |
| D | Đường (Routing) cho các gói tin từ nguồn tới đích có thể trong cùng một mạng hoặc khác mạng nhau. |

- A. 1-D; 2-A; 3-B; 4-C
- B. 1-B; 2-C; 3-A; 4-D
- C. 1-D; 2-A; 3-B; 4-C
- D. 1-B; 2-A; 3-C; 4-D

**Đáp án:** A

### B-270
<!-- {"id":"B-270","bo":"B","so_goc":"270","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Tầng 2 ngăn không để nút nguồn gây “ngập lụt” dữ liệu cho…… |
| 2 | Tầng liên kết dữ liệu là thực hiện tạo các khung thông tin (Frame), truyền các khung tuần tự và xử lý các thông điệp xác nhận từ bên máy thu gửi về…… |
| 3 | Trong các mạng quảng bá, tầng con MAC (Medium Access Sublayer)…… |
| 4 | Tầng liên kết dữ liệu phải giải quyết vấn đề…… |

| Phần 2 | Nội dung |
|---|---|
| A | Kiểm soát lỗi, kiểm soát luồng, kiểm soát lưu lượng, |
| B | Điều khiển việc truy nhập đường truyền. |
| C | Bên thu có tốc độ thấp hơn |
| D | Tháo gỡ các khung thành chuỗi bít không cấu trúc chuyển xuống tầng vật lý. Tầng 2 bên thu, tái tạo chuỗi bít thành các khung thông tin. |

- A. 1-D; 2-A; 3-B; 4-C
- B. 1-C; 2-D; 3-B; 4-A
- C. 1-B; 2-A; 3-C; 4-D
- D. 1-B; 2-C; 3-A; 4-D

**Đáp án:** B

### B-271
<!-- {"id":"B-271","bo":"B","so_goc":"271","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Tầng vật lý xác định các chức năng, thủ tục về điện, cơ, quang…… |
| 2 | Tầng vật lý cung cấp các cơ chế về điện, cơ hàm, thủ tục nhằm thực hiện việc…… |
| 3 | Các chuẩn trong tầng vật lý là các chuẩn xác định…… |
| 4 | Các thực thể tầng vật lý giao tiếp với nhau…… |

| Phần 2 | Nội dung |
|---|---|
| A | Qua một đường truyền vật lý. |
| B | Giao diện người sử dụng và môi trường mạng. Các giao thức tầng vật lý có hai loại truyền dị bộ (Asynchronous) và truyền đồng bộ (Synchronous). |
| C | Kết nối các phần tử của mạng thành một hệ thống bằng các phương tiện vật lý. |
| D | Để kích hoạt, duy trì và giải phóng các kết nối vật lý giữa các hệ thống mạng. |

- A. 1-B; 2-D; 3-C; 4-A
- B. 1-B; 2-C; 3-A; 4-D
- C. 1-D; 2-A; 3-B; 4-C
- D. 1-D; 2-C; 3-B; 4-A

**Đáp án:** D

### B-272
<!-- {"id":"B-272","bo":"B","so_goc":"272","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Chức năng của tầng ứng dụng là…… |
| 2 | Chức năng của tầng trình diễn là…… |
| 3 | Chức năng của tầng phiên là…… |
| 4 | Chức năng của tầng mạng là…… |

| Phần 2 | Nội dung |
|---|---|
| A | Thiết lập, duy trì, đồng bộ và huỷ bỏ các phiên truyền thông giữa các ứng dụng |
| B | Thực hiện chọn đường và đảm bảo trao đổi thông tin trong liên mạng với công nghệ chuyển mạch thích hợp. |
| C | Cung cấp giao tiếp người và OSI |
| D | Chuyển đổi cú pháp dữ liệu để đáp ứng yêu cầu truyền thông của các ứng dụng. |

- A. 1-A; 2-D; 3-C; 4-B
- B. 1-B; 2-D; 3-C; 4-A
- C. 1-A; 2-C; 3-D; 4-B
- D. 1-C; 2-D; 3-A; 4-B

**Đáp án:** D

### B-273
<!-- {"id":"B-273","bo":"B","so_goc":"273","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Tầng vận chuyển Host to Host thực hiện những kết nối giữa hai máy chủ bằng 2 giao thức…… |
| 2 | Giao thức TCP là giao thức kết nối hướng liên kết (Connection-Oriented), đảm bảo tính chính xác và…… |
| 3 | Giao thức UDP được sử dụng cho những ứng dụng…… |
| 4 | Tầng ứng dụng (Process/Application Layer) cung cấp giao diện cho người sử dụng. Các giao thức ứng dụng gồm…… |

| Phần 2 | Nội dung |
|---|---|
| A | TELNET (truy nhập từ xa), FTP (truyền File), SMTP (thư điện tử),…… |
| B | Không đòi hỏi độ tin cậy cao. |
| C | Độ tin cậy cao cho trao đổi dữ liệu giữa các thành phần của mạng, |
| D | Giao thức điều khiển trao đổi dữ liệu TCP và giao thức dữ liệu người sử dụng UDP. |

- A. 1-D; 2-C; 3-B; 4-A
- B. 1-A; 2-B; 3-C; 4-D
- C. 1-A; 2-C; 3-B; 4-D
- D. 1-D; 2-B; 3-C; 4-A

**Đáp án:** A

### B-274
<!-- {"id":"B-274","bo":"B","so_goc":"274","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Tầng vận chuyển Host to Host thực hiện những kết nối…… |
| 2 | Các giao thức trong tầng IP: RIP, OSPF, BGP thực hiện công việc định tuyến…… |
| 3 | Giao thức ICMP (Internet Control Message Protocol) thực hiện chuẩn đoán lỗi…… |
| 4 | Tầng mạng (Internet Layer) mạng cung cấp một địa chỉ…… |

| Phần 2 | Nội dung |
|---|---|
| A | Logic cho giao diện vật lý mạng |
| B | và các tình huống bất thường liên quan đến hoạt động của giao thức IP |
| C | Các giao thức ARP và RARP thực hiện chuyển đổi địa chỉ logic ra địa chỉ vật lý và ngược lại. |
| D | Giữa hai máy chủ trên mạng bằng 2 giao thức TCP và UDP. |

- A. 1-C; 2-B; 3-D; 4-A
- B. 1-A; 2-C; 3-B; 4-D
- C. 1-A; 2-C; 3-B; 4-D
- D. 1-D; 2-C; 3-B; 4-A

**Đáp án:** D _(chưa chắc chắn)_

### B-275
<!-- {"id":"B-275","bo":"B","so_goc":"275","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Dữ liệu của tầng Process/Application được gọi là…… |
| 2 | Dữ liệu của tầng Internet được gọi là…… |
| 3 | Dữ liệu của tầng truy nhập mạng (Network Access Layer) được gọi là…… |
| 4 | Dữ liệu của tầng Host-To-Host được gọi là…… |

| Phần 2 | Nội dung |
|---|---|
| A | Đoạn/Bó dữ liệu (Segment/Datagram) |
| B | Khung dữ liệu (Frame) |
| C | Gói dữ liệu (Packet) |
| D | Thông điệp (Message) |

- A. 1-D; 2-C; 3-B; 4-A
- B. 1-B; 2-C; 3-D; 4-A
- C. 1-C; 2-A; 3-B; 4-D
- D. 1-A; 2-D; 3-B; 4-C

**Đáp án:** A

### B-276
<!-- {"id":"B-276","bo":"B","so_goc":"276","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Thêm Header vào đầu các gói tin khi đi qua mỗi tầng trong quá trình truyền dữ liệu được gọi…… |
| 2 | Quá trình nhận dữ liệu sẽ diễn ra theo chiều ngược lại, khi qua mỗi tầng, các gói tin sẽ…… |
| 3 | Kích thước lớn nhất của gói dữ liệu trong mạng gọi…… |
| 4 | Trong quá trình đóng gói, nếu kích thước của một gói lớn hơn kích thước cho phép, tự động…… |

| Phần 2 | Nội dung |
|---|---|
| A | chia thành nhiều gói nhỏ và thêm thông tin điều khiển vào mỗi gói. |
| B | là đơn vị truyền cực đại MTU (Maximum Transmission Unit). |
| C | tách thông tin điều khiển thuộc nó trước khi chuyển dữ liệu lên tầng trên. |
| D | là đóng gói (Encapsulation). |

- A. 1-C; 2-A; 3-D; 4-B
- B. 1-C; 2-D; 3-B; 4-A
- C. 1-D; 2-C; 3-B; 4-A
- D. 1-A; 2-B; 3-C; 4-C

**Đáp án:** C

### B-277
<!-- {"id":"B-277","bo":"B","so_goc":"277","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Quá trình phân mảnh làm tăng thời gian…… |
| 2 | Nếu một mạng nhận dữ liệu từ một mạng khác, kích thước gói dữ liệu lớn hơn MTU của nó, dữ liệu sẽ được…… |
| 3 | IP là một giao thức không liên kết, độ tin cậy không cao, khi một gói dữ liệu bị…… |
| 4 | Phần lớn các ứng dụng không sử dụng kỹ thuật…… |

| Phần 2 | Nội dung |
|---|---|
| A | phân mảnh và gửi các gói dữ liệu lớn nhất mà không bị phân mảnh, giá trị này là Path MTU. |
| B | xử lý, giảm tính năng của mạng và ảnh hưởng đến tốc độ trao đổi dữ liệu trong mạng. |
| C | phân mảnh ra thành gói nhỏ hơn để chuyển tiếp, gọi quá trình này là quá trình phân mảnh dữ liệu Fragment. |
| D | phân mảnh bị mất thì tất cả các mảnh sẽ phải truyền lại. |

- A. 1-A; 2-B; 3-C; 4-C
- B. 1-B; 2-C; 3-D; 4-A
- C. 1-C; 2-D; 3-B; 4-A
- D. 1-C; 2-A; 3-D; 4-B

**Đáp án:** B

### B-278
<!-- {"id":"B-278","bo":"B","so_goc":"278","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | UDP thường sử dụng kết hợp với các giao thức khác, phù hợp cho các…… |
| 2 | Các mạng IP sử dụng giao thức định tuyến…… |
| 3 | Hệ thống VoIP đảm bảo tính năng thời gian thực, tốc độ…… |
| 4 | UDP là giao thức không liên kết (Connectionless), sử dụng cho các tiến trình không yêu cầu về…… |

| Phần 2 | Nội dung |
|---|---|
| A | độ tin cậy cao, cơ chế không xác nhận, không đảm bảo các gói tin đến đích và theo đúng thứ tự. |
| B | truyền cao, các gói thoại không có trễ quá mức và độ tin cậy cao. |
| C | ứng dụng yêu cầu xử lý nhanh như các giao thức SNMP và VoIP. |
| D | vectơ khoảng cách và định tuyến trạng thái liên kết. |

- A. 1-C; 2-D; 3-B; 4-A
- B. 1-A; 2-B; 3-B; 4-C
- C. 1-D; 2-C; 3-B; 4-A
- D. 1-C; 2-D; 3-A; 4-B

**Đáp án:** A

### B-279
<!-- {"id":"B-279","bo":"B","so_goc":"279","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | TCP nhận thông tin từ tầng trên, chia dữ liệu thành nhiều…… |
| 2 | TCP cung cấp khả năng đa kết nối cho các quá trình khác nhau…… |
| 3 | TCP thiết lập, duy trì, giải phóng…… |
| 4 | TCP xác nhận từng gói, nếu không có xác nhận dữ liệu sẽ được truyền lại. TCP…… |

| Phần 2 | Nội dung |
|---|---|
| A | liên kết giữa hai thực thể TCP. |
| B | bên nhận sẽ khôi phục lại thông tin ban đầu dựa trên thứ tự gói và chuyển dữ liệu lên tầng trên. |
| C | gói theo độ dài quy định và chuyển giao các gói tin xuống cho các giao thức tầng mạng để định tuyến. |
| D | giữa thực thể nguồn và thực thể đích thông qua việc sử dụng số hiệu cổng. |

- A. 1-D; 2-B; 3-C; 4-A
- B. 1-C; 2-B; 3-B; 4-A
- C. 1-C; 2-A; 3-D; 4-B
- D. 1-C; 2-D; 3-A; 4-B

**Đáp án:** D

### B-280
<!-- {"id":"B-280","bo":"B","so_goc":"280","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | RARP được sử dụng để phát hiện địa chỉ IP, khi biết…… |
| 2 | Một máy cần biết địa IP của nó, nó gửi gói tin RARP Request chứa địa chỉ MAC cho tất cả…… |
| 3 | Nguyên tắc hoạt động của RARP ngược với ARP, nghĩa là máy đã biết…… |
| 4 | RARP là giao thức phân giải địa chỉ ngược lại với ARP, nghĩa là từ địa chỉ vật lý…… |

| Phần 2 | Nội dung |
|---|---|
| A | tìm địa chỉ IP tương ứng. |
| B | địa chỉ vật lý MAC tìm địa chỉ IP tương ứng của nó. |
| C | các máy, Server trả lời RARP Reply chứa địa chỉ IP của nó. |
| D | địa chỉ vật lý MAC. Và cũng được sử dụng trong trường hợp trạm làm việc không có đĩa cứng. |

- A. 1-C; 2-A; 3-D; 4-B
- B. 1-D; 2-B; 3-C; 4-A
- C. 1-D; 2-C; 3-B; 4-A
- D. 1-C; 2-B; 3-A; 4-D

**Đáp án:** C

### B-281
<!-- {"id":"B-281","bo":"B","so_goc":"281","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | IP4 có độ dài địa chỉ là 32 bit (4 byte), IP6 có độ dài…… |
| 2 | IP4, thiết lập cấu hình bằng thủ công hoặc sử dụng DHCP…… |
| 3 | Trong IP4, địa chỉ quảng bá đến các node trong một mạng con…… |
| 4 | Trong IP4, ARP sử dụng ARP Request quảng bá để xác định địa chỉ vật lý. Trong IP6…… |

| Phần 2 | Nội dung |
|---|---|
| A | ARP Request được thay thế bởi các thông báo Multicast Neighbor Solicitation. |
| B | Trong IPv6 không tồn tại địa chỉ quảng bá, thay vào đó là địa chỉ Multicast |
| C | IP6, cấu hình tự động, không sử dụng nhân công hay cấu hình qua DHCP |
| D | địa chỉ là 128 bit (16 byte) |

- A. 1-A; 2-C 3-D; 4-B
- B. 1-D; 2-C; 3-B; 4-A
- C. 1-C; 2-B; 3-A; 4-D
- D. 1-C; 2-B; 3-D; 4-A

**Đáp án:** B

### B-282
<!-- {"id":"B-282","bo":"B","so_goc":"282","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | IP4 sử dụng mặt nạ mạng con…… |
| 2 | IP4, dạng biểu diễn: chuỗi số thập phân cách nhau bởi dấu chấm…… |
| 3 | Trong IP4, sử dụng địa chỉ Broadcast…… |
| 4 | IP4, các lớp địa chỉ A, B, C và D…… |

| Phần 2 | Nội dung |
|---|---|
| A | IP6: Dạng biểu diễn: chuỗi số Hexa cách nhau bởi dấu hai chấm; có thể nhóm chuỗi số 0 liền nhau vào một kí tự ::. |
| B | Trong IPv6, không phân lớp địa chỉ. Cấp phát theo tiền tố |
| C | IP6, chỉ sử dụng kí hiệu tiền tố để chỉ mạng con |
| D | Trong IP6, không có Broadcast, thay bằng Anycast |

- A. 1-C; 2-A; 3-D; 4-B
- B. 1-A; 2-C 3-D; 4-B
- C. 1-C; 2-B; 3-A; 4-D
- D. 1-C; 2-B; 3-D; 4-A

**Đáp án:** A

### B-283
<!-- {"id":"B-283","bo":"B","so_goc":"283","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Giải thuật 1 (Non persistent): Trạm tạm “rút lui”…… |
| 2 | Giải thuật 2 (1-persistent): Trạm tiếp tục “nghe” đến khi đường truyền rỗi thì…… |
| 3 | CSMA/CD thực chất là các trạm “Nghe trước khi nói”…… |
| 4 | Giải thuật 3 (p-persistent): Trạm tiếp tục “nghe” đến khi đường truyền rỗi thì…… |

| Phần 2 | Nội dung |
|---|---|
| A | truyền dữ liệu đi với xác suất bằng 0\<p\<1 xác định trước |
| B | và “nghe trong khi nói”. |
| C | chờ đợi trong một thời gian ngẫu nhiên, sau đó lại bắt đầu nghe đường truyền |
| D | truyền dữ liệu đi với xác suất bằng 1. |

- A. 1-C; 2-B; 3-D; 4-A
- B. 1-C; 2-D; 3-B; 4-A
- C. 1-D; 2-C; 3-B; 4-A
- D. 1-D; 2-C; 3-A; 4-B

**Đáp án:** B

### B-284
<!-- {"id":"B-284","bo":"B","so_goc":"284","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Token Bus: Bổ sung định kỳ các trạm nằm ngoài vòng…… |
| 2 | Loại bỏ một trạm không còn nhu cầu…… |
| 3 | Lỗi: có thể “đứt vòng”…… |
| 4 | Khi cài đặt mạng hoặc đứt vòng…… |

| Phần 2 | Nội dung |
|---|---|
| A | hoặc trùng địa chỉ. |
| B | truyền dữ liệu ra khỏi vòng logic. |
| C | cần phải khởi tạo lại vòng. |
| D | logic nếu có nhu cầu truyền dữ liệu. |

- A. 1-D; 2-B; 3-A; 4-C
- B. 1-C; 2-B; 3-D; 4-A
- C. 1-D; 2-C; 3-B; 4-A
- D. 1-D; 2-C; 3-A; 4-B

**Đáp án:** A

### B-285
<!-- {"id":"B-285","bo":"B","so_goc":"285","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Trong Token Ring một trạm muốn truyền dữ liệu thì phải đợi đến khi nhận được…… |
| 2 | Dữ liệu đến trạm đích được sao lại, thẻ bài quay về trạm nguồn. Trạm nguồn sẽ xoá…… |
| 3 | Phá vỡ hệ thống có thể mất thẻ bài và…… |
| 4 | Sự quay về lại trạm nguồn của thẻ bài…… |

| Phần 2 | Nội dung |
|---|---|
| A | bỏ dữ liệu và đổi bit thẻ bài thành “rỗi” và cho lưu chuyển tiếp trên vòng |
| B | nhằm tạo ra cơ chế báo nhận tự nhiên |
| C | một thẻ bài “rỗi”, đổi bit trạng thái của thẻ bài sang trạng thái “bận” |
| D | có thẻ bài “bận” lưu chuyển không dừng trên vòng. |

- A. 1-C; 2-A; 3-D; 4-B
- B. 1-D; 2-C; 3-B; 4-A
- C. 1-A; 2-C; 3-B; 4-D
- D. 1-C; 2-B; 3-D; 4-A

**Đáp án:** A

### B-286
<!-- {"id":"B-286","bo":"B","so_goc":"286","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Các thiết bị truyền và nhận dữ liệu DTE thường là…… |
| 2 | Data Communication Equipment (DCE) là các thiết bị…… |
| 3 | DCE có thể là các thiết bị độc lập như…… |
| 4 | Các phương tiện truyền sử dụng trong các mạng Ethernet…… |

| Phần 2 | Nội dung |
|---|---|
| A | kết nối mạng cho phép nhận và chuyển khung trên mạng. |
| B | Repeater, Switch, Router hoặc các khối giao tiếp thông tin như Card mạng, Modem |
| C | cáp đồng trục mảnh, cáp đồng trục dày, cáp xoắn đôi, cáp quang…… |
| D | PC, Workstation, File Server, Print Server…… |

- A. 1-D; 2-C; 3-B; 4-A
- B. 1-D; 2-A; 3-B; 4-C
- C. 1-C; 2-B; 3-D; 4-A
- D. 1-A; 2-C; 3-B; 4-D

**Đáp án:** B

### B-287
<!-- {"id":"B-287","bo":"B","so_goc":"287","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | IEEE 802.4 mô tả một mạng cục bộ với cấu trúc dạng hình…… |
| 2 | Mạng Ethernet chuẩn 802.4 sử dụng…… |
| 3 | Chuẩn IEEE 802.4 đặc tả tầng vật lý và tầng MAC, sử dụng cáp đồng 75-ohm (tốc độ 1 Mbps, 5 Mbps và 10 Mbps)…… |
| 4 | Mạng Ethernet chuẩn 802.4 được thiết kế để ứng dụng trong các văn phòng…… |

| Phần 2 | Nội dung |
|---|---|
| A | hoặc cáp quang (tốc độ 5 Mbps, 10 Mbps và 20 Mpbs). |
| B | và trong các môi trường công nghiệp và quân sự. |
| C | BUS và cơ chế điều khiển truy nhập đường truyền Token BUS |
| D | cáp đồng trục 75 ohm với cả hai dạng Baseband và Broadband. |

- A. 1-A; 2-B; 3-C; 4-D
- B. 1-C; 2-D; 3-B; 4-A
- C. 1-C; 2-D; 3-A; 4-B
- D. 1-A; 2-C; 3-B; 4-D

**Đáp án:** C

### B-288
<!-- {"id":"B-288","bo":"B","so_goc":"288","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Mạng Token RING là một ứng dụng…… |
| 2 | Chuẩn IEEE 802.6 mô tả một mạng tốc độ cao kết nối nhiều mạng LAN…… |
| 3 | Các mạng IEEE 802.6 cho phép truyền dữ liệu với tốc độ cao, từ vài…… |
| 4 | IEEE 802.10 là chuẩn đặc tả về an toàn và mã hoá…… |

| Phần 2 | Nội dung |
|---|---|
| A | thuộc các khu vực khác nhau tạo thành một mạng đô thị MAN. |
| B | chục đến hàng trăm Mb/s. Đáp ứng các yêu cầu truyền dữ liệu đa phương diện. |
| C | của chuẩn IEEE802.5 |
| D | thông tin trong các mạng cục bộ. |

- A. 1-B; 2-C; 3-A; 4-D
- B. 1-C; 2-A; 3-B; 4-D
- C. 1-C; 2-D; 3-B; 4-A
- D. 1-A; 2-B; 3-C; 4-D

**Đáp án:** B

### B-289
<!-- {"id":"B-289","bo":"B","so_goc":"289","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | FDDI là chuẩn kỹ thuật mô tả một mạng LAN hình vòng, Token Ring…… |
| 2 | FDDI có thể được sử dụng làm mạng trục (Backbone) kết nối…… |
| 3 | Lưu chuyển thông tin trên mạng FDDI trên 2 đường ngược chiều nhau…… |
| 4 | Ưu điểm của mạng FDDI cấu hình vòng là…… |

| Phần 2 | Nội dung |
|---|---|
| A | trên 2 vòng ngược chiều nhau |
| B | các mạng LAN có tốc độ tháp lại với nhau, tạo thành mạng MAN, WAN. |
| C | khả năng dự phòng cao. |
| D | với tốc độ cao (100Mbps) sử dụng cáp sợi quang làm phương tiện truyền. |

- A. 1-D; 2-C; 3-A; 4-B
- B. 1-D; 2-B; 3-A; 4-C
- C. 1-A; 2-B; 3-C; 4-D
- D. 1-B; 2-D; 3-C; 4-A

**Đáp án:** B

### B-290
<!-- {"id":"B-290","bo":"B","so_goc":"290","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Mặc dù bị thay thế bởi các công nghệ LAN khác…… |
| 2 | FDDI có thể được cấu hình như là hai mạng Ring ngược…… |
| 3 | FDDI có đặc tính tự phục hồi…… |
| 4 | Lỗi phát sinh ở Ring sơ cấp (Ring đang hoạt động) sẽ được khắc phục…… |

| Phần 2 | Nội dung |
|---|---|
| A | FDDI vẫn có những ưu điểm nhất định. |
| B | bằng cách nối vòng với Ring thứ cấp (Ring dự phòng), tạo thành một Ring đơn |
| C | bằng kỹ thuật Autowraping. |
| D | nhau độc lập, làm tăng tính ổn định hệ thống cao hơn. |

- A. 1-B; 2-D; 3-A; 4-C
- B. 1-D; 2-C; 3-A; 4-B
- C. 1-A; 2-D; 3-C; 4-B
- D. 1-A; 2-D; 3-C; 4-B

**Đáp án:** C

### B-291
<!-- {"id":"B-291","bo":"B","so_goc":"291","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | FDDI-2 là công nghệ mở rộng của FDDI, hỗ trợ…… |
| 2 | FFDT (FDDI Full Duplex Technology) sử dụng hạ tầng mạng như…… |
| 3 | FDDI sử dụng cấu trúc vòng kép truyền theo hướng ngược nhau…… |
| 4 | Ring thứ cấp sử dụng để truyền số liệu còn Ring sơ cấp ở trạng thái rỗi. Mục đích…… |

| Phần 2 | Nội dung |
|---|---|
| A | Vòng Ring kép bao gồm một Ring thứ cấp và một Ring sơ cấp. |
| B | truyền dẫn các tín hiệu tiếng nói, hình ảnh và dữ liệu. |
| C | FDDI nhưng tốc độ truyền số liệu lên đến 200 Mbps. |
| D | của việc sử dụng vòng Ring kép là để đảm bảo tính bền vững và ổn định hơn. |

- A. 1-D; 2-C; 3-A; 4-B
- B. 1-A; 2-D; 3-C; 4-B
- C. 1-A 2-D; 3-B; 4-C
- D. 1-B; 2-C; 3-A; 4-D

**Đáp án:** D

### B-292
<!-- {"id":"B-292","bo":"B","so_goc":"292","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Mạng FDDI sử dụng sợi cáp quang, tốc độ…… |
| 2 | Mạng FDDI sử dụng phương pháp mã hoá…… |
| 3 | Mạng FDDI sử dụng quay vòng thẻ bài theo thời gian, tạo mới sau khi truyền và…… |
| 4 | Kích thước FDDI Frame tối đa…… |

| Phần 2 | Nội dung |
|---|---|
| A | 100Mb/s |
| B | chiếm thẻ bài bằng cách thu lại |
| C | NRZI-4B/5B |
| D | 4500 Bytes |

- A. 1-A; 2-D; 3-C; 4-B
- B. 1-D 2-A; 3-B; 4-C
- C. 1-A; 2-C; 3-B; 4-D
- D. 1-D; 2-C; 3-A; 4-B

**Đáp án:** C

### B-293
<!-- {"id":"B-293","bo":"B","so_goc":"293","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Liên mạng (internetworking) là một tập các mạng riêng lẻ được nối với…… |
| 2 | Các mạng thành phần tạo nên liên mạng…… |
| 3 | Các thiết bị được nối đến các mạng con được…… |
| 4 | Các thiết bị nối các mạng con lại với nhau được…… |

| Phần 2 | Nội dung |
|---|---|
| A | được gọi là mạng con (Subnetworks). |
| B | nhau bởi các thiết bị mạng trung gian, có chức năng như là một mạng đơn. |
| C | gọi là các thiết bị liên kết liên mạng (Intermediate nodes) |
| D | gọi là hệ thống đầu cuối (End nodes) |

- A. 1-B; 2-D; 3-A; 4-C
- B. 1-B; 2-A; 3-D; 4-C
- C. 1-C; 2-A; 3-D; 4-B
- D. 1-C; 2-D; 3-A; 4-B

**Đáp án:** B

### B-294
<!-- {"id":"B-294","bo":"B","so_goc":"294","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Kết nối tại tầng vật lý: mạng cùng cấu trúc và phương thức trao đổi thông tin. Repeater…… |
| 2 | Kết nối tại tầng liên kết dữ liệu: mạng có cấu trúc…… |
| 3 | Cầu (Bridge) và các bộ chuyển mạch (Switched)…… |

| Phần 2 | Nội dung |
|---|---|
| A | hỗ trợ các giao thức vật lý khác nhau và liên kết các mạng LAN có cấu trúc khác nhau. |
| B | khác nhau và phương thức trao đổi thông tin khác nhau. |
| C | là thiết bị hoạt động tại tầng vật lý, sử dụng để mở rộng chiều dài LAN. |
| D | hoạt động tại tầng liên kết dữ liệu |

- A. 1-B; 2-D; 3-A; 4-C
- B. 1-B; 2-A; 3-D; 4-C
- C. 1-C; 2-D; 3-A; 4-B
- D. 1-C; 2-A; 3-D; 4-B

**Đáp án:** D _(chưa chắc chắn)_

### B-295
<!-- {"id":"B-295","bo":"B","so_goc":"295","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | ISDN là một mạng đa dịch vụ, có khả năng cung cấp tất cả các dịch vụ hiện tại…… |
| 2 | ISDN có hệ thống báo hiệu số 7…… |
| 3 | Kiến trúc ISDN tương thích với OSI. Các giao thức đã phát triển có liên quan…… |
| 4 | Các giao thức có thể sử dụng cách độc lập cho các tầng khác nhau, cho các…… |

| Phần 2 | Nội dung |
|---|---|
| A | tới các ứng dụng của mô hình OSI có thể sử dụng được trong ISDN. |
| B | và các node chuyển mạch thông minh. |
| C | chức năng riêng của từng tầng mà không ảnh hưởng đến các tầng kề nhau. |
| D | và các dịch vụ tương lai với một giao tiếp thuê bao duy nhất. |

- A. 1-D; 2-B; 3-A; 4-C
- B. 1-C; 2-B; 3-D; 4-A
- C. 1-B; 2-D; 3-A; 4-C
- D. 1-C; 2-A; 3-D; 4-B

**Đáp án:** A

### B-296
<!-- {"id":"B-296","bo":"B","so_goc":"296","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | TE1 (Termination Equipment 1) là các thiết bị đầu cuối có các thuộc tính…… |
| 2 | TE2 (Termination Equipment 2) là các thiết bị đầu cuối không có tính năng…… |
| 3 | NT1 (Network Termination): Thực hiện chức năng tầng vật lý, tức là các tính năng…… |
| 4 | NT2 (Network Termination 2) là một thiết bị có khả năng thực hiện các chức năng…… |

| Phần 2 | Nội dung |
|---|---|
| A | về điện, giao tiếp ISDN và người sử dụng, kiểm soát chất lượng đường truyền. |
| B | ISDN như: điện thoại số ISDN, các đầu cuối thoại, số liệu, digital fax,…… |
| C | đến tầng mạng. NT2 có thể là PBAX, bộ điều khiển đầu cuối hoặc mạng LAN. |
| D | ISDN, để có thể liên kết với ISDN phải có thêm các bộ phối ghép đầu cuối TA (Terminal Adapter). |

- A. 1-B; 2-D; 3-A; 4-C
- B. 1-B; 2-D; 3-A; 4-C
- C. 1-C; 2-A; 3-D; 4-B
- D. 1-C; 2-B; 3-D; 4-A

**Đáp án:** A

### B-297
<!-- {"id":"B-297","bo":"B","so_goc":"297","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Kênh D dùng để truyền báo hiệu giữa người sử dụng và mạng. Để sử dụng hết…… |
| 2 | Kênh D hoạt động với tốc độ 16 Kbps…… |
| 3 | Kênh B: Dùng để truyền tín hiệu tiếng nói,…… |
| 4 | Kênh B luôn hoạt động…… |

| Phần 2 | Nội dung |
|---|---|
| A | ở tốc độ 64 Kbps. |
| B | băng tần của kênh, dùng kênh D để truyền dữ liệu. |
| C | hoặc 64 Kbps, phụ thuộc vào giao diện người sử dụng. |
| D | âm thanh (Audio), số liệu và hình ảnh (Video). |

- A. 1-C; 2-B; 3-D; 4-A
- B. 1-C; 2-A; 3-D; 4-B
- C. 1-B; 2-D; 3-A; 4-C
- D. 1-B; 2-C; 3-D; 4-A

**Đáp án:** D

### B-298
<!-- {"id":"B-298","bo":"B","so_goc":"298","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Giao diện BRI có cấu trúc kênh là 2B+D, trong đó kênh D…… |
| 2 | Giao diện BRI dành cho các thuê bao nhỏ, cung cấp các dịch vụ truy nhập…… |
| 3 | Giao diện PRI (Primary Rate Interface) dùng cho thuê bao…… |
| 4 | Có 2 loại tiêu chuẩn giao diện PRI: 23B+D cho Bắc Mỹ 1544 Kbps…… |

| Phần 2 | Nội dung |
|---|---|
| A | và 30B+D cho tiêu chuẩn Châu Âu 2048 Kbps. |
| B | hoạt động với tốc độ 16 Kbps, thực tế tốc độ cơ sở có thể lên tới 192 Kbps. |
| C | mạng bằng các thiết bị đầu cuối đa năng hoặc các thiết bị riêng lẻ. |
| D | có dung lượng lớn như tổng đài PBAX hoặc các mạng cục bộ LAN. |

- A. 1-B; 2-C; 3-A; 4-D
- B. 1-C; 2-A; 3-D; 4-B
- C. 1-B; 2-C; 3-D; 4-A
- D. 1-D; 2-B; 3-C; 4-A

**Đáp án:** C

### B-299
<!-- {"id":"B-299","bo":"B","so_goc":"299","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | X25 định nghĩa chuẩn giao diện giữa DTE (Data Terminal Equipment) với…… |
| 2 | X25 có chức năng điều khiển giao diện DTE/DCE, thực hiện…… |
| 3 | X.25 cung cấp các dịch vụ tin cậy, điều khiển luồng…… |
| 4 | Mạng X25 có tốc độ tối đa 64 Kbps, thích hợp với các tiến trình…… |

| Phần 2 | Nội dung |
|---|---|
| A | truyền thông chuyển giao tệp và các thiết bị đầu cuối có lượng lưu thông lớn. |
| B | dữ liệu từ node tới node (End to End). |
| C | DCE (Data Circuit Terminating). |
| D | chức năng truyền dữ liệu giữa DTE với node của mạng chuyển mạch gói. |

- A. 1-B; 2-C; 3-A; 4-D
- B. 1-D; 2-B; 3-C; 4-A
- C. 1-C; 2-D; 3-A; 4-B
- D. 1-C; 2-D; 3-B; 4-A

**Đáp án:** D

### B-300
<!-- {"id":"B-300","bo":"B","so_goc":"300","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Giao thức X25.1 xác định về điện, hàm, thủ tục và kiểu các bộ đấu chuyển…… |
| 2 | LAP-B là giao thức liên kết dữ liệu, hướng bit, hoạt động…… |
| 3 | X.25.2 cung cấp các liên kết giữa hai thiết bị đầu cuối có độ tin cậy cao. Kiểm soát…… |
| 4 | X.25 yêu cầu cung cấp dịch vụ tin cậy và tính năng…… |

| Phần 2 | Nội dung |
|---|---|
| A | luồng và kiểm soát lỗi. |
| B | được sử dụng. Bao gồm các chuẩn RS 232, X.21, X.21 Bis, V.32…… |
| C | theo chế độ song công và đồng bộ. |
| D | điều khiển luồng dữ liệu End to End. |

- A. 1-D; 2-C; 3-B; 4-A
- B. 1-B; 2-C; 3-A; 4-D
- C. 1-B; 2-D; 3-A; 4-C
- D. 1-C; 2-D; 3-A; 4-D

**Đáp án:** B

### B-301
<!-- {"id":"B-301","bo":"B","so_goc":"301","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Thiết bị truy nhập mạng FRAD (Frame Relay Access Device)…… |
| 2 | Thiết bị mạng FRND (Frame Relay Network Device) là…… |
| 3 | FRAD và FRND chuyển đổi dữ liệu qua giao tiếp UNI. Mạng trục…… |
| 4 | Thiết bị liên kết hai node mạng Frame Relay thường…… |

| Phần 2 | Nội dung |
|---|---|
| A | của Frame Relay có thể là các mạng viễn thông IP, PSTN…… |
| B | là các Router, Bridge, ATM Switch…… |
| C | giao diện NNI (Network to Network Interface). |
| D | các thiết bị chuyển mạch Frame Relay Switch |

- A. 1-C; 2-D; 3-B; 4-A
- B. 1-D; 2-C; 3-B; 4-A
- C. 1-B; 2-C; 3-D; 4-A
- D. 1-C; 2-D; 3-A; 4-B

**Đáp án:** D _(chưa chắc chắn)_

### B-302
<!-- {"id":"B-302","bo":"B","so_goc":"302","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"thap"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | SMDS là một dịch vụ WAN được…… |
| 2 | Tế bào SMDS gồm 53 bytes…… |
| 3 | SMDS là một mạng MAN có đặc trưng: đơn vị dữ liệu là tế bào (Cell-based),…… |
| 4 | SMDS là một dịch vụ chuyển mạch gói, cung cấp…… |

| Phần 2 | Nội dung |
|---|---|
| A | thiết kế dành cho liên kết từ mạng LAN với mạng LAN. |
| B | các liên kết và mở rộng chất lượng cao |
| C | thiết kế cho các liên kết LAN-to-LAN. |
| D | không liên kết (Connectionless), tốc độ cao, chuyển mạch gói băng thông rộng. |
| E | 44-byte dữ liệu, 7-byte Header và 2-byte dấu vết. |

- A. 1-B; 2-C; 3-D; 4-A
- B. 1-A, C; 2-E; 3-A; 4-B
- C. 1-C; 2-D; 3-B; 4-A
- D. 1-D; 2-C; 3-B; 4-A

**Đáp án:** B _(chưa chắc chắn)_

### B-303
<!-- {"id":"B-303","bo":"B","so_goc":"303","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Mô hình kiến trúc ATM bao gồm các mặt bằng quản lý,…… |
| 2 | Thông lượng tối đa Frame Relay chỉ đạt tới 2 Mb/s, thông lượng ATM…… |
| 3 | Tế bào ATM phân chia tốc độ ổn định và đảm bảo sự phân chia…… |
| 4 | ATM có thể chèn các tế bào có độ trễ…… |

| Phần 2 | Nội dung |
|---|---|
| A | truyền dẫn nhạy cảm, |
| B | mặt bằng điều khiển (kiểm tra) và mặt bằng người sử dụng. |
| C | có thể đạt 155 Mb/s hoặc 622 Mb/s. |
| D | có thứ tự trong khung thời gian riêng biệt. Bit dữ liệu đến theo thứ tự. |

- A. 1-B; 2-C; 3-D; 4-A
- B. 1-D; 2-B; 3-C; 4-A
- C. 1-C; 2-A; 3-B; 4-D
- D. 1-B; 2-A; 3-D; 4-C

**Đáp án:** A

### B-304
<!-- {"id":"B-304","bo":"B","so_goc":"304","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Công nghệ đường dây thuê bao số DSL cho phép tận dụng…… |
| 2 | Modem DSL biến đổi tín hiệu của người sử dụng như tín hiệu…… |
| 3 | Kỹ thuật DSL cho phép truyền chế độ…… |
| 4 | DSL, có cấu trúc dữ liệu riêng, mã đường dây riêng và một số tín hiệu…… |

| Phần 2 | Nội dung |
|---|---|
| A | điện thoại, video, dữ liệu… thành các tín hiệu phù hợp với đường truyền. |
| B | song công đối xứng và bất đối xứng. |
| C | miền tần số cao truyền tín hiệu tốc độ cao trên đôi dây cáp đồng thông thường. |
| D | điều khiển nhất định của mạng. |

- A. 1-D; 2-A; 3-B; 4-C
- B. 1-C; 2-B; 3-A; 4-D
- C. 1-C; 2-A; 3-B; 4-D
- D. 1-D; 2-B; 3-A; 4-C

**Đáp án:** C

### B-305
<!-- {"id":"B-305","bo":"B","so_goc":"305","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Số hóa và chuyển đổi tín hiệu tương tự thành các gói dữ liệu sẽ được…… |
| 2 | Bộ xử lý tín hiệu số DSP (Digital Signal Processing) sẽ nén…… |
| 3 | Bên thu, khi nhận được các gói tin đã được nén, các DSP sẽ giải nén các…… |
| 4 | Bên phát, tín hiệu thoại tương tự sẽ được số hóa và chuyển đổi…… |

| Phần 2 | Nội dung |
|---|---|
| A | thành các gói dữ liệu thích hợp để truyền qua mạng. |
| B | thực hiện bởi các bộ mã hóa-giải mã CODEC (Coder-Decoder). |
| C | các gói dữ liệu này với tốc độ bit thích hợp để truyền qua mạng chuyển mạch gói. |
| D | gói tin, sau đó giải mã (Decode) các gói tin thành tín hiệu âm thanh tương tự |

- A. 1-D; 2-A; 3-B; 4-C
- B. 1-C; 2-B; 3-A; 4-D
- C. 1-D; 2-B; 3-A; 4-C
- D. 1-B; 2-C; 3-D; 4-A

**Đáp án:** D

### B-306
<!-- {"id":"B-306","bo":"B","so_goc":"306","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Truyền thoại qua mạng chuyển mạch gói, sử dụng hiệu quả băng thông…… |
| 2 | Trong mạng chuyển mạch kênh, băng thông cho một cuộc đàm thoại…… |
| 3 | Mạng chuyển mạch gói cho phép sử dụng hạ tầng mạng gói đa dịch vụ duy nhất…… |
| 4 | Mạng chuyển mạch gói sử dụng cơ chế lưu và chuyển tiếp (Store-and-Forward) để…… |

| Phần 2 | Nội dung |
|---|---|
| A | là một kênh 64kbps, |
| B | để truyền các loại lưu lượng khác nhau. |
| C | truyền thông tin nên gây trễ tại các nút chuyển mạch. |
| D | với chất lượng dịch vụ QoS chấp nhận được. |

- A. 1-C; 2-A; 3-B; 4-D
- B. 1-D; 2-A; 3-B; 4-C
- C. 1-C; 2-B; 3-A; 4-D
- D. 1-D; 2-B; 3-A; 4-C

**Đáp án:** B

### B-307
<!-- {"id":"B-307","bo":"B","so_goc":"307","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Trễ là một nhân tố ảnh hưởng…… |
| 2 | Mỗi hệ thống truyền thông chỉ cho phép một giới hạn trễ nhất định. Thời gian…… |
| 3 | Yêu cầu giảm trễ là rất cần thiết trong hệ thống VoPN để có thể nâng cao…… |
| 4 | Để giảm thiểu trễ, phải nâng tốc độ mạng, năng lực của các bộ…… |

| Phần 2 | Nội dung |
|---|---|
| A | đến chất lượng thoại. |
| B | chất lượng dịch vụ. |
| C | xử lý, mã hóa và cần sử dụng các bộ triệt tiếng vọng Echo Canceller. |
| D | trễ có thể chấp nhận được trong khoảng từ 200ms đến 400ms. |

- A. 1-D; 2-B; 3-A; 4-C
- B. 1-C; 2-B; 3-A; 4-D
- C. 1-A; 2-D; 3-B; 4-C
- D. 1-C; 2-A; 3-B; 4-D

**Đáp án:** C

### B-308
<!-- {"id":"B-308","bo":"B","so_goc":"308","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Sử dụng mạng Frame Relay để truyền thoại làm…… |
| 2 | VoFR thường được sử dụng trong các mạng riêng hoặc…… |
| 3 | Kích thước Header của khung dữ liệu Frame Relay…… |
| 4 | Các chuẩn VoFR trong Frame Relay định nghĩa quá trình phân mảnh…… |

| Phần 2 | Nội dung |
|---|---|
| A | các gói tin nhỏ hơn để truyền dữ liệu thoại thời gian thực qua mạng. |
| B | giảm giá thành cuộc gọi. |
| C | mạng riêng ảo VPN kết hợp thoại và số liệu. |
| D | nhỏ hơn 2 byte. |

- A. 1-A; 2-C; 3-B; 4-D
- B. 1-C; 2-B; 3-A; 4-D
- C. 1-D; 2-B; 3-A; 4-C
- D. 1-B; 2-C; 3-D; 4-A

**Đáp án:** D

### B-309
<!-- {"id":"B-309","bo":"B","so_goc":"309","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Các phần tử H.323 bao gồm: Gateway, các bộ kiểm soát cổng…… |
| 2 | Gateway liên kết mạng PSTN hoặc ISDN, cung cấp các dịch vụ như điều khiển…… |
| 3 | MCU cho phép các thiết bị đầu cuối hay các Gateway…… |
| 4 | Chuẩn H.323 bao gồm các chức năng như báo hiệu và điều khiển cuộc gọi, vận…… |

| Phần 2 | Nội dung |
|---|---|
| A | tiếp nhận, thông dịch địa chỉ cho các đầu cuối hoặc cho Gateway. |
| B | thiết lập hội nghị trên các phiên Audio, Video và Data. |
| C | Gatekeeper và các khối điều khiển đa điểm MCU (Multipoint Control Unit). |
| D | chuyển và điều khiển đa truyền thông (Multimedia Transport and Control). |

- A. 1-C; 2-A; 3-B; 4-D
- B. 1-B; 2-C; 3-A; 4-D
- C. 1-A; 2-B; 3-D; 4-C
- D. 1-D; 2-C; 3-B; 4-A

**Đáp án:** A

### B-310
<!-- {"id":"B-310","bo":"B","so_goc":"310","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | MPLS có ưu điểm là không cần đến các giao thức điều khiển báo hiệu…… |
| 2 | Nhãn MPLS đơn giản, kích thước nhỏ và linh hoạt. Có thể xếp nối tiếp nhãn…… |
| 3 | MPLS hội tụ ưu điểm của cơ chế định tuyến IP và cơ chế hoán đổi nhãn của ATM, cho phép giảm thiểu thời gian…… |
| 4 | Công nghệ MPLS đơn giản và có khả năng mở rộng mạng…… |

| Phần 2 | Nội dung |
|---|---|
| A | xử lý gói tin mà không cần thay đổi các giao thức định tuyến IP. |
| B | Có thể thay thế các công nghệ như Frame Relay, ATM. |
| C | để tạo thành chồng nhãn có độ phức tạp cao, rất tiện lợi cho việc đánh địa chỉ và truy tìm. |
| D | hay chuyển mạch tế bào phức tạp như ATM. |

- A. 1-B; 2-A; 3-D; 4-C
- B. 1-C; 2-B; 3-A; 4-D
- C. 1-D; 2-C; 3-A; 4-B
- D. 1-C; 2-D; 3-B; 4-A

**Đáp án:** C

### B-311
<!-- {"id":"B-311","bo":"B","so_goc":"311","phan":null,"loai":"so-khop","dap_an":"A","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | IP/MPLS có cấu trúc liên kết và cấu hình mạng đơn giản…… |
| 2 | MPLS được ứng dụng trong mạng lõi NGN, trong kỹ thuật lưu lượng…… |
| 3 | MPLS tách bạch rõ ràng chức năng định tuyến với chức năng…… |
| 4 | MPLS có khả năng điều khiển lưu lượng và hỗ trợ kiểm soát chất lượng dịch vụ…… |

| Phần 2 | Nội dung |
|---|---|
| A | và nền tảng cho dịch vụ VPN. |
| B | chuyển tiếp gói, mặc dù có thể sử dụng lại kiểu định tuyến IP nếu cần. |
| C | cao hơn IP DiffServ, thấp hơn ATM. |
| D | hơn IP/ATM. |

- A. 1-D; 2-A; 3-B; 4-C
- B. 1-C; 2-D; 3-A; 4-B
- C. 1-B; 2-C; 3-D; 4-A
- D. 1-C; 2-B; 3-D; 4-A

**Đáp án:** A

### B-312
<!-- {"id":"B-312","bo":"B","so_goc":"312","phan":null,"loai":"so-khop","dap_an":"D","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Hệ thống chuyển mạch mềm thực hiện các chức năng…… |
| 2 | Công nghệ chuyển mạch mềm dựa trên cơ sở chuyển mạch gói…… |
| 3 | Chuyển mạch mềm bao gồm các module phần mềm và các giao diện…… |
| 4 | Vị trí của chuyển mạch mềm thuộc lớp điều khiển trong…… |

| Phần 2 | Nội dung |
|---|---|
| A | và thiết kế phần mềm độc lập với phần cứng. |
| B | mô hình phân lớp chức năng của NGN. |
| C | định tuyến, báo hiệu, cung cấp dịch vụ trong mạng NGN |
| D | chương trình ứng dụng API chạy trên hệ thống Server dung lượng lớn. |

- A. 1-C; 2-D; 3-A; 4-B
- B. 1-D; 2-B; 3-C; 4-A
- C. 1-D; 2-C; 3-B; 4-A
- D. 1-C; 2-A; 3-D; 4-B

**Đáp án:** D

### B-313
<!-- {"id":"B-313","bo":"B","so_goc":"313","phan":null,"loai":"so-khop","dap_an":"C","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Công nghệ chuyển mạch mềm có khả năng tích hợp và liên kết các giao thức…… |
| 2 | Chuyển mạch mềm ứng dụng công nghệ lập trình theo…… |
| 3 | Các chương trình ứng dụng API là tập hợp các thủ tục, giao thức và các công cụ…… |
| 4 | API xây dựng theo các khối chức năng, vì vậy dễ dàng phát triển…… |

| Phần 2 | Nội dung |
|---|---|
| A | hướng đối tượng, công nghệ Agent và xử lý phân tán. |
| B | các ứng dụng, cho phép chia sẻ dữ liệu giữa các ứng dụng trên cùng nền tảng. |
| C | khác nhau trong mạng NGN và giữa NGN với các mạng PSTN, ATM&IP…… |
| D | phần mềm được chuẩn hóa nhằm cho phép liên kết các ứng dụng với nhau. |

- A. 1-B; 2-C; 3-D; 4-A
- B. 1-A; 2-D; 3-C; 4-B
- C. 1-C; 2-A; 3-D; 4-B
- D. 1-D; 2-B; 3-C; 4-A

**Đáp án:** C

### B-314
<!-- {"id":"B-314","bo":"B","so_goc":"314","phan":null,"loai":"so-khop","dap_an":"B","nguon_dap_an":"goi-y-claude","do_tin_cay":"cao"} -->
Hãy so khớp thông tin 2 phần dưới đây với nhau:

| Phần 1 | Nội dung |
|---|---|
| 1 | Lớp truy nhập gồm công nghệ…… |
| 2 | Lớp chuyển tải bao gồm IP/MPLS…… |
| 3 | Lớp điều khiển bao gồm…… |
| 4 | Lớp dịch vụ và ứng dụng bao gồm…… |
| 5 | Lớp quản lý bao gồm các thiết bị quản lý cước, giám sát sự cố…… |

| Phần 2 | Nội dung |
|---|---|
| A | chuyển mạch mềm SoftSwitch |
| B | các thiết bị máy chủ ứng dụng. |
| C | thiết bị truyền dẫn quang dung lượng lớn DWDM/SONET/SDH. |
| D | OTS, VOIP, IP, FR, X25, ATM, xDSL |
| E | quản lý cấu hình, tài nguyên, quản lý chất lượng mạng. |

- A. 1-E; 2-D; 3-C; 4-B; 5-A
- B. 1-D; 2-C; 3-A; 4-B; 5-E
- C. 1-E; 2-B; 3-C; 4-A; 5-D
- D. 1-B; 2-E; 3-D; 4-A; 5-C

**Đáp án:** B
