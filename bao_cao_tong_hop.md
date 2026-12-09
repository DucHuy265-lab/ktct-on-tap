# Tổng hợp dự án Ôn thi KTCT Mác - Lênin

## 1. Cấu trúc tệp hiện tại
- `index.html`: Ứng dụng web ôn thi (10 đề thi thử cố định + đề ngẫu nhiên, ôn tập theo chương, ôn câu sai, làm tiếp / làm lại từ đầu, báo cáo lỗi câu hỏi).
- `data/questions.js`: Dữ liệu câu hỏi phục vụ web (`const QUESTIONS = [...]`, **1.080** câu hợp lệ, không trùng ID, không có trường `null`, không có phương án rỗng hoặc trùng nhau).
- `bao_cao_tong_hop.md`: Báo cáo tổng hợp kết quả lọc trùng lặp và chuẩn hóa dữ liệu cả 6 chương.
- `readme.txt`: Giới thiệu tổng quan, hướng dẫn sử dụng và cấu trúc dự án.
- Thư mục nguồn: `Giáo Trình/`, `Câu hỏi ôn tập/`, `Đáp án/`, `Câu hỏi bị lỗi/`.

## 2. Thống kê dữ liệu trên web (`data/questions.js`)
- **Tổng số câu:** **1.080** câu *(đã hoàn tất lọc trùng theo câu hỏi, lọc trùng theo đáp án đúng, rà soát cấu trúc/OCR/chính tả, chuyển chương và xóa 14 ID trùng lặp cuối cùng)*
- **Phân bổ theo chương:**
  - Chương 1: **88** câu *(ngưỡng tối thiểu chia 10 đề cố định: 84 câu)*
  - Chương 2: **241** câu
  - Chương 3: **315** câu
  - Chương 4: **134** câu
  - Chương 5: **194** câu
  - Chương 6: **108** câu

## 3. Tóm tắt kết quả lọc trùng & chuẩn hóa theo chương
1. **Chương 1 (`91` câu):**
   - Xử lý báo cáo lỗi (loại 27 câu trùng ý), khôi phục cấu trúc `#86`, `#93`, sửa chính tả `#1, #14, #16, #47, #49, #54, #55, #82, #96, #100, #110`, và bổ sung 10 câu mới (`#1515`–`#1524`) bám sát `Giáo Trình/Giao_Trinh_Chuong_1.md`.
   - Đợt lọc trùng theo đáp án đúng (`output/nghi_ngo_dap_an_chuong_1.md`): xóa **4** câu trùng ý (`#15, #51, #11, #26`), sửa chính tả/tên riêng/dấu câu cho `#21, #47, #78, #87` → còn **91** câu sạch.
2. **Chương 2 (`272` câu):**
   - Lọc trùng: loại **72** câu trùng lặp từ bộ gốc `370` câu (còn `298`), hoán đổi giữ `#477` (bản sạch) thay `#431` (hỏng phương án), sửa lỗi chữ/định dạng trên `#148, #177, #182, #185, #219, #241, #270, #413`.
   - Rà soát cuối & xử lý báo cáo lỗi: loại `#232, #237, #435`, loại `#335, #337, #389, #460`, chuyển `#254` về Chương 1, sửa `#131, #376, #437, #456`.
   - Đợt lọc trùng theo đáp án đúng (`output/nghi_ngo_dap_an_chuong_2.md`): xóa **18** câu trùng ý (`#173, #324, #394, #170, #444, #323, #327, #462, #194, #265, #278, #280, #266, #222, #311, #292, #152, #290`); sửa lỗi dữ liệu & làm sạch giải thích trên `#149, #223, #325, #331, #332, #439, #470` → còn **272** câu sạch.
3. **Chương 3 (`331` câu):**
   - Ban đầu `433` câu: loại **79** câu trùng lặp (bao gồm loại thêm `#726, #792`), giữ **354** câu; giữ cả 2 đối với các cặp ngoại lệ `Cả a, b, c` khác bộ phương án.
   - Hoán đổi giữ bản sạch `#755`, `#758`, `#918` (thay `#661`, `#662`, `#881`), giữ `#754` (loại `#660, #880`) và khôi phục ký tự `k + p̄` cho `dapAn[3]` của `#754`.
   - Sửa lỗi tách chữ cho `#532`, `#581`.
   - Đợt lọc trùng theo đáp án đúng (`output/nghi_ngo_dap_an_chuong_3.md`): xóa **23** câu trùng ý (`#699, #801, #567, #716, #868, #598, #840, #841, #624, #521, #680, #591, #734, #717, #541, #698, #827, #564, #806, #485, #669, #761, #894`); sửa lỗi chính tả/định dạng cho `#566, #873, #603, #712` → còn **331** câu sạch.
4. **Chương 4 (`141` câu):**
   - Ban đầu `163` câu: loại **20** câu trùng lặp (bao gồm loại thêm `#1029, #1048`), giữ **143** câu (giữ cả 2 đối với 8 nhóm ngoại lệ và 4 nhóm xem lại `#978/#979/#980`, `#982/#986`, `#1061/#1062`, `#1065/#1078`).
   - Sửa lỗi chính tả/ký tự thừa cho `#940, #966, #985, #1005, #1008, #1009, #1016, #1042, #1054, #1061, #1062, #1065, #1068`.
   - Đợt lọc trùng theo đáp án đúng (`output/nghi_ngo_dap_an_chuong_4.md`): xóa **2** câu trùng ý (`#983, #995`) và sửa cấu trúc `#999` → còn **141** câu sạch.
5. **Chương 5 (`196` câu):**
   - Ban đầu `255` câu: loại **57** câu trùng lặp (bao gồm chốt loại `#1251, #1272`), giữ **198** câu (giữ `#1121` song song `#1105`, giữ 1 nhóm ngoại lệ `#1102/#1218`).
   - Sửa lỗi chính tả/tách chữ cho 12 câu (`#1120, #1138, #1142, #1144, #1149, #1153, #1194, #1279, #1282, #1285, #1286, #1288`); giữ nguyên 3 câu có 3 phương án (`#1197, #1198, #1318`).
   - Đợt lọc trùng theo đáp án đúng (`output/nghi_ngo_dap_an_chuong_5.md`): xóa **2** câu trùng ý (`#1132, #1133`), sửa lỗi câu chữ/chính tả cho `#1118, #1149, #1155` → còn **196** câu sạch.
6. **Chương 6 (`112` câu):**
   - Ban đầu `169` câu: loại **56** câu trùng lặp (bao gồm chốt giữ `#1376` loại `#1371`, giữ `#1434` loại `#1427`), giữ **113** câu (giữ 2 nhóm ngoại lệ `#1347/#1349`, `#1363/#1365`).
   - Sửa lỗi chính tả/tách chữ/thiếu số cho 21 câu (`#1372, #1374, #1377, #1382, #1389, #1425, #1426, #1428, #1429, #1430, #1432, #1433, #1435, #1446, #1447, #1451, #1454, #1457, #1462, #1465, #1476`).
   - Đợt lọc trùng theo đáp án đúng (`output/nghi_ngo_dap_an_chuong_6.md`): chuyển `giaiThich` từ `#1363` sang `#1365`, xóa **1** câu trùng ý (`#1363`) → còn **112** câu sạch.
