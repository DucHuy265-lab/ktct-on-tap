================================================================================
ÔN THI TRẮC NGHIỆM KINH TẾ CHÍNH TRỊ MÁC - LÊNIN (HỆ KHÔNG CHUYÊN)
================================================================================

1. GIỚI THIỆU CHUNG
-------------------
Đây là ứng dụng web ôn thi trắc nghiệm môn Kinh tế chính trị Mác - Lênin
(hệ không chuyên), chạy hoàn toàn trên trình duyệt bằng HTML + CSS + JavaScript
thuần (không cần cài đặt máy chủ hay thư viện ngoài — chỉ cần bấm đúp mở
tệp index.html).

2. CÁC TÍNH NĂNG CHÍNH (index.html)
-----------------------------------
- Đề thi thử (50 câu / 60 phút):
  + 10 đề cố định không trùng câu giữa các đề (chia đều 6 chương theo seed).
  + Đề ngẫu nhiên mới mỗi lần tạo.
  + Tự động lưu bài làm dở, chấm điểm thang 10, phân tích tỷ lệ đúng theo
    từng chương, gợi ý chương yếu và màn hình xem lại bài kèm giải thích.
- Ôn tập theo chương (6 chương theo Giáo trình 2021):
  + Tùy chọn số câu (10 / 20 / 30 / Tất cả), loại câu (Lý thuyết / Thực hành
    & vận dụng), nguồn câu (Tất cả / Chưa làm / Đang sai / Chưa làm + đang sai),
    thứ tự và chế độ (Luyện tập hiện giải thích ngay / Kiểm tra chương tính giờ).
  + Hỗ trợ Làm tiếp (tự động lưu tiến độ từng chương) và Làm lại từ đầu.
- Ôn tập câu sai:
  + Tự động gom câu làm sai từ đề thi thử và ôn tập; trả lời đúng câu nào
    thì câu đó rời khỏi kho câu sai ngay lập tức.
  + Hỗ trợ lọc theo từng chương, Làm tiếp và Làm lại từ đầu.
- Báo cáo lỗi câu hỏi & tiện ích:
  + Cho phép đánh dấu "Báo lỗi" ngay trên từng câu hỏi, quản lý danh sách
    báo cáo và xuất ra Markdown (.md) hoặc văn bản (.txt).
  + Hỗ trợ chế độ sáng/tối, xáo thứ tự phương án, phím tắt làm bài (A-D,
    1-4, mũi tên trái/phải, F đánh dấu) và giao diện tối ưu cho điện thoại.

3. CẤU TRÚC THƯ MỤC & TỆP TRONG DỰ ÁN
-------------------------------------
- index.html         : Toàn bộ giao diện và logic ứng dụng web.
- data/questions.js  : Dữ liệu câu hỏi dùng cho web (const QUESTIONS).
- bao_cao_tong_hop.md: Tổng hợp kết quả lọc trùng & chuẩn hóa dữ liệu 6 chương.
- readme.txt         : Tệp giới thiệu dự án này.
- Giáo Trình/        : 6 tệp markdown Giáo trình KTCT Mác - Lênin (Chương 1-6).
- Câu hỏi ôn tập/    : Bộ câu hỏi thô ban đầu theo 6 chương.
- Đáp án/            : Bộ đáp án và giải thích gốc theo 6 chương.
- Câu hỏi bị lỗi/    : Báo cáo lỗi câu hỏi xuất từ web.

4. NỘI DUNG 6 CHƯƠNG & SỐ LƯỢNG CÂU HIỆN HÀNH (data/questions.js)
------------------------------------------------------------------
Tổng cộng: 1.080 câu (100% câu hợp lệ, chấm được trên web):
- Chương 1 (88 câu) : Đối tượng, phương pháp nghiên cứu và chức năng của KTCT Mác - Lênin
- Chương 2 (241 câu): Hàng hóa, thị trường và vai trò của các chủ thể tham gia thị trường
- Chương 3 (315 câu): Giá trị thặng dư trong nền kinh tế thị trường
- Chương 4 (134 câu): Cạnh tranh và độc quyền trong nền kinh tế thị trường
- Chương 5 (194 câu): KTTT định hướng XHCN và các quan hệ lợi ích kinh tế ở Việt Nam
- Chương 6 (108 câu): CNH, HĐH và hội nhập kinh tế quốc tế của Việt Nam

5. HƯỚNG DẪN SỬ DỤNG NHANH
--------------------------
- Bấm đúp vào tệp index.html để mở trực tiếp bằng trình duyệt (Chrome, Edge...).
- Tiến độ ôn tập, kết quả thi thử và báo cáo lỗi được lưu tự động trong
  trình duyệt (localStorage) trên thiết bị đang dùng.
================================================================================
