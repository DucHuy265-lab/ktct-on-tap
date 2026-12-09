const QUESTIONS = [
  {
    "id": 1,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tác phẩm chuyên luận về Kinh tế chính trị của tác giả nào?",
    "dapAn": [
      "Antoine de Montchrétien",
      "C. Mác",
      "William Petty",
      "V.I.Lênin"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, thuật ngữ khoa học kinh tế chính trị xuất hiện lần đầu trong tác phẩm *Chuyên luận về kinh tế chính trị* của nhà kinh tế người Pháp Antoine de Montchrétien. C. Mác (tác giả *Tư bản*), W. Petty (mở đầu KTCT cổ điển Anh) và V.I. Lênin không phải tác giả tác phẩm này.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 2,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thuật ngữ “kinh tế chính trị” lần đầu tiên xuất hiện vào năm nào?",
    "dapAn": [
      "1610",
      "1615",
      "1612",
      "1618"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, thuật ngữ khoa học kinh tế chính trị xuất hiện ở châu Âu vào năm 1615 trong tác phẩm *Chuyên luận về kinh tế chính trị* của A. Montchrétien. Các mốc 1610, 1612, 1618 đều không chính xác.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 3,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kinh tế chính trị Mác ra đời kế thừa trực tiếp từ…",
    "dapAn": [
      "Kinh tế chính trị cổ điển Anh",
      "Triết học cổ điển Đức",
      "Chủ nghĩa trọng thương",
      "Chủ nghĩa trọng nông"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, C. Mác kế thừa có phê phán lý luận kinh tế chính trị cổ điển Anh (trực tiếp là D. Ricardo). Triết học cổ điển Đức là nguồn gốc lý luận của Triết học Mác; Chủ nghĩa trọng thương và trọng nông là các giai đoạn trước KTCT cổ điển Anh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 4,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kinh tế chính trị chính thức trở thành một môn khoa học vào thời gian nào?",
    "dapAn": [
      "Thế kỷ 16",
      "Thế kỷ 17",
      "Thế kỷ 18",
      "Thế kỷ 19"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, tới thế kỷ XVIII, với sự xuất hiện hệ thống lý luận của Adam Smith, kinh tế chính trị mới chính thức trở thành một môn khoa học với các phạm trù, khái niệm chuyên ngành (năm 1615 ở thế kỷ XVII mới chỉ là phác thảo).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 5,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trường phái nào được ghi nhận là hệ thống lý luận kinh tế chính trị bước đầu nghiên cứu về nền sản xuất tư bản chủ nghĩa?",
    "dapAn": [
      "trường phái trọng Tiền",
      "chủ nghĩa trọng Nông",
      "chủ nghĩa trọng Thương",
      "kinh tế chính trị Tư sản cổ điển Anh"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, chủ nghĩa trọng thương là hệ thống lý luận kinh tế chính trị bước đầu nghiên cứu về nền sản xuất tư bản chủ nghĩa (từ giữa thế kỷ XV đến giữa thế kỷ XVII). Trọng nông và KTCT cổ điển Anh ra đời sau đó.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 6,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chủ nghĩa trọng Thương đặc biệt coi trọng vai trò hoạt động trong lĩnh vực nào?",
    "dapAn": [
      "Lưu thông",
      "Sản xuất",
      "Tiêu dùng",
      "Phân phối"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, trong thời kỳ chủ nghĩa trọng thương, tư bản thương nghiệp thống trị nền kinh tế nên họ dành trọng tâm vào nghiên cứu lĩnh vực lưu thông (thương nghiệp), chưa đi sâu vào sản xuất, phân phối hay tiêu dùng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 7,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chủ nghĩa trọng Thương ra đời ở thời kỳ nào?",
    "dapAn": [
      "Chủ nghĩa tư bản độc quyền nhà nước",
      "Tích lũy nguyên thủy tư bản chủ nghĩa",
      "Chủ nghĩa tư bản tự do cạnh tranh",
      "Chủ nghĩa tư bản độc quyền"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 và lịch sử các học thuyết kinh tế, chủ nghĩa trọng thương hình thành từ giữa thế kỷ XV đến giữa thế kỷ XVII – tương ứng với thời kỳ tích lũy nguyên thủy của chủ nghĩa tư bản (trước giai đoạn tự do cạnh tranh và độc quyền).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 8,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý nghĩa của tư tưởng kinh tế của chủ nghĩa trọng Thương là gì?",
    "dapAn": [
      "Phát hiện ra quy luật kinh tế",
      "Áp dụng quy luật kinh tế",
      "Chưa phát hiện quy luật kinh tế",
      "Phát hiện và áp dụng quy luật kinh tế"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, chủ nghĩa trọng thương mới khái quát được mục đích tìm kiếm lợi nhuận của nhà tư bản nhưng còn thiếu tính khoa học khi cho rằng lợi nhuận sinh ra từ lưu thông (mua rẻ, bán đắt), nên chưa phát hiện ra các quy luật kinh tế khách quan trong sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 10,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chủ nghĩa trọng Thương lý giải nguồn gốc của lợi nhuận được tạo ra từ đâu?",
    "dapAn": [
      "Nông nghiệp",
      "Công nghiệp",
      "Thương nghiệp",
      "Dịch vụ"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, chủ nghĩa trọng thương cho rằng nguồn gốc của lợi nhuận là từ thương nghiệp, thông qua việc mua rẻ, bán đắt, chứ không phải từ nông nghiệp, công nghiệp hay dịch vụ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 12,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kinh tế chính trị Tư sản cổ điển Anh hình thành và phát triển vào thời gian nào?",
    "dapAn": [
      "Cuối thế kỷ 16 đến nửa đầu thế kỷ 17",
      "Cuối thế kỷ 17 đến nửa đầu thế kỷ 18",
      "Cuối thế kỷ 18 đến nửa đầu thế kỷ 19",
      "Cuối thế kỷ 19 đến nửa thế kỷ 20"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, kinh tế chính trị cổ điển Anh hình thành và phát triển từ cuối thế kỷ XVIII đến nửa đầu thế kỷ XIX (từ W. Petty, A. Smith đến D. Ricardo).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 13,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "W. Petty là người sáng lập ra trường phái nào?",
    "dapAn": [
      "Chủ nghĩa trọng thương",
      "Kinh tế chính trị cổ điển Pháp",
      "Kinh tế chính trị cổ điển Anh",
      "Kinh tế chính trị tiểu tư sản"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, W. Petty là người mở đầu (được C. Mác đánh giá là người sáng lập) cho kinh tế chính trị tư sản cổ điển Anh, không phải trọng thương hay cổ điển Pháp.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 14,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "C.Mác đã đánh giá người sáng lập ra kinh tế chính trị cổ điển Anh là ai?",
    "dapAn": [
      "W. Petty",
      "Adam Smith",
      "David Ricardo",
      "Thomas Malthus"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 và nhận định của C. Mác, William Petty là người đặt nền móng, mở đầu cho kinh tế chính trị cổ điển Anh; A. Smith là người hệ thống hóa và D. Ricardo là người kết thúc đỉnh cao của trường phái này.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 16,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn đáp án đúng: Trong những nhà tư tưởng sau, ai là nhà kinh tế chính trị cổ điển Anh?",
    "dapAn": [
      "C. Mác",
      "David Ricardo",
      "Ôoen",
      "V.I.Lênin"
    ],
    "dapAnDung": 1,
    "giaiThich": "David Ricardo là đại biểu xuất sắc kết thúc hệ thống lý luận kinh tế chính trị cổ điển Anh. C. Mác và V.I. Lênin là các nhà kinh điển của chủ nghĩa Mác – Lênin; R. Ôoen là nhà xã hội chủ nghĩa không tưởng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 17,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lý luận kinh tế chính trị của C.Mác và Ph.Ăngghen được thể hiện tập trung và cô đọng nhất trong tác phẩm nào?",
    "dapAn": [
      "Bản thảo kinh tế",
      "Tư bản",
      "Hệ tư tưởng Đức",
      "Lao động làm thuê và tư bản"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, lý luận kinh tế chính trị của C. Mác và Ph. Ăngghen được thể hiện tập trung và cô đọng nhất trong bộ *Tư bản*.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 19,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kinh tế chính trị Mác - Lênin bắt đầu phát triển vào thời gian nào?",
    "dapAn": [
      "Từ đầu thế kỷ XIX",
      "Từ giữa thế kỷ XIX",
      "Từ cuối thế kỷ XIX",
      "Từ đầu thế kỷ XX"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, kinh tế chính trị Mác – Lênin có quá trình phát triển không ngừng kể từ giữa thế kỷ XIX đến nay (gắn với các công trình của C. Mác và Ph. Ăngghen).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 21,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chủ nghĩa trọng nông có đối tượng nghiên cứu thuộc lĩnh vực nào?",
    "dapAn": [
      "Nông nghiệp",
      "Thương nghiệp",
      "Công nghiệp",
      "Dịch vụ"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, chủ nghĩa trọng nông chuyển đối tượng nghiên cứu vào các quan hệ kinh tế ở lĩnh vực nông nghiệp.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 22,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đối tượng nghiên cứu của Kinh tế chính trị cổ điển Anh là các quan hệ kinh tế trong lĩnh vực nào?",
    "dapAn": [
      "Sản xuất",
      "Lưu thông",
      "Dịch vụ",
      "Tài chính"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, kinh tế chính trị cổ điển Anh xác định đối tượng nghiên cứu trong nền sản xuất (các quan hệ kinh tế trong quá trình tái sản xuất).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 23,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn đáp án đúng: Trong những nhà tư tưởng sau, ai là nhà Kinh tế chính trị cổ điển Anh?",
    "dapAn": [
      "C.Mác",
      "A. Smith",
      "S. Phuriê",
      "Hegel"
    ],
    "dapAnDung": 1,
    "giaiThich": "Adam Smith là đại biểu tiêu biểu của kinh tế chính trị cổ điển Anh. C. Mác thuộc chủ nghĩa Mác, S. Phuriê là nhà XHCN không tưởng Pháp, Hegel là nhà triết học cổ điển Đức.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 25,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đối tượng nghiên cứu của kinh tế chính trị Mác - Lênin là…",
    "dapAn": [
      "Sản xuất của cải vật chất",
      "Quan hệ xã hội giữa người với người trong quá trình sản xuất",
      "Các quan hệ xã hội của sản xuất và trao đổi đặt trong mối liên hệ biện chứng với trình độ phát triển của lực lượng sản xuất và kiến trúc thượng tầng tương ứng với phương thức sản xuất nhất định",
      "quan hệ sản xuất, phân phối, trao đổi và tiêu dùng"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, đối tượng nghiên cứu của KTCT Mác – Lênin không phải là sản xuất vật chất thuần túy (A) hay tách rời lực lượng sản xuất và kiến trúc thượng tầng (B, D), mà là các quan hệ xã hội của sản xuất và trao đổi trong mối liên hệ biện chứng với lực lượng sản xuất và kiến trúc thượng tầng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 27,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phương pháp quan trọng nhất trong nghiên cứu kinh tế chính trị Mác - Lênin là?",
    "dapAn": [
      "Trừu tượng hóa khoa học",
      "Logic và lịch sử",
      "Phân tích và tổng hợp",
      "Mô hình hóa"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, vì nghiên cứu kinh tế không thể tiến hành trong phòng thí nghiệm, phương pháp trừu tượng hóa khoa học được sử dụng như phương pháp chủ yếu (quan trọng nhất) của KTCT Mác – Lênin.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 28,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phương pháp trừu tượng hóa khoa học trong nghiên cứu kinh tế chính trị Mác - Lênin đòi hỏi?",
    "dapAn": [
      "Quá trình nghiên cứu đi từ trừu tượng đến cụ thể nêu lên những khái niệm phạm trù vạch ra những mối quan hệ giữa chúng gạt bỏ những bộ phận phức tạp của đối tượng nghiên cứu",
      "Gạt bỏ các yếu tố ngẫu nhiên tạm thời gián tiếp trên cơ sở đó tách ra được những dấu hiệu điển hình bền vững ổn định trực tiếp của đối tượng nghiên cứu",
      "Quá trình nghiên cứu đi từ cụ thể đến trừu tượng nhờ đó nêu lên những khái niệm phạm trù, vạch ra những mối quan hệ giữa chúng và ngược lại",
      "Quá trình nghiên cứu đi từ trừu tượng đến cụ thể nhờ đó nêu lên những khái niệm phạm trù, vạch ra những mối quan hệ giữa chúng và ngược lại"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, trừu tượng hóa khoa học là nhận ra và gạt bỏ những yếu tố ngẫu nhiên, tạm thời, gián tiếp để tách ra những dấu hiệu điển hình, bền vững, ổn định, trực tiếp của đối tượng nghiên cứu, từ đó nắm được bản chất và quy luật.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 47,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ai là người đầu tiên đưa ra khái niệm \"kinh tế - chính trị\"?",
    "dapAn": [
      "Antoine Montchrétien",
      "François Quesnay",
      "Thomas Mun",
      "William Petty"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, Antoine de Montchrétien là người đầu tiên đề xuất thuật ngữ kinh tế chính trị trong tác phẩm năm 1615.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 49,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ai là người được coi là nhà kinh tế thời kỳ công trường thủ công?",
    "dapAn": [
      "W. Petty",
      "A. Smith",
      "D.Ricardo",
      "T.R. Malthus"
    ],
    "dapAnDung": 1,
    "giaiThich": "Ngoài Giáo trình 2021: Theo đánh giá của C. Mác trong bộ *Tư bản* và các tài liệu kinh tế học Mác – Lênin, Adam Smith là nhà kinh tế học tổng kết thời kỳ công trường thủ công, trước khi đại công nghiệp cơ khí phát triển toàn diện.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 50,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "D.Ricardo là nhà kinh tế của thời kỳ nào?",
    "dapAn": [
      "Thời kỳ tích luỹ nguyên thuỷ TBCN",
      "Thời kỳ hiệp tác giản đơn",
      "Thời kỳ công trường thủ công",
      "Thời kỳ đại công nghiệp cơ khí"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài Giáo trình 2021: David Ricardo hoạt động nghiên cứu vào đầu thế kỷ XIX khi cuộc cách mạng công nghiệp tại Anh đã chuyển sang thời kỳ đại công nghiệp cơ khí, nên C. Mác đánh giá ông là nhà kinh tế của thời kỳ đại công nghiệp cơ khí.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 54,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chức năng phương pháp luận của kinh tế - chính trị Mác - Lênin thể hiện ở:",
    "dapAn": [
      "Trang bị phương pháp để xem xét thế giới nói chung",
      "Là nền tảng lý luận cho các khoa học kinh tế ngành",
      "Là cơ sở lý luận cho các khoa học nằm giáp ranh giữa các tri thức các ngành khác nhau.",
      "Cả b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, KTCT Mác – Lênin là nền tảng lý luận khoa học cho việc nhận diện sâu hơn nội hàm của các khoa học kinh tế chuyên ngành (b) và các khoa học nằm giáp ranh giữa các ngành khác nhau (c). Phương án A sai vì xem xét thế giới nói chung là chức năng của Triết học Mác – Lênin.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 55,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chức năng tư tưởng của kinh tế - chính trị Mác - Lênin thể hiện ở:",
    "dapAn": [
      "Góp phần xây dựng thế giới quan cách mạng của giai cấp công nhân",
      "Tạo niềm tin vào thắng lợi trong cuộc đấu tranh xoá bỏ áp bức bóc lột",
      "Là vũ khí tư tưởng của giai cấp công nhân và nhân dân lao động trong công cuộc xây dựng CNXH",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, chức năng tư tưởng của KTCT Mác – Lênin góp phần xây dựng thế giới quan cách mạng, củng cố niềm tin vào cuộc đấu tranh xóa bỏ áp bức bất công và làm vũ khí tư tưởng trong công cuộc xây dựng chủ nghĩa xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 56,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quá trình sản xuất là sự kết hợp của các yếu tố:",
    "dapAn": [
      "Sức lao động với công cụ lao động",
      "Lao động với tư liệu lao động",
      "Sức lao động với đối tượng lao động và tư liệu lao động",
      "Lao động với đối tượng lao động và tư liệu lao động"
    ],
    "dapAnDung": 2,
    "giaiThich": "Ngoài Giáo trình 2021 (từ lý luận lao động sản xuất trong bộ *Tư bản*): Quá trình lao động sản xuất luôn gồm 3 yếu tố cơ bản là sức lao động của con người, đối tượng lao động và tư liệu lao động (không nhầm \"sức lao động\" với \"lao động\" – vốn là kết quả vận dụng sức lao động).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 57,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "\"Những thời đại kinh tế khác nhau không phải ở chỗ chúng sản xuất ra cái gì, mà là ở chỗ chúng sản xuất bằng cách nào, với những tư liệu lao động nào\". Câu nói trên là của ai?",
    "dapAn": [
      "Smith",
      "D.Ricardo",
      "Mác",
      "Ph.Ăngghen"
    ],
    "dapAnDung": 2,
    "giaiThich": "Ngoài Giáo trình 2021: Đây là luận điểm kinh điển của C. Mác trong bộ *Tư bản* (tập 1), khẳng định vai trò quyết định của công cụ và tư liệu lao động trong việc phân biệt các thời đại kinh tế.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 58,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lao động sản xuất có đặc trưng cơ bản là:",
    "dapAn": [
      "Hoạt động cơ bản nhất, là phẩm chất đặc biệt của con người",
      "Là hoạt động có mục đích, có ý thức của con người",
      "Là sự tiêu dùng sức lao động trong hiện thực",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài Giáo trình 2021: Lao động sản xuất là hoạt động cơ bản nhất đặc trưng cho con người, diễn ra có mục đích, có ý thức và thực chất là quá trình tiêu dùng sức lao động trong hiện thực.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 59,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lao động sản xuất có vai trò gì đối với con người?",
    "dapAn": [
      "Tạo ra của cải vật chất để nuôi sống con người",
      "Phát triển, hoàn thiện con người cả về thể lực và trí lực",
      "Giúp con người tích luỹ kinh nghiệm, chế tạo ra công cụ sản xuất ngày càng tinh vi",
      "Cả a, b, c."
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài Giáo trình 2021: Lao động sản xuất vừa tạo ra của cải vật chất nuôi sống con người, vừa giúp hoàn thiện thể lực, trí lực, đồng thời tích lũy kinh nghiệm và chế tạo công cụ sản xuất ngày càng tinh vi.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 60,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư liệu lao động gồm có:",
    "dapAn": [
      "Công cụ lao động",
      "Các vật để chứa đựng, bảo quản",
      "Kết cấu hạ tầng sản xuất",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài Giáo trình 2021: Tư liệu lao động bao gồm 3 bộ phận: công cụ lao động (trực tiếp tác động vào đối tượng lao động), các vật để chứa đựng/bảo quản (hệ thống bình chứa) và kết cấu hạ tầng sản xuất (đường sá, bến cảng, điện, nước...).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 61,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong tư liệu lao động, bộ phận nào quyết định đến năng suất lao động?",
    "dapAn": [
      "Công cụ lao động",
      "Nguyên vật liệu cho sản xuất",
      "Các vật chứa đựng, bảo quản",
      "Kết cấu hạ tầng sản xuất"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ngoài Giáo trình 2021: Công cụ lao động là bộ phận năng động nhất của tư liệu lao động, tác động trực tiếp vào đối tượng lao động nên quyết định trực tiếp trình độ năng suất lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 62,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Bộ phận nào của tư liệu lao động được coi là tiêu chí phản ánh đặc trưng phát triển của một thời đại kinh tế",
    "dapAn": [
      "Công cụ lao động",
      "Kết cấu hạ tầng sản xuất",
      "Nhà cửa, kho bãi ... để chứa đựng, bảo quản",
      "Cả a và b"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ngoài Giáo trình 2021: C. Mác chỉ rõ chính công cụ lao động (như đồ đá, đồ đồng, máy hơi nước, máy tự động...) là thước đo trình độ phát triển và tiêu chí phân biệt các thời đại kinh tế.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 63,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn ý đúng trong các ý dưới đây:",
    "dapAn": [
      "Một vật là đối tượng lao động cũng có thể là tư liệu lao động",
      "Một vật là tư liệu lao động cũng có thể là đối tượng lao động",
      "Đối tượng lao động và tư liệu lao động kết hợp với nhau là tư liệu sản xuất",
      "Cả a, b, c đều đúng"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài Giáo trình 2021: Sự phân biệt giữa đối tượng lao động và tư liệu lao động chỉ mang tính tương đối tùy vị trí trong quá trình sản xuất (ví dụ: con bò vừa có thể là tư liệu lao động để cày kéo, vừa là đối tượng lao động trong chế biến thực phẩm), và cả hai hợp thành tư liệu sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 64,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong tư liệu lao động, bộ phận nào cần được phát triển đi trước một bước so với đầu tư sản xuất trực tiếp?",
    "dapAn": [
      "Công cụ sản xuất",
      "Các bộ phận chứa đựng, bảo quản",
      "Kết cấu hạ tầng sản xuất",
      "Cả a và c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Ngoài Giáo trình 2021: Kết cấu hạ tầng sản xuất (giao thông, điện, nước, thông tin...) tạo điều kiện nền tảng cho mọi ngành sản xuất vận hành, do đó cần được đầu tư đi trước một bước.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 65,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong nền sản xuất lớn hiện đại, yếu tố nào giữ vai trò quyết định của quá trình lao động sản xuất?",
    "dapAn": [
      "Sức lao động",
      "Tư liệu sản xuất hiện đại",
      "Công cụ sản xuất tiên tiến",
      "Đối tượng lao động"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ngoài Giáo trình 2021: Dù máy móc hiện đại đến đâu cũng do con người sáng tạo và điều khiển, nên sức lao động (con người lao động với tri thức, kỹ năng) luôn giữ vai trò chủ thể quyết định quá trình sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 66,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phương thức sản xuất là sự thống nhất của:",
    "dapAn": [
      "Tồn tại xã hội và ý thức xã hội",
      "Cơ sở hạ tầng và kiến trúc thượng tầng",
      "Lực lượng sản xuất và quan hệ sản xuất",
      "Cơ cấu kinh tế và kết cấu giai cấp xã hội"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo lý luận chủ nghĩa duy vật lịch sử và Giáo trình 2021, mỗi phương thức sản xuất là sự thống nhất biện chứng giữa hai mặt: lực lượng sản xuất và quan hệ sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 67,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lực lượng sản xuất biểu hiện:",
    "dapAn": [
      "Quan hệ con người với tự nhiên",
      "Quan hệ con người với con người",
      "Quan hệ con người với tự nhiên và quan hệ người với người",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ngoài Giáo trình 2021: Lực lượng sản xuất phản ánh trình độ chinh phục tự nhiên của con người trong quá trình sản xuất, tức biểu hiện quan hệ giữa con người với tự nhiên (khác với quan hệ sản xuất biểu hiện quan hệ giữa người với người).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 68,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong thời đại ngày nay, lực lượng sản xuất bao gồm các yếu tố nào?",
    "dapAn": [
      "Người lao động",
      "Tư liệu sản xuất",
      "Khoa học công nghệ",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài Giáo trình 2021: Lực lượng sản xuất gồm người lao động và tư liệu sản xuất; trong thời đại ngày nay, khoa học công nghệ đã trở thành lực lượng sản xuất trực tiếp, kết tinh vào cả người lao động và tư liệu sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 69,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Yếu tố chủ thể của lực lượng sản xuất là:",
    "dapAn": [
      "Tư liệu sản xuất hiện đại",
      "Con người với kỹ năng, kỹ xảo và tri thức được tích luỹ lại",
      "Khoa học công nghệ tiên tiến",
      "Cả b và c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Ngoài Giáo trình 2021: Con người (người lao động với tri thức, kỹ năng, kinh nghiệm) là chủ thể sáng tạo và sử dụng tư liệu sản xuất nên giữ vai trò yếu tố chủ thể của lực lượng sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 70,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ sản xuất biểu hiện:",
    "dapAn": [
      "Quan hệ giữa người với tự nhiên",
      "Quan hệ kinh tế giữa người với người trong quá trình sản xuất",
      "Quan hệ giữa người với người trong xã hội",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, quan hệ sản xuất là quan hệ kinh tế giữa người với người hình thành trong quá trình sản xuất và tái sản xuất xã hội (phân biệt với quan hệ với tự nhiên hay mọi quan hệ xã hội nói chung).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 71,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ sản xuất bao gồm:",
    "dapAn": [
      "Quan hệ về sở hữu tư liệu sản xuất",
      "Quan hệ về tổ chức quản lý sản xuất xã hội",
      "Quan hệ về phân phối sản phẩm xã hội",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, quan hệ sản xuất gồm 3 mặt: quan hệ sở hữu đối với tư liệu sản xuất, quan hệ trong tổ chức quản lý sản xuất và quan hệ trong phân phối sản phẩm lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 72,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ nào giữ vai trò quyết định trong quan hệ sản xuất:",
    "dapAn": [
      "Quan hệ sở hữu",
      "Quan hệ tổ chức quản lý",
      "Quan hệ phân phối",
      "Không quan hệ nào quyết định"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ngoài Giáo trình 2021: Trong 3 mặt của quan hệ sản xuất, quan hệ sở hữu tư liệu sản xuất giữ vai trò quyết định, chi phối quan hệ tổ chức quản lý và quan hệ phân phối.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 73,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các phương thức sản xuất nối tiếp nhau trong lịch sử theo trình tự nào?",
    "dapAn": [
      "Cộng sản nguyên thuỷ- phong kiến- chiếm hữu nô lệ- tư bản - chủ nghĩa cộng sản",
      "Cộng sản nguyên thuỷ- chiếm hữu nô lệ- phong kiến- tư bản- chủ nghĩa cộng sản",
      "Chiếm hữu nô lệ - cộng sản nguyên thuỷ - phong kiến - tư bản - chủ nghĩa cộng sản",
      "Cộng sản nguyên thuỷ - chiếm hữu nô lệ - tư bản - phong kiến - chủ nghĩa cộng sản"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo học thuyết hình thái kinh tế – xã hội của chủ nghĩa Mác – Lênin, lịch sử nhân loại phát triển tuần tự qua 5 phương thức sản xuất từ cộng sản nguyên thủy đến chiếm hữu nô lệ, phong kiến, tư bản chủ nghĩa và cộng sản chủ nghĩa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 74,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nội dung của tái sản xuất xã hội bao gồm:",
    "dapAn": [
      "Tái sản xuất của cải vật chất và QHSX",
      "Tái sản xuất sức lao động và tư liệu sản xuất",
      "Tái sản xuất tư liệu tiêu dùng và môi trường sinh thái",
      "Tái sản xuất sức lao động, của cải vật chất, QHSX và môi trường sinh thái"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài Giáo trình 2021: Theo quan điểm kinh tế chính trị hiện đại, tái sản xuất xã hội là một quá trình thống nhất bao gồm tái sản xuất của cải vật chất, sức lao động, quan hệ sản xuất và tái sản xuất môi trường sinh thái.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 75,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiêu chí nào là quan trọng nhất để phân biệt các hình thái kinh tế - xã hội",
    "dapAn": [
      "Lực lượng sản xuất",
      "Quan hệ sản xuất",
      "Tồn tại xã hội",
      "Kiến trúc thượng tầng"
    ],
    "dapAnDung": 1,
    "giaiThich": "Ngoài Giáo trình 2021: Quan hệ sản xuất là quan hệ cơ bản nhất, đóng vai trò là “bộ khung” kinh tế của xã hội nên là tiêu chí quan trọng nhất để phân biệt các hình thái kinh tế – xã hội khác nhau.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 76,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "\"Lao động là cha, còn đất là mẹ của mọi của cải\". Câu nói này là của ai?",
    "dapAn": [
      "W.Petty",
      "A.Smith",
      "D. Ricardo",
      "C.Mác"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ngoài Giáo trình 2021: Đây là câu nói nổi tiếng của William Petty khi khẳng định nguồn gốc tạo ra của cải vật chất đến từ cả lao động và tự nhiên (đất đai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 77,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hai mặt của nền sản xuất xã hội là:",
    "dapAn": [
      "Cơ sở hạ tầng và kiến trúc thượng tầng",
      "Lực lượng sản xuất và quan hệ sản xuất",
      "Sản xuất và tiêu dùng sản phẩm xã hội",
      "Tích luỹ và cải thiện đời sống"
    ],
    "dapAnDung": 1,
    "giaiThich": "Ngoài Giáo trình 2021: Nền sản xuất xã hội luôn có sự thống nhất của hai mặt: mặt tự nhiên – kỹ thuật (lực lượng sản xuất) và mặt kinh tế – xã hội (quan hệ sản xuất). Cơ sở hạ tầng và kiến trúc thượng tầng là cấu trúc của toàn bộ xã hội chứ không chỉ riêng nền sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 78,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "\"Tiền tệ là bánh xe vĩ đại của lưu thông\". Câu nói này của ai?",
    "dapAn": [
      "A. Smith",
      "D.Ricardo",
      "Mác",
      "W.Petty"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ngoài Giáo trình 2021: Adam Smith là người đưa ra ví von nổi tiếng “tiền tệ là bánh xe vĩ đại của lưu thông” trong tác phẩm *Của cải của các quốc gia*.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 79,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chủ nghĩa tư bản ra đời khi:",
    "dapAn": [
      "Sản xuất hàng hoá đã phát triển cao",
      "Phân công lao động đã phát triển cao",
      "Trong xã hội xuất hiện giai cấp bóc lột và bị bóc lột",
      "Tư liệu sản xuất tập trung vào một số ít người còn đa số người bị mất hết TLSX"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài Giáo trình 2021: Chủ nghĩa tư bản chỉ thực sự ra đời khi có đủ hai điều kiện của tích lũy nguyên thủy: một số ít người tích tụ được tư liệu sản xuất (tiền bạc, máy móc) và đa số người lao động được tự do về thân thể nhưng bị tước đoạt hết tư liệu sản xuất, buộc phải đi làm thuê.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 80,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Người sáng lập ra chủ nghĩa Mác là:",
    "dapAn": [
      "Các Mác",
      "C.Mác và Ph.Ăngghen",
      "Mác và V.I. Lênin",
      "C.Mác, Ph. Ăngghen và V.I. Lênin"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, C. Mác và Ph. Ăngghen là hai nhà sáng lập chủ nghĩa Mác; V.I. Lênin là người kế thừa, bảo vệ và phát triển chủ nghĩa Mác lên giai đoạn mới (chủ nghĩa Mác – Lênin).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 81,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong các mệnh đề dưới đây, mệnh đề nào không đúng?",
    "dapAn": [
      "Quy luật kinh tế là quy luật khách quan",
      "Quy luật kinh tế cũng giống các quy luật tự nhiên",
      "Quy luật kinh tế phát huy tác dụng thông qua hoạt động kinh tế của con người.",
      "Cả a, b và c đều không đúng"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, quy luật kinh tế tuy có tính khách quan nhưng khác quy luật tự nhiên ở chỗ: quy luật kinh tế mang tính lịch sử và chỉ phát huy tác dụng thông qua hoạt động kinh tế của con người (do đó A và C đều đúng, còn B là mệnh đề sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 82,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kinh tế chính trị Mác - Lênin không nghiên cứu gì?",
    "dapAn": [
      "Sản xuất của cải vật chất",
      "Quan hệ xã hội giữa người với người",
      "Quan hệ sản xuất và trao đổi hàng hóa",
      "Cả a, b và c."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (dẫn luận điểm V.I. Lênin), kinh tế chính trị tuyệt nhiên không nghiên cứu “sự sản xuất” (mặt kỹ thuật của sản xuất của cải vật chất), mà nghiên cứu những quan hệ xã hội giữa người với người trong sản xuất và trao đổi.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 83,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Yếu tố nào không phải là tư liệu lao động?",
    "dapAn": [
      "Công cụ lao động",
      "Nguyên vật liệu",
      "Kết cấu hạ tầng sản xuất",
      "Các vật để chứa đựng, bảo quản"
    ],
    "dapAnDung": 1,
    "giaiThich": "Ngoài Giáo trình 2021: Nguyên vật liệu thuộc nhóm đối tượng lao động (vật chịu sự tác động của con người), không phải tư liệu lao động (công cụ lao động, vật chứa đựng bảo quản, kết cấu hạ tầng sản xuất).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 84,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các ý nào dưới đây không đúng?",
    "dapAn": [
      "Một vật là đối tượng lao động cũng có thể là tư liệu lao động",
      "Một vật là tư liệu lao động không thể là đối tượng lao động",
      "Đối tượng lao động và tư liệu lao động thuộc phạm trù TLSX",
      "Sự phân biệt đối tượng lao động và tư liệu lao động là tương đối."
    ],
    "dapAnDung": 1,
    "giaiThich": "Ngoài Giáo trình 2021: Sự phân biệt giữa tư liệu lao động và đối tượng lao động chỉ mang tính tương đối (A, C, D đều đúng); một vật là tư liệu lao động ở quá trình này hoàn toàn có thể là đối tượng lao động ở quá trình khác nên B sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 87,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật kinh tế là gì?",
    "dapAn": [
      "Quy luật kinh tế là những hiện tượng và quá trình kinh tế.",
      "Quy luật kinh tế là những mối liên hệ phản ánh bản chất, tất yếu, khách quan, lặp đi lặp lại của các hiện tượng xã hội.",
      "Quy luật kinh tế là những mối liên hệ phản ánh bản chất, tất yếu, khách quan, lặp đi lặp lại của các hiện tượng và quá trình kinh tế.",
      "Quy luật kinh tế là những mối liên hệ phản ánh bản chất, tất yếu, khách quan, lặp đi lặp lại của các hiện tượng tự nhiên."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, quy luật kinh tế phản ánh mối liên hệ bản chất, tất yếu, khách quan, lặp đi lặp lại của các hiện tượng và quá trình kinh tế (không phải bản thân hiện tượng ở A, cũng không phải mọi hiện tượng xã hội chung chung ở B hay tự nhiên ở D). ---",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 88,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Mục đích nghiên cứu của Kinh tế chính trị Mác - Lênin là gì?",
    "dapAn": [
      "Tìm ra các quy luật kinh tế chi phối sự vận động của phương thức sản xuất",
      "Phát hiện ra các quy luật kinh tế chi phối các quan hệ giữa người với người trong sản xuất và trao đổi",
      "Vận dụng quy luật kinh tế chi phối quan hệ sản xuất và trao đổi",
      "Giải quyết hài hòa các lợi ích kinh tế"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, mục đích nghiên cứu ở cấp độ cao nhất của KTCT Mác – Lênin là phát hiện ra các quy luật chi phối quan hệ giữa người với người trong sản xuất và trao đổi, từ đó giúp các chủ thể vận dụng thúc đẩy văn minh và phát triển xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 89,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Kinh tế chính trị Mác - Lênin có nhiệm vụ nghiên cứu là…",
    "dapAn": [
      "Tìm ra bản chất của lực lượng sản xuất",
      "Tìm ra bản chất của quan hệ sản xuất xã hội",
      "Tìm ra các quy luật kinh tế và sự tác động của nó nhằm ứng dụng một cách có hiệu quả trong thực tiễn",
      "Tìm ra các quy luật kinh tế nhằm đạt được hiệu quả kinh tế mong muốn"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, nhiệm vụ của KTCT Mác – Lênin không dừng ở nhận thức bản chất từng mặt riêng lẻ mà phải tìm ra các quy luật kinh tế và cơ chế tác động của chúng để vận dụng hiệu quả vào thực tiễn phát triển kinh tế – xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 92,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn phương án đúng nhất: Kinh tế chính trị Mác - Lênin có các chức năng nào?",
    "dapAn": [
      "Nhận thức, thực tiễn, tư tưởng, giáo dục",
      "Nhận thức, thực tiễn, tư tưởng, phương pháp luận",
      "Nhận thức, thực tiễn, xã hội, phương pháp luận",
      "Nhận thức, thực tiễn, giáo dục, xã hội"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục III Chương 1), KTCT Mác – Lênin có đúng 4 chức năng: nhận thức, thực tiễn, tư tưởng và phương pháp luận (không có chức năng giáo dục hay xã hội tách riêng như A, C, D).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 93,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Điền từ ngữ thích hợp vào chỗ chấm: Quy luật kinh tế tồn tại ….(1)…, không phụ thuộc vào ý chí của con người, con người không thể …(2)… quy luật kinh tế, nhưng có thể …(3)… và …(4)… quy luật kinh tế.",
    "dapAn": [
      "(1) khách quan, (2) bỏ qua, (3) nhận thức, (4) hành động",
      "(1) khách quan, (2) thủ tiêu, (3) nhận thức, (4) vận dụng",
      "(1) chủ quan, (2) bỏ qua, (3) nhận thức, (4) hành động",
      "(1) chủ quan, (2) thủ tiêu, (3) nhận thức, (4) vận dụng"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, quy luật kinh tế tồn tại **(1) khách quan**, không phụ thuộc ý chí con người, con người không thể **(2) thủ tiêu** quy luật kinh tế, nhưng có thể **(3) nhận thức** và **(4) vận dụng** chúng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 94,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Điền từ ngữ thích hợp vào chỗ chấm: Chính sách kinh tế là sản phẩm …(1)… của con người được hình thành trên cơ sở …(2)… các quy luật kinh tế.",
    "dapAn": [
      "(1) khách quan, (2) vận dụng",
      "(1) chủ quan, (2) vận dụng",
      "(1) khách quan, (2) nhận thức",
      "(1) chủ quan, (2) nhận thức"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, chính sách kinh tế là sản phẩm **(1) chủ quan** của con người được hình thành trên cơ sở **(2) vận dụng** các quy luật kinh tế.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 97,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Hãy chọn phương án đúng về đặc điểm của quy luật kinh tế:",
    "dapAn": [
      "Mang tính khách quan",
      "Mang tính chủ quan",
      "Phát huy tác dụng thông qua hoạt động kinh tế của con người",
      "Cả a và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, quy luật kinh tế vừa mang tính khách quan (a), vừa phát huy tác dụng thông qua hoạt động kinh tế của con người (c); phương án B sai vì mang tính chủ quan là chính sách kinh tế.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 98,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn phương án đúng về quy luật kinh tế và chính sách kinh tế:",
    "dapAn": [
      "Quy luật kinh tế là cơ sở của chính sách kinh tế",
      "Chính sách kinh tế là hoạt động chủ quan của nhà nước trên cơ sở nhận thức và vận dụng các quy luật khách quan.",
      "Quy luật kinh tế và chính sách kinh tế đều phụ thuộc vào các điều kiện khách quan.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, quy luật kinh tế là cơ sở khoa học của chính sách kinh tế (a); chính sách kinh tế là hoạt động chủ quan của nhà nước dựa trên nhận thức, vận dụng quy luật khách quan (b); cả hai đều chịu sự chi phối của các điều kiện lịch sử – khách quan (c).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 99,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trừu tượng hoá khoa học là:",
    "dapAn": [
      "Gạt bỏ những bộ phận phức tạp của đối tượng nghiên cứu.",
      "Gạt bỏ các hiện tượng ngẫu nhiên, bề ngoài, chỉ giữ lại những mối liên hệ phổ biến mang tính bản chất.",
      "Quá trình đi từ cụ thể đến trừu tượng và ngược lại.",
      "Cả b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, trừu tượng hóa khoa học là gạt bỏ các hiện tượng ngẫu nhiên, bề ngoài để giữ lại mối liên hệ phổ biến mang tính bản chất (b) và vận dụng quá trình nhận thức đi từ cụ thể đến trừu tượng rồi từ trừu tượng trở lại cụ thể (c). Phương án A sai vì trừu tượng hóa không gạt bỏ \"bộ phận phức tạp\" mà gạt bỏ yếu tố ngẫu nhiên, tạm thời, không bản chất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 100,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chức năng nhận thức của kinh tế - chính trị là nhằm:",
    "dapAn": [
      "Phát hiện bản chất của các hiện tượng và quá trình kinh tế.",
      "Sự tác động giữa quan hệ sản xuất với lực lượng sản xuất và kiến trúc thượng tầng.",
      "Tìm ra các quy luật kinh tế",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, chức năng nhận thức cung cấp hệ thống tri thức về bản chất các hiện tượng, quá trình kinh tế (a), sự tác động biện chứng giữa QHSX với LLSX và KTTT (b), từ đó phát hiện các quy luật kinh tế (c).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 101,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quan hệ sản xuất được hình thành do:",
    "dapAn": [
      "Ý muốn chủ quan của con người",
      "Do giai cấp thống trị quy định thành pháp luật",
      "Do tính chất và trình độ phát triển của lực lượng sản xuất",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất, quan hệ sản xuất hình thành một cách khách quan do tính chất và trình độ của lực lượng sản xuất quy định, không phải do ý muốn chủ quan hay chỉ do pháp luật đặt ra.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 102,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Lực lượng sản xuất và quan hệ sản xuất có quan hệ với nhau thế nào?",
    "dapAn": [
      "Tác động qua lại với nhau",
      "Lực lượng sản xuất quyết định quan hệ sản xuất",
      "QHSX có tác động tích cực trở lại đối với lực lượng sản xuất",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Lực lượng sản xuất và quan hệ sản xuất có mối quan hệ biện chứng tác động qua lại (a): lực lượng sản xuất quyết định quan hệ sản xuất (b), đồng thời quan hệ sản xuất có tính độc lập tương đối và tác động tích cực hoặc kìm hãm trở lại đối với lực lượng sản xuất (c).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 103,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khi nào QHSX được xem là phù hợp với tính chất và trình độ phát triển của lực lượng sản xuất?",
    "dapAn": [
      "Thúc đẩy lực lượng sản xuất phát triển",
      "Cải thiện đời sống nhân dân",
      "Tạo điều kiện thực hiện công bằng xã hội",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài Giáo trình 2021: Quan hệ sản xuất phù hợp khi nó mở đường thúc đẩy lực lượng sản xuất phát triển (a), nâng cao năng suất và cải thiện đời sống nhân dân (b), đồng thời tạo điều kiện thực hiện công bằng, tiến bộ xã hội (c).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 104,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Các nhân tố nào có ảnh hưởng đến phát triển kinh tế",
    "dapAn": [
      "Lực lượng sản xuất",
      "Quan hệ sản xuất",
      "Kiến trúc thượng tầng",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, sự phát triển kinh tế chịu sự tác động tổng hợp của cả lực lượng sản xuất (a), quan hệ sản xuất (b) và kiến trúc thượng tầng như thể chế, đường lối, chính sách của nhà nước (c).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 105,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Phát triển kinh tế và tiến bộ xã hội có quan hệ với nhau:",
    "dapAn": [
      "Phát triển kinh tế là cơ sở vật chất cho tiến bộ xã hội",
      "Tiến bộ xã hội thúc đẩy tăng trưởng và phát triển kinh tế",
      "Thực chất là quan hệ giữa sự phát triển lực lượng sản xuất với phát triển QHSX và kiến trúc thượng tầng",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài Giáo trình 2021: Phát triển kinh tế tạo cơ sở vật chất cho tiến bộ xã hội (a); tiến bộ xã hội tạo động lực cho tăng trưởng kinh tế (b); về thực chất đó là mối quan hệ biện chứng giữa phát triển LLSX với phát triển QHSX và kiến trúc thượng tầng (c).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 106,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Các cặp phạm trù nào thuộc về lý luận tái sản xuất xã hội",
    "dapAn": [
      "Lực lượng sản xuất và QHSX",
      "Tồn tại xã hội và ý thức xã hội",
      "Tăng trưởng và phát triển kinh tế",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Ngoài Giáo trình 2021: Trong hệ thống giáo trình KTCT trước đây, cặp phạm trù tăng trưởng kinh tế và phát triển kinh tế được nghiên cứu trực tiếp trong nội dung lý luận tái sản xuất xã hội (A và B thuộc phạm trù chung của chủ nghĩa duy vật lịch sử).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 107,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Lao động sản xuất là:",
    "dapAn": [
      "Hoạt động có mục đích của con người",
      "Sự tác động của con người vào tự nhiên",
      "Các hoạt động vật chất của con người",
      "Sự kết hợp TLSX với sức lao động"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài Giáo trình 2021 (theo ngân hàng câu hỏi trắc nghiệm KTCT): Trong quá trình sản xuất, lao động sản xuất được biểu hiện cụ thể là sự kết hợp giữa tư liệu sản xuất (đối tượng lao động + tư liệu lao động) với sức lao động của con người.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 109,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn phương án đúng về quy luật kinh tế;",
    "dapAn": [
      "Quy luật kinh tế là quy luật xã hội do con người đặt ra",
      "Là quy luật khách quan phát sinh tác dụng qua hoạt động kinh tế của con người",
      "Quy luật kinh tế có tính lịch sử",
      "Cả b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, quy luật kinh tế là quy luật khách quan phát sinh tác dụng qua hoạt động kinh tế của con người (b) và mang tính lịch sử gắn với những trình độ phát triển nhất định của nền sản xuất xã hội (c). Phương án A sai vì con người không đặt ra được quy luật kinh tế.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 110,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Thuật ngữ chỉ mối liên hệ chặt chẽ giữa lý thuyết kinh tế với khía cạnh thực tiễn của hoạt động chính trị gọi là:",
    "dapAn": [
      "Học thuyết kinh tế",
      "Kinh tế chính trị",
      "Kinh tế vĩ mô",
      "Hoạt động kinh tế - xã hội"
    ],
    "dapAnDung": 1,
    "giaiThich": "Ngoài Giáo trình 2021: Thuật ngữ \"kinh tế chính trị\" (political economy) ra đời nhằm chỉ môn khoa học gắn kết lý thuyết kinh tế với thực tiễn quản lý nhà nước và hoạt động chính trị – xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 113,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sản xuất hàng hoá xuất hiện dựa trên:",
    "dapAn": [
      "Phân công lao động cá biệt và chế độ tư hữu về tư liệu sản xuất",
      "Phân công lao động chung và chế độ sở hữu khác nhau về TLSX",
      "Phân công lao động và sự tách biệt về kinh tế giữa những người sản xuất",
      "Phân công lao động xã hội và chế độ tư hữu hoặc những hình thức sở hữu khác nhau về TLSX"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), sản xuất hàng hóa ra đời dựa trên hai điều kiện: phân công lao động xã hội và sự tách biệt về mặt kinh tế giữa các chủ thể sản xuất (xuất hiện khách quan dựa trên sự tách biệt về sở hữu, tức chế độ tư hữu hoặc các hình thức sở hữu khác nhau về tư liệu sản xuất). A sai vì \"phân công lao động cá biệt\" là trong nội bộ đơn vị; B sai vì \"phân công lao động chung\" không chính xác bằng phân công lao động xã hội; C thiếu từ \"xã hội\" ở phân công lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 114,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật giá trị hoạt động tự phát có thể dẫn đến sự hình thành QHSX TBCN không? Chọn câu trả lời đúng nhất.",
    "dapAn": [
      "Có",
      "Không",
      "Có nhưng rất chậm chạp"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b - Quy luật giá trị), quy luật giá trị phân hóa những người sản xuất thành giàu - nghèo một cách tự nhiên; người thua lỗ, phá sản phải đi làm thuê, từ đó làm nảy sinh quan hệ sản xuất tư bản chủ nghĩa một cách tự phát. (Lưu ý: đề gốc chỉ có 3 phương án A, B, C).",
    "ghiChu": "",
    "nghiLoi": "Không có đúng 4 đáp án A-D (có 3: ['A', 'B', 'C']); File Đáp án ghi chú đề gốc lỗi: (Lưu ý: đề gốc chỉ có 3 phương án A, B, C)",
    "canhBao": [
      "IT_PHUONG_AN:3",
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 115,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức kinh tế đầu tiên của xã hội loài người là….",
    "dapAn": [
      "kinh tế hàng hoá",
      "Kinh tế cá thể",
      "kinh tế tự nhiên",
      "kinh tế thị trường"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b và II.2.a), kinh tế tự nhiên (tự cấp, tự túc) là hình thức kinh tế đầu tiên của xã hội loài người, trước khi xuất hiện kinh tế hàng hóa và kinh tế thị trường.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 117,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mục đích của người sản xuất trong kinh tế tự nhiên là gì?",
    "dapAn": [
      "Trao đổi, mua bán",
      "Tự tiêu dùng",
      "Tăng năng suất lao động",
      "Tăng cường độ lao động"
    ],
    "dapAnDung": 1,
    "giaiThich": "Kinh tế tự nhiên là nền kinh tế tự cấp, tự túc, sản phẩm làm ra để thỏa mãn nhu cầu tiêu dùng của chính người sản xuất, không phải để trao đổi, mua bán (A).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 118,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phân công lao động xã hội là:",
    "dapAn": [
      "Sự phân chia lao động xã hội thành các ngành, nghề khác nhau",
      "Sự chia nhỏ quá trình sản xuất, mỗi người đảm nhận một công đoạn",
      "Sự phân chia tư liệu sản xuất giữa các ngành",
      "Sự phân chia giữa các thành viên trong nội bộ gia đình"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), phân công lao động xã hội là sự phân chia lao động trong xã hội thành các ngành, các lĩnh vực sản xuất khác nhau, tạo nên sự chuyên môn hóa ngành, nghề. B là phân công lao động cá biệt (trong nội bộ xí nghiệp).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 119,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mục đích của người sản xuất trong kinh tế hàng hoá là…",
    "dapAn": [
      "trao đổi, mua bán",
      "tự tiêu dùng",
      "tăng năng suất lao động",
      "tăng cường độ lao động"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), sản xuất hàng hóa là kiểu tổ chức hoạt động kinh tế mà ở đó những người sản xuất ra sản phẩm nhằm mục đích trao đổi, mua bán.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 122,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ưu thế của sản xuất hàng hoá là…",
    "dapAn": [
      "thúc đẩy sự phân công lao động xã hội, năng suất lao động và mở rộng giao lưu kinh tế",
      "thúc đẩy phân công lao động xã hội, chuyên môn hoá sản xuất và mở rộng giao lưu kinh tế",
      "thúc đẩy năng suất lao động, phát triển lực lượng sản xuất xã hội và mở rộng giao lưu kinh tế",
      "phát triển lực lượng sản xuất xã hội và mở rộng giao lưu kinh tế"
    ],
    "dapAnDung": 1,
    "giaiThich": "So với kinh tế tự nhiên, sản xuất hàng hóa mở rộng quy mô sản xuất, thúc đẩy phân công lao động xã hội, chuyên môn hóa sâu và mở rộng giao lưu kinh tế giữa các vùng, các nước.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 123,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng nhất: Mặt trái của sản xuất hàng hoá là gì?",
    "dapAn": [
      "Phân hoá giàu - nghèo, tiềm ẩn nguy cơ khủng hoảng kinh tế, khai thác cạn kiệt các nguồn tài nguyên thiên nhiên",
      "Phân hoá giàu - nghèo, tiềm ẩn nguy cơ khủng hoảng kinh tế, gây ô nhiễm môi trường",
      "Tiềm ẩn nguy cơ khủng hoảng kinh tế, gây ô nhiễm môi trường, khai thác cạn kiệt các nguồn tài nguyên thiên nhiên",
      "Tiềm ẩn nguy cơ khủng hoảng kinh tế, gây ô nhiễm môi trường, làm xuống cấp một số giá trị văn hoá truyền thống"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.a - Khuyết tật của kinh tế thị trường), 3 mặt trái/khuyết tật cơ bản gồm: tiềm ẩn rủi ro khủng hoảng kinh tế, gây ô nhiễm/suy thoái môi trường, và phân hóa giàu - nghèo sâu sắc. Do đó B đầy đủ và chuẩn xác nhất (A thiếu ô nhiễm môi trường; C và D thiếu phân hóa giàu - nghèo).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 124,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng nhất: Hàng hoá là…",
    "dapAn": [
      "sản phẩm của lao động thoả mãn nhu cầu nào đó của con người",
      "sản phẩm của lao động, có thể thoả mãn một nhu cầu nào đó của con người thông qua trao đổi, mua bán",
      "sản phẩm của lao động, thoả mãn nhu cầu của chính những người sản xuất ra hàng hoá",
      "sản phẩm của lao động, thoả mãn nhu cầu của những người khác không thông qua trao đổi, mua bán"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn khái niệm hàng hóa trong Giáo trình 2021 (mục I.2.a). A thiếu vế \"thông qua trao đổi, mua bán\"; C, D sai bản chất hàng hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 125,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng nhất: Hàng hoá dịch vụ có những đặc điểm nào?",
    "dapAn": [
      "Không cất trữ được, sản xuất và tiêu dùng diễn ra đồng thời",
      "Cất trữ được, sản xuất và tiêu dùng diễn ra đồng thời",
      "Không cất trữ được, sản xuất và tiêu dùng tách rời nhau",
      "Cất trữ được, sản xuất và tiêu dùng tách rời nhau"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.4.a), đây là đặc điểm của hàng hóa dịch vụ (vô hình): không thể cất trữ, quá trình sản xuất và tiêu dùng diễn ra đồng thời.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 126,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng nhất: Đặc điểm của hàng hoá hữu hình là…",
    "dapAn": [
      "có thể cất trữ được, tồn tại ở các dạng vật thể, thực hiện giá trị sử dụng và giá trị cùng diễn ra",
      "không thể cất trữ được, tồn tại ở các dạng vật thể, thực hiện giá trị sử dụng và giá trị cùng diễn ra",
      "có thể cất trữ được, tồn tại ở các dạng phi vật thể, thực hiện giá trị sử dụng và giá trị cùng diễn ra",
      "không thể cất trữ được, tồn tại ở các dạng phi vật thể, thực hiện giá trị sử dụng và giá trị cùng diễn ra"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a và I.4.a), hàng hóa hữu hình tồn tại ở dạng vật thể, có thể cất trữ được (khác với dịch vụ là phi vật thể và không cất trữ được).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 128,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phân công lao động xã hội làm cho những người sản xuất hàng hóa…",
    "dapAn": [
      "độc lập với nhau",
      "phụ thuộc vào nhau",
      "đối lập với nhau",
      "tách rời nhau"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), phân công lao động xã hội làm mỗi người chỉ sản xuất một hoặc một số sản phẩm nhất định trong khi nhu cầu lại đa dạng, nên họ tất yếu phụ thuộc vào nhau và phải trao đổi sản phẩm cho nhau.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 129,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Số lượng các giá trị sử dụng của hàng hoá phụ thuộc vào nhân tố nào?",
    "dapAn": [
      "Những yếu tố điều kiện tự nhiên",
      "Trình độ khoa học công nghệ",
      "Chuyên môn hoá sản xuất",
      "Phong tục, tập quán"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), nền sản xuất càng phát triển, khoa học - công nghệ càng hiện đại, càng giúp con người phát hiện thêm nhiều giá trị sử dụng mới của sản phẩm.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 130,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị sử dụng của hàng hoá nhằm…",
    "dapAn": [
      "thoả mãn nhu cầu của người sản xuất ra nó",
      "thoả mãn nhu cầu của người mua",
      "thoả mãn nhu cầu của người bán",
      "thoả mãn nhu cầu của người quản lí"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), giá trị sử dụng của hàng hóa là giá trị sử dụng nhằm đáp ứng yêu cầu của người mua (người tiêu dùng xã hội), chứ không phải cho chính người sản xuất ra nó.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 131,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sự tách biệt tương đối về mặt kinh tế của những người sản xuất hàng hóa làm cho những người sản xuất hàng hóa…",
    "dapAn": [
      "Độc lập, đối lập với nhau",
      "Phụ thuộc vào nhau",
      "Vừa độc lập, đối lập, vừa phụ thuộc vào nhau",
      "Tách rời nhau"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), sự tách biệt về mặt kinh tế giữa các chủ thể sản xuất làm cho những người sản xuất độc lập với nhau, có sự tách biệt (đối lập) về lợi ích; C. Mác viết: \"Chỉ có sản phẩm của những lao động tư nhân độc lập và không phụ thuộc vào nhau mới đối diện với nhau như là những hàng hóa\". Còn sự phụ thuộc lẫn nhau xuất phát từ phân công lao động xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 133,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị hàng hoá được tạo ra từ quá trình…",
    "dapAn": [
      "sản xuất",
      "phân phối",
      "trao đổi",
      "tiêu dùng"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), giá trị hàng hóa là lao động xã hội của người sản xuất kết tinh trong hàng hóa, nên được tạo ra trong quá trình sản xuất (còn trao đổi/lưu thông chỉ là nơi thực hiện giá trị).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 134,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhân tố nào quyết định giá trị hàng hoá?",
    "dapAn": [
      "Sự khan hiếm của hàng hoá",
      "Giá trị sử dụng của hàng hoá",
      "Hao phí lao động của người sản xuất",
      "Lao động cụ thể của người sản xuất hàng hoá"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), giá trị là lao động xã hội của người sản xuất hàng hóa kết tinh trong hàng hóa. Khan hiếm hay giá trị sử dụng (A, B) không quyết định giá trị; lao động cụ thể (D) tạo ra giá trị sử dụng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 135,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức biểu hiện ra bên ngoài của giá trị hàng hoá là…",
    "dapAn": [
      "giá trị thặng dư",
      "giá trị cá biệt",
      "giá trị trao đổi",
      "giá trị xã hội"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.a): \"Giá trị trao đổi là hình thức biểu hiện ra bên ngoài của giá trị; giá trị là nội dung, là cơ sở của trao đổi.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 136,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mục đích của sản xuất hàng hóa là vì:",
    "dapAn": [
      "Lợi nhuận",
      "Giá trị sử dụng",
      "Cho, tặng",
      "Mua, bán"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), sản xuất hàng hóa là kiểu tổ chức kinh tế mà sản phẩm được sản xuất ra nhằm mục đích trao đổi, mua bán.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 137,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá cả hàng hoá là…",
    "dapAn": [
      "giá trị của hàng hoá",
      "quan hệ về lượng giữa hàng và tiền",
      "sự biểu hiện bằng tiền của giá trị sử dụng hàng hoá",
      "sự biểu hiện bằng tiền của giá trị hàng hoá"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích Giáo trình 2021 (mục I.3.b): \"Giá trị hàng hóa được biểu hiện bằng tiền gọi là giá cả hàng hóa.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 138,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lao động cụ thể là…",
    "dapAn": [
      "Sự tiêu hao sức lao động của người sản xuất hàng hóa nói chung",
      "Sự tiêu hao sức cơ bắp, thần kinh",
      "Lao động có ích dưới một hình thức cụ thể của những nghề nghiệp chuyên môn nhất định",
      "Lao động chuyên môn hóa"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục I.2.b). A và B là mô tả của lao động trừu tượng; D chưa đầy đủ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 139,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ sở để hàng hoá A có thể trao đổi được với hàng hoá B là…",
    "dapAn": [
      "lượng lao động hao phí của hàng hoá A = hàng hoá B",
      "lượng lao động hao phí của hàng hoá A > hàng hoá B",
      "lượng lao động hao phí của hàng hoá A < hàng hoá B",
      "Cả A, B, C đều sai"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), các hàng hóa có giá trị sử dụng khác nhau trao đổi được với nhau theo tỷ lệ nhất định vì lượng lao động xã hội đã hao phí để tạo ra chúng bằng nhau.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 140,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị sử dụng của hàng hoá là phạm trù…",
    "dapAn": [
      "vĩnh viễn",
      "lịch sử",
      "tất nhiên",
      "ngẫu nhiên"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giá trị sử dụng là công dụng của vật phẩm nhằm thỏa mãn nhu cầu con người, tồn tại trong mọi hình thái kinh tế - xã hội nên là phạm trù vĩnh viễn (còn giá trị mới là phạm trù lịch sử).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 141,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị của hàng hoá là phạm trù…",
    "dapAn": [
      "vĩnh viễn",
      "lịch sử",
      "tất nhiên",
      "ngẫu nhiên"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.a): \"Giá trị hàng hóa biểu hiện mối quan hệ kinh tế giữa những người sản xuất, trao đổi hàng hóa và là phạm trù có tính lịch sử. Khi nào có sản xuất và trao đổi hàng hóa, khi đó có phạm trù giá trị hàng hóa.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 142,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Điền từ ngữ thích hợp vào chỗ trống: Thời gian lao động xã hội cần thiết là thời gian đòi hỏi để sản xuất ra một giá trị sử dụng nào đó trong những điều kiện ...(1)... của xã hội với trình độ ...(2)... trung bình, cường độ lao động ...(3)...",
    "dapAn": [
      "(1) tốt, (2) thành thạo, (3) tốt",
      "1 trung bình, (2) thành thạo, (3) trung bình",
      "(1) bình thường, (2) thành thạo, (3) trung bình",
      "(1) xấu, (2) trung bình, (3) xấu"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục I.2.c): \"Thời gian lao động xã hội cần thiết là thời gian đòi hỏi để sản xuất ra một giá trị sử dụng nào đó trong những điều kiện bình thường của xã hội với trình độ thành thạo trung bình, cường độ lao động trung bình.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 143,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lượng giá trị của một đơn vị hàng hoá là gì?",
    "dapAn": [
      "Lượng lao động đã hao phí để sản xuất ra hàng hoá đó",
      "Thời gian lao động hao phí sản xuất ra hàng hoá đó",
      "Lao động trừu tượng của người sản xuất hàng hoá kết tinh trong hàng hoá đó",
      "Lao động sống của người sản xuất hàng hoá kết tinh trong hàng hoá đó"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.c): \"lượng giá trị của hàng hóa là lượng lao động đã hao phí để tạo ra hàng hóa\" (được tính bằng thời gian lao động xã hội cần thiết).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 144,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lao động đòi hỏi phải được đào tạo, huấn luyện thành lao động chuyên môn lành nghề mới có thể tiến hành được là…",
    "dapAn": [
      "Lao động giản đơn",
      "Lao động phức tạp",
      "Lao động cụ thể",
      "Lao động trừu tượng"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), lao động phức tạp là hoạt động lao động yêu cầu phải trải qua quá trình đào tạo về kỹ năng, nghiệp vụ theo yêu cầu của nghề nghiệp chuyên môn nhất định.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 145,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mặt nào trong lao động sản xuất hàng hóa tạo ra giá trị hàng hóa?",
    "dapAn": [
      "Lao động cụ thể",
      "Lao động trừu tượng",
      "Lao động tư nhân",
      "Lao động cá biệt"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), lao động cụ thể tạo ra giá trị sử dụng, còn lao động trừu tượng tạo ra giá trị của hàng hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 146,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi năng suất lao động tăng lên thì…",
    "dapAn": [
      "tổng số sản phẩm tăng và lượng giá trị trong một đơn vị hàng hoá giảm",
      "tổng số sản phẩm giảm và lượng giá trị trong một đơn vị hàng hoá tăng",
      "tổng số sản phẩm tăng và lượng giá trị trong một đơn vị hàng hoá tăng",
      "tổng số sản phẩm giảm và lượng giá trị trong một đơn vị hàng hoá giảm"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), năng suất lao động tăng làm số lượng sản phẩm sản xuất ra trong một đơn vị thời gian tăng, đồng thời làm giảm thời gian lao động xã hội cần thiết trong một đơn vị hàng hóa, nên lượng giá trị của một đơn vị hàng hóa giảm.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 147,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mâu thuẫn cơ bản của lao động sản xuất hàng hóa là:",
    "dapAn": [
      "Mâu thuẫn giữa lao động tư nhân và lao động xã hội",
      "Mâu thuẫn giữa giá trị sử dụng và giá trị của hàng hóa",
      "Mâu thuẫn giữa giá trị và giá cả hàng hóa",
      "Mâu thuẫn giai cấp bị trị và giai cấp thống trị"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), lao động cụ thể phản ánh tính chất tư nhân, lao động trừu tượng phản ánh tính chất xã hội của lao động sản xuất hàng hóa; mâu thuẫn giữa lao động tư nhân và lao động xã hội là mâu thuẫn cơ bản của sản xuất hàng hóa, tạo ra nguy cơ khủng hoảng tiềm ẩn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 148,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ giữa năng suất lao động và lượng giá trị trong một đơn vị hàng hoá là…",
    "dapAn": [
      "tỉ lệ thuận",
      "tỉ lệ nghịch",
      "không đổi",
      "quyết định lượng giá trị sử dụng"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.c): đại lượng giá trị của một hàng hóa thay đổi tỷ lệ thuận với lượng lao động và tỷ lệ nghịch với sức sản xuất (năng suất) của lao động đó.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 149,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng: Khi tăng cường độ lao động thì….",
    "dapAn": [
      "tổng số sản phẩm tăng và lượng giá trị trong một đơn vị hàng hoá giảm",
      "tổng số sản phẩm tăng và lượng giá trị trong một đơn vị hàng hoá tăng",
      "tổng số sản phẩm tăng và lượng giá trị trong một đơn vị hàng hoá không đổi",
      "tổng số sản phẩm giảm và lượng giá trị trong một đơn vị hàng hoá giảm"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), tăng cường độ lao động làm tổng số sản phẩm và tổng lượng giá trị tăng lên, nhưng thời gian lao động xã hội cần thiết để sản xuất một đơn vị hàng hóa không đổi nên lượng giá trị của một đơn vị hàng hóa không đổi.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 154,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Điểm giống nhau khi tăng năng suất lao động và cường độ lao động là gì?",
    "dapAn": [
      "Lượng giá trị trong một đơn vị hàng hoá giảm",
      "Lượng giá trị trong một đơn vị hàng hoá tăng",
      "Lượng giá trị trong một đơn vị hàng hoá không đổi",
      "Tổng số sản phẩm tăng"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), cả tăng năng suất lao động và tăng cường độ lao động đều làm tổng số sản phẩm sản xuất ra trong một đơn vị thời gian tăng lên. (Khác nhau ở chỗ tăng năng suất làm giảm lượng giá trị 1 đơn vị hàng hóa, còn tăng cường độ thì không đổi).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 155,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhân tố cơ bản, lâu dài để tăng sản phẩm cho xã hội là...",
    "dapAn": [
      "tăng năng suất lao động",
      "tăng số người lao động",
      "tăng cường độ lao động",
      "kéo dài thời gian lao động"
    ],
    "dapAnDung": 0,
    "giaiThich": "Tăng cường độ lao động (C) hay kéo dài thời gian lao động (D) đều bị giới hạn bởi sức khỏe, sinh lý con người; tăng năng suất lao động dựa trên khoa học - công nghệ mới là nhân tố cơ bản, lâu dài để tăng sản phẩm xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 157,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lao động giản đơn là gì?",
    "dapAn": [
      "Lao động không phải trải qua huấn luyện, đào tạo",
      "Lao động xã hội cần thiết",
      "Lao động trừu tượng",
      "Lao động thủ công"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), lao động giản đơn là lao động không đòi hỏi có quá trình đào tạo một cách hệ thống, chuyên sâu về chuyên môn, kỹ năng, nghiệp vụ cũng có thể thao tác được.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 161,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mức độ phức tạp của lao động thể hiện điều gì?",
    "dapAn": [
      "Trong cùng một thời gian, một hoạt động lao động phức tạp sẽ tạo ra được nhiều lượng giá trị hơn so với lao động giản đơn",
      "Lao động phức tạp là lao động phải qua huấn luyện, đào tạo",
      "Lao động phức tạp và lao động giản đơn đều là sự thống nhất của mặt cụ thể và mặt trừu tượng",
      "Quy lao động phức tạp thành lao động giản đơn"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.c): \"Trong cùng một đơn vị thời gian lao động như nhau, lao động phức tạp tạo ra nhiều giá trị hơn so với lao động giản đơn. Lao động phức tạp là lao động giản đơn được nhân bội lên.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 164,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lượng giá trị của hàng hóa được đo bằng…",
    "dapAn": [
      "Thời gian lao động cá biệt của người sản xuất hàng hóa",
      "Thời gian lao động tất yếu của người sản xuất hàng hóa",
      "Thời gian lao động thặng dư của người sản xuất hàng hóa",
      "Thời gian lao động xã hội cần thiết để sản xuất ra hàng hóa"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), lượng giá trị của hàng hóa là lượng lao động đã hao phí để tạo ra hàng hóa, được đo bằng thời gian lao động xã hội cần thiết (không phải thời gian cá biệt).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 165,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lao động cụ thể là nguồn gốc của…",
    "dapAn": [
      "của cải",
      "giá trị",
      "giá trị trao đổi",
      "giá trị cá biệt"
    ],
    "dapAnDung": 0,
    "giaiThich": "Lao động cụ thể tạo ra giá trị sử dụng — nội dung vật chất của của cải (C. Mác dẫn lời W. Petty: \"Lao động là cha, còn đất là mẹ của mọi của cải\"). Còn lao động trừu tượng mới tạo ra giá trị (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 166,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lao động cụ thể tạo ra…",
    "dapAn": [
      "giá trị của hàng hoá",
      "giá trị sử dụng của hàng hoá",
      "giá trị trao đổi của hàng hoá",
      "giá trị cá biệt của hàng hoá"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), lao động cụ thể tạo ra giá trị sử dụng của hàng hóa; lao động trừu tượng tạo ra giá trị.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 167,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị của hàng hóa được tạo bởi…",
    "dapAn": [
      "Sự khan hiếm của hàng hóa",
      "Công dụng của hàng hóa",
      "Lao động trừu tượng của người sản xuất hàng hóa",
      "Lao động cá biệt của người sản xuất"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), \"Lao động trừu tượng tạo ra giá trị của hàng hóa. Vì vậy, giá trị hàng hóa là lao động trừu tượng của người sản xuất kết tinh trong hàng hóa.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 168,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lao động trừu tượng là gì?",
    "dapAn": [
      "Lao động cụ thể của người sản xuất hàng hoá không kể đến những hình thức cụ thể của nó",
      "Lao động phức tạp của người sản xuất hàng hoá, không kể đếm những hình thức cụ thể của nó",
      "Lao động cá biệt của người sản xuất hàng hoá, không kể đến những hình thức cụ thể của nó",
      "Lao động xã hội của người sản xuất hàng hoá không kể đến những hình thức cụ thể của nó, đó là sự hao phí sức lao động của người sản xuất hàng hoá về cơ bắp, thần kinh, trí óc"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích nguyên văn định nghĩa lao động trừu tượng trong Giáo trình 2021 (mục I.2.b).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 169,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lao động trừu tượng là nguồn gốc của…",
    "dapAn": [
      "của cải",
      "giá trị",
      "giá trị trao đổi",
      "giá trị cá biệt"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), lao động trừu tượng là nguồn gốc tạo ra giá trị của hàng hóa (còn lao động cụ thể tạo ra giá trị sử dụng/của cải).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 171,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ sở chung của quan hệ trao đổi giữa các hàng hóa là…",
    "dapAn": [
      "Công dụng của hàng hóa",
      "Sở thích của người tiêu dùng",
      "Sự khan hiếm của hàng hóa",
      "Hao phí lao động kết tinh trong hàng hóa"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), các hàng hóa trao đổi được với nhau vì giữa chúng có điểm chung duy nhất là đều là sản phẩm của lao động, có lượng lao động xã hội kết tinh bằng nhau.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 172,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong các yếu tố sau, yếu tố nào là nguồn gốc của giá trị hàng hóa?",
    "dapAn": [
      "Máy móc, nhà xưởng",
      "Lao động của người sản xuất hàng hóa",
      "Kỹ thuật, công nghệ sản xuất",
      "Đất đai"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo lý luận giá trị lao động của C. Mác (Giáo trình 2021, mục I.2.a), chỉ có lao động sống của người sản xuất mới tạo ra giá trị mới; máy móc, nhà xưởng, đất đai chỉ là tư liệu sản xuất, không tự tạo ra giá trị.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 174,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị cá biệt của hàng hoá do hao phí lao động…",
    "dapAn": [
      "Giản đơn trung bình quyết định",
      "Của ngành quyết định",
      "Cá biệt của người sản xuất quyết định",
      "Xã hội quyết định"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giá trị cá biệt là lượng giá trị do hao phí lao động cá biệt của từng người sản xuất hoặc từng doanh nghiệp quyết định (khác với giá trị xã hội do thời gian lao động xã hội cần thiết quyết định).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 175,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nguồn gốc của tiền tệ là kết quả của quá trình nào?",
    "dapAn": [
      "Quá trình mua bán, trao đổi quốc tế",
      "Quá trình hình thành nhà nước",
      "Quá trình trao đổi, mua bán trên thị trường",
      "Quá trình phát triển của sản xuất và trao đổi hàng hoá"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích Giáo trình 2021 (mục I.3.a): \"tiền là một loại hàng hóa đặc biệt, là kết quả của quá trình phát triển của sản xuất và trao đổi hàng hóa\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 176,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thái giá trị đầu tiên của tiền tệ là…",
    "dapAn": [
      "hình thái giá trị giản đơn hay ngẫu nhiên",
      "hình thái mở rộng của giá trị",
      "hình thái chung của giá trị",
      "hình thái tiền tệ"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.a), lịch sử hình thành tiền tệ trải qua 4 hình thái giá trị từ thấp đến cao: (1) giản đơn hay ngẫu nhiên, (2) đầy đủ hay mở rộng, (3) chung, (4) tiền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 177,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi sản xuất và trao đổi hàng hoá phát triển đòi hỏi phải có một vật ngang giá chung xuất hiện ở hình thái nào?",
    "dapAn": [
      "Hình thái giá trị giản đơn hay ngẫu nhiên",
      "Hình thái mở rộng của giá trị",
      "Hình thái chung của giá trị",
      "Hình thái tiền tệ"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.a), ở hình thái chung của giá trị, giá trị của mọi hàng hóa đều biểu thị ở một loại hàng hóa làm vật ngang giá chung.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 178,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị của tất cả mọi hàng hoá đều được biểu hiện của một hàng hoá đóng vai trò tiền tệ xuất hiện trong hình thái…",
    "dapAn": [
      "giá trị giản đơn hay ngẫu nhiên",
      "mở rộng của giá trị",
      "chung của giá trị",
      "tiền tệ"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.a), khi vàng (hoặc bạc) trở thành vật ngang giá chung thống nhất cho thế giới hàng hóa thì đó là hình thái tiền tệ (hình thái tiền).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 179,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Bản chất của tiền là gì?",
    "dapAn": [
      "Là loại hàng hoá đặc biệt, làm vật ngang giá chung cho thế giới hàng hoá và phản ánh lao động xã hội",
      "Là loại hàng hoá đặc biệt, làm vật ngang giá chung cho thế giới hàng hoá và phản ánh lao động tư nhân",
      "Là loại hàng hoá đặc biệt, làm vật ngang giá chung cho thế giới hàng hoá và phản ánh lao động cá biệt",
      "Là loại hàng hoá đặc biệt, làm vật ngang giá chung cho thế giới hàng hoá và phản ánh lao động thủ công"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục I.3.a): \"tiền là một loại hàng hóa đặc biệt... xuất hiện là yếu tố ngang giá chung cho thế giới hàng hóa... Tiền phản ánh lao động xã hội và mối quan hệ giữa những người sản xuất và trao đổi hàng hóa.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 180,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền tệ có mấy chức năng?",
    "dapAn": [
      "3",
      "4",
      "5",
      "6"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), tiền tệ có 5 chức năng: thước đo giá trị, phương tiện lưu thông, phương tiện cất trữ, phương tiện thanh toán và tiền tệ thế giới.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 181,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thực hiện chức năng thước đo giá trị, tiền được dùng để…",
    "dapAn": [
      "làm phương tiện mua hàng hoá",
      "đo lường biểu hiện giá trị của các hàng hoá khác",
      "làm phương tiện nộp thuế",
      "làm phương tiện trả nợ"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục I.3.b): \"Tiền dùng để đo lường và biểu hiện giá trị của các hàng hóa khác.\" A là phương tiện lưu thông; C, D là phương tiện thanh toán.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 182,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền được dùng làm gì khi thực hiện chức năng phương tiện lưu thông…",
    "dapAn": [
      "Thanh toán",
      "Môi giới trong quá trình trao đổi hàng hoá",
      "Nộp thuế",
      "Trả nợ"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục I.3.b): \"Khi thực hiện chức năng phương tiện lưu thông, tiền được dùng làm môi giới cho quá trình trao đổi hàng hóa.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 183,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thực hiện chức năng phương tiện thanh toán, tiền được dùng để…",
    "dapAn": [
      "môi giới trong quá trình trao đổi hàng hoá",
      "trả nợ, nộp thuế, trả tiền mua hàng chịu,...",
      "làm phương tiện mua hàng",
      "đo lường giá trị các hàng hoá"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), khi tiền dùng để trả nợ, trả tiền mua chịu hàng hóa, nộp thuế... thì tiền làm chức năng phương tiện thanh toán.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 184,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền được dùng làm gì khi thực hiện chức năng tiền tệ thế giới?",
    "dapAn": [
      "Phương tiện mua bán",
      "Di chuyển của cải",
      "Mua bán, thanh toán quốc tế",
      "Đo lường giá trị các hàng hoá"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích Giáo trình 2021 (mục I.3.b): \"Lúc này tiền được dùng làm phương tiện mua bán, thanh toán quốc tế giữa các nước với nhau.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 185,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng nhất: Thực hiện chức năng tiền tệ thế giới, tiền phải đáp ứng yêu cầu…",
    "dapAn": [
      "có đủ giá trị, tiền vàng hoặc những đồng tiền được công nhận là phương tiện thanh toán quốc tế",
      "không đủ giá trị, tiền vàng hoặc những đồng tiền được công nhận là phương tiện thanh toán quốc tế",
      "đủ giá trị, tiền bạc hoặc những đồng tiền được công nhận là phương tiện thanh toán quốc tế",
      "đủ giá trị, tiền vàng hoặc những đồng tiền không được công nhận là phương tiện thanh toán quốc tế"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục I.3.b): \"Để thực hiện chức năng này, tiền phải có đủ giá trị, phải là tiền vàng hoặc những đồng tiền được công nhận là phương tiện thanh toán quốc tế.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 187,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thị trường theo nghĩa cụ thể là gì?",
    "dapAn": [
      "Nơi diễn ra hành vi trao đổi, mua bán hàng hoá giữa các chủ thể kinh tế với nhau",
      "Tổng hoà các mối quan hệ liên quan đến trao đổi, mua bán hàng hoá, dịch vụ trong xã hội",
      "Nơi người bán quyết định giá cả, người mua chỉ được quyền chọn lựa",
      "Nơi người mua được quyền quyết định giá"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.a), ở cấp độ cụ thể, thị trường là nơi diễn ra giao dịch, mua bán như chợ, cửa hàng, siêu thị... Còn B là nghĩa trừu tượng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 188,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Theo nghĩa trừu tượng, thị trường là…",
    "dapAn": [
      "nơi diễn ra hành vi trao đổi, mua bán hàng hoá giữa các chủ thể kinh tế với nhau",
      "tổng thể các yếu tố kinh tế vận động theo quy luật của thị trường",
      "nơi người bán quyết định giá cả, người mua chỉ được quyền chọn lựa",
      "tổng hoà các mối quan hệ liên quan đến trao đổi, mua bán hàng hoá, dịch vụ trong xã hội"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích Giáo trình 2021 (mục II.1.a): ở cấp độ trừu tượng, thị trường là tổng thể các mối quan hệ kinh tế liên quan đến trao đổi, mua bán hàng hóa, dịch vụ trong xã hội (cung, cầu, giá cả, hàng - tiền...).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 190,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng nhất: Cấu thành thị trường gồm những yếu tố nào?",
    "dapAn": [
      "Hàng hoá, tiền tệ, người bán",
      "Hàng hoá, tiền tệ, người sản xuất",
      "Hàng hóa, tiền tệ, người mua, người bán",
      "Hàng hoá, tiền tệ, người mua, người bán, pháp luật"
    ],
    "dapAnDung": 2,
    "giaiThich": "Các yếu tố cơ bản cấu thành thị trường gồm đối tượng trao đổi (hàng hóa), phương tiện trao đổi (tiền tệ) và các chủ thể tham gia (người mua, người bán).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 191,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ưu thế của nền kinh tế thị trường là gì?",
    "dapAn": [
      "Luôn tạo động lực cho chủ thể kinh tế, phát huy tốt tiềm năng của mọi chủ thể kinh tế và tạo ra sự đa dạng các chủ thể kinh tế",
      "Luôn tạo động lực cho chủ thể kinh tế, thị trường đóng vai trò quyết định trong việc phân bổ các nguồn lực và tạo ra các phương thức để thoả mãn tối đa nhu cầu của con người",
      "Luôn tạo động lực cho chủ thể kinh tế, phát huy tốt tiềm năng của mọi chủ thể kinh tế và tạo ra các phương thức để thoả mãn tối đa nhu cầu của con người",
      "Đóng vai trò quyết định trong việc phân bổ các nguồn lực và tạo ra các phương thức để thoả mãn tối đa nhu càu của con người"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích đúng 3 ưu thế của nền kinh tế thị trường trong Giáo trình 2021 (mục II.2.a). A và B lẫn đặc trưng của KTTT (\"đa dạng chủ thể\", \"thị trường phân bổ nguồn lực\") vào ưu thế; D thiếu ưu thế đầu tiên.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 192,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi năng suất lao động tăng, lượng giá trị của một đơn vị hàng hóa:",
    "dapAn": [
      "Tăng lên",
      "Không đổi",
      "Giảm xuống",
      "Cả A, B, C"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), năng suất lao động tỷ lệ nghịch với lượng giá trị của một đơn vị hàng hóa, nên năng suất tăng thì lượng giá trị giảm xuống.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 193,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đặc trưng phổ biến của nền kinh tế thị trường là…",
    "dapAn": [
      "có sự đa dạng của các chủ thể kinh tế, nhiều hình thức sở hữu; thị trường đóng vai trò quyết định trong việc phân bổ các nguồn lực xã hội; giá cả được hình thành theo nguyên tắc thị trường; là nền kinh tế mở",
      "có sự đa dạng của các chủ thể kinh tế, nhiều hình thức sở hữu; thị trường đóng vai trò quyết định trong việc phân bổ các nguồn lực xã hội; giá cả được hình thành theo nguyên tắc thị trường; là nền kinh tế đóng",
      "có sự đa dạng của các chủ thể kinh tế, nhiều hình thức sở hữu; nhà nước đóng vai trò quyết định trong việc phân bổ các nguồn lực xã hội; giá cả được hình thành theo nguyên tắc thị trường; là nền kinh tế mở",
      "có sự đa dạng của các chủ thể kinh tế, nhiều hình thức sở hữu; thị trường đóng vai trò quyết định trong việc phân bổ các nguồn lực xã hội; giá cả được hình thành theo quy luật cung - cầu; là nền kinh tế mở"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích đúng 4 đặc trưng phổ biến của nền kinh tế thị trường trong Giáo trình 2021 (mục II.2.a). B sai ở \"kinh tế đóng\"; C sai ở \"nhà nước đóng vai trò quyết định phân bổ\"; D thu hẹp \"nguyên tắc thị trường\" thành chỉ \"quy luật cung - cầu\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 195,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng nhất: Những khuyết tật của nền kinh tế thị trường là gì?",
    "dapAn": [
      "Tiềm ẩn rủi ro khủng hoảng; phân hoá sâu sắc trong xã hội; xu hướng sử dụng hợp lí tài nguyên không thể tái tạo được",
      "Tiềm ẩn rủi ro khủng hoảng; xu hướng cạn kiệt tài nguyên không thế tái tạo được; phân hoá sâu sắc trong xã hội",
      "Tiềm ẩn rủi ro khủng hoảng; tạo lập sự công bằng trong xã hội; xu hướng cạn kiệt tài nguyên không thể tái tạo được",
      "Tiềm ẩn rủi ro khủng hoảng; phân hoá sâu sắc trong xã hội; xu hướng phân bổ họp lí tài nguyên không thể tái tạo được"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích đúng 3 khuyết tật chủ yếu của nền kinh tế thị trường trong Giáo trình 2021 (mục II.2.a). A, C, D sai ở các cụm từ \"sử dụng hợp lí tài nguyên\", \"tạo lập sự công bằng\", \"phân bổ hợp lí tài nguyên\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 214,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Biểu hiện của thị trường chợ truyền thống là",
    "dapAn": [
      "Nơi người mua và người bán trực tiếp thoả thuận giá cả của hàng hoá.",
      "Nơi người mua được lựa chọn và so sánh giá cả của hàng hoá.",
      "Nơi người bán quyết định giá cả, người mua chỉ được quyền chọn lựa.",
      "Nơi người mua được quyền quyết định giá cả của hàng hoá."
    ],
    "dapAnDung": 0,
    "giaiThich": "Tại chợ truyền thống (cấp độ cụ thể của thị trường), người mua và người bán gặp gỡ trực tiếp để trao đổi và mặc cả, thỏa thuận giá cả.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 215,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thị trường chợ online có biểu hiện nào?",
    "dapAn": [
      "Nơi người mua và người bán trực tiếp thoả thuận giá cả của hàng hoá",
      "Nơi người mua được lựa chọn và so sánh giá cả của hàng hoá",
      "Nơi người bán quyết định giá cả, người mua chỉ được quyền chọn lựa",
      "Nơi người mua được quyền quyết định giá cả của hàng hoá"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trên chợ online (thương mại điện tử), người mua dễ dàng xem thông tin nhiều gian hàng, lựa chọn và so sánh giá cả hàng hóa một cách nhanh chóng (khác với mặc cả trực tiếp ở chợ truyền thống).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 216,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Biểu hiện nào thể hiện thị trường siêu thị ?",
    "dapAn": [
      "Nơi người mua và người bán trực tiếp thỏa thuận giá cả của hàng hoá",
      "Nơi người mua được lựa chọn và so sánh giá cả của hàng hoá",
      "Nơi người bán quyết định giá cả, người mua chỉ được quyền chọn lựa",
      "Nơi người mua được quyền quyết định giá cả của hàng hoá"
    ],
    "dapAnDung": 2,
    "giaiThich": "Tại siêu thị, hàng hóa được niêm yết giá cố định bởi người bán (doanh nghiệp bán lẻ), người mua không mặc cả mà chỉ lựa chọn mua hoặc không mua.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 217,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Biểu hiện của thị trường chứng khoán là",
    "dapAn": [
      "Người mua và người bán đều phải thông qua môi giới trung gian.",
      "Nơi người mua được lựa chọn và so sánh giá cả của hàng hoá.",
      "Nơi người bán quyết định giá cả, người mua chỉ được quyền chọn lựa.",
      "Nơi người mua được quyền quyết định giá cả của hàng hoá."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.4.b và III.3), trên thị trường chứng khoán, các giao dịch mua bán chứng khoán được thực hiện thông qua các chủ thể trung gian (công ty chứng khoán, môi giới chứng khoán).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 218,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Vai trò chủ yếu của thị trường là gì?",
    "dapAn": [
      "Thực hiện giá trị hàng hoá, kích thích sự sáng tạo và gắn kết nền kinh tế thành một chỉnh thể",
      "Thực hiện giá trị hàng hoá, kích thích sự sáng tạo và tạo ra cách thức phân bổ nguồn lực hiệu quả trong nền kinh tế",
      "Kích thích sự sáng tạo và tạo ra cách thức phân bổ nguồn lực hiệu quả trong nền kinh tế, gắn kết nền kinh tế thành một chỉnh thể",
      "Thực hiện giá trị hàng hoá và gắn kết nền kinh tế thành một chỉnh thể"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.b), thị trường có 3 vai trò chủ yếu: (1) thực hiện giá trị hàng hóa, là điều kiện, môi trường cho sản xuất phát triển; (2) kích thích sự sáng tạo và tạo cách thức phân bổ nguồn lực hiệu quả; (3) gắn kết nền kinh tế thành một chỉnh thể, gắn kết với kinh tế thế giới. Phương án A bao quát đúng 3 vai trò trụ cột (C thiếu vai trò thực hiện giá trị hàng hóa; D thiếu vai trò kích thích sáng tạo và phân bổ nguồn lực).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 219,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kinh tế thị trường là giai đoạn phát triển cao của nền kinh tế nào?",
    "dapAn": [
      "Kinh tế tự nhiên",
      "Kinh tế hàng hoá",
      "Kinh tế tư bản chủ nghĩa",
      "Kinh tế hàng hoá giản đơn"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.a): \"Nền kinh tế thị trường là nền kinh tế được vận hành theo cơ chế thị trường. Đó là nền kinh tế hàng hóa phát triển cao...\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 221,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật giá trị là quy luật kinh tế cơ bản của",
    "dapAn": [
      "Mọi nền sản xuất.",
      "Sản xuất hàng hoá.",
      "Chủ nghĩa tư bản.",
      "Chủ nghĩa xã hội."
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.2.b): \"Quy luật giá trị là quy luật kinh tế cơ bản của sản xuất hàng hóa.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 223,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật giá trị yêu cầu sản xuất và trao đổi hàng hoá phải tiến hành trên cơ sở nào?",
    "dapAn": [
      "Hao phí lao động xã hội cần thiết",
      "Hao phí lao động cá biệt",
      "Hao phí lao động tư nhân",
      "Hao phí lao động cụ thể"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.2.b): \"Quy luật giá trị yêu cầu việc sản xuất và trao đổi hàng hóa phải được tiến hành trên cơ sở của hao phí lao động xã hội cần thiết.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 224,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật giá trị yêu cầu người sản xuất phải đảm bảo",
    "dapAn": [
      "Hao phí lao động cá biệt nhỏ hơn hoặc bằng hao phí lao động xã hội cần thiết.",
      "Hao phí lao động cá biệt lớn hơn hao phí lao động xã hội cần thiết.",
      "Hao phí lao động cá biệt nhỏ hơn hao phí lao động xã hội cần thiết.",
      "Hao phí lao động cá biệt bằng hao phí lao động xã hội cần thiết."
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.b): người sản xuất \"phải luôn luôn tìm cách hạ thấp hao phí lao động cá biệt xuống nhỏ hơn hoặc bằng hao phí lao động xã hội cần thiết\" để có thể bù đắp chi phí và thu lợi nhuận.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 225,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Người sản xuất vi phạm quy luật giá trị trong trường hợp nào?",
    "dapAn": [
      "Thời gian lao động cá biệt bằng thời gian lao động xã hội cần thiết",
      "Thời gian lao động cá biệt lớn hơn thời gian lao động xã hội cần thiết",
      "Thời gian lao động cá biệt nhỏ hơn thời gian lao động xã hội cần thiết",
      "Thời gian lao động cá biệt lớn hơn hoặc nhỏ hơn thời gian lao động xã hội cần thiết"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), nếu thời gian lao động cá biệt lớn hơn thời gian lao động xã hội cần thiết, người sản xuất sẽ không bù đắp được chi phí, gặp bất lợi hoặc thua lỗ, phá sản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 226,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ chế vận động của quy luật giá trị biểu hiện",
    "dapAn": [
      "Giá cả bằng giá trị hàng hoá",
      "Giá cả hàng hoá lên xuống xung quanh giá trị hàng hoá",
      "Cung-cầu về hàng hoá",
      "Sự cạnh tranh giữa các loại hàng hoá"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.b): \"Giá cả thị trường lên xuống xoay quanh giá trị hàng hóa trở thành cơ chế tác động của quy luật giá trị.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 227,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Biểu hiện nào thể hiện sự hoạt động của quy luật giá trị?",
    "dapAn": [
      "Sự lên xuống của tiền tệ",
      "Sự vận động của giá cả xung quanh giá trị",
      "Cơ chế cạnh tranh của hàng hoá",
      "Sự cạnh tranh giữa các chủ thể sản xuất"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), sự vận động lên xuống của giá cả xoay quanh giá trị là cơ chế hoạt động của quy luật giá trị. **",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 228,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật giá trị điều tiết sản xuất, có nghĩa là",
    "dapAn": [
      "Điều hoà, phân bổ tư liệu sản xuất và sức lao động.",
      "Cung ứng hàng hoá cho sản xuất.",
      "Quy mô sản xuất.",
      "Quản lí các ngành sản xuất."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), thông qua biến động giá cả, tư liệu sản xuất và sức lao động sẽ tự phát dịch chuyển từ ngành có giá thấp sang ngành có giá cao, tức điều hòa, phân bổ TLSX và sức lao động giữa các ngành.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 229,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luât giá trị điều tiết lưu thông, có nghĩa là hàng hoá vận động từ nơi",
    "dapAn": [
      "Có giá thấp đến nơi có giá cao.",
      "Có giá cao đến nơi có giá thấp.",
      "Có giá cao đến nơi có giá cao.",
      "Có giá thấp đến nơi có giá thấp."
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.b): \"Trong lưu thông, quy luật giá trị điều tiết hàng hóa từ nơi có giá cả thấp đến nơi có giá cả cao, từ nơi cung lớn hơn cầu đến nơi cung nhỏ hơn cầu.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 230,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật cung - cầu là quy luật kinh tế điều tiết quan hệ giữa",
    "dapAn": [
      "Cung và cầu hàng hoá trên thị trường.",
      "Người bán hàng hoá với nhau.",
      "Các chủ thể sản xuất hàng hoá với nhau.",
      "Người tiêu dùng với nhau."
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.2.b): \"Quy luật cung - cầu là quy luật kinh tế điều tiết quan hệ giữa cung (bên bán) và cầu (bên mua) hàng hóa trên thị trường.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 231,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi cung = cầu thì giá cả hàng hoá như thế nào?",
    "dapAn": [
      "Giá cả = giá trị",
      "Giá cả > giá trị",
      "Giá cả < giá trị",
      "Giá cả vận động xoay quanh giá trị"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.b): \"nếu cung bằng cầu thì giá cả bằng với giá trị.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 233,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá cả hàng hoá được thể hiện như thế nào khi cung < cầu?",
    "dapAn": [
      "Giá cả = giá trị",
      "Giá cả > giá trị",
      "Giá cả < giá trị",
      "Giá cả vận động xoay quanh giá trị"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.b): \"nếu cung nhỏ hơn cầu thì giá cả cao hơn giá trị\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 234,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi giá cả hàng hoá tăng lên thì cung - cầu sẽ thay đổi như thế nào?",
    "dapAn": [
      "Cung tăng, cầu giảm",
      "Cung giảm, cầu tăng",
      "Cung tăng, cầu tăng",
      "Cung giảm, cầu giảm"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo cơ chế thị trường và quy luật cung - cầu, khi giá cả tăng, người bán có động lực mở rộng sản xuất/bán ra (cung tăng) trong khi người mua thắt chặt chi tiêu hoặc tìm hàng thay thế (cầu giảm).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 235,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi giá cả hàng hoá giảm thì cung - cầu sẽ thay đổi như thế nào?",
    "dapAn": [
      "Cung tăng, cầu giảm",
      "Cung giảm, cầu tăng",
      "Cung tăng, cầu tăng",
      "Cung giảm, cầu giảm"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo quy luật cung - cầu, khi giá cả giảm, lợi nhuận giảm khiến người bán thu hẹp sản xuất (cung giảm) và người tiêu dùng mua nhiều hơn (cầu tăng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 236,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thực chất của quan hệ cung - cầu là mối quan hệ giữa",
    "dapAn": [
      "Nhà nước với doanh nghiệp.",
      "Người mua với người bán.",
      "Người kinh doanh với nhà nước.",
      "Doanh nghiệp với doanh nghiệp."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), cung đại diện cho bên bán và cầu đại diện cho bên mua trên thị trường.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 238,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Điền từ ngữ thích hợp vào chỗ chấm: Quy luật cạnh tranh là quy luật kinh tế ...(1)... một cách ...(2)... mối quan hệ ...(3)... kinh tế giữa các chủ thể trong sản xuất và trao đổi hàng hoá.",
    "dapAn": [
      "(1) điều tiết, (2) khách quan, (3) cạnh tranh",
      "(1) điều tiết, (2) khách quan, (3) ganh đua",
      "(1) điều tiết, (2) chủ quan, (3) ganh đua",
      "(1) phân bổ, (2) khách quan, (3) ganh đua"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.2.b): \"Quy luật cạnh tranh là quy luật kinh tế điều tiết một cách khách quan mối quan hệ ganh đua kinh tế giữa các chủ thể trong sản xuất và trao đổi hàng hóa.\" **",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 239,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mục đích của cạnh tranh là gì?",
    "dapAn": [
      "Thu được lợi ích tối đa",
      "Mua bán hàng hoá với giá cả có lợi nhất",
      "Giành các điều kiện sản xuất thuận lợi nhất",
      "Sản xuất ra nhiều hàng hoá nhất"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.b): \"Cạnh tranh là sự ganh đua giữa những chủ thể kinh tế với nhau nhằm có được những ưu thế về sản xuất cũng như tiêu thụ và thông qua đó thu được lợi ích tối đa.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 241,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mục đích của cạnh tranh trong nội bộ ngành là gì?",
    "dapAn": [
      "Nhằm thu nhiều lợi nhuận nhất",
      "Nhằm mua bán hàng hoá với giá cả có lợi nhất",
      "Đổi mới công nghệ",
      "Thu được lợi nhuận siêu ngạch"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong cạnh tranh nội bộ ngành, các doanh nghiệp cải tiến kỹ thuật để hạ giá trị cá biệt xuống thấp hơn giá trị xã hội (giá trị thị trường), qua đó thu được lợi nhuận siêu ngạch (mục I.2.c và II.2.b).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 242,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kết quả của cạnh tranh trong nội bộ ngành hình thành",
    "dapAn": [
      "Giá trị thị trường.",
      "Giá trị hàng hoá",
      "Giá trị cá biệt hàng hoá.",
      "Giá cả thị trường."
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.2.b): \"Kết quả của cạnh tranh trong nội bộ ngành là hình thành giá trị thị trường của từng loại hàng hóa.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 243,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cạnh tranh giữa các ngành xảy ra khi có sự khác nhau về",
    "dapAn": [
      "Cung, cầu các loại hàng hoá.",
      "Lợi nhuận.",
      "Tỉ suất lợi nhuận.",
      "Giá trị trao đổi của hàng hoá."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo kinh tế chính trị Mác - Lênin (mục II.2.b và Chương 3), cạnh tranh giữa các ngành nảy sinh do sự khác nhau về tỷ suất lợi nhuận giữa các ngành sản xuất, khiến các doanh nghiệp di chuyển vốn/nguồn lực sang ngành có tỷ suất lợi nhuận cao hơn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 244,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cạnh tranh giữa các ngành có mục đích gì?",
    "dapAn": [
      "Thu nhiều lợi nhuận nhất",
      "Nhằm mua bán hàng hoá với giá cả có lợi nhất",
      "Đổi mới công nghệ",
      "Tìm nơi đầu tư có lợi hơn"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.b): \"Mục đích của cạnh tranh giữa các ngành là nhằm tìm nơi đầu tư có lợi nhất.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 246,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kết quả của cạnh tranh giữa các ngành là",
    "dapAn": [
      "Nhằm thu nhiều lợi nhuận nhất và hình thành tỉ suất lợi nhuận bình quân.",
      "Hình thành tỉ suất lợi nhuận bình quân và tư bản tự do di chuyển nguồn lực từ ngành này sang ngành khác.",
      "Nhằm thu nhiều lợi nhuận nhất và tư bản tự do di chuyển nguồn lực từ ngành này sang ngành khác.",
      "Nhằm thu nhiều lợi nhuận nhất và tự do di chuyển hàng hoá từ ngành này sang ngành khác."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b) và học thuyết giá trị thặng dư, cạnh tranh giữa các ngành diễn ra bằng biện pháp tự do di chuyển nguồn lực từ ngành này sang ngành khác, kết quả là hình thành tỷ suất lợi nhuận bình quân.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 247,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nội dung nào dưới đây thể hiện mặt tích cực của cạnh tranh?",
    "dapAn": [
      "Bảo vệ môi trường tự nhiên",
      "Đa dạng hoá các quan hệ kinh tế",
      "Thúc đẩy sự phát triển nền kinh tế thị trường",
      "Nâng cao chất lượng cuộc sống"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.b - Những tác động tích cực của cạnh tranh): gồm 4 tác động, trong đó có \"cạnh tranh thúc đẩy sự phát triển nền kinh tế thị trường\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 248,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Loại cạnh tranh được đánh giá là động lực của nền kinh tế là",
    "dapAn": [
      "Canh tranh trong nội bộ ngành.",
      "Cạnh tranh lành mạnh.",
      "Cạnh tranh giữa các ngành.",
      "Cạnh tranh giữa người bán và người mua, cạnh tranh không lành mạnh."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), cạnh tranh lành mạnh tạo ra các tác động tích cực (thúc đẩy LLSX, KTTT, phân bổ nguồn lực hiệu quả), còn cạnh tranh không lành mạnh gây tổn hại môi trường kinh doanh và phúc lợi xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 249,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Vai trò cơ bản nhất của người sản xuất khi tham gia vào thị trường là gì?",
    "dapAn": [
      "Định hướng sản xuất",
      "Trực tiếp tạo ra của cải vật chất, sản phẩm cho xã hội để phục vụ tiêu dùng",
      "Kết nối thông tin trong quan hệ mua, bán",
      "Tìm kiếm lợi ích kinh tế cho mình"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục III.1): \"Họ là những người trực tiếp tạo ra của cải vật chất, sản phẩm cho xã hội để phục vụ tiêu dùng.\" (A là vai trò của người tiêu dùng; C là của chủ thể trung gian).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 250,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Vai trò quan trọng nhất của người tiêu dùng khi tham gia vào thị trường là gì?",
    "dapAn": [
      "Định hướng sản xuất",
      "Định hướng tiêu dùng",
      "Điều tiết cung - cầu hàng hoá",
      "Tìm kiếm lợi ích cho mình"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục III.2): \"Người tiêu dùng có vai trò rất quan trọng trong định hướng sản xuất.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 251,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Vai trò cơ bản nhất của các chủ thể trung gian khi tham gia vào thị trường là gì?",
    "dapAn": [
      "Định hướng sản xuất",
      "Điều tiết cung cầu hàng hoá",
      "Kết nối thông tin trong quan hệ mua, bán",
      "Tìm kiếm lợi ích kinh tế cho mình"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích Giáo trình 2021 (mục III.3): các chủ thể trung gian đảm nhiệm vai trò cầu nối, \"kết nối, trao đổi thông tin trong các quan hệ mua, bán\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 252,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Vai trò kinh tế của nhà nước trong nền kinh tế thị trường là",
    "dapAn": [
      "Định hướng sản xuất, tiêu dùng trong thị trường.",
      "Quản lí nhà nước về kinh tế, khắc phục những khuyết tật của thị trường.",
      "Kết nối thông tin trong quan hệ mua, bán.",
      "Điều tiết cung cầu hàng hoá."
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục III.4): \"xét về vai trò kinh tế, nhà nước thực hiện chức năng quản lý nhà nước về kinh tế, đồng thời thực hiện những biện pháp để khắc phục những khuyết tật của thị trường.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 254,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Bản chất khoa học và cách mạng của kinh tế - chính trị Mác- Lênin thể hiện ở chức năng nào?",
    "dapAn": [
      "Nhận thức",
      "Tư tưởng",
      "Phương pháp luận",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Chương 1 Giáo trình Kinh tế chính trị Mác - Lênin 2021, kinh tế chính trị Mác - Lênin có các chức năng nhận thức, thực tiễn, tư tưởng và phương pháp luận; bản chất khoa học và cách mạng thể hiện tổng hợp qua cả chức năng nhận thức, tư tưởng và phương pháp luận.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 255,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hoạt động nào của con người được coi là cơ bản nhất và là cơ sở của đời sống xã hội",
    "dapAn": [
      "Hoạt động chính trị",
      "Hoạt động khoa học",
      "Hoạt động sản xuất của cải vật chất",
      "Hoạt động nghệ thuật, thể thao"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo chủ nghĩa duy vật lịch sử và Chương 1 Giáo trình KTCT Mác - Lênin, sản xuất vật chất là hoạt động cơ bản nhất, là cơ sở tồn tại và phát triển của xã hội loài người.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 256,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Để xem xét, giải thích nguồn gốc sâu xa của các hiện tượng kinh tế- xã hội phải xuất phát từ:",
    "dapAn": [
      "Từ hệ tư tưởng của giai cấp thống trị",
      "Từ các hoạt động kinh tế",
      "Từ truyền thống lịch sử",
      "Từ ý thức xã hội"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo phương pháp luận duy vật lịch sử trong Chương 1 Giáo trình KTCT Mác - Lênin, các hiện tượng kinh tế - xã hội đều bắt nguồn sâu xa từ các hoạt động kinh tế (cơ sở hạ tầng, phương thức sản xuất vật chất).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 257,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn ý đúng trong các ý dưới đây:",
    "dapAn": [
      "Mọi nguyên liệu đều là đối tượng lao động",
      "Mọi đối tượng lao động đều là nguyên liệu",
      "Nguyên liệu là đối tượng lao động của các ngành công nghiệp chế biến",
      "Cả a và c đều đúng."
    ],
    "dapAnDung": 3,
    "giaiThich": "Đối tượng lao động gồm hai loại: có sẵn trong tự nhiên (như than trong lòng đất, cá dưới biển) và đã qua chế biến gọi là nguyên liệu (như sợi dệt vải). Do đó mọi nguyên liệu đều là đối tượng lao động (A đúng), đặc biệt của công nghiệp chế biến (C đúng), nhưng không phải mọi đối tượng lao động đều là nguyên liệu (B sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 258,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các nội dung đúng về xã hội hoá sản xuất. Xã hội hoá sản xuất bao gồm:",
    "dapAn": [
      "Xã hội hoá sản xuất về kinh tế- kỹ thuật",
      "Xã hội hoá sản xuất về kinh tế - tổ chức",
      "Xã hội hoá sản xuất về kinh tế - xã hội",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo lý luận kinh tế chính trị, xã hội hóa sản xuất là quá trình liên kết các quá trình sản xuất cá biệt thành một quá trình sản xuất xã hội thống nhất trên cả ba mặt: kinh tế - kỹ thuật, kinh tế - tổ chức và kinh tế - xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 261,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật giá trị có tác dụng:",
    "dapAn": [
      "Điều tiết sản xuất và lưu thông hàng hoá",
      "Cải tiến kỹ thuật, tăng năng suất lao động và phân hoá những người sản xuất",
      "Điều tiết sản xuất, phân hoá giàu nghèo",
      "Cả a và b"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), quy luật giá trị có 3 tác động cơ bản: (1) điều tiết sản xuất và lưu thông hàng hóa (A); (2) kích thích cải tiến kỹ thuật, hợp lý hóa sản xuất nhằm tăng NSLĐ; (3) phân hóa những người sản xuất thành giàu - nghèo (B). C chỉ nêu thiếu ý.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 262,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sản xuất hàng hoá tồn tai:",
    "dapAn": [
      "Trong mọi xã hội",
      "Trong chế độ nô lệ, phong kiến, TBCN",
      "Trong các xã hội, có phân công lao động xã hội và sự tách biệt về kinh tế giữa những người sản xuất",
      "Chỉ có trong CNTB"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), sản xuất hàng hóa tồn tại ở mọi xã hội có đủ 2 điều kiện là phân công lao động xã hội và sự tách biệt về mặt kinh tế giữa các chủ thể sản xuất (từ cuối công xã nguyên thủy qua chiếm hữu nô lệ, phong kiến, TBCN đến CNXH).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 264,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lao động trừu tượng là:",
    "dapAn": [
      "Là phạm trù riêng của CNTB",
      "Là phạm trù của mọi nền kinh tế hàng hoá",
      "Là phạm trù riêng của kinh tế thị trường",
      "Là phạm trù chung của mọi nền kinh tế"
    ],
    "dapAnDung": 1,
    "giaiThich": "Lao động trừu tượng tạo ra giá trị hàng hóa, mà giá trị là phạm trù lịch sử chỉ tồn tại khi có sản xuất và trao đổi hàng hóa (mục I.2.a, I.2.b), nên lao động trừu tượng là phạm trù chung của mọi nền kinh tế hàng hóa (không chỉ riêng CNTB hay KTTT, cũng không có ở kinh tế tự nhiên).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 267,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lượng giá trị của đơn vị hàng hoá thay đổi:",
    "dapAn": [
      "Tỷ lệ nghịch với thời gian lao động xã hội cần thiết và năng suất lao động",
      "Tỷ lệ thuận với thời gian lao động xã hội cần thiết",
      "Tỷ lệ nghịch với năng suất lao động",
      "Cả b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Lượng giá trị 1 đơn vị hàng hóa tỷ lệ thuận với thời gian lao động xã hội cần thiết (B) và tỷ lệ nghịch với năng suất lao động (C), nên cả B và C đều đúng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 268,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lượng giá trị của đơn vị hàng hoá:",
    "dapAn": [
      "Tỷ lệ thuận với cường độ lao động",
      "Tỷ lệ nghịch với cường độ lao động",
      "Không phụ thuộc vào cường độ lao động",
      "Cả a, b và c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), tăng cường độ lao động làm tăng tổng sản phẩm và tổng giá trị, nhưng thời gian lao động xã hội cần thiết để làm ra 1 đơn vị hàng hóa không đổi, nên lượng giá trị 1 đơn vị hàng hóa không phụ thuộc vào cường độ lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 269,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn ý đúng về tăng năng suất lao động: Khi tăng năng suất lao động thì:",
    "dapAn": [
      "Số lượng hàng hoá làm ra trong 1 đơn vị thời gian tăng",
      "Tổng giá trị của hàng hoá không thay đổi",
      "Giá trị 1 đơn vị hàng hoá giảm xuống",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Khi tăng năng suất lao động trong cùng 1 đơn vị thời gian: số lượng sản phẩm tăng (A), tổng lượng lao động kết tinh trong thời gian đó không đổi nên tổng giá trị không đổi (B), và lượng giá trị 1 đơn vị hàng hóa giảm xuống (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 270,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn ý đúng về tăng cường độ lao động: khi cường độ lao động tăng lên thì:",
    "dapAn": [
      "Số lượng hàng hoá làm ra trong một đơn vị thời gian tăng lên",
      "Số lượng lao động hao phí trong thời gian đó không thay đổi",
      "Giá trị 1 đơn vị hàng hoá giảm đi",
      "Cả a, b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), khi tăng cường độ lao động, số lượng hàng hóa làm ra trong một đơn vị thời gian tăng lên (A). B sai vì lượng lao động hao phí tăng lên; C sai vì giá trị 1 đơn vị hàng hóa không đổi.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 271,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hai hàng hoá trao đổi được với nhau vì:",
    "dapAn": [
      "Chúng cùng là sản phẩm của lao động",
      "Có lượng thời gian hao phí lao động xã hội cần thiết để sản xuất ra chúng bằng nhau",
      "Có lượng hao phí vật tư kỹ thuật bằng nhau",
      "Cả a và b"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), sở dĩ hai hàng hóa có giá trị sử dụng khác nhau trao đổi được với nhau vì chúng đều là sản phẩm của lao động (A) và có lượng thời gian lao động xã hội cần thiết kết tinh bằng nhau (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 272,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Số lượng giá trị sử dụng phụ thuộc các nhân tố nào?",
    "dapAn": [
      "Những điều kiện tự nhiên",
      "Trình độ khoa học công nghệ",
      "Chuyên môn hoá sản xuất",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Số lượng giá trị sử dụng (khối lượng sản phẩm và công dụng được phát hiện) phụ thuộc vào điều kiện tự nhiên, trình độ khoa học - công nghệ và trình độ chuyên môn hóa sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 276,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "\"Lao động là cha, còn đất là mẹ của mọi của cải\". Khái niệm lao động trong câu này là lao động gì?",
    "dapAn": [
      "Lao động giản đơn",
      "Lao động phức tạp",
      "Lao động cụ thể",
      "Lao động trừu tượng"
    ],
    "dapAnDung": 2,
    "giaiThich": "Câu nói nổi tiếng của W. Petty được C. Mác trích dẫn khi bàn về lao động tạo ra giá trị sử dụng (của cải vật chất), tức là nói về lao động cụ thể kết hợp với tự nhiên (đất đai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 279,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý nào sau đây là ý không đúng về lao động phức tạp:",
    "dapAn": [
      "Trong cùng một thời gian lao động, lao động phức tạp tạo ra nhiều giá trị hơn lao động giản đơn",
      "Lao động phức tạp là lao động giản đơn nhân bội lên",
      "Lao động phức tạp là lao động trí tuệ của người lao động có trình độ cao",
      "Lao động phức tạp là lao động trải qua đào tạo, huấn luyện"
    ],
    "dapAnDung": 2,
    "giaiThich": "A, B, D đều đúng theo Giáo trình 2021 (mục I.2.c). C không đúng vì lao động phức tạp không chỉ giới hạn ở \"lao động trí tuệ trình độ cao\" mà bao gồm cả lao động kỹ thuật, chân tay lành nghề đã qua đào tạo chuyên môn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 281,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thế nào là tăng NSLĐ? Chọn các ý đúng dưới đây:",
    "dapAn": [
      "Số sản phẩm làm ra trong một đơn vị thời gian tăng lên khi các điều khác không đổi",
      "Thời gian để làm ra một sản phẩm giảm xuống, khi các điều kiện khác không đổi",
      "Tổng số sản phẩm làm ra trong một đơn vị thời gian tăng lên còn tổng số giá trị không thay đổi",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), tăng NSLĐ là làm số sản phẩm trong 1 đơn vị thời gian tăng lên (A), tức thời gian làm ra 1 sản phẩm giảm xuống (B), trong khi tổng giá trị tạo ra trong đơn vị thời gian đó không đổi (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 282,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ giữa tăng NSLĐ với giá trị hàng hoá: chọn các ý đúng:",
    "dapAn": [
      "NSLĐ tăng lên thì giá trị đơn vị hàng hoá giảm",
      "NSLĐ tăng lên thì lượng giá trị mới (v+m) của đơn vị hàng hoá giảm xuống tuyệt đối",
      "Cả a, b đều đúng",
      "Cả a, b đều sai"
    ],
    "dapAnDung": 2,
    "giaiThich": "Khi NSLĐ của toàn xã hội tăng, thời gian lao động xã hội cần thiết giảm nên giá trị 1 đơn vị hàng hóa giảm (A) và phần giá trị mới (`v + m`) kết tinh trong 1 đơn vị hàng hóa cũng giảm xuống (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 283,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi NSLĐ tăng lên thì phần giá trị cũ (c) trong một hàng hoá thay đổi thế nào?",
    "dapAn": [
      "Có thể giảm xuống",
      "Có thể tăng lên",
      "Có thể không thay đổi",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tùy theo cách thức tăng NSLĐ (tiết kiệm nguyên vật liệu thì `c` giảm; dùng máy móc đắt tiền hơn nhưng sản lượng tăng vừa phải thì `c` trên mỗi đơn vị có thể tăng hoặc không đổi), nên phần giá trị cũ `c` có thể giảm, tăng hoặc không đổi (nhưng tổng `c + v + m` nói chung giảm).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 285,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng về tăng NSLĐ và tăng cường độ lao động:",
    "dapAn": [
      "Tăng NSLĐ làm cho số sản phẩm làm ra trong một đơn vị thời gian tăng lên, còn giá trị 1 đơn vị hàng hoá thay đổi",
      "Tăng cường độ lao động làm cho số sản phẩm làm ra trong 1 đơn vị thời gian tăng lên, còn giá trị 1 đơn vị hàng hoá không thay đổi",
      "Tăng NSLĐ dựa trên cơ sở cải tiến kỹ thuật, nâng cao trình độ tay nghề người lao động, còn tăng cường độ lao động thuần tuý là tăng lượng lao động hao phí trong 1 đơn vị thời gian",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c): tăng NSLĐ làm tăng sản phẩm và làm thay đổi (giảm) giá trị 1 đơn vị hàng hóa (A); tăng cường độ lao động làm tăng sản phẩm nhưng giá trị 1 đơn vị hàng hóa không đổi (B); cơ sở của tăng NSLĐ là cải tiến kỹ thuật/tay nghề, còn tăng cường độ là tăng mức độ khẩn trương, hao phí lao động trong 1 đơn vị thời gian (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 286,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các nhân tố nào làm tăng sản phẩm cho xã hội?",
    "dapAn": [
      "Tăng NSLĐ",
      "Tăng số người lao động",
      "Tăng cường độ lao động",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Khối lượng sản phẩm xã hội tăng lên khi tăng năng suất lao động (A), tăng số lượng người lao động (B) hoặc tăng cường độ lao động (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 289,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ tăng CĐLĐ với giá trị hàng hoá. Chọn các ý đúng:",
    "dapAn": [
      "Tăng CĐLĐ thì tổng giá trị hàng hoá tăng lên và giá trị 1 đơn vị hàng hoá cũng tăng lên tương ứng",
      "Giá trị 1 đơn vị hàng hoá tỷ lệ thuận với CĐLĐ",
      "Tăng CĐLĐ thì giá trị 1 đơn vị hàng hoá không thay đổi",
      "Cả a, b, c đều đúng"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.c): tăng cường độ lao động làm tăng tổng sản phẩm và tổng giá trị, nhưng lượng giá trị của 1 đơn vị hàng hóa không thay đổi.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 291,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá cả của hàng hoá được quyết định bởi:",
    "dapAn": [
      "Giá trị của hàng hoá",
      "Cung cầu và cạnh tranh",
      "Giá trị của tiền tệ trong lưu thông",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích Giáo trình 2021 (mục I.3.b): \"Giá cả của hàng hóa có thể lên xuống do tác động bởi nhiều yếu tố như: giá trị của hàng hóa, giá trị của tiền, ảnh hưởng của quan hệ cung - cầu\" (và cạnh tranh).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 293,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền có 5 chức năng. Chức năng nào không đòi hỏi có tiền vàng?",
    "dapAn": [
      "Chức năng thước đo giá trị",
      "Chức năng phương tiện lưu thông và phương tiện thanh toán",
      "Chức năng phương tiện cất trữ",
      "Cả a và c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), khi làm phương tiện lưu thông và thanh toán, tiền chỉ làm môi giới hoặc trả nợ nên không nhất thiết phải có đủ giá trị (có thể dùng tiền giấy, tiền ghi sổ, tiền điện tử). Lưu ý: dù thước đo giá trị dùng tiền tưởng tượng nhưng vẫn là tưởng tượng một lượng vàng nhất định có đủ giá trị; còn cất trữ và tiền tệ thế giới đòi hỏi tiền đủ giá trị.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 294,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sản xuất và lưu thông hàng hoá chịu sự chi phối của những quy luật kinh tế nào?",
    "dapAn": [
      "Quy luật giá trị",
      "Quy luật cạnh tranh và quy luật cung cầu",
      "Quy luật lưu thông tiền tệ",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), các quy luật kinh tế chủ yếu điều tiết nền kinh tế hàng hóa/thị trường gồm: quy luật giá trị, quy luật cung - cầu, quy luật lưu thông tiền tệ và quy luật cạnh tranh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 295,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật giá trị có yêu cầu gì?",
    "dapAn": [
      "Sản xuất và lưu thông hàng hoá phải dựa trên cơ sở hao phí lao động xã hội cần thiết",
      "Lưu thông hàng hoá dựa trên nguyên tắc ngang giá",
      "Hao phí lao động cá biệt phải phù hợp với mức hao phí lao động xã hội cần thiết",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.b): quy luật giá trị yêu cầu sản xuất và trao đổi dựa trên hao phí lao động xã hội cần thiết (A), trao đổi theo nguyên tắc ngang giá (B), và người sản xuất phải hạ hao phí cá biệt phù hợp (nhỏ hơn hoặc bằng) hao phí xã hội cần thiết (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 296,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lưu thông hàng hoá dựa trên nguyên tắc ngang giá. Điều này được hiểu như thế nào là đúng?",
    "dapAn": [
      "Giá cả của từng hàng hoá luôn luôn bằng giá trị của nó",
      "Giá cả có thể tách rời giá trị và xoay quanh giá trị của nó",
      "giá trị = giá cả",
      "Cả b và c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), trên thị trường do tác động của cung - cầu, giá cả từng hàng hóa thường xuyên lên xuống xoay quanh giá trị; xét trên tổng thể và dài hạn thì tổng giá cả bằng tổng giá trị — đó là biểu hiện của nguyên tắc ngang giá.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 297,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật giá trị tồn tại ở:",
    "dapAn": [
      "Nền sản xuất hàng hoá giản đơn",
      "Nền sản xuất TBCN",
      "Trong nền sản xuất vật chất nói chung",
      "Trong nền kinh tế hàng hoá"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), quy luật giá trị tồn tại ở mọi nền kinh tế hàng hóa (cả sản xuất hàng hóa giản đơn, TBCN và kinh tế thị trường định hướng XHCN).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 298,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sự phát triển đại công nghiệp cơ khí ở Anh bắt đầu từ:",
    "dapAn": [
      "Các ngành công nghiệp nặng",
      "Các ngành công nghiệp chế tạo máy",
      "Các ngành công nghiệp nhẹ",
      "Các ngành sản xuất máy động lực"
    ],
    "dapAnDung": 2,
    "giaiThich": "*(Câu ngoài Chương 2 Giáo trình 2021, thuộc phần Cách mạng công nghiệp)*: Cuộc cách mạng công nghiệp lần thứ nhất ở Anh bắt đầu từ các ngành công nghiệp nhẹ (đặc biệt là ngành dệt bông) do vốn ít, thu hồi vốn nhanh, rồi mới lan sang công nghiệp nặng và chế tạo máy.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 299,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cuộc cách mạng kỹ thuật ở nước Anh bắt đầu từ:",
    "dapAn": [
      "Máy công tác",
      "Máy phát lực",
      "Máy chuyền lực",
      "Cả a, b, c đồng thời"
    ],
    "dapAnDung": 0,
    "giaiThich": "*(Câu ngoài Chương 2 Giáo trình 2021)*: Theo C. Mác trong bộ *Tư bản*, cách mạng công nghiệp thế kỷ XVIII bắt đầu từ sự ra đời của máy công tác (như máy kéo sợi Jenny, khung dệt cơ khí), sau đó mới kéo theo sự cải tiến máy phát lực (máy hơi nước) và máy truyền lực.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 300,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền tệ là:",
    "dapAn": [
      "Thước đo giá trị của hàng hoá",
      "Phương tiện để lưu thông hàng hoá và để thanh toán",
      "Là hàng hoá đặc biệt đóng vai trò là vật ngang giá chung",
      "Là vàng, bạc"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích Giáo trình 2021 (mục I.3.a): \"về bản chất, tiền là một loại hàng hóa đặc biệt... xuất hiện là yếu tố ngang giá chung cho thế giới hàng hóa.\" A và B chỉ nêu từng chức năng riêng lẻ; D chỉ là hình thái vật chất lịch sử của tiền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 301,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền tệ có mấy chức năng khi chưa có quan hệ kinh tế quốc tế",
    "dapAn": [
      "Hai chức năng",
      "Ba chức năng",
      "Bốn chức năng",
      "Năm chức năng"
    ],
    "dapAnDung": 2,
    "giaiThich": "Tiền tệ có 5 chức năng (thước đo giá trị, phương tiện lưu thông, phương tiện cất trữ, phương tiện thanh toán, tiền tệ thế giới). Khi chưa có quan hệ kinh tế quốc tế thì chưa phát sinh chức năng tiền tệ thế giới, nên còn 4 chức năng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 302,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Bản chất tiền tệ là gì? Chọn các ý đúng:",
    "dapAn": [
      "Là hàng hoá đặc biệt, làm vật ngang giá cho các hàng hoá khác",
      "Thể hiện lao động xã hội kết tinh trong hàng hoá",
      "Phản ánh quan hệ kinh tế giữa những người sản xuất hàng hoá với nhau",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích Giáo trình 2021 (mục I.3.a): tiền là hàng hóa đặc biệt làm vật ngang giá chung (A), thể hiện lao động xã hội kết tinh trong hàng hóa (B) và phản ánh quan hệ kinh tế giữa những người sản xuất, trao đổi hàng hóa (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 303,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cặp phạm trù nào là phát hiện riêng của C.Mác?",
    "dapAn": [
      "Lao động giản đơn và lao động phức tạp",
      "Lao động cụ thể và lao động trừu tượng",
      "Lao động tư nhân và lao động xã hội",
      "Lao động quá khứ và lao động sống"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.b): \"C. Mác là người đầu tiên phát hiện ra rằng cùng một hoạt động lao động nhưng hoạt động lao động đó có tính hai mặt\" (lao động cụ thể và lao động trừu tượng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 304,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kinh tế chính trị và kinh tế học có quan hệ gì với nhau?",
    "dapAn": [
      "Có cùng một nguồn gốc",
      "Mỗi môn có thế mạnh riêng",
      "Có quan hệ với nhau, có thể bổ sung cho nhau",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Kinh tế chính trị và kinh tế học có cùng nguồn gốc lịch sử, mỗi môn có đối tượng và thế mạnh nghiên cứu riêng (KTCT nghiên cứu QHSX và bản chất sâu xa; kinh tế học nghiên cứu hành vi và phân bổ nguồn lực bề mặt) nên có quan hệ bổ sung cho nhau.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 305,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý không đúng về sản phẩm và hàng hoá",
    "dapAn": [
      "Mọi sản phẩm đều là hàng hoá",
      "Mọi hàng hoá đều là sản phẩm",
      "Mọi sản phẩm đều là kết quả của sản xuất",
      "Không phải mọi sản phẩm đều là hàng hoá"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), sản phẩm của lao động chỉ trở thành hàng hóa khi được đưa ra nhằm mục đích trao đổi, mua bán trên thị trường; sản phẩm tự sản tự tiêu không phải là hàng hóa. Do đó \"Mọi sản phẩm đều là hàng hóa\" là sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 306,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sản phẩm xã hội gồm có:",
    "dapAn": [
      "Toàn bộ chi phí về TLSX",
      "Sản phẩm cần thiết",
      "Sản phẩm thặng dư",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "*(Câu thuộc học thuyết tái sản xuất xã hội)*: Tổng sản phẩm xã hội gồm giá trị bù đắp toàn bộ chi phí về tư liệu sản xuất (`c`), sản phẩm cần thiết (`v`) và sản phẩm thặng dư (`m`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 307,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mức độ giàu có của xã hội phụ thuộc chủ yếu vào:",
    "dapAn": [
      "Tài nguyên thiên nhiên",
      "Trình độ khoa học công nghệ",
      "Tổng sản phẩm quốc gia (GNP)",
      "Khối lượng sản phẩm thặng dư"
    ],
    "dapAnDung": 3,
    "giaiThich": "*(Câu thuộc học thuyết tái sản xuất/giá trị thặng dư)*: Trong kinh tế chính trị Mác - Lênin, sản phẩm thặng dư là nguồn gốc để tích lũy, mở rộng tái sản xuất và phát triển văn hóa - xã hội, quyết định mức độ giàu có của xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 309,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị của hàng hoá được quyết định bởi",
    "dapAn": [
      "Công dụng của hàng hoá",
      "Quan hệ cung - cầu về hàng hoá",
      "Lao động xã hội của người sản xuất hàng hoá",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.a): \"giá trị là lao động xã hội của người sản xuất hàng hóa kết tinh trong hàng hóa.\" Công dụng (giá trị sử dụng) và cung - cầu không quyết định giá trị.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 312,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thu nhập quốc dân về mặt hiện vật gồm:",
    "dapAn": [
      "Toàn bộ TLSX và tư liệu tiêu dùng",
      "Toàn bộ tư liệu tiêu dùng và phần TLSX để tích luỹ mở rộng sản xuất",
      "Toàn bộ TLSX và phần tư liệu tiêu dùng để mở rộng sản xuất",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "*(Câu thuộc phần tái sản xuất tư bản xã hội)*: Thu nhập quốc dân là phần giá trị mới (`v + m`) sau khi trừ đi chi phí TLSX đã tiêu dùng (`c`); về mặt hiện vật, nó bao gồm toàn bộ tư liệu tiêu dùng và phần tư liệu sản xuất dùng để tích lũy mở rộng sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 313,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thu nhập quốc dân về mặt giá trị gồm:",
    "dapAn": [
      "c + v + m",
      "Toàn bộ giá trị mới (v + m) tạo ra trong năm",
      "Chỉ có c + v",
      "Cả b và c"
    ],
    "dapAnDung": 1,
    "giaiThich": "*(Câu thuộc học thuyết tái sản xuất xã hội)*: Tổng sản phẩm xã hội về mặt giá trị gồm `c + v + m`; sau khi khấu trừ phần giá trị tư liệu sản xuất đã tiêu dùng (`c`), phần giá trị mới tạo ra trong năm (`v + m`) chính là thu nhập quốc dân.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 314,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các nhân tố chủ yếu làm tăng thu nhập quốc dân là:",
    "dapAn": [
      "Tăng thêm TLSX",
      "Tư liệu tiêu dùng",
      "Tăng số lượng lao động và tăng NSLĐ",
      "Cả a, b và c"
    ],
    "dapAnDung": 2,
    "giaiThich": "*(Câu thuộc học thuyết tái sản xuất)*: Vì thu nhập quốc dân là giá trị mới (`v + m`) do lao động sống tạo ra, nên nhân tố trực tiếp làm tăng thu nhập quốc dân là tăng số lượng lao động và tăng năng suất lao động xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 315,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đối tượng mua bán trên thị trường chứng khoán là:",
    "dapAn": [
      "Cổ phiếu, trái phiếu",
      "Bản quyền phát minh sáng chế",
      "Bất động sản",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.4.b), đối tượng giao dịch trên thị trường chứng khoán là các loại chứng khoán (cổ phiếu, trái phiếu), chứng quyền và các giấy tờ có giá (không bao gồm bất động sản hay bản quyền sáng chế).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 317,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Những đối tượng nào dưới đây không được mua bán trên thị trường chứng khoán:",
    "dapAn": [
      "Cổ phiếu, trái phiếu",
      "Bất động sản",
      "Công trái, kỳ phiếu",
      "Cả a và c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Bất động sản được giao dịch trên thị trường bất động sản; còn cổ phiếu, trái phiếu, công trái, kỳ phiếu là các giấy tờ có giá được mua bán trên thị trường chứng khoán/tài chính.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 318,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá cả thị trường của hàng hoá xoay quanh yếu tố nào?",
    "dapAn": [
      "Giá trị thị trường",
      "Giá trị của hàng hoá",
      "Giá cả sản xuất",
      "Quan hệ cung cầu hàng hoá"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.b): \"Giá cả thị trường lên xuống xoay quanh giá trị hàng hóa trở thành cơ chế tác động của quy luật giá trị.\" (Lưu ý: Trong cùng ngành khi xét cạnh tranh nội bộ ngành thì giá trị xã hội cũng là giá trị thị trường, nhưng B là định nghĩa chuẩn tổng quát trong Chương 2).",
    "ghiChu": "(Lưu ý: Trong cùng ngành khi xét cạnh tranh nội bộ ngành thì giá trị xã hội cũng là giá trị thị trường, nhưng B là định nghĩa chuẩn tổng quát trong Chương 2)",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 319,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị xã hội của hàng hoá công nghiệp và nông nghiệp giống nhau ở chỗ dựa trên:",
    "dapAn": [
      "Hao phí lao động của người sản xuất hàng hoá",
      "Hao phí lao động xã hội cần thiết",
      "Hao phí lao động xã hội trong điều kiện sản xuất trung bình",
      "Hao phí lao động xã hội trong điều kiện sản xuất khó khăn nhất"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), về nguyên lý, lượng giá trị của mọi hàng hóa đều do thời gian lao động xã hội cần thiết quyết định (sự khác biệt ở nông nghiệp chỉ nằm ở việc xác định điều kiện sản xuất quyết định giá trị thị trường là đất xấu).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 320,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi lạm phát phi mã xảy ra, hình thức sử dụng tiền nào có lợi nhất?",
    "dapAn": [
      "Cất ở nhà",
      "Gửi ngân hàng",
      "Đầu tư vào sản xuất kinh doanh",
      "Mua hàng hoá hoặc vàng cất giữ"
    ],
    "dapAnDung": 3,
    "giaiThich": "Khi lạm phát phi mã xảy ra, tiền giấy mất giá nhanh chóng nên giữ tiền mặt hoặc gửi ngân hàng (nếu lãi suất thực âm) đều bị thiệt; đầu tư sản xuất kinh doanh gặp nhiều rủi ro bất ổn giá; mua hàng hóa thiết yếu hoặc vàng (hàng hóa có giá trị thực) giúp bảo toàn giá trị tốt nhất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 321,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi lạm phát phi mã xảy ra, hình thức sử dụng tiền nào không có lợi?",
    "dapAn": [
      "Đầu tư sản xuất kinh doanh",
      "Gửi ngân hàng",
      "Cất ở nhà",
      "Cả a, b và c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Khi lạm phát phi mã, tiền mặt cất giữ ở nhà mất sức mua nhanh nhất và không sinh lời, gây thiệt hại lớn nhất cho người nắm giữ tiền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 325,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lượng giá trị của đơn vị hàng hóa thay đổi phụ thuộc vào nhiều yếu tố. Ý kiến nào dưới đây đúng?",
    "dapAn": [
      "Thay đổi tỷ lệ thuận với năng suất lao động, không phụ thuộc vào cường độ lao động",
      "Thay đổi tỷ lệ nghịch với cường độ lao động, không phụ thuộc vào năng suất lao động",
      "Thay đổi tỷ lệ nghịch với năng suất lao động, không phụ thuộc cường độ lao động",
      "Phụ thuộc cả năng suất lao động và cường độ lao động"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), lượng giá trị 1 đơn vị hàng hóa tỷ lệ nghịch với NSLĐ và không phụ thuộc vào cường độ lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 326,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi tăng NSLĐ sẽ xảy ra các trường hợp sau đây. Trường hợp nào không đúng?",
    "dapAn": [
      "Số lượng hàng hoá làm ra trong một đơn vị thời gian tăng lên",
      "Tổng giá trị của hàng hoá cũng tăng",
      "Tổng giá trị của hàng hoá không đổi",
      "Giá trị 1 đơn vị hàng hoá giảm"
    ],
    "dapAnDung": 1,
    "giaiThich": "Khi tăng năng suất lao động trong cùng một đơn vị thời gian, tổng số sản phẩm tăng (A đúng), lượng giá trị 1 đơn vị hàng hóa giảm (D đúng), nên tổng giá trị sản phẩm làm ra trong đơn vị thời gian đó không đổi (C đúng, B sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 329,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý kiến nào đúng về phạm trù lao động trừu tượng?",
    "dapAn": [
      "Là lao động không cụ thể",
      "Là lao động có trình độ cao, mất nhiều công đào tạo",
      "Là sự hao phí sức lao động của người sản xuất hàng hoá nói chung không kể đến các hình thức cụ thể.",
      "Cả a, b"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.b): lao động trừu tượng là sự hao phí sức lao động nói chung của người sản xuất hàng hóa về cơ bắp, thần kinh, trí óc không kể đến hình thức cụ thể của nó.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 330,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý kiến nào đúng về phạm trù lao động giản đơn?",
    "dapAn": [
      "Là lao động làm ra các sản phẩm chất lượng thấp",
      "Là lao động làm ở một công đoạn của quá trình tạo ra hàng hoá",
      "Là lao động không cần qua đào tạo cũng có thể làm được.",
      "Cả a và b"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.c): tăng cường độ lao động làm tổng số sản phẩm tăng lên, nhưng lượng giá trị của một đơn vị hàng hóa không đổi.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 332,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý kiến nào dưới đây đúng?",
    "dapAn": [
      "Lao động cụ thể có trước lao động trừu tượng",
      "Lao động của người kỹ sư giỏi thuần tuý là lao động trừu tượng",
      "Lao động của người không qua đào tạo, học tập thuần tuý là lao động cụ thể",
      "Lao động của mọi người sản xuất hàng hoá đều bao gồm lao động cụ thể và lao động trừu tượng"
    ],
    "dapAnDung": 3,
    "giaiThich": "Mọi lao động sản xuất hàng hóa đều có hai mặt thống nhất là lao động cụ thể và lao động trừu tượng, không có cái nào có trước cái nào hay tách rời nhau.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 334,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý kiến nào không đúng về quan hệ giữa tăng NSLĐ với giá trị hàng hoá?",
    "dapAn": [
      "Tăng NSLĐ làm cho giá trị của tổng số hàng hoá làm ra trong 1 đơn vị thời gian thay đổi.",
      "Tăng NSLĐ thì giá trị 1 đơn vị hàng hoá thay đổi",
      "Giá trị 1 đơn vị hàng hoá tỷ lệ nghịch với NSLĐ",
      "Cả b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trong cùng 1 đơn vị thời gian với cường độ lao động không đổi, tăng NSLĐ làm số sản phẩm tăng nhưng tổng giá trị của số hàng hóa đó không đổi (nên A sai; B và C đều đúng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 336,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nội dung nào không thuộc phạm trù sản phẩm xã hội?",
    "dapAn": [
      "Toàn bộ chi phí về TLSX của xã hội",
      "Toàn bộ của cải của xã hội",
      "Toàn bộ sản phẩm cần thiết của xã hội",
      "Toàn bộ sản phẩm thặng dư của xã hội"
    ],
    "dapAnDung": 1,
    "giaiThich": "Tổng sản phẩm xã hội là toàn bộ sản phẩm vật chất và dịch vụ được tạo ra trong một thời kỳ nhất định (gồm bù đắp TLSX `c`, sản phẩm cần thiết `v` và sản phẩm thặng dư `m`); còn \"của cải xã hội\" bao gồm cả tài nguyên thiên nhiên và tài sản tích lũy từ các thời kỳ trước, rộng hơn sản phẩm xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 338,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các nhận định dưới đây nhận định nào đúng trong CNTB:",
    "dapAn": [
      "Tư bản có trước lao động làm thuê",
      "Lao động làm thuê có trước tư bản",
      "Tư bản và lao động làm thuê làm tiền đề cho nhau",
      "Cả a, b và c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trong phương thức sản xuất TBCN, tư bản chỉ tồn tại khi có lao động làm thuê và ngược lại, cả hai tồn tại như tiền đề của nhau trong quan hệ sản xuất TBCN.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 339,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhận định nào dưới đây không đúng?",
    "dapAn": [
      "Người bán và người mua sức lao động đều bình đẳng về mặt pháp lý",
      "Sức lao động được mua bán không theo quy luật giá trị",
      "Thị trường sức lao động được hình thành và phát triển trong CNTB",
      "Sức lao động về mặt là hàng hoá gắn với kết quả sử dụng nó lại phủ định cơ sở quy luật giá trị."
    ],
    "dapAnDung": 1,
    "giaiThich": "Trong CNTB, hàng hóa sức lao động vẫn được mua bán theo nguyên tắc ngang giá của quy luật giá trị (giá cả xoay quanh giá trị sức lao động); giá trị thặng dư được tạo ra trong quá trình sản xuất (tiêu dùng sức lao động), chứ không phải do mua bán vi phạm quy luật giá trị.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 340,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhận định nào dưới đây không đúng.",
    "dapAn": [
      "Tiền tệ là sản vật cuối cùng của lưu thông hàng hoá và là hình thức biểu hiện đầu tiên của tư bản",
      "Tư bản được biểu hiện ở tiền còn bản thân tiền không phải là tư bản.",
      "Khi có khối lượng tiền lớn nó sẽ thành tư bản",
      "Cả a, b đều đúng"
    ],
    "dapAnDung": 2,
    "giaiThich": "Bản thân tiền không phải là tư bản; một khối lượng tiền lớn nhưng không được đưa vào vận động để mang lại giá trị thặng dư (như cất trữ, tiêu dùng cá nhân) thì vẫn chỉ là tiền thông thường, không tự động trở thành tư bản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 341,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị của TLSX đã tiêu dùng tham gia vào giá trị của sản phẩm mới. Nhận xét nào dưới đây không đúng.",
    "dapAn": [
      "Tham gia tạo thành giá trị mới của sản phẩm",
      "Tham gia tạo thành giá trị của sản phẩm mới",
      "Không tham gia tạo thành giá trị mới của sản phẩm.",
      "Cả b, c đều đúng"
    ],
    "dapAnDung": 0,
    "giaiThich": "Cần phân biệt rõ: **giá trị của sản phẩm mới** là `c + v + m`, còn **giá trị mới của sản phẩm** chỉ là `v + m` (do lao động sống tạo ra). Giá trị TLSX đã tiêu dùng (`c`) chỉ được bảo tồn và chuyển vào **giá trị của sản phẩm mới** (B đúng), chứ **không** tham gia tạo thành **giá trị mới** (C đúng → D đúng). Vì đề hỏi nhận xét **không đúng**, đáp án là A.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 343,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ai là người nêu ra lý thuyết về thời đại mới?",
    "dapAn": [
      "C.Mác",
      "Ph. Ăngghen",
      "V.I.Lênin",
      "J.Stalin"
    ],
    "dapAnDung": 2,
    "giaiThich": "*(Câu ngoài Chương 2, thuộc phần CNXH khoa học/KTCT về thời đại)*: V.I. Lênin là người nêu ra lý thuyết về thời đại mới — thời đại quá độ từ chủ nghĩa tư bản lên chủ nghĩa xã hội trên phạm vi toàn thế giới (bắt đầu từ Cách mạng Tháng Mười Nga năm 1917).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 344,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "\"Phân tích cho đến cùng thì NSLĐ là cái quan trọng nhất, căn bản nhất cho sự thắng lợi của chế độ xã hội mới\". Câu nói này của ai",
    "dapAn": [
      "C.Mác",
      "Ph.Ăngghen",
      "V.I.Lênin",
      "J.Stalin"
    ],
    "dapAnDung": 2,
    "giaiThich": "Đây là luận điểm kinh điển của V.I. Lênin trong tác phẩm *Sáng kiến vĩ đại* (1919) khi bàn về vai trò quyết định của năng suất lao động đối với thắng lợi của chủ nghĩa xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 346,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong các phạm trù kinh tế dưới đây, phạm trù nào được coi là tín hiệu của cơ chế thị trường?",
    "dapAn": [
      "Cung - cầu hàng hoá",
      "Giá cả thị trường",
      "Sức mua của tiền",
      "Thông tin thị trường"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), thông qua sự biến động của giá cả thị trường, người sản xuất và tiêu dùng nhận biết tình hình cung - cầu và đưa ra quyết định sản xuất, tiêu dùng; giá cả là tín hiệu trung tâm của cơ chế thị trường.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 347,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá cả thị trường có chức năng gì?",
    "dapAn": [
      "Thông tin",
      "Phân bố các nguồn lực kinh tế",
      "Thúc đẩy tiến bộ khoa học công nghệ",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giá cả thị trường vừa thực hiện chức năng thông tin (phản ánh cung - cầu), vừa điều tiết phân bổ các nguồn lực kinh tế vào các ngành có lợi, đồng thời kích thích doanh nghiệp đổi mới khoa học - công nghệ để hạ chi phí sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 348,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cung - cầu là quy luật kinh tế. Thế nào là cầu?",
    "dapAn": [
      "Là nhu cầu của thị trường về hàng hoá.",
      "Là nhu cầu của người mua hàng hoá",
      "Là sự mong muốn, sở thích của người tiêu dùng.",
      "Nhu cầu của xã hội về hàng hoá được biểu hiện trên thị trường ở một mức giá nhất định."
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong kinh tế học và kinh tế chính trị, \"cầu\" không chỉ là mong muốn chủ quan mà là nhu cầu có khả năng thanh toán của xã hội về hàng hóa, dịch vụ trên thị trường tương ứng với một mức giá nhất định.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 349,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thế nào là cung hàng hoá?",
    "dapAn": [
      "Là số lượng hàng hoá xã hội sản xuất ra.",
      "Là toàn bộ số hàng hoá đem bán trên thị trường.",
      "Toàn bộ hàng hoá đem bán trên thị trường và có thể đưa nhanh đến thị trường ở một mức giá nhất định.",
      "Là toàn bộ khả năng cung cấp hàng hoá cho thị trường."
    ],
    "dapAnDung": 2,
    "giaiThich": "Cung hàng hóa bao gồm toàn bộ khối lượng hàng hóa thực tế đang đưa ra bán và có khả năng cung ứng nhanh ra thị trường tương ứng với các mức giá nhất định (rộng hơn chỉ sản lượng sản xuất ra hay hàng đang bày bán).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 350,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý kiến nào là đúng nhất về cạnh tranh trong các ý sau:",
    "dapAn": [
      "Là cuộc đấu tranh giữa những người sản xuất",
      "Là cuộc đấu tranh giữa những người sản xuất với người tiêu dùng",
      "Là cuộc đấu tranh giữa các chủ thể hành vi kinh tế",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), cạnh tranh là sự ganh đua giữa các chủ thể kinh tế với nhau (giữa người sản xuất với nhau, giữa người sản xuất với người tiêu dùng, giữa các chủ thể hành vi kinh tế trên thị trường) nhằm thu được lợi ích tối đa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 351,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cạnh tranh có vai trò:",
    "dapAn": [
      "Phân bố các nguồn lực kinh tế một cách hiệu quả.",
      "Kích thích tiến bộ khoa học - công nghệ.",
      "Đào thải các nhân tố yếu kém, lạc hậu, trì trệ.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), cạnh tranh giúp phân bổ nguồn lực hiệu quả (A), thúc đẩy ứng dụng tiến bộ khoa học - công nghệ (B) và đào thải các nhân tố yếu kém, lạc hậu (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 352,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tài chính là một quan hệ kinh tế:",
    "dapAn": [
      "Biểu hiện ở sự hình thành các quỹ tiền tệ",
      "Biểu hiện ở lĩnh vực phân phối các quỹ tiền tệ",
      "Là quan hệ hàng hoá - tiền tệ",
      "Biểu hiện ở sự hình thành, phân phối và sử dụng các quỹ tiền tệ trong nền kinh tế."
    ],
    "dapAnDung": 3,
    "giaiThich": "*(Câu mở rộng về tài chính - tiền tệ)*: Tài chính phản ánh các quan hệ kinh tế gắn với quá trình tạo lập (hình thành), phân phối và sử dụng các quỹ tiền tệ nhằm đáp ứng nhu cầu tích lũy và tiêu dùng của các chủ thể trong xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 353,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các quan hệ nào dưới đây không thuộc phạm trù tài chính:",
    "dapAn": [
      "Việc mua bán cổ phiếu trên thị trường tiền tệ",
      "Cá nhân mua công trái Chính phủ",
      "Doanh nghiệp vay vốn ngân hàng",
      "Doanh nghiệp bán hàng hoá, dịch vụ cho người tiêu dùng."
    ],
    "dapAnDung": 3,
    "giaiThich": "Hoạt động mua bán hàng hóa, dịch vụ thông thường thuộc quan hệ lưu thông hàng hóa - tiền tệ (thương mại), không phải quan hệ hình thành hay phân phối quỹ tiền tệ (như mua bán cổ phiếu, công trái, vay vốn ngân hàng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 354,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tài chính có chức năng nào dưới đây:",
    "dapAn": [
      "Phân phối tổng sản phẩm quốc dân trong quá trình tái sản xuất",
      "Phân phối các nguồn lực của nền kinh tế",
      "Phân phối các quỹ tiền tệ và giám đốc hoạt động của các chủ thể kinh tế",
      "Phân phối các khoản viện trợ và vay nước ngoài."
    ],
    "dapAnDung": 2,
    "giaiThich": "*(Câu thuộc lý thuyết tài chính)*: Tài chính có hai chức năng cơ bản là chức năng phân phối (các quỹ tiền tệ) và chức năng giám đốc (kiểm tra bằng đồng tiền đối với hoạt động kinh tế của các chủ thể).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 355,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thị trường tài chính là gì?",
    "dapAn": [
      "Là nơi mua bán các quỹ tiền tệ trong nền kinh tế.",
      "Là thị trường khoa học - công nghệ, bản quyền",
      "Là thị trường bất động sản",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Thị trường tài chính là nơi diễn ra các giao dịch mua bán, chuyển nhượng quyền sử dụng các nguồn vốn/quỹ tiền tệ (ngắn hạn trên thị trường tiền tệ và dài hạn trên thị trường vốn); B là thị trường KH-CN, C là thị trường bất động sản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 356,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thị trường tài chính bao gồm:",
    "dapAn": [
      "Thị trường tiền tệ",
      "Thị trường chứng khoán",
      "Thị trường vốn",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Thị trường tài chính bao gồm thị trường tiền tệ (vốn ngắn hạn) và thị trường vốn (vốn trung và dài hạn, trong đó có thị trường chứng khoán).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 357,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lưu thông tiền tệ là gì? Chọn câu trả lời đúng dưới đây.",
    "dapAn": [
      "Là sự di chuyển các quỹ tiền tệ trong nền kinh tế",
      "Là sự vận động của tiền lấy trao đổi hàng hoá làm tiền đề",
      "Là sự mua bán các quỹ tiền tệ",
      "Là sự vay, cho vay tiền tệ."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), quy luật lưu thông tiền tệ yêu cầu việc lưu thông tiền tệ phải căn cứ trên yêu cầu của lưu thông hàng hóa và dịch vụ; tiền vận động để phục vụ quá trình trao đổi hàng hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 358,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ nào dưới đây thuộc về tín dụng?",
    "dapAn": [
      "Vay mượn tiền tệ do ngân hàng làm môi giới.",
      "Quan hệ giữa chủ thể sở hữu và chủ thể sử dụng nguồn vốn nhàn rỗi trong nền kinh tế",
      "Quan hệ giữa chủ thể sở hữu và chủ thể sử dụng vốn nhàn rỗi theo nguyên tắc hoàn trả có kỳ hạn gốc và lãi.",
      "Quan hệ giữa chủ thể sở hữu và chủ thể sử dụng vốn nhàn rỗi theo nguyên tắc hoàn trả gốc và lãi."
    ],
    "dapAnDung": 2,
    "giaiThich": "Bản chất của quan hệ tín dụng là sự chuyển nhượng tạm thời quyền sử dụng vốn (tiền hoặc tài sản) từ người sở hữu sang người sử dụng dựa trên sự tín nhiệm, theo nguyên tắc hoàn trả có kỳ hạn cả gốc và lãi.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 359,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tín dụng nhà nước được thực hiện thế nào?",
    "dapAn": [
      "Nhà nước phát hành công trái để vay tiền của dân",
      "Nhà nước vay Chính phủ nước ngoài bằng tiền tệ",
      "Nhà nước phát hành công trái bằng thóc, vàng, tiền để vay dân hoặc vay nước ngoài bằng tiền tệ",
      "Cả a, b, c."
    ],
    "dapAnDung": 3,
    "giaiThich": "Tín dụng nhà nước là quan hệ vay mượn của Nhà nước nhằm bù đắp thâm hụt ngân sách hoặc đầu tư phát triển, thực hiện bằng cách phát hành công trái/trái phiếu trong nước (bằng tiền, vàng, hiện vật) hoặc vay chính phủ, tổ chức nước ngoài.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 360,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tín dụng có vai trò gì?",
    "dapAn": [
      "Góp phần giảm tiền nhàn rỗi, tăng hiệu quả sử dụng vốn",
      "Tăng tốc độ chu chuyển của tiền, hạn chế lạm phát",
      "Góp phần giao lưu tiền tệ trong nước và nước ngoài.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tín dụng giúp tập trung tiền nhàn rỗi để đầu tư hiệu quả (A), tăng tốc độ chu chuyển tiền tệ và góp phần ổn định lưu thông tiền tệ/hạn chế lạm phát (B), đồng thời thúc đẩy giao lưu tài chính trong và ngoài nước (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 361,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các tổ chức tín dụng có vai trò gì trong kinh tế thị trường",
    "dapAn": [
      "Là chủ thể giám đốc của tín dụng",
      "Là đối tượng giám đốc của tín dụng",
      "Là chủ thể giám đốc các hoạt động kinh tế của doanh nghiệp.",
      "Cả a và b"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong hoạt động tín dụng, các tổ chức tín dụng vừa là chủ thể giám đốc việc sử dụng vốn của người đi vay (A), vừa là đối tượng chịu sự giám đốc của người gửi tiền và Ngân hàng Nhà nước (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 362,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Một trong các chức năng đặc biệt của ngân hàng nhà nước là chức năng:",
    "dapAn": [
      "Phát hành tiền",
      "Trợ cấp vốn cho các doanh nghiệp nhà nước",
      "Kinh doanh tiền",
      "Cho vay tiền đối với các hoạt động sản xuất kinh doanh"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ngân hàng Nhà nước (Ngân hàng Trung ương) độc quyền phát hành tiền và điều tiết lượng tiền trong lưu thông theo quy luật lưu thông tiền tệ (Giáo trình 2021, mục II.2.b); còn kinh doanh tiền và cho vay doanh nghiệp là chức năng của ngân hàng thương mại.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 363,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nghiệp vụ chính của ngân hàng thương mại là:",
    "dapAn": [
      "Huy động vốn",
      "Cho vay vốn",
      "Thanh toán",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngân hàng thương mại là định chế tài chính trung gian thực hiện ba nghiệp vụ cốt lõi: huy động vốn (nhận tiền gửi), cho vay vốn (cấp tín dụng) và cung ứng dịch vụ thanh toán.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 364,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ngân hàng thương mại cổ phần là ngân hàng mà:",
    "dapAn": [
      "Vốn của nó do các tư nhân đóng góp",
      "Vốn của nó do các cổ đông đóng góp",
      "Là ngân hàng tư nhân được thành lập theo nguyên tắc công ty cổ phần",
      "Là ngân hàng có niêm yết cổ phiếu ở sở giao dịch chứng khoán."
    ],
    "dapAnDung": 1,
    "giaiThich": "Ngân hàng thương mại cổ phần được thành lập dưới hình thức công ty cổ phần với vốn điều lệ do các cổ đông đóng góp (có thể gồm cả cổ đông nhà nước, tổ chức và tư nhân, chứ không chỉ thuần túy tư nhân hay bắt buộc phải niêm yết).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 365,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thị trường nào dưới đây không thuộc thị trường tài chính?",
    "dapAn": [
      "Thị trường tiền tệ",
      "Thị trường khoa học, phát minh sáng chế",
      "Thị trường vốn",
      "Cả a và c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Thị trường khoa học, phát minh sáng chế thuộc thị trường khoa học - công nghệ; còn thị trường tiền tệ và thị trường vốn là hai bộ phận cấu thành thị trường tài chính.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 366,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong cùng một thời gian lao động khi số lượng sản phẩm tăng lên còn giá trị một đơn vị hàng hoá và các điều khác không thay đổi thì đó là kết quả của:",
    "dapAn": [
      "Tăng NSLĐ",
      "Tăng cường độ lao động",
      "Của cả tăng NSLĐ và tăng CĐLĐ",
      "Cả a và b đều không đúng"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), tăng cường độ lao động làm tổng số sản phẩm tăng lên nhưng thời gian lao động xã hội cần thiết để sản xuất 1 đơn vị hàng hóa không đổi nên giá trị 1 đơn vị hàng hóa không đổi (khác với tăng NSLĐ làm giá trị 1 đơn vị giảm).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 367,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Xét về lôgíc và lịch sử thì sản xuất hàng hoá xuất hiện từ khi nào?",
    "dapAn": [
      "Xã hội chiếm hữu nô lệ",
      "Cuối xã hội nguyên thuỷ, đầu xã hội nô lệ",
      "Cuối xã hội nô lệ, đầu xã hội phong kiến",
      "Trong xã hội phong kiến."
    ],
    "dapAnDung": 1,
    "giaiThich": "Sản xuất hàng hóa ra đời khi xuất hiện đồng thời phân công lao động xã hội và chế độ tư hữu về tư liệu sản xuất, điều này diễn ra vào thời kỳ tan rã của chế độ công xã nguyên thủy và bước sang xã hội chiếm hữu nô lệ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 368,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nền sản xuất công nghiệp khác nền sản xuất nông nghiệp ở những đặc điểm chủ yếu nào?",
    "dapAn": [
      "Tập trung hoá",
      "Tiêu chuẩn hoá",
      "Đồng bộ hoá",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Nền sản xuất công nghiệp hiện đại đặc trưng bởi tính tập trung hóa cao, tiêu chuẩn hóa quy trình/sản phẩm và đồng bộ hóa dây chuyền sản xuất (khác với sản xuất nông nghiệp phụ thuộc nhiều vào tự nhiên và phân tán).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 371,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn ý đúng:",
    "dapAn": [
      "Mọi sản phẩm đều là hàng hóa",
      "Mọi sản phẩm có công dụng đều là hàng hóa",
      "Mọi hàng hóa đều có công dụng",
      "Mọi sản phẩm của lao động đều là hàng hóa"
    ],
    "dapAnDung": 2,
    "giaiThich": "Mọi hàng hóa đều phải có giá trị sử dụng (công dụng) để đáp ứng nhu cầu người mua (Giáo trình 2021, mục I.2.a). A, B, D sai vì sản phẩm tự tiêu dùng không phải là hàng hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 373,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nền kinh tế thị trường được vận hành theo:",
    "dapAn": [
      "Cơ chế kế hoạch hóa",
      "Cơ chế thị trường",
      "Tự phát",
      "Sự quyết định của các chủ thể"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.2.a): \"Nền kinh tế thị trường là nền kinh tế được vận hành theo cơ chế thị trường.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 374,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Căn cứ vào phạm vi trao đổi có các loại thị trường nào?",
    "dapAn": [
      "Thị trường cạnh tranh hoàn hảo và thị trường cạnh tranh không hoàn hảo",
      "Thị trường trong và ngoài nước",
      "Thị trường hàng hoá và thị trường dịch vụ",
      "Thị trường tiêu dùng và thị trường tư liệu sản xuất"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục II.1.a - Phân loại thị trường): \"Căn cứ vào phạm vi các quan hệ, có thị trường trong nước và thị trường thế giới.\" (A theo tính chất và cơ chế vận hành; C theo đối tượng trao đổi; D theo vai trò của các yếu tố được trao đổi).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 375,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Luận điểm nào sau đây là không đúng:",
    "dapAn": [
      "Nền kinh tế thị trường tạo ra sự sử dụng hiệu quả các nguồn lực",
      "Nền kinh tế thị trường không có rủi ro",
      "Nền kinh tế thị trường phát huy tiềm năng của các chủ thể",
      "Nền kinh tế thị trường tạo động lực cho sự sáng tạo của các chủ thể"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.a - Khuyết tật của nền kinh tế thị trường), trong nền kinh tế thị trường luôn tiềm ẩn những rủi ro khủng hoảng; do đó B sai. A, C, D đều là các ưu thế của KTTT.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 376,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nền kinh tế hỗn hợp là nền kinh tế:",
    "dapAn": [
      "Kinh tế tư bản chủ nghĩa",
      "Kinh tế thị trường có sự điều tiết của nhà nước",
      "Kinh tế kế hoạch hóa tập trung, bao cấp",
      "Kinh tế tự nhiên, tự cung tự cấp"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.a): \"nền kinh tế được gọi là kinh tế thị trường có sự điều tiết của nhà nước hay nền kinh tế hỗn hợp.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 377,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan niệm: “Thị trường là nơi diễn ra hành vi trao đổi, mua bán hàng hóa giữa các chủ thể kinh tế với nhau” là quan niệm theo:",
    "dapAn": [
      "Nghĩa tổng quát",
      "Nghĩa hẹp",
      "Nghĩa chung nhất",
      "Nghĩa rộng"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.a), hiểu thị trường là nơi diễn ra hành vi trao đổi, mua bán cụ thể (chợ, cửa hàng, siêu thị...) là quan niệm theo nghĩa hẹp (cấp độ cụ thể); còn hiểu là tổng hòa các quan hệ kinh tế là nghĩa rộng (trừu tượng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 379,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Yếu tố xoay quanh giá trị thị trường là:",
    "dapAn": [
      "Giá trị sử dụng",
      "Sức mua của đồng tiền",
      "Cung – cầu",
      "Giá cả hàng hoá"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), giá cả hàng hóa lên xuống xoay quanh giá trị (giá trị thị trường) dưới tác động của quan hệ cung - cầu.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 382,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật kinh tế điều tiết một cách khách quan mối quan hệ ganh đua kinh tế giữa các chủ thể trong sản xuất và trao đổi hàng hoá, là qui luật:",
    "dapAn": [
      "Qui luật cung – cầu.",
      "Qui luật cạnh tranh.",
      "Qui luật giá trị.",
      "Qui luật lưu thông tiền tệ."
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.2.b): \"Quy luật cạnh tranh là quy luật kinh tế điều tiết một cách khách quan mối quan hệ ganh đua kinh tế giữa các chủ thể trong sản xuất và trao đổi hàng hóa.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 383,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Xuất khẩu hàng hoá là đặc điểm của",
    "dapAn": [
      "sản xuất hàng hoá giản đơn.",
      "chủ nghĩa tư bản.",
      "chủ nghĩa tư bản tự do cạnh tranh.",
      "chủ nghĩa tư bản độc quyền."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo V.I. Lênin, xuất khẩu hàng hóa là đặc điểm của chủ nghĩa tư bản thời kỳ tự do cạnh tranh, còn xuất khẩu tư bản là đặc điểm nổi bật của chủ nghĩa tư bản độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 385,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong giai đoạn CNTB tự do cạnh tranh, quy luật giá trị có hình thức biểu hiện là gì?",
    "dapAn": [
      "Quy luật giá cả thị trường",
      "Quy luật giá cả độc quyền",
      "Quy luật lợi nhuận bình quân",
      "Quy luật giá cả sản xuất"
    ],
    "dapAnDung": 3,
    "giaiThich": "Khi cạnh tranh giữa các ngành hình thành tỷ suất lợi nhuận bình quân, hàng hóa bán theo giá cả sản xuất (`k + p̄`); do đó quy luật giá trị biểu hiện thành quy luật giá cả sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 388,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật giá trị biểu hiện sự vận động thông qua sự vận động của",
    "dapAn": [
      "Giá cả hàng hoá",
      "Giá cả sản xuất",
      "Giá cả độc quyền",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong sản xuất hàng hóa giản đơn, quy luật giá trị vận động qua giá cả hàng hóa; trong CNTB tự do cạnh tranh qua giá cả sản xuất; trong CNTB độc quyền qua giá cả độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 390,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Ai là người phát hiện ra tính chất hai mặt của lao động sản xuất hàng hoá?",
    "dapAn": [
      "Smith",
      "D.Ricardo",
      "Mác",
      "Ph. Ăngghen"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.b): \"C. Mác là người đầu tiên phát hiện ra rằng cùng một hoạt động lao động nhưng hoạt động lao động đó có tính hai mặt.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 391,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Sản xuất hàng hoá là…",
    "dapAn": [
      "kiểu tổ chức hoạt động kinh tế mà ở đó, những người sản xuất ra sản phẩm không nhằm mục đích phục vụ nhu cầu tiêu dùng của chính mình mà để trao đổi, mua bán",
      "kiểu tổ chức hoạt động kinh tế mà ở đó, sản phẩm được sản xuất ra nhằm thoả mãn nhu cầu của bản thân người sản xuất",
      "kiểu tổ chức hoạt động kinh tế mà ở đó, sản phẩm được sản xuất ra nhằm thoả mãn nhu cầu mang tính nội bộ",
      "kiểu tổ chức hoạt động kinh tế mà ở đó, những người sản xuất ra sản phẩm nhằm mục đích trao đổi, mua bán"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích nguyên văn định nghĩa trong Giáo trình 2021 (mục I.1.a). (A gần đúng nhưng thêm vế \"không nhằm mục đích phục vụ nhu cầu tiêu dùng của chính mình\", D là trích dẫn chuẩn xác nhất của Giáo trình 2021).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 392,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "C. Mác cho rằng, các hàng hoá trao đổi được với nhau, bởi vì…",
    "dapAn": [
      "Đều là sản phẩm của lao động, kết tinh một lượng lao động xã hội bằng nhau",
      "Đều tính đến thời gian hao phí lao động xã hội cần thiết để sản xuất",
      "Có lượng hao phí vật tư, kĩ thuật bằng nhau",
      "Đều có giá trị sử dụng"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.a): các hàng hóa có giá trị sử dụng khác nhau trao đổi được với nhau vì đều là sản phẩm của lao động, có một lượng lao động xã hội bằng nhau đã hao phí để tạo ra chúng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 393,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Lao động của người sản xuất hàng hóa…",
    "dapAn": [
      "Vừa mang tính đặc thù, vừa mang tính phổ biến",
      "Vừa mang tính tư nhân, vừa mang tính xã hội",
      "Vừa mang tính giản đơn, vừa mang tính phức tạp",
      "Vừa mang tính độc lập, vừa mang tính phụ thuộc"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), lao động cụ thể phản ánh tính chất tư nhân, còn lao động trừu tượng phản ánh tính chất xã hội của lao động sản xuất hàng hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 395,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn phương án đúng nhất: Tính hai mặt của lao động sản xuất hàng hóa là…",
    "dapAn": [
      "Lao động cụ thể và lao động trừu tượng",
      "Lao động giản đơn và lao động phức tạp",
      "Lao động cụ thể và lao động phức tạp",
      "Lao động giản đơn và lao động trừu tượng"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), tính hai mặt của lao động sản xuất hàng hóa gồm lao động cụ thể và lao động trừu tượng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 396,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn phương án đúng nhất: Việc tăng năng suất lao động ảnh hưởng đến các nhân tố khác như thế nào?",
    "dapAn": [
      "Tổng số sản phẩm tăng, tổng giá trị sản phẩm không đổi và lượng giá trị trong một đơn vị hàng hoá giảm",
      "Tổng số sản phẩm tăng, tổng giá trị sản phẩm tăng và lượng giá trị trong một đơn vị hàng hoá giảm",
      "Tổng số sản phẩm tăng, tổng giá trị sản phẩm giảm và lượng giá trị trong một đơn vị hàng hoá giảm",
      "Tổng số sản phẩm tăng, tổng giá trị sản phẩm không đổi và lượng giá trị trong một đơn vị hàng hoá tăng"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), khi NSLĐ tăng trong cùng 1 đơn vị thời gian, số lượng sản phẩm tăng lên, tổng thời gian lao động không đổi nên tổng giá trị sản phẩm không đổi, dẫn đến lượng giá trị trong 1 đơn vị hàng hóa giảm xuống.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 397,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Vai trò của lao động trừu tượng trong sản xuất hàng hóa là:",
    "dapAn": [
      "Tạo ra giá trị hàng hóa",
      "Nâng cao năng suất và chất lượng hàng hóa",
      "Tạo ra giá trị sử dụng của hàng hóa",
      "Tạo ra tính hữu ích của sản phẩm"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.b): \"Lao động trừu tượng tạo ra giá trị của hàng hóa.\" (C, D là vai trò của lao động cụ thể).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 398,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn phương án đúng: Hai thuộc tính của hàng hóa là…",
    "dapAn": [
      "Giá trị sử dụng và giá trị trao đổi",
      "Giá trị sử dụng và giá trị",
      "Giá trị và giá trị trao đổi",
      "Lao động cụ thể và lao động trừu tượng"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục I.2.a): \"Hàng hóa có hai thuộc tính là giá trị sử dụng và giá trị.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 399,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khi năng suất lao động tăng lên 2 lần thì…",
    "dapAn": [
      "tổng số sản phẩm và lượng giá trị trong một đơn vị hàng hoá cùng tăng lên 2 lần",
      "tổng số sản phẩm tăng lên 2 lần và lượng giá trị trong một đơn vị hàng hoá cũng giảm xuống 2 lần",
      "tổng số sản phẩm và lượng giá trị trong một đơn vị hàng hoá cùng giảm xuống 2 lần",
      "tổng số sản phẩm giảm xuống 2 lần và lượng giá trị trong một đơn vị hàng hoá cũng tăng lên 2 lần"
    ],
    "dapAnDung": 1,
    "giaiThich": "Vì sản lượng tỷ lệ thuận và lượng giá trị 1 đơn vị hàng hóa tỷ lệ nghịch với năng suất lao động (mục I.2.c), nên NSLĐ tăng 2 lần làm tổng sản phẩm tăng 2 lần và lượng giá trị 1 đơn vị hàng hóa giảm 2 lần.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 400,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khi tăng cường độ lao động lên 2 lần thì các nhân tố khác như thế nào?",
    "dapAn": [
      "Tổng số sản phẩm và lượng giá trị trong một đơn vị hàng hoá cùng tăng lên 2 lần",
      "Tổng số sản phẩm tăng lên 2 lần và lượng giá trị trong một đơn vị hàng hoá cùng giảm xuống 2 lần",
      "Tổng số sản phẩm tăng lên 2 lần và lượng giá trị trong một đơn vị hàng hoá không đổi",
      "quyết định lượng giá trị sử dụng"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), tăng cường độ lao động lên 2 lần làm tổng số sản phẩm tăng 2 lần, còn lượng giá trị trong 1 đơn vị hàng hóa không đổi. **",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 403,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khi đồng thời tăng năng suất lao động và cường độ lao động lên 2 lần thì…",
    "dapAn": [
      "tổng số sản phẩm tăng lên 4 lần, tổng giá trị sản phẩm tăng 2 lần",
      "tổng số sản phẩm tăng 2 lần, tổng giá trị sản phẩm tăng lên 2 lần",
      "lượng giá trị trong một đơn vị hàng hoá không đổi, tổng giá trị sản phẩm tăng 2 lần",
      "tổng số sản phẩm tăng 2 lần, lượng giá trị trong một đơn vị hàng hoá giảm 2 lần"
    ],
    "dapAnDung": 0,
    "giaiThich": "NSLĐ tăng 2 lần làm sản lượng tăng 2 lần, kết hợp CĐLĐ tăng 2 lần làm sản lượng tăng thêm 2 lần nữa, nên tổng sản phẩm tăng `2 × 2 = 4` lần; tổng giá trị sản phẩm chỉ phụ thuộc CĐLĐ nên tăng 2 lần; lượng giá trị 1 đơn vị hàng hóa giảm 2 lần.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 404,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn phương án đúng nhất: Hàng hoá có hai thuộc tính giá trị và giá trị sử dụng, bởi vì…",
    "dapAn": [
      "Lao động sản xuất hàng hoá có tính hai mặt: lao động cụ thể và lao động trừu tượng",
      "Lao động sản xuất hàng hoá có mục đích để trao đổi, mua bán",
      "Lao động sản xuất hàng hoá có hai loại lao động phức tạp và lao động giản đơn",
      "Lao động sản xuất hàng hoá có tính chất tư nhân và xã hội"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.b): \"sở dĩ hàng hóa có hai thuộc tính là do lao động của người sản xuất hàng hóa có tính hai mặt: mặt cụ thể và mặt trừu tượng của lao động.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 406,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Giá trị sử dụng của hàng hóa được quy định bởi thuộc tính…",
    "dapAn": [
      "Tự nhiên của hàng hóa",
      "Xã hội của hàng hóa",
      "Lịch sử của hàng hóa",
      "Giá cả của hàng hóa"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giá trị sử dụng do các thuộc tính tự nhiên (lý, hóa, sinh học) của vật phẩm quy định, còn giá trị mới là thuộc tính xã hội của hàng hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 408,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quan hệ tỷ lệ về lượng trong trao đổi giữa các hàng hóa với nhau bị quy định bởi…",
    "dapAn": [
      "Tính hữu ích của hàng hóa",
      "Giá trị của hàng hóa",
      "Quan hệ giữa người mua và người bán",
      "Thị trường"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.a): \"giá trị là nội dung, là cơ sở của trao đổi\" quyết định tỷ lệ trao đổi giữa các hàng hóa có giá trị sử dụng khác nhau.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 409,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Lao động cụ thể phản ánh tính chất nào của người sản xuất hàng hoá?",
    "dapAn": [
      "Vĩnh viễn",
      "Xã hội",
      "Lịch sử",
      "Tư nhân"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục I.2.b): \"Lao động cụ thể phản ánh tính chất tư nhân của lao động sản xuất hàng hóa...\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 410,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Lao động trừu tượng phản ánh tính chất nào của người sản xuất hàng hoá?",
    "dapAn": [
      "Vĩnh viễn",
      "Xã hội",
      "Lịch sử",
      "Tư nhân"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục I.2.b): \"Lao động trừu tượng phản ánh tính chất xã hội của lao động sản xuất hàng hóa...\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 411,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Giá trị sử dụng là thuộc tính tự nhiên của hàng hóa, còn giá trị là thuộc tính... ?",
    "dapAn": [
      "Tự nhiên của hàng hóa",
      "Xã hội của hàng hóa",
      "Cá biệt của hàng hóa",
      "Tư nhân của hàng hóa"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), giá trị biểu hiện mối quan hệ kinh tế - xã hội giữa những người sản xuất, trao đổi hàng hóa nên giá trị là thuộc tính xã hội của hàng hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 412,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn phương án đúng nhất: Mối quan hệ giữa hai thuộc tính của hàng hóa là…",
    "dapAn": [
      "Chỉ thống nhất với nhau",
      "Chỉ mâu thuẫn với nhau",
      "Vừa thống nhất, vừa mâu thuẫn với nhau",
      "Cả A, B, C đều sai"
    ],
    "dapAnDung": 2,
    "giaiThich": "Hai thuộc tính giá trị sử dụng và giá trị vừa thống nhất (cùng tồn tại trong một hàng hóa, giá trị sử dụng là vật mang giá trị) vừa mâu thuẫn (người bán quan tâm giá trị, người mua quan tâm giá trị sử dụng; thực hiện giá trị diễn ra trước ở khâu trao đổi, thực hiện giá trị sử dụng diễn ra sau ở khâu tiêu dùng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 413,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn phương án đúng nhất: Trong điều kiện nền kinh tế thị trường hiện nay, một số hàng hoá đặc biệt gồm có…",
    "dapAn": [
      "quyền sử dụng đất đai, thương hiệu và hàng hoá tư liệu sản xuất",
      "thương hiệu, hàng hoá tư liệu tiêu dùng, chứng khoán và một số giấy tờ có giá khác",
      "quyền sử dụng đất đai, thương hiệu, chứng khoán và một số giấy tờ có giá khác",
      "quyền sử dụng đất đai, thương hiệu, chứng khoán và một số giấy tờ có giá khác, hàng hoá nông phẩm"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.4.b - Quan hệ trao đổi trong trường hợp một số yếu tố khác hàng hóa thông thường ở điều kiện ngày nay), có 3 nhóm điển hình được phân tích: quyền sử dụng đất, thương hiệu (danh tiếng) và chứng khoán, chứng quyền, một số giấy tờ có giá. (Tư liệu sản xuất, tư liệu tiêu dùng và nông phẩm là hàng hóa thông thường).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 414,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhân tố ảnh hưởng đến lượng giá trị hàng hóa là…",
    "dapAn": [
      "Chỉ năng suất lao động",
      "Chỉ cường độ lao động",
      "Chỉ mức độ phức tạp của lao động",
      "Năng suất lao động và mức độ phức tạp của lao động"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.c - Các nhân tố ảnh hưởng đến lượng giá trị của hàng hóa): có hai nhân tố chủ yếu là (1) năng suất lao động và (2) tính chất phức tạp của lao động (lao động giản đơn và lao động phức tạp). Cường độ lao động không làm thay đổi lượng giá trị của 1 đơn vị hàng hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 415,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong các nhân tố sau, nhân tố nào ảnh hưởng đến lượng giá trị hàng hóa?",
    "dapAn": [
      "Năng suất lao động",
      "Cường độ lao động",
      "Mức độ khẩn trương của lao động",
      "Cả A, B, C đều sai"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), năng suất lao động tỷ lệ nghịch với lượng giá trị trong một đơn vị hàng hóa; còn cường độ lao động (hay mức độ khẩn trương của lao động) không làm thay đổi lượng giá trị của một đơn vị hàng hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 424,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tiêu thức phân chia thị trường tư liệu sản xuất và thị trường tư liệu tiêu dùng dựa vào căn cứ nào?",
    "dapAn": [
      "Đối tượng hàng hoá đưa ra trao đổi, mua bán",
      "Vai trò của các yếu tố được trao đổi, mua bán",
      "Đầu vào, đầu ra của quá trình sản xuất",
      "Tính chất và cơ chế vận hành của thị trường"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.1.a - Phân loại thị trường): \"Căn cứ vào vai trò của các yếu tố được trao đổi, mua bán, có thị trường tư liệu tiêu dùng và thị trường tư liệu sản xuất.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 425,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tiêu thức phân chia thị trường trong nước và thị trường thế giới căn cứ vào",
    "dapAn": [
      "Đối tượng hàng hoá đưa ra trao đổi, mua bán.",
      "Phạm vi các quan hệ.",
      "Đầu vào, đầu ra của quá trình sản xuất.",
      "Tính chất và cơ chế vân hành của thị trường."
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.1.a): \"Căn cứ vào phạm vi các quan hệ, có thị trường trong nước và thị trường thế giới.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 426,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Dựa vào căn cứ nào để phân chia thị trường hàng hoá và thị trường dịch vụ ?",
    "dapAn": [
      "Đối tượng hàng hoá đưa ra trao đổi, mua bán",
      "Căn cứ vào tính chuyên biệt của thị trường",
      "Đầu vào, đầu ra của quá trình sản xuất",
      "Tính chất và cơ chế vận hành của thị trường"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.1.a): \"Căn cứ vào đối tượng trao đổi, mua bán cụ thể, có các loại thị trường như: thị trường hàng hóa, thị trường dịch vụ.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 427,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tiêu thức phân chia thành thị trường tự do và thị trường có điều tiết căn cứ vào",
    "dapAn": [
      "Đối tượng hàng hoá đưa ra trao đổi, mua bán.",
      "Tính chuyên biệt của thị trường.",
      "Đầu vào, đầu ra của quá trình sản xuất.",
      "Tính chất và cơ chế vận hành của thị trường."
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.1.a): \"Căn cứ vào tính chất và cơ chế vận hành, có thể chia thành: thị trường tự do, thị trường có điều tiết, thị trường cạnh tranh hoàn hảo và thị trường cạnh tranh không hoàn hảo (độc quyền).\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 428,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Cơ chế thị trường là",
    "dapAn": [
      "Sự kết hợp các yếu tố khách quan và chủ quan.",
      "Sự kết hợp giữa sự tự do của cá nhân và điều tiết của nhà nước.",
      "Hệ thống các quan hệ mang tính tự điều chỉnh tuân theo yêu cầu của các quy luật kinh tế.",
      "Hệ thống các quan hệ mang tính tự phát tuân theo yêu cầu của các quy luật kinh tế."
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.1.b): \"Cơ chế thị trường là hệ thống các quan hệ mang tính tự điều chỉnh tuân theo yêu cầu của các quy luật kinh tế.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 429,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Cơ chế thị trường là một kiểu cơ chế vận hành",
    "dapAn": [
      "Mang tính chủ quan.",
      "Mang tính khách quan.",
      "Do tác động chính sách pháp luật của nhà nước.",
      "Tăng hiệu quả nền kinh tế."
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.1.b): \"Đây là một kiểu cơ chế vận hành nền kinh tế mang tính khách quan, do bản thân nền sản xuất hàng hóa hình thành.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 430,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Yếu tố nào làm ảnh hưởng đến giá cả hàng hoá?",
    "dapAn": [
      "Giá trị của hàng hoá, quy luật cung - cầu, quy luật cạnh tranh và giá trị của tiền tệ.",
      "Giá trị sử dụng của hàng hoá, quy luât cung - cầu, quy luật canh tranh và giá trị của tiền tệ",
      "Giá trị trao đổi của hàng hoá, quy luật cung - cầu, quy luật cạnh tranh và giá trị của tiền tệ",
      "Số lượng hàng hoá trên thị trường, quy luật cung – cầu, quy luật cạnh tranh và giá trị của tiền tệ."
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục I.3.b và II.2.b): giá cả hàng hóa lấy giá trị hàng hóa làm cơ sở và chịu tác động của giá trị tiền tệ, quan hệ cung - cầu và cạnh tranh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 432,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Một trong những tác động tiêu cực của quy luật giá trị là gì?",
    "dapAn": [
      "Phân hoá giàu, nghèo giữa những người sản xuất hàng hoá",
      "Làm cho giá trị hàng hoá giảm xuống",
      "Làm cho chi phí sản xuất hàng hoá tăng lên",
      "Làm cho hàng hoá phân phối không đều giữa các vùng"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), tác động thứ ba của quy luật giá trị là phân hóa những người sản xuất thành người giàu, người nghèo một cách tự nhiên, làm nảy sinh các tiêu cực kinh tế - xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 434,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quy luật lưu thông tiền tệ xác định",
    "dapAn": [
      "Lượng tiền tệ cần thiết cho lưu thông trong một thời gian nhất định.",
      "Lượng tiền làm chức năng mua bán.",
      "Lượng tiền làm chức năng cất trữ.",
      "Lượng tiền làm chức năng phương tiện lưu thông."
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích Giáo trình 2021 (mục II.2.b): \"số lượng tiền cần thiết cho lưu thông hàng hóa ở mỗi thời kỳ nhất định được xác định bằng công thức tổng quát...\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 436,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân dẫn đến cạnh tranh trong sản xuất và lưu thông hàng hoá xuất phát từ đâu?",
    "dapAn": [
      "Sự tồn tại nhiều chủ sở hữu",
      "Sự gia tăng sản xuất hàng hoá",
      "Nguồn lao động dồi dào trong xã hội",
      "Sự thay đổi cung, cầu"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trong sản xuất hàng hóa và kinh tế thị trường, sự tồn tại của nhiều chủ sở hữu độc lập, tách biệt về lợi ích kinh tế là nguyên nhân khách quan tất yếu dẫn đến sự ganh đua (cạnh tranh) để giành điều kiện sản xuất, tiêu thụ và lợi ích tối đa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 437,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Để phân biệt cạnh tranh lành mạnh và cạnh tranh không lành mạnh cần dựa vào những tiêu chí nào?",
    "dapAn": [
      "Tính truyền thống, tính nhân văn.",
      "Tính đạo đức, tính pháp luật.",
      "Tính hiện đại, tính pháp luật.",
      "Tính đạo đức, tính nhân văn."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), cạnh tranh không lành mạnh là việc dùng các thủ đoạn xấu, vi phạm pháp luật và làm xói mòn giá trị đạo đức kinh doanh, đạo đức xã hội; do đó phân biệt dựa trên tính đạo đức và tính pháp luật.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 438,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Một trong những mặt hạn chế của cạnh tranh là gì?",
    "dapAn": [
      "Làm cho cung lớn hơn cầu",
      "Gây tổn hại đến môi trường kinh doanh",
      "Tiền giấy khan hiếm trên thị trường",
      "Gây ra hiện tượng lạm phát"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.2.b - Những tác động tiêu cực của cạnh tranh): \"Một là, cạnh tranh không lành mạnh gây tổn hại đến môi trường kinh doanh.\" **",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 439,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Mạng di động A khuyến mãi giảm 50% giá trị thẻ nạp, một tuần sau mạng di động B và C cũng đưa ra chương trình khuyến mãi tương tự. Hiện tượng này phản ánh quy luật nào của thị trường?",
    "dapAn": [
      "Quy luật cung – cầu",
      "Quy luật cạnh tranh",
      "Quy luật lưu thông tiền tệ",
      "Quy luật giá trị"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), việc các doanh nghiệp trong cùng ngành ganh đua nhau bằng các biện pháp thu hút khách hàng nhằm giành ưu thế tiêu thụ và lợi nhuận là biểu hiện trực tiếp của quy luật cạnh tranh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 443,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Giá trị sử dụng là gì?",
    "dapAn": [
      "Là công dụng của vật có thể thoả mãn nhu cầu nào đó của con người",
      "Là tính hữu ích của vật",
      "Là thuộc tính tự nhiên của vật",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), giá trị sử dụng là công dụng của vật có thể thỏa mãn nhu cầu nào đó của con người (A), biểu hiện tính hữu ích (B) và do thuộc tính tự nhiên của vật quy định (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 448,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn phương án đúng trong các phương án sau đây:",
    "dapAn": [
      "Lao động cụ thể được thực hiện trước lao động trừu tượng",
      "Lao động cụ thể tạo ra tính hữu ích của sản phẩm",
      "Lao động trừu tượng chỉ có ở người có trình độ cao, còn người có trình độ thấp chỉ có lao động cụ thể.",
      "Cả a, b, c đều đúng"
    ],
    "dapAnDung": 1,
    "giaiThich": "Lao động cụ thể tạo ra giá trị sử dụng (tính hữu ích) của sản phẩm. A sai vì lao động cụ thể và lao động trừu tượng là hai mặt đồng thời của cùng một hoạt động lao động; C sai vì mọi lao động sản xuất hàng hóa đều có cả hai mặt.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 449,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Thế nào là năng suất lao động (NSLĐ)? Chọn ý đúng:",
    "dapAn": [
      "Là hiệu quả, khả năng của lao động cụ thể",
      "NSLĐ được tính bằng số sản phẩm làm ra trong một đơn vị thời gian",
      "NSLĐ được tính bằng thời gian hao phí để sản xuất ra một đơn vị sản phẩm",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), NSLĐ là năng lực sản xuất (hiệu quả) của lao động cụ thể (A), được đo bằng số lượng sản phẩm trong 1 đơn vị thời gian (B) hoặc lượng thời gian hao phí để sản xuất ra 1 đơn vị sản phẩm (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 450,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Các nhân tố nào ảnh hưởng đến NSLĐ?",
    "dapAn": [
      "Trình độ chuyên môn của người lao động",
      "Trình độ kỹ thuật và công nghệ sản xuất",
      "Các điều kiện tự nhiên",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), các nhân tố ảnh hưởng đến NSLĐ gồm: trình độ khéo léo/chuyên môn của người lao động (A), mức độ phát triển và ứng dụng khoa học - công nghệ (B), sự kết hợp xã hội, quy mô/hiệu suất TLSX và các điều kiện tự nhiên (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 451,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhân tố nào là cơ bản thúc đẩy CNTB ra đời nhanh chóng",
    "dapAn": [
      "Sự tác động của quy luật giá trị",
      "Sự phát triển mạnh mẽ của phương tiện giao thông vận tải nhờ đó mở rộng giao lưu buôn bán quốc tế",
      "Những phát kiến lớn về địa lý",
      "Tích luỹ nguyên thuỷ"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tích lũy nguyên thủy của tư bản (tước đoạt tư liệu sản xuất của nông dân và bóc lột thuộc địa) đã tạo ra nhanh chóng hai điều kiện cho CNTB ra đời: đội ngũ lao động làm thuê tự do và khối lượng tiền tệ tập trung trong tay nhà tư bản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 452,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quan hệ giữa giá cả và giá trị. Chọn các ý đúng:",
    "dapAn": [
      "Giá trị là cơ sở của giá cả, là yếu tố quyết định giá cả",
      "Giá cả là hình thức biểu hiện bằng tiền của giá trị",
      "Giá cả thị trường còn chịu ảnh hưởng của cung - cầu, giá trị của tiền",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích Giáo trình 2021 (mục I.3.b): giá trị là cơ sở, yếu tố quyết định giá cả (A); giá cả là hình thức biểu hiện bằng tiền của giá trị (B); và giá cả thị trường còn chịu tác động của cung - cầu, giá trị tiền tệ (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 453,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn ý đúng về quan hệ cung - cầu đối với giá trị, giá cả:",
    "dapAn": [
      "Quyết định giá trị và giá cả hàng hoá",
      "Chỉ quyết định đến giá cả và có ảnh hưởng đến giá trị",
      "Không có ảnh hưởng đến giá trị và giá cả",
      "Có ảnh hưởng tới giá cả thị trường"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b và II.2.b), quan hệ cung - cầu không quyết định hay làm thay đổi giá trị hàng hóa (do lao động xã hội cần thiết quyết định), mà chỉ ảnh hưởng làm giá cả thị trường lên xuống xoay quanh giá trị.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 454,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khi tăng vốn đầu tư cho sản xuất sẽ có tác động đến sản lượng, việc làm và giá cả. Chọn các ý đúng dưới đây:",
    "dapAn": [
      "Sản lượng tăng",
      "Thất nghiệp giảm",
      "Giá cả không thay đổi",
      "Cả a, b"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tăng vốn đầu tư mở rộng sản xuất giúp tạo thêm việc làm (thất nghiệp giảm - B) và tăng quy mô cung ứng hàng hóa (sản lượng tăng - A); giá cả có thể biến động tùy cung - cầu nên C không chắc chắn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 455,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhân tố nào có ảnh hưởng đến số lượng giá trị của đơn vị hàng hoá? Chọn ý đúng nhất trong các ý sau:",
    "dapAn": [
      "Năng suất lao động",
      "Cường độ lao động",
      "Các điều kiện tự nhiên",
      "Cả a và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Năng suất lao động (A) quyết định trực tiếp lượng giá trị 1 đơn vị hàng hóa; các điều kiện tự nhiên (C) là một trong 5 nhân tố ảnh hưởng đến năng suất lao động (Giáo trình 2021, mục I.2.c) nên gián tiếp ảnh hưởng đến lượng giá trị. Cường độ lao động (B) không ảnh hưởng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 456,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Các công thức tính giá cả dưới đây, công thức nào đúng?",
    "dapAn": [
      "Giá cả hàng hoá = c + v + m",
      "Giá cả thị trường = c + v + p",
      "Giá cả sản xuất = c + v + p̄",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Về nguyên lý, giá trị (và giá cả khi cung = cầu) của hàng hóa gồm `c + v + m` (A); trong thực tế kinh doanh, giá cả thị trường xoay quanh chi phí sản xuất cộng lợi nhuận `c + v + p` (B) và trong CNTB tự do cạnh tranh là giá cả sản xuất `c + v + p̄` (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 457,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Những tiến trình có tính quy luật để chuyển kinh tế hàng hoá giản đơn lên kinh tế TBCN là gì?",
    "dapAn": [
      "Cách mạng trong nông nghiệp và trong lực lượng lao động",
      "Chuyển từ tư hữu nhỏ sang tư hữu lớn TBCN",
      "Nhà nước đóng vai trò \"bà đỡ\"",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Quá trình chuyển biến từ sản xuất hàng hóa giản đơn lên CNTB đòi hỏi cuộc cách mạng trong nông nghiệp và lực lượng lao động (A), sự chuyển hóa từ tư hữu nhỏ sang tư hữu lớn TBCN (B) với sự can thiệp thúc đẩy (\"bà đỡ\") của nhà nước tư sản trong tích lũy nguyên thủy (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 458,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Ý kiến nào đúng về hậu quả của lạm phát:",
    "dapAn": [
      "Phân phối lại các nguồn thu nhập giữa các tầng lớp dân cư.",
      "Người giữ tiền, người cho vay bị thiệt, người giữ hàng hoá người đi vay có lợi.",
      "Tiền lương thực tế giảm.",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Lạm phát làm đồng tiền mất giá, gây ra phân phối lại thu nhập giữa các tầng lớp (A); người giữ tiền, cho vay bị thiệt trong khi người giữ hàng hóa, đi vay có lợi (B); và làm sức mua của tiền lương danh nghĩa giảm, tức tiền lương thực tế giảm (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 461,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhân tố nào trong các nhân tố dưới đây không ảnh hưởng đến NSLĐ?",
    "dapAn": [
      "Trang thiết bị kỹ thuật và công nghệ",
      "Trình độ tay nghề của người lao động",
      "Các điều kiện tự nhiên",
      "Cường độ lao động"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.c), 5 nhân tố ảnh hưởng đến NSLĐ gồm trình độ tay nghề, khoa học - công nghệ, sự kết hợp xã hội, quy mô/hiệu suất TLSX và điều kiện tự nhiên. Cường độ lao động là một phạm trù độc lập với NSLĐ, không phải nhân tố cấu thành NSLĐ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 463,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đâu là đặc trưng chủ yếu của kinh tế thị trường?",
    "dapAn": [
      "Các chủ thể kinh tế có tính độc lập, tự chủ cao, giá cả do thị trường quyết định",
      "Nền kinh tế vận động theo các quy luật của kinh tế thị trường",
      "Có sự điều tiết của nhà nước.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.a), nền kinh tế thị trường hiện đại có các đặc trưng: chủ thể kinh tế đa dạng, độc lập và giá cả hình thành theo nguyên tắc thị trường (A); vận động theo các quy luật kinh tế thị trường (B); và có sự quản lý, điều tiết của nhà nước để khắc phục khuyết tật thị trường (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 464,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Những nhân tố khách quan nào ảnh hưởng tới giá cả thị trường?",
    "dapAn": [
      "Giá trị thị trường của hàng hoá",
      "Cung cầu hàng hoá và sức mua của tiền",
      "Cạnh tranh trên thị trường",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b và II.2.b), giá cả thị trường chịu sự tác động của giá trị hàng hóa (A), quan hệ cung - cầu và sức mua (giá trị) của tiền tệ (B), cùng với sự cạnh tranh trên thị trường (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 465,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Sự vận động của tiền tệ chịu sự tác động của các quy luật kinh tế nào?",
    "dapAn": [
      "Quy luật giá trị",
      "Quy luật lưu thông tiền tệ",
      "Quy luật cung - cầu về tiền tệ",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong nền kinh tế hàng hóa/thị trường, sự vận động của tiền tệ chịu tác động của quy luật giá trị (xác định giá trị hàng hóa và vàng), quy luật lưu thông tiền tệ (xác định lượng tiền cần thiết) và quy luật cung - cầu về tiền tệ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 466,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Sự vận động của tiền tệ không chịu sự tác động trực tiếp của quy luật nào dưới đây:",
    "dapAn": [
      "Quy luật giá trị",
      "Quy luật cung - cầu về tiền tệ",
      "Quy luật cạnh tranh",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Tiền tệ lưu thông trực tiếp theo quy luật lưu thông tiền tệ, quy luật giá trị và quan hệ cung - cầu về tiền; quy luật cạnh tranh điều tiết quan hệ ganh đua giữa các chủ thể sản xuất, kinh doanh chứ không trực tiếp điều tiết sự vận động của tiền tệ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 467,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Giá trị của hàng hóa là:",
    "dapAn": [
      "Tính có ích của đồ vật",
      "Mức độ được ưa chuộng của sản phẩm",
      "Hao phí lao động xã hội kết tinh",
      "Tính quý hiếm của sản phẩm"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích Giáo trình 2021 (mục I.2.a): \"giá trị là lao động xã hội của người sản xuất hàng hóa kết tinh trong hàng hóa.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 469,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Lượng giá trị của 1 đơn vị hàng hoá gồm:",
    "dapAn": [
      "Hao phí lao động quá khứ và hao phí lao động mới kết tinh vào hàng hoá",
      "Chi phí sản xuất tư bản",
      "Hao phí lao động kết tinh tính từ khi tiến hành quá trình sản xuất sản phẩm",
      "Hao phí lao động quá khứ trước khi tiến hành quá trình sản xuất"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục I.2.c): \"Xét về mặt cấu thành, lượng giá trị của một đơn vị hàng hóa được sản xuất ra bao hàm: hao phí lao động quá khứ (chứa trong các yếu tố vật tư, nguyên nhiên liệu đã tiêu dùng...) + hao phí lao động mới kết tinh thêm.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 470,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Giá trị sử dụng của hàng hoá là",
    "dapAn": [
      "công dụng của sản phẩm, có thể thoả mãn nhu cầu nào đó của con người",
      "hình thức biểu hiện của giá trị hàng hoá",
      "thuộc tính tự nhiên của hàng hóa",
      "hao phí lao động xã hội kết tinh trong hàng hóa"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích nguyên văn định nghĩa trong Giáo trình 2021 (mục I.2.a): \"Giá trị sử dụng của hàng hóa là công dụng của sản phẩm, có thể thỏa mãn nhu cầu nào đó của con người.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 476,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đâu là một trong những khuyết tập của kinh tế thị trường:",
    "dapAn": [
      "Chứa đựng sự ổn định mang tính tự phát.",
      "Làm xói mòn quyền lực của Nhà nước.",
      "Điều tiết sản suất và lưu thông.",
      "Nền Kinh tế thị trường không tự khắc phục xu hướng cạn kiệt tài nguyên không thể tái tạo, suy thoái môi trường tự nhiên và xã hội."
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích nguyên văn khuyết tật thứ hai của kinh tế thị trường trong Giáo trình 2021 (mục II.2.a).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 477,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Một trong những tác động tích cực của quy luật giá trị là:",
    "dapAn": [
      "Lực lượng sản xuất phát triển, năng suất lao động tăng",
      "Người tiêu dùng ngày càng giàu có",
      "Người tiêu dùng có thể mua được nhiều hàng",
      "Người sản xuất có thể sản xuất nhiều loại hàng hóa"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), quy luật giá trị kích thích cải tiến kỹ thuật, làm lực lượng sản xuất phát triển và năng suất lao động xã hội tăng lên.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 479,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quy luật cung – cầu tác động:",
    "dapAn": [
      "Ảnh hưởng đến giá cả hàng hoá",
      "Làm thay đổi cơ cấu, quy mô thị trường",
      "Điều tiết quan hệ sản xuất và lưu thông hàng hoá",
      "Tất cả các đáp án trên"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích nguyên văn Giáo trình 2021 (mục II.2.b): \"Quy luật cung - cầu có tác dụng điều tiết quan hệ giữa sản xuất và lưu thông hàng hóa (C); làm thay đổi cơ cấu và quy mô thị trường (B), ảnh hưởng tới giá cả của hàng hóa (A).\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 481,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đảm bảo tính công bằng, thúc đẩy cạnh tranh bình đẳng, khắc phục những khuyết tật của thị trường, là vai trò của:",
    "dapAn": [
      "Các chủ thể trung gian",
      "Người tiêu dùng",
      "Nhà nước",
      "Người sản xuất"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.a và III.4), Nhà nước thực hiện quản lý nhà nước về kinh tế, tạo lập môi trường cạnh tranh lành mạnh, đảm bảo bình đẳng xã hội và khắc phục các khuyết tật của thị trường.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 482,
    "chuong": 2,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quan hệ cung cầu có ảnh hưởng đến:",
    "dapAn": [
      "Giá trị hàng hoá",
      "Giá cả hàng hoá",
      "Giá trị thặng dư",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), cung - cầu tác động trực tiếp làm giá cả thị trường lên xuống xoay quanh giá trị, chứ không làm thay đổi giá trị hàng hóa hay giá trị thặng dư.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 483,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quan hệ cung cầu có ảnh hưởng đến:",
    "dapAn": [
      "Tỷ suất lợi nhuận",
      "Tỷ suất giá trị thặng dư",
      "Khối lượng giá trị thặng dư",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Tỷ suất lợi nhuận (`p'`) phụ thuộc trực tiếp vào lợi nhuận thực tế thu được khi bán hàng hóa trên thị trường; khi cung - cầu biến động làm giá cả thay đổi thì lợi nhuận và tỷ suất lợi nhuận cũng thay đổi theo. Còn tỷ suất giá trị thặng dư (`m'`) và khối lượng giá trị thặng dư (`M`) được tạo ra và quyết định trong quá trình sản xuất, không do cung - cầu quyết định.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 484,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ai là người đầu tiên chia tư bản sản xuất thành tư bản bất biến (c) và tư bản khả biến (v)?",
    "dapAn": [
      "Smith",
      "D.Ricardo",
      "Mác",
      "F.Quesnay"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, C. Mác là người đầu tiên phân chia tư bản sản xuất thành tư bản bất biến (`c`) và tư bản khả biến (`v`) để vạch rõ nguồn gốc thực sự của giá trị thặng dư là do hao phí lao động sống tạo ra. A. Smith và D. Ricardo chỉ phân chia tư bản cố định và tư bản lưu động; F. Quesnay thuộc trường phái Trọng nông.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 486,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mục đích trực tiếp của nền sản xuất TBCN là:",
    "dapAn": [
      "Sản xuất ra ngày càng nhiều của cải vật chất",
      "Mở rộng phạm vi thống trị của QHSX TBCN",
      "Tạo ra ngày càng nhiều giá trị thặng dư",
      "Làm cho lao động ngày càng lệ thuộc vào tư bản"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 nêu rõ mục đích của nhà tư bản không dừng lại ở việc có giá trị thặng dư mà phải thu được ngày càng nhiều giá trị thặng dư. Các phương án A, B, D chỉ là kết quả hoặc phương tiện, không phải mục đích trực tiếp.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 487,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ai là người đầu tiên phát hiện phạm trù cấu tạo hữu cơ của tư bản.",
    "dapAn": [
      "Smith",
      "D.Ricardo",
      "Mác",
      "Ph.Ăngghen"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục Tích lũy tư bản), C. Mác là người đưa ra và phân tích phạm trù cấu tạo hữu cơ của tư bản (`c/v`) – cấu tạo giá trị do cấu tạo kỹ thuật quyết định và phản ánh sự biến đổi của cấu tạo kỹ thuật.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 488,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Điều kiện ra đời của CNTB là:",
    "dapAn": [
      "Tập trung khối lượng tiền tệ đủ lớn vào một số người để lập ra các xí nghiệp",
      "Xuất hiện một lớp người lao động tự do nhưng không có TLSX và các của cải khác buộc phải đi làm thuê",
      "Phải thực hiện tích luỹ tư bản",
      "Cả a, b"
    ],
    "dapAnDung": 3,
    "giaiThich": "Sự ra đời của CNTB đòi hỏi hai điều kiện lịch sử: (1) tập trung khối lượng tiền tệ và tư liệu sản xuất đủ lớn vào tay một số người; (2) xuất hiện lớp người lao động tự do về thân thể nhưng mất hết tư liệu sản xuất, buộc phải bán sức lao động. Tích lũy tư bản (C) diễn ra sau khi CNTB đã hình thành.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 489,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sức lao động trở thành hàng hoá một cách phổ biến từ khi nào?",
    "dapAn": [
      "Từ khi có sản xuất hàng hoá",
      "Từ xã hội chiếm hữu nô lệ",
      "Từ khi có kinh tế thị trường",
      "Từ khi có CNTB"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong các xã hội trước (chiếm hữu nô lệ, phong kiến, sản xuất hàng hóa giản đơn), sức lao động chưa trở thành hàng hóa phổ biến vì người lao động hoặc không tự do thân thể, hoặc còn gắn với tư liệu sản xuất. Chỉ đến CNTB, hai điều kiện để sức lao động thành hàng hóa mới xuất hiện phổ biến.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 490,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tích luỹ nguyên thuỷ là gì?",
    "dapAn": [
      "Tích luỹ có trước sự ra đời của CNTB",
      "Nhằm tạo ra hai điều kiện cho CNTB ra đời nhanh hơn",
      "Tích luỹ nguyên thuỷ được thực hiện bằng bạo lực",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tích lũy nguyên thủy của tư bản là quá trình lịch sử có trước sự ra đời của CNTB, được thực hiện chủ yếu bằng bạo lực nhằm tách người sản xuất nhỏ khỏi tư liệu sản xuất và tập trung tiền tệ vào tay giai cấp tư sản, tạo hai điều kiện cho CNTB ra đời nhanh hơn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 491,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tích luỹ nguyên thuỷ được thực hiện bằng các biện pháp gì?",
    "dapAn": [
      "Tước đoạt người sản xuất nhỏ, nhất là nông dân",
      "Chinh phục, bóc lột thuộc địa",
      "Trao đổi không ngang giá, bất bình đẳng",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong lịch sử, tích lũy nguyên thủy được thực hiện bằng nhiều biện pháp bạo lực và cưỡng bức: tước đoạt ruộng đất của nông dân và người sản xuất nhỏ, chinh phục và bóc lột thuộc địa, buôn bán nô lệ và trao đổi không ngang giá.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 492,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tích luỹ nguyên thuỷ và tích luỹ tư bản khác nhau như thế nào?",
    "dapAn": [
      "Tích luỹ nguyên thuỷ có trước, tích luỹ tư bản có sau",
      "Tích luỹ nguyên thuỷ tạo điều kiện cho CNTB ra đời, tích luỹ tư bản mở rộng phạm vi thống trị và bóc lột lao động làm thuê",
      "Tích luỹ nguyên thuỷ thực hiện bằng bạo lực, tích luỹ tư bản thực hiện bằng biện pháp kinh tế là chủ yếu",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tích lũy nguyên thủy có trước CNTB, tạo tiền đề cho CNTB ra đời và thực hiện bằng bạo lực; còn tích lũy tư bản diễn ra trên cơ sở phương thức sản xuất TBCN đã xác lập, thực hiện chủ yếu bằng biện pháp kinh tế (tư bản hóa giá trị thặng dư) để mở rộng thống trị và bóc lột.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 493,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng về hàng hoá sức lao động",
    "dapAn": [
      "Nó tồn tại trong con người",
      "Có thể mua bán nhiều lần",
      "Giá trị sử dụng của nó có khả năng tạo ra giá trị mới",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, sức lao động tồn tại trong cơ thể con người đang sống (A), được mua bán có thời hạn nên có thể bán nhiều lần (B), và giá trị sử dụng đặc biệt của nó là khi tiêu dùng sẽ tạo ra lượng giá trị mới lớn hơn giá trị bản thân nó (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 494,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng trong các nhận định dưới đây:",
    "dapAn": [
      "Người bán và người mua sức lao động đều bình đẳng về mặt pháp lý",
      "Sức lao động được mua và bán theo quy luật giá trị",
      "Thị trường sức lao động được hình thành và phát triển từ phương thức sản xuất TBCN",
      "Cả a, b và c."
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, người bán và người mua sức lao động bình đẳng về pháp lý thông qua hợp đồng lao động (A), tuân theo nguyên tắc trao đổi ngang giá của quy luật giá trị (B), và thị trường sức lao động hình thành, phát triển gắn liền với phương thức sản xuất TBCN (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 495,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng trong các nhận định sau:",
    "dapAn": [
      "Tiền tệ là sản vật cuối cùng của lưu thông hàng hoá và là hình thức biểu hiện đầu tiên của tư bản",
      "Tư bản được biểu hiện ở tiền, nhưng bản thân tiền không phải là tư bản",
      "Mọi tư bản mới đều nhất thiết phải mang hình thái tiền tệ",
      "Cả a, b, c đều đúng"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tiền tệ là sản vật cuối cùng của lưu thông hàng hóa giản đơn và là hình thái xuất hiện đầu tiên của tư bản (`T-H-T'`). Bản thân tiền không phải tư bản mà chỉ biến thành tư bản khi dùng để mang lại giá trị thặng dư; mọi tư bản mới ứng ra ban đầu đều mang hình thái tiền tệ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 496,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các cách diễn tả giá trị hàng hoá dưới đây, cách nào đúng?",
    "dapAn": [
      "Giá trị hàng hoá = c + v + m",
      "Giá trị hàng hoá = giá trị cũ + giá trị mới",
      "Giá trị hàng hoá= k + p",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 trình bày giá trị hàng hóa `G = c + v + m` (A), trong đó `c` là giá trị cũ và `v + m` là giá trị mới (B). Khi xuất hiện chi phí sản xuất `k = c + v` và lợi nhuận `p` (bằng `m` khi bán ngang giá), giá trị hàng hóa viết là `G = k + p` (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 497,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi tăng NSLĐ, cơ cấu giá trị một hàng hoá thay đổi. Trường hợp nào dưới đây không đúng?",
    "dapAn": [
      "C có thể giữ nguyên, có thể tăng, có thể giảm",
      "(v+ m) giảm",
      "(c+ v+ m) giảm",
      "(c + v + m) không đổi"
    ],
    "dapAnDung": 3,
    "giaiThich": "Khi năng suất lao động tăng, lượng lao động xã hội cần thiết để sản xuất một đơn vị hàng hóa giảm xuống, nên tổng giá trị một đơn vị hàng hóa `(c + v + m)` phải giảm (C đúng, D sai). Trong đó giá trị mới `(v + m)` trên 1 sản phẩm giảm (B đúng), còn `c` có thể tăng, giảm hoặc giữ nguyên tùy tính chất đổi mới kỹ thuật (A đúng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 498,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi nào tiền tệ biến thành tư bản?",
    "dapAn": [
      "Có lượng tiền tệ đủ lớn",
      "Dùng tiền đầu tư vào sản xuất kinh doanh",
      "Sức lao động trở thành hàng hoá",
      "Dùng tiền để buôn bán mua rẻ, bán đắt."
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 chỉ rõ lưu thông thông thường (kể cả mua rẻ bán đắt - D) không tạo ra giá trị thặng dư cho toàn xã hội. Tiền chỉ biến thành tư bản khi dùng để mua được hàng hóa đặc biệt là sức lao động nhằm tạo ra giá trị thặng dư.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 500,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong quá trình sản xuất giá trị thặng dư, giá trị TLSX đã tiêu dùng sẽ như thế nào? Trường hợp nào sai?",
    "dapAn": [
      "Được tái sản xuất",
      "Không được tái sản xuất",
      "Được bù đắp",
      "Được lao động cụ thể của người sản xuất hàng hoá bảo tồn và chuyển vào giá trị của sản phẩm mới"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giá trị tư liệu sản xuất (`c`) đã tiêu dùng được lao động cụ thể bảo tồn, chuyển vào giá trị sản phẩm mới (D đúng), sau khi bán hàng hóa sẽ được bù đắp lại (C đúng) để tiếp tục tái sản xuất (A đúng). Do đó nói \"Không được tái sản xuất\" (B) là sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 501,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền công thực tế thay đổi thế nào? Chọn các ý sai dưới đây:",
    "dapAn": [
      "Tỷ lệ thuận với tiền công danh nghĩa",
      "Tỷ lệ nghịch với giá trị tư liệu tiêu dùng và dịch vụ.",
      "Biến đổi cùng chiều với lạm phát",
      "Cả a và b"
    ],
    "dapAnDung": 2,
    "giaiThich": "Tiền công thực tế là lượng hàng hóa, dịch vụ mua được bằng tiền công danh nghĩa, nên tỷ lệ thuận với tiền công danh nghĩa (A đúng) và tỷ lệ nghịch với giá cả tư liệu tiêu dùng (B đúng). Lạm phát làm tăng giá hàng hóa, khiến sức mua giảm, nên tiền công thực tế biến đổi ngược chiều (không phải cùng chiều) với lạm phát.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 502,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Vì sao các nhà tư bản thực hiện tích luỹ tư bản?",
    "dapAn": [
      "Theo đuổi giá trị thặng dư",
      "Do quy luật giá trị thặng dư chi phối",
      "Do quy luật giá trị và quy luật cạnh tranh chi phối",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, nhà tư bản tích lũy tư bản trước hết vì động cơ theo đuổi giá trị thặng dư (quy luật giá trị thặng dư chi phối), đồng thời chịu sức ép của quy luật giá trị và quy luật cạnh tranh buộc phải mở rộng quy mô, đổi mới kỹ thuật để tồn tại.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 503,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hãy nhận dạng những dấu hiệu nào không thuộc phạm trù hao mòn vô hình:",
    "dapAn": [
      "Khấu hao nhanh",
      "Xuất hiện các máy móc mới có công suất lớn hơn, giá rẻ hơn",
      "Máy móc bị giảm giá ngay cả khi còn mới",
      "Cả b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 định nghĩa hao mòn vô hình là sự mất giá thuần túy của tư bản cố định (ngay cả khi máy móc còn mới - C) do năng suất sản xuất tư liệu lao động tăng làm xuất hiện máy móc mới công suất lớn hơn, giá rẻ hơn (B). \"Khấu hao nhanh\" (A) là biện pháp kế toán/kinh tế để thu hồi vốn nhanh nhằm đối phó với hao mòn vô hình, không phải dấu hiệu của hao mòn vô hình.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 504,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Bản chất của khủng hoảng kinh tế là:",
    "dapAn": [
      "Khủng hoảng sản xuất \"thừa\" so với nhu cầu xã hội",
      "Khủng hoảng sản xuất \"thừa\" so với sức mua có hạn của quần chúng",
      "Là khủng hoảng sản xuất \"thiếu hụt\" so với sức mua.",
      "Là nền kinh tế rối loạn"
    ],
    "dapAnDung": 1,
    "giaiThich": "Khủng hoảng kinh tế TBCN là khủng hoảng sản xuất \"thừa\" một cách tương đối: hàng hóa sản xuất ra vượt quá sức mua có khả năng thanh toán của quần chúng lao động, chứ không phải thừa so với nhu cầu thực tế của xã hội (A sai) hay thiếu hụt (C sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 505,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chu kỳ khủng hoảng kinh tế có mấy giai đoạn?",
    "dapAn": [
      "Hai giai đoạn",
      "Ba giai đoạn",
      "Bốn giai đoạn",
      "Năm giai đoạn"
    ],
    "dapAnDung": 2,
    "giaiThich": "Một chu kỳ kinh tế TBCN gồm 4 giai đoạn kế tiếp nhau: Khủng hoảng -> Tiêu điều -> Phục hồi -> Hưng thịnh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 506,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cuộc khủng hoảng kinh tế đầu tiên nổ ra vào năm nào?",
    "dapAn": [
      "1825",
      "1836",
      "1839",
      "1842"
    ],
    "dapAnDung": 0,
    "giaiThich": "Cuộc khủng hoảng kinh tế sản xuất thừa có tính chu kỳ đầu tiên trong lịch sử CNTB nổ ra vào năm 1825 tại nước Anh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 508,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật giá cả sản xuất là biểu hiện hoạt động của:",
    "dapAn": [
      "Quy luật giá trị",
      "Quy luật giá trị thặng dư",
      "Quy luật cạnh tranh",
      "Quy luật cung - cầu"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trong giai đoạn CNTB tự do cạnh tranh, giá trị hàng hóa chuyển hóa thành giá cả sản xuất (`GCSX = k + p̄`). Do đó, quy luật giá cả sản xuất chính là hình thức biểu hiện hoạt động của quy luật giá trị.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 509,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chi phí nào không thuộc phí lưu thông bổ xung:",
    "dapAn": [
      "Chi phí đóng gói",
      "Chi phí bảo quản",
      "Chi phí quảng cáo",
      "Chi phí vận chuyển"
    ],
    "dapAnDung": 2,
    "giaiThich": "Chi phí lưu thông gồm chi phí lưu thông bổ sung (tiếp tục quá trình sản xuất trong lưu thông như đóng gói, bảo quản, vận chuyển – làm tăng giá trị hàng hóa) và chi phí lưu thông thuần túy (mua bán, sổ sách, quảng cáo – không tạo ra giá trị mới). Do đó chi phí quảng cáo không thuộc phí lưu thông bổ sung.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 510,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tín dụng thương mại TBCN sử dụng phương tiện thanh toán là:",
    "dapAn": [
      "Cổ phiếu",
      "Trái phiếu",
      "Kỳ phiếu",
      "Công trái"
    ],
    "dapAnDung": 2,
    "giaiThich": "Tín dụng thương mại (tín dụng mua bán chịu hàng hóa giữa các nhà tư bản) sử dụng thương phiếu, mà hình thức phổ biến là kỳ phiếu (hối phiếu/lệnh phiếu). Cổ phiếu và trái phiếu thuộc thị trường vốn/chứng khoán; công trái do nhà nước phát hành.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 511,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản giả không tồn tại dưới các hình thức:",
    "dapAn": [
      "Cổ phiếu",
      "Trái phiếu",
      "Công trái",
      "Cả a và b"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, tư bản giả tồn tại chủ yếu dưới hình thức cổ phiếu, trái phiếu của các công ty cổ phần (đại diện cho tư bản đang hoạt động sinh lời). Công trái là chứng khoán nợ do nhà nước phát hành để bù đắp chi tiêu ngân sách, không phải tư bản giả của doanh nghiệp (phương án D \"Cả a và b\" sai vì A, B đều là tư bản giả).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 512,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn ý đúng về đặc điểm của tư bản giả:",
    "dapAn": [
      "Không có giá trị",
      "Có thể mua bán được",
      "Nó có thể mang lại thu nhập cho người sở hữu nó",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tư bản giả (cổ phiếu, trái phiếu) bản thân là chứng khoán có giá nên không có giá trị nội tại (A), nhưng có thể mua bán trên thị trường chứng khoán (B) và mang lại thu nhập (cổ tức, lãi trái phiếu) cho người sở hữu (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 513,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn ý đúng trong các ý dưới đây:",
    "dapAn": [
      "Người cho vay là người sở hữu tư bản",
      "Người cho vay là người sử dụng tư bản",
      "Người đi vay là người sở hữu tư bản",
      "Cả a, b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 nêu đặc điểm đầu tiên của tư bản cho vay là quyền sử dụng tách khỏi quyền sở hữu: người cho vay là chủ sở hữu tư bản nhưng không trực tiếp sử dụng, còn người đi vay chỉ có quyền sử dụng trong thời hạn nhất định. Do đó B và C đều sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 514,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đặc điểm hoạt động của thương nghiệp trước CNTB là:",
    "dapAn": [
      "Mua rẻ, bán đắt",
      "Lừa đảo",
      "Cân, đong, đo đếm không chính xác",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trước CNTB, thương nghiệp chưa phụ thuộc vào sản xuất TBCN và chưa dựa trên lợi nhuận bình quân, nên lợi nhuận thương nhân chủ yếu thu được bằng cách mua rẻ, bán đắt, lừa đảo, cân đong đo đếm gian lận.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 515,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nguồn tư bản tiền tệ mà ngân hàng huy động được bao gồm:",
    "dapAn": [
      "Tiền tự có của chủ ngân hàng",
      "Tiền nhàn rỗi của các tư bản sản xuất",
      "Tiền của các nhà tư bản thực lợi",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Vốn hoạt động của ngân hàng bao gồm vốn tự có của chủ ngân hàng (A), tiền nhàn rỗi tạm thời của các nhà tư bản sản xuất/thương nghiệp (B), và tiền của các nhà tư bản thực lợi cũng như tiền tiết kiệm trong dân cư (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 516,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Loại chứng khoán nào công ty cổ phần phát hành?",
    "dapAn": [
      "Cổ phiếu",
      "Công trái",
      "Kỳ phiếu",
      "Tín phiếu"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, công ty cổ phần huy động vốn bằng cách phát hành cổ phiếu (và trái phiếu doanh nghiệp). Trong các phương án trên, công trái, kỳ phiếu, tín phiếu không phải loại chứng khoán đặc trưng hình thành vốn cổ phần của công ty cổ phần.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 517,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý kiến nào không đúng về đặc điểm của tư bản giả?",
    "dapAn": [
      "Có thể mua bán được",
      "Có thể mang lại thu nhập cho người sở hữu nó",
      "Giá cả của nó do giá trị quyết định",
      "Cả a và b"
    ],
    "dapAnDung": 2,
    "giaiThich": "Tư bản giả không có giá trị nội tại nên giá cả (thị giá) của nó không do giá trị quyết định, mà phụ thuộc vào thu nhập kỳ vọng (cổ tức/lãi suất chứng khoán) và tỷ suất lợi tức tiền gửi ngân hàng (cùng quan hệ cung – cầu trên thị trường chứng khoán). Các ý A, B đều đúng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 518,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cổ phiếu và trái phiếu đều là hình thức đầu tư. Chọn ý kiến đúng dưới đây:",
    "dapAn": [
      "Đều là đầu tư trực tiếp, dài hạn",
      "Đều là đầu tư gián tiếp, ngắn hạn",
      "Cổ phiếu là đầu tư trực tiếp còn trái phiếu là đầu tư gián tiếp",
      "Cả a, b và c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Mua cổ phiếu là góp vốn trực tiếp trở thành cổ đông đồng sở hữu công ty; mua trái phiếu là cho vay vốn gián tiếp để hưởng lãi cố định và không có quyền sở hữu công ty.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 519,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cổ phiếu và trái phiếu là hình thức đầu tư. Chọn các ý đúng dưới đây:",
    "dapAn": [
      "Mua cổ phiếu và trái phiếu đều có thời hạn, hết thời hạn người sở hữu chúng được thanh toán",
      "Lãi cổ phiếu và trái phiếu đều phụ thuộc kết quả kinh doanh của công ty",
      "Cổ phiếu và trái phiếu đều có thể đem bán",
      "Cả a, b và c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Cả cổ phiếu và trái phiếu đều là chứng khoán có giá, có thể mua đi bán lại trên thị trường chứng khoán (C đúng). A sai vì cổ phiếu không có thời hạn hoàn trả vốn gốc; B sai vì lãi trái phiếu cố định, không phụ thuộc trực tiếp vào kết quả kinh doanh như cổ tức.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 520,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các ý nào dưới đây không đúng?",
    "dapAn": [
      "Cổ phiếu và trái phiếu là hàng hoá của thị trường chứng khoán",
      "Lãi cổ phiếu phụ thuộc kết quả kinh doanh của công ty còn lãi của trái phiếu là đại lượng cố định",
      "Người mua trái phiếu không là cổ đông",
      "Cổ phiếu và trái phiếu đều được thanh toán gốc và lãi khi đến kỳ hạn."
    ],
    "dapAnDung": 3,
    "giaiThich": "Chỉ trái phiếu mới có kỳ hạn và được hoàn trả gốc lẫn lãi cố định khi đáo hạn; cổ phiếu không có kỳ hạn hoàn vốn gốc (cổ đông muốn thu hồi vốn phải bán cổ phiếu trên thị trường). Các phương án A, B, C đều đúng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 522,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền công thực tế thay đổi theo chiều hướng khác nhau. Chiều hướng nào dưới đây không đúng?",
    "dapAn": [
      "Tỷ lệ thuận với tiền công danh nghĩa",
      "Tỷ lệ thuận với lạm phát",
      "Tỷ lệ nghịch với giá trị tư liệu tiêu dùng và dịch vụ",
      "Tỷ lệ nghịch với lạm phát"
    ],
    "dapAnDung": 1,
    "giaiThich": "Lạm phát tăng làm giá cả hàng hóa, dịch vụ tăng, khiến sức mua của tiền công danh nghĩa giảm xuống; do đó tiền công thực tế tỷ lệ nghịch với lạm phát (D đúng, B sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 523,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hàng hoá sức lao động và hàng hoá thông thường khác nhau cơ bản nhất ở:",
    "dapAn": [
      "Giá trị của chúng.",
      "Giá trị sử dụng của chúng",
      "Việc mua bán chúng",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 nhấn mạnh giá trị sử dụng của hàng hóa sức lao động có tính năng đặc biệt mà không hàng hóa thông thường nào có được: khi sử dụng nó, không những giá trị của nó được bảo tồn mà còn tạo ra lượng giá trị mới lớn hơn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 524,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Một cá nhân nhận được số lượng tiền, hàng hoá hoặc dịch vụ trong một khoảng thời gian nhất định, được gọi là:",
    "dapAn": [
      "Tiền công",
      "Gồm cả tiền công theo thời gian và tiền công theo sản phẩm.",
      "Gồm cả tiền công danh nghĩa và tiền công thực tế.",
      "Thu nhập."
    ],
    "dapAnDung": 3,
    "giaiThich": "Thu nhập là khái niệm tổng quát chỉ toàn bộ số tiền, hàng hóa hoặc dịch vụ mà một cá nhân nhận được trong một khoảng thời gian nhất định (bao gồm tiền công và các nguồn thu khác).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 525,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị của hàng hoá sức lao động phụ thuộc vào yếu tố nào?",
    "dapAn": [
      "Năng suất lao động xã hội, nhất là trong những ngành sản xuất tư liệu sinh hoạt",
      "Năng suất lao động nhất là trong ngành sản xuất tư liệu sản xuất",
      "Năng suất lao động của ngành hay của xí nghiệp mà người có sức lao động tham gia lao động",
      "Phong tục, tập quán và mức sống của vùng hay của nước sử dụng sức lao động"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 chỉ rõ giá trị sức lao động được đo lường gián tiếp qua giá trị các tư liệu sinh hoạt cần thiết để tái sản xuất sức lao động. Do đó, năng suất lao động xã hội trong các ngành sản xuất tư liệu sinh hoạt quyết định sự biến đổi giá trị hàng hóa sức lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 526,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sức lao động là hàng hoá khi…",
    "dapAn": [
      "Tự do về thân thể và không có tư liệu sản xuất",
      "Có quyền sở hữu năng lực lao động của mình",
      "Có quyền bán sức lao động của mình cho người khác",
      "Muốn lao động để có thu nhập"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, hai điều kiện đủ để sức lao động trở thành hàng hóa là người lao động được tự do về thân thể và không có đủ tư liệu sản xuất cần thiết để tự sản xuất hàng hóa bán.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 527,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Để sức lao động trở thành hàng hoá cần điều kiện gì?",
    "dapAn": [
      "Xã hội chia thành người đi bóc lột và người bị bóc lột",
      "Người lao động được tự do về thân thể và không có đủ những tư liệu sản xuất cần thiết để tự kết hợp với sức lao động của mình để tạo ra hàng hoá để bán",
      "Sản xuất hàng hoá phát triển tới mức có thể mua và bán người lao động trên thị trường",
      "Phân công lao động xã hội phát triển tới mức có một số lĩnh vực sản xuất không đủ số lượng lao động và phải thuê thêm công nhân"
    ],
    "dapAnDung": 1,
    "giaiThich": "Đây là trích dẫn chuẩn xác hai điều kiện biến sức lao động thành hàng hóa trong Giáo trình 2021.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 528,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản là gì?",
    "dapAn": [
      "Là tiền và máy móc thiết bị",
      "Là tiền có khả năng đẻ ra tiền",
      "Là giá trị mang lại giá trị thặng dư",
      "Là công cụ sản xuất và nguyên liệu"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 định nghĩa ngắn gọn: \"Tư bản là giá trị mang lại giá trị thặng dư\". Tiền, máy móc hay công cụ sản xuất tự thân không phải tư bản nếu không nằm trong quan hệ tạo ra giá trị thặng dư.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 529,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị thặng dư là…",
    "dapAn": [
      "giá trị sức lao động của người công nhân làm thuê cho chủ tư bản",
      "giá trị mới được tạo ra trong quá trình sản xuất hàng hoá",
      "bộ phận giá trị mới dôi ra ngoài giá trị sức lao động do công nhân tạo ra",
      "giá trị bóc lột được do nhà nước tư bản trả tiền công thấp hơn giá trị sức lao động do công nhân tạo ra"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, giá trị thặng dư (`m`) là bộ phận giá trị mới dôi ra ngoài giá trị sức lao động (`v`) do công nhân tạo ra, là kết quả của lao động không công của công nhân cho nhà tư bản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 530,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Về mặt lượng, tư bản bất biến trong quá trình sản xuất sẽ thay đổi như thế nào?",
    "dapAn": [
      "Chuyển toàn bộ giá trị vào sản phẩm",
      "Chuyển dần từng phần giá trị vào sản phẩm",
      "Không tăng lên",
      "Tăng lên"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, tư bản bất biến (`c`) là bộ phận tư bản tồn tại dưới hình thái tư liệu sản xuất mà giá trị không biến đổi về lượng trong quá trình sản xuất (chỉ được bảo tồn và chuyển vào sản phẩm mới). Lưu ý không chọn A hay B vì `c` gồm cả tư bản cố định (chuyển dần) và nguyên nhiên vật liệu (chuyển một lần).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 532,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản khả biến trong quá trình sản xuất sẽ thay đổi như thế nào về mặt lượng?",
    "dapAn": [
      "Không tăng lên",
      "Chuyển dần giá trị vào sản phẩm",
      "Chuyển nguyên giá trị vào sản phẩm",
      "Tăng lên"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu rõ bộ phận tư bản khả biến (`v`) tồn tại dưới hình thái sức lao động, thông qua lao động trừu tượng của công nhân làm thuê mà tăng lên về lượng (tạo ra `v + m > v`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 533,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phương pháp sản xuất giá trị thặng dư tương đối là gì?",
    "dapAn": [
      "Kéo dài ngày lao động, trong khi thời gian lao động tất yếu không đổi",
      "Tăng cường độ lao động",
      "Rút ngắn thời gian lao động tất yếu, giữ nguyên hoặc rút ngắn độ dài ngày lao động",
      "Tăng cường độ lao động và kéo dài thời gian lao động"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 định nghĩa giá trị thặng dư tương đối là giá trị thặng dư thu được nhờ rút ngắn thời gian lao động tất yếu, từ đó kéo dài thời gian lao động thặng dư trong khi độ dài ngày lao động không đổi hoặc thậm chí rút ngắn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 534,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền công dưới CNTB là…",
    "dapAn": [
      "Giá trị lao động",
      "Giá cả sức lao động",
      "Sự trả công lao động",
      "Giá trị sức lao động"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 khẳng định: \"Tiền công là giá cả của hàng hóa sức lao động\", chứ không phải giá trị hay giá cả của lao động (A, C sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 535,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Để tăng cường bóc lột giá trị thặng dư tương đối cần phải…",
    "dapAn": [
      "cải tiến kĩ thuật, tăng năng suất lao động",
      "tăng cường độ lao động trong các ngành sản xuất ra tư liệu sinh hoạt",
      "tăng năng suất lao động trong các ngành sản xuất ra tư liệu sinh hoạt",
      "kéo dài thời gian lao động trong các ngành sản xuất ra tư liệu sinh hoạt"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 giải thích muốn hạ thấp giá trị sức lao động (để rút ngắn thời gian lao động tất yếu) thì phải giảm giá trị các tư liệu sinh hoạt, do đó phải tăng năng suất lao động trong các ngành sản xuất ra tư liệu sinh hoạt (và các ngành sản xuất TLSX chế tạo ra tư liệu sinh hoạt đó).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 536,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chi phí sản xuất tư bản chủ nghĩa là…",
    "dapAn": [
      "hao phí lao động quá khứ và phần lao động sống được trả công",
      "hao phí tư bản bất biến, tư bản khả biến và giá trị thặng dư",
      "hao phí tư bản bất biến để tạo ra hàng hoá",
      "hao phí tư bản khả biến để tạo ra hàng hoá"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 định nghĩa chi phí sản xuất (`k = c + v`) là phần giá trị bù lại giá cả tư liệu sản xuất đã tiêu dùng (hao phí lao động quá khứ `c`) và giá cả sức lao động đã sử dụng (phần lao động sống được trả công `v`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 537,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lợi nhuận…",
    "dapAn": [
      "Tỉ lệ phần lãi trên tổng số tư bản đầu tư",
      "Hình thức biến tướng của giá trị thặng dư",
      "Khoản tiền công mà doanh nhân tự trả cho mình",
      "Hiệu số giữa giá trị hàng hóa và chi phí sản xuất"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 nêu rõ lợi nhuận chẳng qua chỉ là hình thái biểu hiện (hình thức biến tướng) của giá trị thặng dư trên bề mặt nền kinh tế thị trường, được quan niệm là con đẻ của toàn bộ tư bản ứng trước. (Phương án D chỉ là cách biểu hiện về lượng `p = G - k`, chưa nói lên bản chất).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 538,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Công thức chung của tư bản là gì?",
    "dapAn": [
      "H – T - H",
      "T – H - T’",
      "T – H - T",
      "H – T - H’"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, tư bản vận động theo công thức chung là `T - H - T'` với `T' = T + t` (`t > 0`). Công thức `H - T - H` là lưu thông hàng hóa giản đơn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 539,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sức lao động trở thành hàng hóa khi…",
    "dapAn": [
      "Sản xuất hàng hóa ra đời",
      "Có sự mua bán nô lệ",
      "Có phương thức sản xuất tư bản chủ nghĩa xuất hiện",
      "Có kinh tế thị trường"
    ],
    "dapAnDung": 2,
    "giaiThich": "Chỉ khi phương thức sản xuất TBCN xuất hiện (với người lao động tự do về thân thể và bị tước đoạt tư liệu sản xuất), sức lao động mới trở thành hàng hóa phổ biến.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 540,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá cả sản xuất bằng…",
    "dapAn": [
      "chi phí sản xuất cộng với lợi nhuận bình quân",
      "toàn bộ chi phí bỏ ra trong quá trình sản xuất",
      "giá cả thị trường trừ đi lợi nhuận của các nhà tư bản công nghiệp",
      "giá trị hàng hoá cộng với lợi nhuận của các nhà tư bản thương nghiệp"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 nêu công thức: `GCSX = k + p̄`, tức chi phí sản xuất (`k`) cộng với lợi nhuận bình quân (`p̄`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 542,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị sử dụng hàng hoá sức lao động khác với giá trị sử dụng hàng hoá thông thường ở điểm nào?",
    "dapAn": [
      "Tạo ra giá trị nhiều hơn giá trị hàng hoá thông thường",
      "Phụ thuộc vào yếu tố tinh thần",
      "Phụ thuộc vào yếu tố lịch sử",
      "Phụ thuộc vào yếu tố tinh thần và lịch sử"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, giá trị sử dụng của hàng hóa sức lao động có tính năng đặc biệt: khi sử dụng nó không những giá trị của nó được bảo tồn mà còn tạo ra được lượng giá trị mới lớn hơn giá trị bản thân nó.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 543,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền lương danh nghĩa là…",
    "dapAn": [
      "Một số tiền biểu hiện đúng giá trị sức lao động",
      "Giá cả của lao động",
      "Giá cả sức lao động",
      "Tiền người công nhân nhận được dưới hình thái tiền"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tiền lương (tiền công) danh nghĩa là số tiền mà người sử dụng lao động trả cho người lao động theo hợp đồng sau khi bán sức lao động. Phương án A sai vì thực tế tiền lương thường thấp hơn giá trị sức lao động; B sai vì không phải giá cả lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 544,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Bản chất của tư bản là gì?",
    "dapAn": [
      "Tiền",
      "Tư liệu sản xuất",
      "Quan hệ sản xuất xã hội",
      "Tư liệu lao động"
    ],
    "dapAnDung": 2,
    "giaiThich": "Tư bản không phải là vật (tiền, máy móc, TLSX) mà là một quan hệ sản xuất xã hội nhất định giữa nhà tư bản (sở hữu TLSX) và công nhân làm thuê (bán sức lao động) nhằm chiếm đoạt giá trị thặng dư.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 545,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Điều kiện tái sản xuất mở rộng TBCN…",
    "dapAn": [
      "Qui mô tư bản khả biến phải lớn hơn trước",
      "Số công nhân phải nhiều hơn trước",
      "Phải có tích lũy tư bản để tăng qui mô tư bản ứng trước",
      "Phải có tổ chức lao động tốt hơn"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, để thực hiện tái sản xuất mở rộng, nhà tư bản phải biến một bộ phận giá trị thặng dư thành tư bản phụ thêm, tức phải thực hiện tích lũy tư bản nhằm tăng quy mô tư bản ứng trước.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 546,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Dựa vào căn cứ nào để phân chia tư bản thành tư bản bất biến và tư bản khả biến?",
    "dapAn": [
      "Tốc độ vận động của mỗi loại tư bản",
      "Đặc điểm của mỗi loại tư bản",
      "Vai trò của từng bộ phận tư bản trong việc sản xuất ra giá trị thặng dư",
      "Sự chu chuyển giá trị của mỗi loại tư bản"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 phân chia tư bản thành `c` và `v` dựa vào vai trò khác nhau của mỗi bộ phận tư bản đối với việc sản xuất giá trị thặng dư (`c` chỉ là điều kiện, giá trị không đổi; `v` là nguồn gốc trực tiếp tạo ra giá trị thặng dư).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 547,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sự giống nhau giữa p và m",
    "dapAn": [
      "Do hiệu quả kinh doanh đem lại",
      "Là phần lao động không công của người công nhân",
      "Do cải tiến máy móc",
      "Là phần tư bản ứng trước sinh ra"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 chỉ ra lợi nhuận (`p`) thực chất là hình thái biểu hiện của giá trị thặng dư (`m`). Do đó cả hai đều có chung nguồn gốc và bản chất là kết quả phần lao động không công của người công nhân làm thuê.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 548,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sức lao động là hàng hoá đặc biệt, bởi vì…",
    "dapAn": [
      "Sức lao động là yếu tố quan trọng nhất của mọi nền sản xuất xã hội",
      "Sức lao động được mua bán trên thị trường đặc biệt",
      "Khi sử dụng nó thì tạo ra được một lượng giá trị lớn hơn giá trị bản thân nó",
      "Sức lao động là yếu tố quan trọng nhất của phương thức sản xuất tư bản chủ nghĩa"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, điểm đặc biệt nhất của hàng hóa sức lao động nằm ở giá trị sử dụng: trong quá trình tiêu dùng (lao động), nó tạo ra một lượng giá trị mới (`v + m`) lớn hơn giá trị của bản thân nó (`v`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 549,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cạnh tranh trong nội bộ ngành dẫn đến…",
    "dapAn": [
      "Giảm giá trị thị trường của hàng hóa và hình thành lợi nhuận bình quân",
      "Hình thành lợi nhuận độc quyền và giá trị độc quyền",
      "Giảm giá trị xã hội của hàng hóa",
      "Chỉ ra nơi đầu tư có lợi cho nhà tư bản"
    ],
    "dapAnDung": 2,
    "giaiThich": "Cạnh tranh trong nội bộ ngành thúc đẩy các doanh nghiệp cải tiến kỹ thuật để giảm giá trị cá biệt, qua đó hình thành giá trị thị trường (giá trị xã hội) thấp hơn của hàng hóa. (Cạnh tranh giữa các ngành mới hình thành lợi nhuận bình quân – A sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 551,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Việc mua bán sức lao động và mua bán nô lệ có gì khác nhau?",
    "dapAn": [
      "Bán nô lệ là bán con người, bán sức lao động là bán khả năng lao động của con người",
      "Bán sức lao động thì người lao động là người bán, còn bán nô lệ thì nô lệ bị người khác bán",
      "Bán sức lao động là bán có thời hạn còn bán nô lệ không có thời hạn",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Bán nô lệ là bán cả con người vĩnh viễn và nô lệ bị chủ nô bán; còn bán sức lao động là người lao động tự do tự bán khả năng lao động của mình trong một thời hạn nhất định.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 552,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cấu tạo hữu cơ của tư bản là gì?",
    "dapAn": [
      "Cấu tạo kĩ thuật",
      "Cấu tạo giá trị",
      "Cấu tạo giá trị khi phản ánh sự biến đổi của cấu tạo kĩ thuật của tư bản",
      "Sự phân chia các yếu tố cấu thành tư bản"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 định nghĩa: \"Cấu tạo hữu cơ của tư bản là cấu tạo giá trị được quyết định bởi cấu tạo kỹ thuật và phản ánh sự biến đổi của cấu tạo kỹ thuật của tư bản (ký hiệu là c/v)\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 553,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng về mua bán sức lao động….",
    "dapAn": [
      "Bán chịu",
      "Giá cả nhỏ hơn giá trị do sức lao động tạo ra",
      "Mua, bán có thời hạn",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Mua bán sức lao động mang tính chất bán chịu (công nhân làm việc trước mới nhận lương sau), mua bán có thời hạn theo hợp đồng, và tiền công (giá cả sức lao động) luôn nhỏ hơn giá trị mới do sức lao động tạo ra (`v < v + m`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 554,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị hàng hóa sức lao động gồm…",
    "dapAn": [
      "Giá trị các tư liệu tiêu dùng để tái sản xuất sức lao động của công nhân và nuôi gia đình của họ",
      "Chi phí để thỏa mãn nhu cầu về văn hóa, tinh thần",
      "Chi phí đào tạo người lao động",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu 3 bộ phận cấu thành giá trị hàng hóa sức lao động: (1) giá trị tư liệu sinh hoạt (vật chất và tinh thần) để tái sản xuất sức lao động và nuôi con/gia đình người lao động; (2) phí tổn đào tạo người lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 555,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Yếu tố làm tăng nhanh quy mô của tư bản xã hội là…",
    "dapAn": [
      "tập trung tư bản",
      "tích tụ tư bản",
      "giá trị thặng dư",
      "tỉ suất giá trị thặng dư"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 phân biệt: tích tụ tư bản (tư bản hóa giá trị thặng dư) làm tăng cả quy mô tư bản cá biệt lẫn quy mô tư bản xã hội; còn tập trung tư bản chỉ làm tăng tư bản cá biệt, không làm tăng tổng tư bản xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 556,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tích luỹ tư bản là…",
    "dapAn": [
      "địa tô được tư bản hoá",
      "giá trị thặng dư được tư bản hoá",
      "kết hợp nhiều tư bản nhỏ thành tư bản lớn",
      "tăng tỉ suất giá trị thặng dư"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 định nghĩa: \"Sự chuyển hóa một phần giá trị thặng dư thành tư bản gọi là tích lũy tư bản\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 557,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phương pháp sản xuất giá trị thặng dư tuyệt đối và phương pháp sản xuất giá trị thặng dư tương đối có điểm nào giống nhau?",
    "dapAn": [
      "Đều làm cho công nhân tốn sức lao động nhiều hơn",
      "Đều làm tăng tỉ suất giá trị thặng dư",
      "Đều làm giảm giá trị sức lao động của công nhân",
      "Đều chiếm đoạt giá trị thặng dư"
    ],
    "dapAnDung": 1,
    "giaiThich": "Cả hai phương pháp đều nhằm mục đích kéo dài thời gian lao động thặng dư so với thời gian lao động tất yếu, qua đó đều làm tăng tỷ suất giá trị thặng dư (`m'`). Phương án C chỉ đúng với tương đối; A không bắt buộc đúng với tương đối.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 558,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Địa tô tư bản chủ nghĩa là phần còn lại sau khi khấu trừ…",
    "dapAn": [
      "lợi nhuận ngân hàng",
      "lợi nhuận siêu ngạch",
      "lợi nhuận độc quyền",
      "lợi nhuận bình quân"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 định nghĩa địa tô (`R`) là phần giá trị thặng dư còn lại sau khi đã khấu trừ đi phần lợi nhuận bình quân mà nhà tư bản kinh doanh nông nghiệp phải trả cho địa chủ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 559,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phương pháp sản xuất giá trị thặng dư tuyệt đối được áp dụng phổ biến trong giai đoạn…",
    "dapAn": [
      "Trước khi chủ nghĩa tư bản ra đời",
      "Trong giai đoạn đầu của chủ nghĩa tư bản",
      "Khi chủ nghĩa tư bản đã phát triển đến giai đoạn đại công nghiệp cơ khí",
      "Cả A, B, C"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trong giai đoạn đầu của CNTB khi kỹ thuật còn thủ công, năng suất lao động còn thấp, các nhà tư bản chủ yếu áp dụng phương pháp kéo dài ngày lao động (giá trị thặng dư tuyệt đối). Khi đại công nghiệp cơ khí phát triển, phương pháp tương đối trở thành chủ yếu.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 560,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong chủ nghĩa tư bản, giá cả nông phẩm được xác định theo giá cả của nông phẩm của loại đất…",
    "dapAn": [
      "tốt",
      "trung bình",
      "xấu",
      "rất tốt"
    ],
    "dapAnDung": 2,
    "giaiThich": "Do ruộng đất tốt và trung bình có hạn, xã hội vẫn phải canh tác trên ruộng đất xấu nhất mới đủ nhu cầu nông sản; vì vậy giá cả sản xuất chung trên thị trường nông sản do điều kiện sản xuất trên ruộng đất xấu nhất quyết định (làm cơ sở cho địa tô chênh lệch).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 561,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Địa tô chênh lệch II thu được trên loại ruộng đất nào?",
    "dapAn": [
      "Ruộng đất đã được đầu tư, thâm canh",
      "Ruộng đất có độ màu mỡ trung bình",
      "Ruộng đất có độ màu mờ tốt",
      "Ruộng đất có vị trí thuận lợi"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 nêu rõ địa tô chênh lệch II là địa tô địa chủ thu được do cho thuê mảnh đất đã được đầu tư, thâm canh và làm tăng độ màu mỡ của đất (còn đất màu mỡ tự nhiên, vị trí thuận lợi thuộc địa tô chênh lệch I).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 562,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tốc độ chu chuyển của tư bản tăng lên thì tỉ suất lợi nhuận sẽ…",
    "dapAn": [
      "tăng lên",
      "giảm xuống",
      "không đổi",
      "tuỳ điều kiện cụ thể"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 chỉ ra tốc độ chu chuyển tư bản là một trong 4 nhân tố ảnh hưởng thuận chiều đến tỷ suất lợi nhuận: tốc độ chu chuyển càng lớn thì tỷ lệ giá trị thặng dư hằng năm tăng lên, làm tỷ suất lợi nhuận tăng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 565,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phương pháp sản xuất giá trị thặng dư tuyệt đối là phương pháp sản xuất giá trị thặng dư được thực hiện trên cơ sở kéo dài tuyệt đối ngày lao động của công nhân trong điều kiện…",
    "dapAn": [
      "Thời gian lao động tất yếu không đổi",
      "Thời gian lao động thặng dư không đổi",
      "Thời gian lao động trong ngày không đổi",
      "Cả A, B, C đều sai"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 định nghĩa giá trị thặng dư tuyệt đối thu được do kéo dài ngày lao động vượt quá thời gian lao động tất yếu, trong khi năng suất lao động, giá trị sức lao động và thời gian lao động tất yếu không thay đổi.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 566,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phương pháp sản xuất giá trị thặng dư tuyệt đối là…",
    "dapAn": [
      "kéo dài ngày lao động, thời gian lao động tất yếu không thay đổi",
      "tiết kiệm chi phí sản xuất",
      "ứng dụng khoa học kĩ thuật hiện đại",
      "cải tiến tổ chức quản lí"
    ],
    "dapAnDung": 0,
    "giaiThich": "Khớp trực tiếp với định nghĩa trong Giáo trình 2021; còn ứng dụng khoa học kỹ thuật để tăng năng suất lao động (C) thuộc phương pháp sản xuất giá trị thặng dư tương đối.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 568,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi trả tiền công bằng giá trị sức lao động cho công nhân làm thuê, nhà tư bản thu được gì?",
    "dapAn": [
      "Giá trị thặng dư",
      "Giá trị sử dụng",
      "Không thu được gì",
      "Cả A, B, C đều sai"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 giải thích dù trả công đúng bằng giá trị sức lao động (tuân thủ trao đổi ngang giá), nhà tư bản vẫn thu được giá trị thặng dư vì giá trị sử dụng của sức lao động tạo ra giá trị mới lớn hơn giá trị bản thân nó.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 570,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "“Một bộ phận của giá trị mới dôi ra ngoài giá trị sức lao động do người công nhân làm thuê tạo ra và bị nhà tư bản chiếm không” là…",
    "dapAn": [
      "Giá trị",
      "Giá trị sử dụng",
      "Giá trị thặng dư",
      "Cả A, B, C đều sai"
    ],
    "dapAnDung": 2,
    "giaiThich": "Đây là định nghĩa chuẩn về giá trị thặng dư (`m`) trong Giáo trình 2021.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 571,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong tổng giá trị của hàng hóa được sản xuất ra, giá trị cũ được cấu thành bởi…",
    "dapAn": [
      "Máy móc, thiết bị, nhà xưởng và nguyên vật liệu",
      "Máy móc, thiết bị, nhà xưởng và sức lao động",
      "Nguyên liệu và sức lao động",
      "Cả A, B, C"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trong công thức `G = c + (v + m)`, giá trị cũ (`c`) là giá trị các tư liệu sản xuất đã tiêu dùng (máy móc, thiết bị, nhà xưởng, nguyên nhiên vật liệu) chuyển vào sản phẩm. Sức lao động tạo ra giá trị mới (`v + m`), nên B, C, D sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 572,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản bất biến là…",
    "dapAn": [
      "tư bản mà giá trị của nó chuyển dần vào sản phẩm qua khấu hao",
      "là tư bản cố định",
      "tư bản mà giá trị của nó lớn lên trong quá trình sản xuất",
      "tư bản mà giá trị của nó không thay đổi về lượng và được chuyển nguyên sang sản phẩm"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, tư bản bất biến (`c`) là bộ phận tư bản tồn tại dưới hình thái tư liệu sản xuất mà giá trị được bảo tồn và chuyển nguyên vẹn vào sản phẩm, không biến đổi về lượng trong quá trình sản xuất. A và B chỉ mô tả tư bản cố định (một bộ phận của `c`), không đầy đủ cho toàn bộ `c`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 573,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khẳng định nào dưới đây KHÔNG đúng về tư bản cố định?",
    "dapAn": [
      "Tư bản cố định là nguồn gốc của giá trị thặng dư",
      "Tư bản cố định là điều kiện tăng năng suất lao động",
      "Tư bản cố định là điều kiện để giảm giá trị hàng hoá",
      "Tư bản cố định là bộ phận chủ yếu của tư bản bất biến"
    ],
    "dapAnDung": 0,
    "giaiThich": "Tư bản cố định thuộc tư bản bất biến (`c`), không tạo ra giá trị thặng dư mà chỉ là điều kiện vật chất để tăng năng suất lao động và giảm giá trị hàng hóa (B, C, D đều đúng). Nguồn gốc của giá trị thặng dư là tư bản khả biến (`v`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 574,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong tổng giá trị của hàng hóa được sản xuất ra, giá trị mới được cấu thành bởi:",
    "dapAn": [
      "Sức lao động và nguyên vật liệu",
      "Giá trị sức lao động và giá trị thặng dư",
      "Nguyên vật liệu và giá trị thặng dư",
      "Máy móc, nhà xưởng, thiết bị và nguyên vật liệu"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, trong công thức `G = c + (v + m)`, bộ phận `(v + m)` là giá trị mới do lao động trừu tượng của công nhân tạo ra, gồm giá trị sức lao động (`v`) và giá trị thặng dư (`m`). Nguyên vật liệu, máy móc, nhà xưởng thuộc giá trị cũ (`c`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 575,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý kiến nào dưới đây KHÔNG đúng về hàng hoá sức lao động?",
    "dapAn": [
      "Thể hiện dưới hình thức bán chịu",
      "Giá cả nhỏ hơn giá trị mới do sức lao động tạo ra",
      "Mua bán có thời hạn",
      "Giá trị sử dụng quyết định giá trị"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giá trị hàng hóa sức lao động do thời gian lao động xã hội cần thiết để sản xuất và tái sản xuất sức lao động quyết định, không phải do giá trị sử dụng quyết định.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 576,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thời gian lao động tất yếu là thời gian mà người công nhân tạo ra…",
    "dapAn": [
      "lượng giá trị mới lớn hơn giá trị bản thân",
      "lượng giá trị ngang với giá trị sức lao động của người công nhân",
      "lượng giá trị sử dụng mới",
      "lượng giá trị thặng dư"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 định nghĩa thời gian lao động tất yếu là phần thời gian lao động mà người công nhân chỉ cần hao phí để bù đắp lại giá trị hàng hóa sức lao động của mình (`v`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 577,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thời gian lao động thặng dư là thời gian mà người công nhân tạo ra…",
    "dapAn": [
      "Giá trị thặng dư",
      "Toàn bộ giá trị sử dụng",
      "Toàn bộ giá trị mới",
      "Giá trị trao đổi"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, ngoài thời gian lao động tất yếu, phần thời gian còn lại người lao động làm việc tạo ra giá trị mới dôi ra cho nhà tư bản được gọi là thời gian lao động thặng dư.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 578,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lợi tức tư bản cho vay biến động theo quan hệ cung - cầu về tư bản cho vay thông qua…",
    "dapAn": [
      "cung = cầu, lợi tức tăng",
      "cung > cầu, lợi tức giảm",
      "cung < cầu, lợi tức giảm",
      "cung = cầu, lợi tức giảm"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giống như các hàng hóa khác, khi cung tư bản cho vay lớn hơn cầu về vốn vay, giá cả của nó (tức lợi tức/tỷ suất lợi tức) sẽ giảm xuống; ngược lại khi cung < cầu thì lợi tức tăng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 579,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lợi nhuận có nguồn gốc từ…",
    "dapAn": [
      "Lao động phức tạp",
      "Lao động quá khứ",
      "Lao động không được trả công",
      "Lao động cụ thể"
    ],
    "dapAnDung": 2,
    "giaiThich": "Lợi nhuận (`p`) là hình thái biểu hiện của giá trị thặng dư (`m`), mà giá trị thặng dư là kết quả của lao động không công của công nhân làm thuê cho nhà tư bản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 580,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhà tư bản công nghiệp “nhượng” một phần giá trị thặng dư cho nhà tư bản thương nghiệp bằng cách bán hàng hóa cho nhà tư bản thương nghiệp với giá cả…",
    "dapAn": [
      "Bằng giá trị",
      "Cao hơn giá trị",
      "Thấp hơn giá trị",
      "Cả A, B, C đều sai"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, nhà tư bản sản xuất bán hàng hóa cho nhà tư bản thương nghiệp với giá cao hơn chi phí sản xuất nhưng thấp hơn giá trị hàng hóa, để nhà tư bản thương nghiệp bán ra đúng giá trị và thu được phần chênh lệch (lợi nhuận thương nghiệp).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 581,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Địa tô tư bản chủ nghĩa là…",
    "dapAn": [
      "một phần của giá trị thặng dư trong nông nghiệp",
      "sản phẩm thặng dư và cả một phần sản phẩm tất yếu do công nhân nông nghiệp tạo ra bị chủ ruộng chiếm đoạt",
      "toàn bộ giá trị thặng dư do công nhân nông nghiệp tạo ra",
      "một phần giá trị thặng dư mà tư bản công nghiệp trích trong lợi nhuận bình quân của mình để trả cho chủ ruộng đất"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 định nghĩa địa tô (`R`) là phần giá trị thặng dư còn lại sau khi khấu trừ phần lợi nhuận bình quân mà nhà tư bản kinh doanh nông nghiệp phải trả cho địa chủ. Phương án D sai vì địa tô không trích từ lợi nhuận bình quân; C sai vì không phải toàn bộ `m`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 582,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Địa tô tư bản chủ nghĩa có nguồn gốc từ lao động của…",
    "dapAn": [
      "Địa chủ trong lĩnh vực nông nghiệp",
      "Nhà tư bản kinh doanh trong lĩnh vực nông nghiệp",
      "Công nhân làm thuê trong lĩnh vực nông nghiệp",
      "Cả A, B, C"
    ],
    "dapAnDung": 2,
    "giaiThich": "Địa tô TBCN là một phần giá trị thặng dư, nên nguồn gốc duy nhất của nó là lao động thặng dư không công của công nhân nông nghiệp làm thuê tạo ra, chứ không phải do đất đai hay địa chủ tạo ra.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 583,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Địa tô chênh lệch I là gì?",
    "dapAn": [
      "Lợi nhuận siêu ngạch do sản xuất trên những ruộng đất có vị trí thuận lợi tạo ra",
      "Lợi nhuận siêu ngạch do sản xuất trên những ruộng đất tốt tạo ra",
      "Lợi nhuận siêu ngạch do sản xuất trên ruộng đất tốt và độ màu mỡ cao, điều kiện tự nhiên thuận lợi tạo ra",
      "Lợi nhuận siêu ngạch do đầu tư thêm tư bản để thâm canh tạo ra"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích đúng định nghĩa địa tô chênh lệch I trong Giáo trình 2021 (gắn với độ màu mỡ tự nhiên cao và vị trí/điều kiện tự nhiên thuận lợi; còn D là địa tô chênh lệch II).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 584,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tuần hoàn của tư bản là gì?",
    "dapAn": [
      "Sự vận động liên tục của tư bản tiền tệ",
      "Sự vận động liên tục từ hình thức tư bản tiền tệ sang hình thức tư bản sản xuất và tư bản hàng hoá",
      "Sự vận động liên tục qua các hình thức khác nhau để trở về hình thái ban đầu cùng với lượng giá trị thặng dư",
      "Sự vận động liên tục của tư bản cố định và tư bản lưu thông"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 định nghĩa tuần hoàn tư bản là sự vận động của tư bản lần lượt trải qua ba giai đoạn dưới ba hình thái kế tiếp nhau (tư bản tiền tệ – sản xuất – hàng hóa) và quay trở về hình thái ban đầu cùng với giá trị thặng dư.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 585,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhận xét về giá trị thặng dư tương đối và giá trị thặng dư siêu ngạch, ý nào đúng?",
    "dapAn": [
      "Đều dựa trên cơ sở tăng năng suất lao động",
      "Giá trị thặng dư tương đối dựa trên cơ sở tăng năng suất lao động xã hội còn giá trị thặng dư siêu ngạch dựa trên cơ sở tăng năng suất lao động cá biệt",
      "Giá trị thặng dư siêu ngạch có thể chuyển hóa thành giá trị thặng dư tương đối",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, cả hai đều dựa trên tăng năng suất lao động (A), trong đó giá trị thặng dư tương đối dựa trên NSLĐ xã hội còn siêu ngạch dựa trên NSLĐ cá biệt cao hơn mức xã hội (B), và khi cải tiến kỹ thuật phổ biến làm tăng NSLĐ xã hội thì giá trị thặng dư siêu ngạch biến thành tương đối (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 586,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Biện pháp nào quan trọng nhất để giảm thời gian lưu thông, tăng tốc độ chu chuyển của tư bản?",
    "dapAn": [
      "Sản xuất ra hàng hoá chất lượng tốt đáp ứng nhu cầu của người tiêu dùng",
      "Sản xuất ra hàng hoá có mẫu mã, hình thức đẹp",
      "Tăng cường thông tin quảng cáo để kích cầu",
      "Bán hàng có khuyến mại"
    ],
    "dapAnDung": 0,
    "giaiThich": "Hàng hóa có chất lượng tốt, phù hợp nhu cầu thị trường là yếu tố nền tảng và bền vững nhất giúp hàng hóa tiêu thụ nhanh, rút ngắn thời gian lưu thông `H' - T'`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 587,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thời gian của một vòng chu chuyển của tư bản bao gồm…",
    "dapAn": [
      "thời gian mua và thời gian bán",
      "thời gian lao động, thời gian gián đoạn và thời gian dự trữ",
      "thời gian sản xuất và thời gian bán hàng",
      "thời gian sản xuất và thời gian lưu thông"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu rõ: \"Thời gian chu chuyển của tư bản bao gồm thời gian sản xuất và thời gian lưu thông\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 588,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng nhất: Vai trò của máy móc trong quá trình tạo ra giá trị thặng dư là gì?",
    "dapAn": [
      "Máy móc là nguồn gốc của giá trị thặng dư",
      "Máy móc là tiền đề vật chất cho việc tạo ra giá trị thặng dư",
      "Máy móc và sức lao động đều tạo ra giá trị thặng dư",
      "Máy móc là yếu tố quyết định tạo ra giá trị thặng dư"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 khẳng định máy móc (tư bản bất biến) không tạo ra giá trị thặng dư nhưng là điều kiện cần thiết (tiền đề vật chất) để quá trình tạo ra giá trị thặng dư diễn ra.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 589,
    "chuong": 2,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cạnh tranh trong nội bộ ngành dựa trên…",
    "dapAn": [
      "Trình độ kỹ thuật, tay nghề của công nhân",
      "Trang thiết bị kỹ thuật công nghệ",
      "Khả năng tổ chức quản lý",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Để giành ưu thế trong cùng một ngành nhằm hạ giá trị cá biệt thấp hơn giá trị xã hội, các doanh nghiệp cạnh tranh dựa trên nâng cao tay nghề công nhân, đổi mới trang thiết bị công nghệ và cải tiến tổ chức quản lý.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 593,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản thương nghiệp dưới chủ nghĩa tư bản ra đời từ…",
    "dapAn": [
      "Tư bản cho vay",
      "Tư bản hàng hóa",
      "Tư bản lưu động",
      "Tư bản công nghiệp"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, do sự phân công lao động xã hội, một bộ phận của tư bản công nghiệp tách ra chuyên môn hóa khâu lưu thông hàng hóa (giai đoạn `H' - T'`), hình thành nên tư bản thương nghiệp.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 594,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền công danh nghĩa là số tiền mà người công nhân nhận được…",
    "dapAn": [
      "Do bán sức lao động của mình cho nhà tư bản",
      "Do bán lao động của mình cho nhà tư bản",
      "Từ trợ cấp xã hội",
      "Cả A, B, C"
    ],
    "dapAnDung": 0,
    "giaiThich": "Công nhân bán sức lao động (không phải bán lao động – B sai) cho nhà tư bản và nhận về khoản tiền công danh nghĩa tương ứng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 595,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tập trung tư bản làm tăng quy mô của…",
    "dapAn": [
      "chỉ tư bản xã hội",
      "chỉ tư bản cá biệt",
      "vừa tư bản cá biệt, vừa tư bản xã hội",
      "không tăng quy mô của bất kỳ loại tư bản nào"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 định nghĩa tập trung tư bản là sự tăng lên của quy mô tư bản cá biệt mà không làm tăng quy mô tư bản xã hội do hợp nhất các tư bản cá biệt sẵn có.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 596,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tích tụ tư bản phản ánh mối quan hệ trực tiếp giữa…",
    "dapAn": [
      "Tư sản và nông dân",
      "Tư sản và công nhân",
      "Tư sản và tư sản",
      "Công nhân và nông dân"
    ],
    "dapAnDung": 1,
    "giaiThich": "Nguồn gốc trực tiếp của tích tụ tư bản là giá trị thặng dư do công nhân làm thuê tạo ra bị nhà tư bản chiếm đoạt và tư bản hóa, nên phản ánh quan hệ trực tiếp giữa giai cấp tư sản và giai cấp công nhân.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 597,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khẳng định nào dưới đây KHÔNG đúng về lợi nhuận?",
    "dapAn": [
      "Lợi nhuận là hình thức biến tướng của giá trị thặng dư",
      "Lợi nhuận là giá trị thặng dư được coi là con đẻ của tư bản ứng trước",
      "Lợi nhuận là hiệu số giữa tổng doanh thu trừ đi tổng chi phí",
      "Lợi nhuận là hình thức biểu hiện ra bên ngoài của giá trị thặng dư"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trong kinh tế chính trị Mác – Lênin (Giáo trình 2021), lợi nhuận được xác định là hiệu số giữa giá trị hàng hóa (`G`) và chi phí sản xuất TBCN (`k = c + v`), chứ không đơn thuần là khái niệm kế toán \"tổng doanh thu trừ tổng chi phí\" (vốn có thể bao gồm nhiều khoản ngoài `c + v`). Các ý A, B, D đều phản ánh đúng bản chất của `p`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 599,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nguyên, nhiên, vật liệu chính là…",
    "dapAn": [
      "tư bản bất biến",
      "tư bản khả biến",
      "tư bản tuần hoàn",
      "tư bản cố định"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, máy móc và nguyên, nhiên, vật liệu là tư liệu sản xuất, có giá trị được bảo tồn và chuyển vào sản phẩm mới nên thuộc tư bản bất biến (`c`). (Lưu ý: xét theo phương thức chu chuyển giá trị thì nguyên, nhiên, vật liệu thuộc tư bản lưu động, nhưng trong các phương án A, B, C, D ở đây không có tư bản lưu động mà có tư bản bất biến).",
    "ghiChu": "(Lưu ý: xét theo phương thức chu chuyển giá trị thì nguyên, nhiên, vật liệu thuộc tư bản lưu động, nhưng trong các phương án A, B, C, D ở đây không có tư bản lưu động mà có tư bản bất biến)",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 600,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ sở chung của giá trị thặng dư tương đối và giá trị thặng dư siêu ngạch là…",
    "dapAn": [
      "tăng năng suất lao động",
      "tăng năng suất lao động xã hội",
      "tăng năng suất lao động cá biệt",
      "giảm giá trị sức lao động"
    ],
    "dapAnDung": 0,
    "giaiThich": "Cả hai đều dựa trên tiền đề tăng năng suất lao động (tương đối dựa trên tăng NSLĐ xã hội, siêu ngạch dựa trên tăng NSLĐ cá biệt).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 601,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Động cơ trực tiếp thúc đẩy tích lũy tư bản là…",
    "dapAn": [
      "Quy luật giá trị",
      "Quy luật giá trị thặng dư",
      "Quy luật cạnh tranh",
      "Quy luật cung - cầu"
    ],
    "dapAnDung": 1,
    "giaiThich": "Quy luật kinh tế tuyệt đối của CNTB là quy luật giá trị thặng dư – động cơ trực tiếp thúc đẩy nhà tư bản không ngừng tích lũy để thu được nhiều giá trị thặng dư hơn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 602,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đối với toàn xã hội tư bản, giá trị thặng dư siêu ngạch là một hiện tượng",
    "dapAn": [
      "Tạm thời",
      "Phổ biến và thường xuyên",
      "Tương đối",
      "Tuyệt đối"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 nêu rõ: xét từng xí nghiệp cá biệt thì giá trị thặng dư siêu ngạch là tạm thời, nhưng xét toàn bộ xã hội tư bản thì đó là hiện tượng tồn tại thường xuyên.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 603,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tái sản xuất là gì?",
    "dapAn": [
      "Quá trình tái sản xuất",
      "Quá trình sản xuất liên tục được lặp đi lặp lại không ngừng",
      "Sự khôi phục sản xuất",
      "Quá trình tái chế sản phẩm"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích đúng định nghĩa tái sản xuất trong Giáo trình 2021.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 604,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nếu khối lượng giá trị thặng dư không đổi, quy mô tích lũy phụ thuộc vào…",
    "dapAn": [
      "Tỷ suất giá trị thặng dư",
      "Tư bản bất biến",
      "Tư bản khả biến",
      "Tỷ lệ phân chia khối lượng giá trị thặng dư cho tích lũy và tiêu dùng"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu rõ: \"Với khối lượng giá trị thặng dư nhất định, quy mô tích lũy tư bản phụ thuộc vào tỷ lệ phân chia giữa tích lũy và tiêu dùng\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 605,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý nào dưới đây KHÔNG đúng về tích luỹ tư bản?",
    "dapAn": [
      "Tích luỹ tư bản là biến một phần giá trị thặng dư thành tư bản",
      "Nguồn gốc của tích luỹ tư bản là giá trị thặng dư",
      "Động cơ của tích luỹ tư bản là giá trị thặng dư",
      "Tích luỹ tư bản là sự tiết kiệm tư bản"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tích lũy tư bản không phải là sự nhịn ăn, tiết kiệm của cải sẵn có của nhà tư bản, mà là sự chuyển hóa một phần giá trị thặng dư do công nhân tạo ra thành tư bản phụ thêm (A, B, C đều đúng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 615,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhân tố quan trọng nhất để tăng năng suất lao động là",
    "dapAn": [
      "Tổ chức quản lí.",
      "Điều kiện tự nhiên.",
      "Kĩ năng lao động.",
      "Kĩ thuật công nghệ."
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nhấn mạnh việc ứng dụng thiết bị công nghệ tiên tiến vào sản xuất là tiền đề quan trọng nhất để tăng năng suất lao động xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 616,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cạnh tranh giữa các ngành dẫn đến hình thành",
    "dapAn": [
      "Giá cả thị trường.",
      "Lợi nhuận siêu ngạch.",
      "Lợi nhuận bình quân.",
      "Giá trị xã hội của hàng hoá."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, cạnh tranh giữa các ngành (thông qua tự do di chuyển vốn) là cơ chế tất yếu dẫn tới hình thành tỷ suất lợi nhuận bình quân và lợi nhuận bình quân.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 617,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tỉ suất lợi nhuận là chỉ tiêu đánh giá",
    "dapAn": [
      "Trình độ bóc lột.",
      "Hiệu quả sử dụng lao động sống.",
      "Hiệu quả sử dụng vốn đầu tư.",
      "Hiệu quả sử dụng lao động quá khứ."
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 nêu rõ tỷ suất lợi nhuận (`p' = [p/(c+v)] × 100%`) phản ánh mức doanh lợi đầu tư tư bản, tức hiệu quả sử dụng vốn đầu tư.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 618,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Động lực mạnh nhất thúc đẩy các nhà tư bản đổi mới công nghệ là",
    "dapAn": [
      "Giá trị thặng dư.",
      "Giá trị tuyệt đối.",
      "Giá trị thặng dư tương đối.",
      "Giá trị siêu ngạch."
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 khẳng định: \"Giá trị thặng dư siêu ngạch là động lực mạnh nhất thúc đẩy các nhà tư bản ra sức cải tiến kỹ thuật, tăng năng suất lao động\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 619,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chỉ tiêu phản ánh mức doanh lợi đầu tư tư bản vào một ngành kinh tế là",
    "dapAn": [
      "p",
      "m",
      "m'",
      "p'"
    ],
    "dapAnDung": 3,
    "giaiThich": "*(Ghi chú câu gốc lỗi OCR lặp phương án `A. P`, `B. P`, `C. P' B.`, `D. P'`).* Chỉ tiêu phản ánh mức doanh lợi đầu tư tư bản là tỷ suất lợi nhuận, ký hiệu `p'` (phương án D).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 620,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tỉ suất giá trị thặng dư là chỉ tiêu đánh giá",
    "dapAn": [
      "hiệu quả sử dụng vốn đầu tư.",
      "mức doanh lợi của việc đầu tư tư bản.",
      "hiệu quả sử dụng lao động quá khứ.",
      "hiệu quả sử dụng lao động sống."
    ],
    "dapAnDung": 3,
    "giaiThich": "Tỷ suất giá trị thặng dư (`m' = m/v × 100%`) phản ánh trình độ khai thác sức lao động làm thuê (tức hiệu quả sử dụng lao động sống của nhà tư bản). Các phương án A, B là của tỷ suất lợi nhuận `p'`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 621,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chủ nghĩa tư bản càng phát triển thì tỉ suất lợi nhuận sẽ như thế nào?",
    "dapAn": [
      "Tăng nhanh",
      "Có xu hướng tăng dần",
      "Lúc tăng lúc giảm",
      "Có xu hướng giảm dần"
    ],
    "dapAnDung": 3,
    "giaiThich": "Khi CNTB phát triển, cấu tạo hữu cơ của tư bản (`c/v`) không ngừng tăng lên làm mẫu số `(c + v)` tăng nhanh hơn `m`, dẫn đến quy luật tỷ suất lợi nhuận (`p'`) có xu hướng giảm dần (dù tổng khối lượng lợi nhuận vẫn tăng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 622,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chủ nghĩa tư bản càng phát triển thì tỉ suất lợi nhuận có xu hướng giảm nhưng tổng lợi nhuận có xu hướng",
    "dapAn": [
      "Giảm.",
      "Giảm dần.",
      "Giảm nhanh.",
      "Tăng nhanh."
    ],
    "dapAnDung": 3,
    "giaiThich": "Dù `p'` có xu hướng giảm do `c/v` tăng, nhưng quy mô tư bản ứng trước và khối lượng giá trị thặng dư ngày càng lớn làm cho tổng khối lượng lợi nhuận (`P = M`) vẫn tăng nhanh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 623,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hàng hoá tư liệu sản xuất trong quá trình sản xuất sẽ",
    "dapAn": [
      "Được bảo tồn không tăng thêm giá trị.",
      "Tạo ra giá trị mói.",
      "Bị mất đi cả về giá trị và giá trị sử dụng.",
      "Tạo ra giá trị thặng dư."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021, tư liệu sản xuất là tư bản bất biến (`c`); trong quá trình sản xuất, giá trị của nó được lao động cụ thể bảo tồn và chuyển nguyên vẹn vào sản phẩm mới, không tăng thêm về lượng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 625,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Bản chất của tích luỹ tư bản là gì?",
    "dapAn": [
      "Làm tăng nguồn dự trữ về của cải",
      "Làm tăng tích trữ vốn tiền",
      "Biến giá trị thặng dư thành tư bản khả biến nhằm mua nhiều sức lao động",
      "Biến 1 phần giá trị thặng dư thành tư bản"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu rõ bản chất của tích lũy tư bản là quá trình tái sản xuất mở rộng TBCN thông qua việc chuyển hóa một phần giá trị thặng dư thành tư bản phụ thêm (mua thêm cả TLSX `c` và sức lao động `v`, nên C thiếu `c`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 626,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhân tố nào quan trọng nhất để tăng quy mô của tích luỹ tư bản?",
    "dapAn": [
      "Nâng cao trình độ khai thác sức lao động",
      "Nâng cao lao động xã hội",
      "Tăng sự tiết kiệm tiêu dùng của nhà tư bản",
      "Tăng sự cạnh tranh giữa các nhà tư bản để có nhiều giá trị thặng dư"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trong 4 nhân tố ảnh hưởng đến quy mô tích lũy được Giáo trình 2021 liệt kê, trình độ khai thác sức lao động (tăng `m'`) đứng đầu tiên và là nhân tố quyết định nhất làm tăng khối lượng giá trị thặng dư để tích lũy.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 628,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Điểm giống nhau giữa tích tụ và tập trung tư bản là",
    "dapAn": [
      "Làm tăng tổng tư bản xã hội.",
      "Quan hệ giữa các nhà tư bản với nhau.",
      "Quan hệ giữa các nhà tư bản với giai cấp công nhân.",
      "Tăng phương tiện bóc lột lao động làm thuê."
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu rõ: \"Tích tụ và tập trung tư bản đều góp phần tạo tiền đề để có thể thu được nhiều giá trị thặng dư hơn cho người mua hàng hóa sức lao động\", tức đều làm tăng quy mô tư bản cá biệt và tăng phương tiện bóc lột lao động làm thuê. (A sai vì tập trung không tăng tổng tư bản xã hội).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 630,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sự tăng lên của năng suất lao động sản xuất tư liệu lao động và sự xuất hiện của tư liệu lao động mới có năng suất cao gây ra",
    "dapAn": [
      "Hao mòn vô hình.",
      "Hao mòn hữu hình.",
      "Hao mòn về giá trị sử dụng.",
      "Hao mòn vô hình và hao mòn hữu hình."
    ],
    "dapAnDung": 0,
    "giaiThich": "Trích đúng nguyên nhân gây ra hao mòn vô hình của tư bản cố định trong Giáo trình 2021.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 631,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Biểu hiện của tư bản cố định là gì?",
    "dapAn": [
      "Máy móc thiết bị, nhà xưởng",
      "Nguyên, nhiên, vật liệu",
      "Giá trị sức lao động",
      "Giá trị tư liệu sản xuất"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 định nghĩa tư bản cố định là bộ phận tư bản sản xuất tồn tại dưới hình thái tư liệu lao động (máy móc, thiết bị, nhà xưởng) chuyển dần từng phần giá trị vào sản phẩm.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 632,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản lưu động biểu hiện thành",
    "dapAn": [
      "Giá trị tư liệu sản xuất.",
      "Máy móc thiết bị.",
      "Nguyên, nhiên, vật liệu và giá trị sức lao động.",
      "Nhà xưởng."
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 định nghĩa tư bản lưu động là bộ phận tư bản sản xuất tồn tại dưới hình thái sức lao động, nguyên, nhiên, vật liệu, vật liệu phụ, có giá trị chuyển một lần toàn phần vào sản phẩm.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 634,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản thương nghiệp là",
    "dapAn": [
      "Tư bản dưới hình thái tư bản tiền tệ.",
      "Tư bản dưới hình thái công nghiệp.",
      "Tư bản trong lĩnh vực lưu thông hàng hoá.",
      "Tư bản dùng để mua tư liệu sản xuất và mua sức lao động của công nhân."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, tư bản thương nghiệp là bộ phận tư bản chuyên môn hóa việc lưu thông hàng hóa (mua để bán).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 635,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nguồn gốc của lợi nhuận thương nghiệp là gì?",
    "dapAn": [
      "Bán hàng hoá với giá cả cao hơn giá trị của bản thân hàng hoá do nắm được khâu tiêu thụ",
      "Quay vòng vốn nhanh nên thu được lợi nhuận",
      "Một phần giá trị thặng dư trả cho nhà tư bản thương nghiệp trong việc tiêu thụ hàng hoá",
      "Lừa đảo trong quá trình mua bán hàng hoá"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 nêu rõ nguồn gốc của lợi nhuận thương nghiệp chính là một phần của giá trị thặng dư mà nhà tư bản sản xuất nhượng lại cho nhà tư bản thương nghiệp do đã giúp tiêu thụ hàng hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 636,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Bản chất của lời nhuận thương nghiệp là",
    "dapAn": [
      "Một phần của giá trị thặng dư được tạo ra trong quá trình sản xuất",
      "Lao động thặng dư của nhân viên ngành thương nghiệp tạo ra",
      "Khoản chênh lệch giữa giá mua và giá bán",
      "Kết quả của hoạt động đầu cơ nâng giá, bóc lột người tiêu dùng"
    ],
    "dapAnDung": 0,
    "giaiThich": "Lưu thông không tạo ra giá trị thặng dư; lợi nhuận thương nghiệp về bản chất là một phần giá trị thặng dư được tạo ra trong lĩnh vực sản xuất và được phân phối lại cho nhà tư bản thương nghiệp.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 637,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nguồn gốc của lợi tức là gì",
    "dapAn": [
      "Một phần của giá trị thặng dư",
      "Do tuần hoàn của tư bản tiền tệ và sinh ra theo công thức T – T’",
      "Do lao động thặng dư của công nhân viên ngành ngân hàng tạo ra",
      "Giá trị thặng dư do một loại hàng hoá đặc biệt là tiền tệ tạo ra"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 nêu rõ: về thực chất, lợi tức là một phần của giá trị thặng dư mà người đi vay đã thu được thông qua sử dụng tiền vay đó.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 638,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giới hạn của tỉ suất lợi tức là",
    "dapAn": [
      "Trong những hoàn cảnh bình thường, tỉ suất lợi tức thường ngang với tỉ suất lợi nhuận của tư bản sản xuất",
      "Tỉ suất lợi tức thường lớn hơn tỉ suất lợi nhuận",
      "Thấp hơn tỉ suất lợi nhuận bình quân và lớn hơn 0",
      "Tỉ suất lợi tức có khi lớn hơn, có khi lại thấp hơn tỉ suất lợi nhuận tuỳ thuộc vào quan hệ cung – cầu về vốn trên thị trường"
    ],
    "dapAnDung": 2,
    "giaiThich": "Người đi vay phải trả lợi tức từ lợi nhuận bình quân thu được, nên tỷ suất lợi tức (`z'`) phải lớn hơn 0 (để người cho vay có lợi) và nhỏ hơn tỷ suất lợi nhuận bình quân `p̄'` (để người đi vay còn giữ lại lợi nhuận doanh nghiệp).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 639,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Loại tư bản nào đạt tới trình độ cao của việc che lấp bản chất đích thực của nó?",
    "dapAn": [
      "Tư bản công nghiệp",
      "Tư bản thương nghiệp",
      "Tư bản cho vay",
      "Tư bản kinh doanh nông nghiệp"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 nêu rõ tư bản cho vay là hình thái tư bản phiến diện nhất song cũng được sùng bái nhất, vận động theo công thức `T - T'`, tạo ảo tưởng tiền đẻ ra tiền và che giấu tinh vi nhất nguồn gốc bóc lột giá trị thặng dư.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 640,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Một trong những đặc điểm của tư bản cho vay là",
    "dapAn": [
      "Từ T – T’, như vậy là không cần bóc lột giá trị thặng dư cũng có lợi tức cho nhà tư bản",
      "Tư bản cho vay độc lập với tư bản sản xuất và tư bản thương nghiệp",
      "Tách rời giữa quyền sử dụng và quyền sở hữu - che giấu việc bóc lội giá trị thặng dư một cách tinh vi nhất",
      "Không trực tiếp thuê công nhân nên lợi tức của họ thu được không phải là do bóc lột"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 nêu 3 đặc điểm của tư bản cho vay: (1) quyền sử dụng tách khỏi quyền sở hữu; (2) là hàng hóa đặc biệt; (3) là hình thái phiến diện và sùng bái nhất (`T - T'`). Các phương án A, B, D đều sai về bản chất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 643,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Địa tô chênh lệch II",
    "dapAn": [
      "Lợi nhuận siêu ngạch do sản xuất trên những ruộng đất tốt tạo ra",
      "Lợi nhuận siêu ngạch do đầu tư thêm tư bản để thâm canh, làm tăng độ màu mỡ của đất tạo ra",
      "Lợi nhuận siêu ngạch do đầu tư thêm tư bản để mở rộng diện tích canh tác tạo ra",
      "Lợi nhuận siêu ngạch do sản xuất trên những ruộng đất tốt và có vị trí thuận lợi"
    ],
    "dapAnDung": 1,
    "giaiThich": "*(Ghi chú câu gốc lỗi xuống dòng: phần đầu câu B bị dính vào cuối phương án A).* Theo Giáo trình 2021, địa tô chênh lệch II gắn với đầu tư thâm canh trên đất đã thuê.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 644,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Người được hưởng địa tô chênh lệch II là",
    "dapAn": [
      "Nhà tư bản nông nghiệp phải trả cho chủ ruộng khi còn thuê đất",
      "Nhà tư bản nông nghiệp được hưởng như một khoản tức mà người chủ đất phải trả lại cho nhà tư bản với tư cách người đã bỏ vốn đầu tư",
      "Nhà tư bản nông nghiệp được hưởng trong thời hạn thuê đất",
      "Chủ ruộng và tư bản nông nghiệp chia nhau cùng hưởng"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trong thời hạn hợp đồng thuê đất còn hiệu lực, phần lợi nhuận siêu ngạch do đầu tư thâm canh tạo ra (địa tô chênh lệch II) thuộc về nhà tư bản nông nghiệp; khi hết hạn thuê đất và ký lại hợp đồng mới, địa chủ sẽ nâng giá thuê để thu phần này.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 645,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Địa tô tuyệt đối là gì",
    "dapAn": [
      "Giá trị thặng dư mà chủ ruộng đất bóc lột trực tiếp công nhân nông nghiệp",
      "Phần giá trị thặng dư ngoài lợi nhuận bình quân khi canh tác trên tất cả các loại đất kể cả đất xấu nhất",
      "Lợi nhuận siêu ngạch thu được do đầu tư thêm các yếu tố kĩ thuật",
      "Lợi nhuận siêu ngạch thu được do sản xuất trên ruộng đất tốt và trung bình"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 định nghĩa địa tô tuyệt đối là địa tô thu được trên mọi mảnh đất cho thuê (kể cả đất xấu nhất), bằng phần chênh lệch giữa giá trị nông sản và giá cả sản xuất chung của nông sản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 647,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý nào dưới đây là đúng khi định nghĩa về tư bản?",
    "dapAn": [
      "Tư bản là giá trị mang lại giá trị thặng dư",
      "Tư bản là tiền và tư liệu sản xuất của nhà tư bản để tạo ra giá trị thặng dư",
      "Tư bản là giá trị đem lại giá trị thặng dư bằng cách bóc lột lao động làm thuê",
      "Tư bản là tiền đẻ ra tiền"
    ],
    "dapAnDung": 2,
    "giaiThich": "Đáp án C đầy đủ nhất vì vừa nêu bản chất kinh tế (\"giá trị đem lại giá trị thặng dư\") vừa nêu bản chất xã hội (\"bóc lột lao động làm thuê\") theo Giáo trình 2021.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 648,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong quá trình sản xuất giá trị thặng dư, giá trị tư liệu sản xuất đã tiêu dùng sẽ",
    "dapAn": [
      "Được tái sản xuất",
      "Không được tái sản xuất",
      "Được bù đắp",
      "Được lao động cụ thể của người sản xuất hàng hóa bảo tồn và chuyển vào giá trị sản xuất của sản phẩm mới"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 chỉ rõ bằng lao động cụ thể, người công nhân bảo tồn và chuyển nguyên vẹn giá trị tư liệu sản xuất đã tiêu dùng (`c`) vào giá trị sản phẩm mới.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 653,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tích tụ và tập trung tư bản có điểm nào giống nhau?",
    "dapAn": [
      "Có nguồn gốc trực tiếp giống nhau",
      "Có vai trò quan trọng như nhau",
      "Đều làm tăng quy mô tư bản cá biệt",
      "Đều làm tăng quy mô tư bản xã hội"
    ],
    "dapAnDung": 2,
    "giaiThich": "Cả tích tụ và tập trung tư bản đều làm tăng quy mô của tư bản cá biệt; điểm khác là tích tụ còn làm tăng tư bản xã hội còn tập trung thì không.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 654,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khẳng định nào không đúng khi cấu tạo hữu cơ của tư bản tăng lên?",
    "dapAn": [
      "Phản ánh sự phát triển của lực lượng sản xuất",
      "c tăng tuyệt đối và tương đối",
      "v không tăng",
      "v tăng tuyệt đối, giảm tương đối"
    ],
    "dapAnDung": 2,
    "giaiThich": "Khi cấu tạo hữu cơ `c/v` tăng lên phản ánh trình độ lực lượng sản xuất phát triển (A đúng), `c` tăng nhanh cả tuyệt đối và tương đối (B đúng), còn `v` vẫn có thể tăng tuyệt đối (khi quy mô sản xuất mở rộng) nhưng giảm tương đối so với `c` (D đúng, C sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 655,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Yếu tố nào dưới đây không thuộc tư bản bất biến ?",
    "dapAn": [
      "Máy móc, thiết bị, nhà xưởng",
      "Kết cấu hạ tầng sản xuất",
      "Tiền lương, tiền thưởng",
      "Điện nước, nguyên liệu"
    ],
    "dapAnDung": 2,
    "giaiThich": "Tiền lương, tiền thưởng là biểu hiện của giá trị sức lao động, thuộc tư bản khả biến (`v`); còn máy móc, kết cấu hạ tầng, điện nước, nguyên liệu là tư liệu sản xuất nên thuộc tư bản bất biến (`c`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 657,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Căn cứ để phân chia tư bản thành tư bản cố định và tư bản lưu động là",
    "dapAn": [
      "Tốc độ chu chuyển chung của tư bản",
      "Phương thức chuyển giá trị của các bộ phận tư bản sang sản phẩm",
      "Vai trò các bộ phận tư bản trong quá trình sản xuất giá trị thặng dư",
      "Sự thay đổi về lượng trong quá trình sản xuất"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 nêu rõ: xét theo phương thức chu chuyển (chuyển) giá trị của tư bản sản xuất vào giá trị sản phẩm, tư bản được chia thành tư bản cố định (chuyển dần) và tư bản lưu động (chuyển một lần toàn phần).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 658,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức nào không phải biểu hiện của giá trị thặng dư?",
    "dapAn": [
      "Lợi nhuận",
      "Địa tô",
      "Lợi tức",
      "Tiền lương"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 trình bày 3 hình thức biểu hiện của giá trị thặng dư là lợi nhuận, lợi tức và địa tô. Tiền lương là giá cả của hàng hóa sức lao động (`v`), không phải biểu hiện của giá trị thặng dư (`m`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 667,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý nào dưới đây không đúng về sản xuất giá trị thặng dư tương đối?",
    "dapAn": [
      "Ngày lao động không đổi",
      "Giá trị sức lao động không đổi",
      "Hạ thấp giá trị sức lao động",
      "Tỉ suất giá trị thặng dư thay đổi"
    ],
    "dapAnDung": 1,
    "giaiThich": "Để sản xuất giá trị thặng dư tương đối, nhà tư bản phải hạ thấp giá trị sức lao động nhằm rút ngắn thời gian lao động tất yếu. Do đó nói \"giá trị sức lao động không đổi\" là sai. **",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 668,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Học thuyết kinh tế nào của C.Mác được coi là hòn đá tảng?",
    "dapAn": [
      "Học thuyết giá trị lao động",
      "Học thuyết giá trị thặng dư",
      "Học thuyết tích luỹ tư sản",
      "Học thuyết tái sản xuất tư bản xã hội"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 khẳng định ngay phần mở đầu Chương 3: học thuyết giá trị thặng dư của C. Mác là \"hòn đá tảng trong lý luận kinh tế chính trị của C. Mác\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 670,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn ý sai về tái sản xuất giản đơn và tái sản xuất mở rộng",
    "dapAn": [
      "Tái sản xuất giản đơn là đặc trưng của nền sản xuất nhỏ",
      "Tái sản xuất giản đơn là việc tổ chức sản xuất đơn giản, không phức tạp",
      "Tái sản xuất mở rộng là đặc trưng của nền sản xuất lớn",
      "Sản phẩm thặng dư là nguồn gốc của tái sản xuất mở rộng"
    ],
    "dapAnDung": 1,
    "giaiThich": "Tái sản xuất giản đơn được phân biệt theo quy mô (lặp lại quá trình sản xuất với quy mô như cũ, toàn bộ `m` dùng cho tiêu dùng cá nhân), chứ không phải dựa vào mức độ đơn giản hay phức tạp của tổ chức sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 671,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Xác định đúng trình tự các khâu của quá trình tái sản xuất",
    "dapAn": [
      "Sản xuất - trao đổi - phân phối - tiêu dùng",
      "Sản xuất - phân phối - trao đổi - tiêu dùng",
      "Phân phối - trao đổi - sản xuất - tiêu dùng",
      "Trao đổi - tiêu dùng - phân phối - sản xuất"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo lý luận tái sản xuất xã hội của C. Mác, một chu trình tái sản xuất gồm 4 khâu theo trình tự: Sản xuất -> Phân phối -> Trao đổi -> Tiêu dùng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 672,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong 4 khâu của quá trình tái sản xuất, khâu nào giữ vai trò quyết định",
    "dapAn": [
      "Sản xuất",
      "Phân phối",
      "Trao đổi",
      "Tiêu dùng"
    ],
    "dapAnDung": 0,
    "giaiThich": "Sản xuất là khâu mở đầu và giữ vai trò quyết định đối với các khâu phân phối, trao đổi và tiêu dùng (vì có sản xuất ra sản phẩm mới có cái để phân phối, trao đổi và tiêu dùng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 673,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong các khâu của quá trình tái sản xuất, khâu nào là mục đích và là động lực",
    "dapAn": [
      "Sản xuất",
      "Phân phối",
      "Trao đổi",
      "Tiêu dùng"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tiêu dùng là mục đích cuối cùng của sản xuất, đồng thời tạo ra nhu cầu mới thúc đẩy sản xuất tiếp tục phát triển (là động lực của tái sản xuất).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 674,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thế nào là tăng trưởng kinh tế bền vững?",
    "dapAn": [
      "Là sự tăng trưởng ổn định lâu dài và tốc độ rất cao",
      "Là sự tăng trưởng tương đối cao, ổn định trong thời gian tương đối dài",
      "Sự tăng trưởng gắn liền với bảo vệ môi trường sinh thái và tiến bộ xã hội",
      "Cả b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tăng trưởng kinh tế bền vững đòi hỏi tốc độ tăng trưởng tương đối cao và ổn định trong thời gian dài (B), đồng thời phải gắn liền với bảo vệ môi trường sinh thái và tiến bộ xã hội (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 676,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ cung cầu thuộc khâu nào của quá trình tái sản xuất xã hội",
    "dapAn": [
      "Sản xuất và tiêu dùng",
      "Tiêu dùng",
      "Trao đổi",
      "Phân phối và trao đổi"
    ],
    "dapAnDung": 2,
    "giaiThich": "Quan hệ cung – cầu là quan hệ giữa người bán và người mua trên thị trường, diễn ra trực tiếp trong khâu lưu thông, trao đổi hàng hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 677,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng về lao động và sức lao động",
    "dapAn": [
      "Sức lao động chỉ là khả năng, còn lao động là sức lao động đã được tiêu dùng",
      "Sức lao động là hàng hoá, còn lao động không là hàng hoá",
      "Sức lao động có giá trị, còn lao động không có giá trị",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 phân biệt rõ: sức lao động chỉ là năng lực/khả năng lao động, còn lao động là sự tiêu dùng sức lao động; công nhân bán sức lao động (hàng hóa, có giá trị) chứ không bán lao động (không phải hàng hóa, không có giá trị).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 679,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Việc mua bán nô lệ và mua bán sức lao động quan hệ với nhau thế nào? Chọn ý đúng",
    "dapAn": [
      "Hoàn toàn khác nhau",
      "Có quan hệ với nhau",
      "Giống nhau về bản chất, chỉ khác về hình thức",
      "Cả b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Mua bán nô lệ là mua bán con người mất tự do vĩnh viễn; còn mua bán sức lao động diễn ra trên cơ sở bình đẳng pháp lý, người lao động tự do về thân thể bán khả năng lao động của mình có thời hạn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 684,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản cố định có vai trò gì?",
    "dapAn": [
      "Là nguồn gốc của giá trị thặng dư",
      "Là điều kiện để giảm giá trị hàng hoá",
      "Là điều kiện để tăng năng suất lao động",
      "Cả b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tư bản cố định (máy móc, thiết bị, công nghệ) là điều kiện để tăng năng suất lao động xã hội (C) và từ đó hạ giá trị cá biệt/giá trị hàng hóa (B). Nó không phải nguồn gốc của giá trị thặng dư (A sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 685,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản bất biến (c) và tư bản khả biến (v) thuộc phạm trù tư bản nào?",
    "dapAn": [
      "Tư bản tiền tệ",
      "Tư bản sản xuất",
      "Tư bản hàng hoá",
      "Tư bản lưu thông"
    ],
    "dapAnDung": 1,
    "giaiThich": "Sự phân chia `c` và `v` diễn ra trong giai đoạn sản xuất (tư bản sản xuất) dựa trên vai trò của từng bộ phận trong việc tạo ra giá trị thặng dư.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 686,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản cố định và tư bản lưu động thuộc phạm trù tư bản nào?",
    "dapAn": [
      "Tư bản sản xuất",
      "Tư bản tiền tệ",
      "Tư bản bất biến",
      "Tư bản ứng trước"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 nêu rõ: \"Xét theo phương thức chu chuyển giá trị của tư bản sản xuất vào giá trị sản phẩm, tư bản được chia thành các bộ phận: tư bản cố định và tư bản lưu động\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 687,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản cố định là:",
    "dapAn": [
      "Các TLSX chủ yếu như nhà xưởng, máy móc...",
      "Tư bản cố định là tư bản bất biến",
      "Giá trị của nó chuyển dần sang sản phẩm",
      "Cả a, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tư bản cố định là bộ phận tư bản sản xuất tồn tại dưới hình thái tư liệu lao động như nhà xưởng, máy móc... (A) và giá trị của nó chuyển dần từng phần vào sản phẩm theo mức độ hao mòn (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 688,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản lưu động là:",
    "dapAn": [
      "Sức lao động, nguyên vật liệu, nhiên liệu...",
      "Tham gia từng phần vào sản xuất",
      "Giá trị của nó chuyển hết sang sản phẩm sau một chu kỳ sản xuất",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tư bản lưu động bao gồm sức lao động, nguyên, nhiên, vật liệu (A), giá trị của nó được chuyển hết một lần vào giá trị sản phẩm sau một chu kỳ sản xuất (C). *(Lưu ý: phương án B \"Tham gia từng phần vào sản xuất\" thực chất phù hợp hơn với nguyên vật liệu được đưa vào từng đợt sản xuất so với tư bản cố định tham gia toàn bộ nhiều chu kỳ, nên trong bộ đề này chọn D).*",
    "ghiChu": "(Lưu ý: phương án B \"Tham gia từng phần vào sản xuất\" thực chất phù hợp hơn với nguyên vật liệu được đưa vào từng đợt sản xuất so với tư bản cố định tham gia toàn bộ nhiều chu kỳ, nên trong bộ đề này chọn D)",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 689,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản khả biến là:",
    "dapAn": [
      "Tư bản luôn luôn biến đổi",
      "Sức lao động của công nhân làm thuê",
      "Là nguồn gốc của giá trị thặng dư",
      "Cả b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, tư bản khả biến (`v`) tồn tại dưới hình thái sức lao động của công nhân làm thuê (B) và thông qua lao động trừu tượng tạo ra giá trị mới lớn hơn, là nguồn gốc trực tiếp của giá trị thặng dư (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 690,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý không đúng về các cặp phạm trù tư bản:",
    "dapAn": [
      "Chia tư bản thành tư bản bất biến và tư bản khả biến để tìm nguồn gốc giá trị thặng dư",
      "Chia tư bản thành tư bản cố định và tư bản lưu động để biết phương thức chuyển giá trị của chúng sang sản phẩm",
      "Tư bản cố định cũng là tư bản bất biến, tư bản lưu động cũng là tư bản khả biến",
      "Cả a, b đều đúng"
    ],
    "dapAnDung": 2,
    "giaiThich": "Vế đầu đúng (tư bản cố định thuộc tư bản bất biến `c`), nhưng vế sau sai vì tư bản lưu động gồm cả sức lao động (`v`) lẫn nguyên, nhiên, vật liệu (một phần của `c`), chứ không chỉ là tư bản khả biến.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 693,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các cách diễn tả dưới đây có cách nào sai không?",
    "dapAn": [
      "Giá trị mới của sản phẩm = v + m",
      "Giá trị của sản phẩm mới = v + m",
      "Giá trị của TLSX = c",
      "Giá trị của sức lao động = v"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo công thức `G = c + v + m` trong Giáo trình 2021, `v + m` là **giá trị mới của sản phẩm** (A đúng), còn **giá trị của sản phẩm mới** phải bằng `c + v + m` (tức B sai vì thiếu `c`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 694,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng trong các ý dưới đây:",
    "dapAn": [
      "Giá trị thặng dư cũng là giá trị",
      "Giá trị thặng dư và giá trị giống nhau về chất, chỉ khác nhau về lượng trong 1 hàng hoá",
      "Giá trị thặng dư là lao động thặng dư kết tinh",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giá trị thặng dư về bản chất cũng là giá trị do lao động trừu tượng kết tinh, cụ thể là lao động thặng dư kết tinh; trong một hàng hóa, giá trị thặng dư chỉ là một bộ phận của tổng giá trị nên giống về chất và khác về lượng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 696,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản bất biến (c) và tư bản khả biến (v) có vai trò thế nào trong quá trình sản xuất giá trị thặng dư? Chọn các ý không đúng dưới đây:",
    "dapAn": [
      "Tư bản bất biến (c) là điều kiện để sản xuất giá trị thặng dư",
      "Tư bản khả biến là nguồn gốc của giá trị thặng dư",
      "Cả c và v có vai trò ngang nhau trong quá trình tạo ra giá trị thặng dư",
      "Cả a và b"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 khẳng định `c` và `v` có vai trò hoàn toàn khác nhau: `c` là điều kiện cần thiết nhưng không tạo ra giá trị thặng dư (A đúng), còn `v` là nguồn gốc duy nhất tạo ra giá trị thặng dư (B đúng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 697,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Muốn tăng khối lượng giá trị thặng dư, nhà tư bản có thể sử dụng nhiều cách. Chọn các ý đúng dưới đây:",
    "dapAn": [
      "Kéo dài thời gian lao động trong ngày khi thời gian lao động cần thiết không đổi",
      "Tăng cường độ lao động khi ngày lao động không đổi",
      "Giảm giá trị sức lao động khi ngày lao động không đổi",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Vì `M = m' × V`, nhà tư bản có thể tăng `m'` bằng cách kéo dài ngày lao động (A), tăng cường độ lao động (B), hoặc giảm giá trị sức lao động để tăng thời gian lao động thặng dư (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 700,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Từ định nghĩa phương pháp sản xuất giá trị thặng dư tuyệt đối hãy xác định phương án đúng dưới đây:",
    "dapAn": [
      "Độ dài ngày lao động bằng ngày tự nhiên",
      "Độ dài ngày lao động lớn hơn không",
      "Độ dài ngày lao động bằng thời gian lao động cần thiết",
      "Độ dài ngày lao động lớn hơn thời gian lao động cần thiết"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu rõ: \"ngày lao động phải dài hơn thời gian lao động tất yếu và cũng không thể vượt giới hạn về thể chất và tinh thần của người lao động\" (do đó không thể bằng ngày tự nhiên 24h).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 701,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các luận điểm dưới đây, luận điểm nào sai?",
    "dapAn": [
      "Các Phương thức sản xuất trước CNTB bóc lột sản phẩm thặng dư trực tiếp",
      "Bóc lột sản phẩm thặng dư chỉ có ở CNTB",
      "Sản xuất giá trị thặng dư tuyệt đối là hình thái chung nhất của sản xuất giá trị thặng dư",
      "Sản xuất giá trị thặng dư tuyệt đối là điểm xuất phát để sản xuất giá trị thặng dư tương đối"
    ],
    "dapAnDung": 1,
    "giaiThich": "Bóc lột sản phẩm thặng dư đã tồn tại ở các phương thức sản xuất có giai cấp đối kháng trước CNTB như chiếm hữu nô lệ và phong kiến (A đúng). Điểm khác của CNTB là bóc lột dưới hình thái giá trị thặng dư thông qua mua bán sức lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 703,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong phương pháp sản xuất giá trị thặng dư tuyệt đối, người lao động muốn giảm thời gian lao động trong ngày còn nhà tư bản lại muốn kéo dài thời gian lao động trong ngày. Giới hạn tối thiểu của ngày lao động là bao nhiêu?",
    "dapAn": [
      "Đủ bù đắp giá trị sức lao động của công nhân",
      "Bằng thời gian lao động cần thiết",
      "Do nhà tư bản quy định",
      "Lớn hơn thời gian lao động cần thiết"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, ngày lao động dưới CNTB phải dài hơn thời gian lao động tất yếu (cần thiết) thì nhà tư bản mới thu được giá trị thặng dư; nếu chỉ bằng thời gian lao động cần thiết thì không có `m`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 704,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phương pháp sản xuất giá trị thặng dư tuyệt đối có những hạn chế. Chọn ý đúng trong các nhận xét dưới đây:",
    "dapAn": [
      "Gặp phải sự phản kháng quyết liệt của công nhân",
      "Năng suất lao động không thay đổi",
      "Không thoả mãn khát vọng giá trị thặng dư của nhà tư bản",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 chỉ ra hạn chế của phương pháp tuyệt đối: ngày lao động bị giới hạn sinh lý, gặp sự đấu tranh quyết liệt của công nhân (A), năng suất lao động không đổi (B), nên không đáp ứng mãi khát vọng tăng `m` vô hạn của nhà tư bản (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 705,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Những nhận xét dưới đây về phương pháp sản xuất giá trị thặng dư tuyệt đối, nhận xét nào là không đúng?",
    "dapAn": [
      "Chủ yếu áp dụng ở giai đoạn đầu của CNTB khi kỹ thuật còn thủ công lạc hậu",
      "Giá trị sức lao động không thay đổi",
      "Ngày lao động không thay đổi",
      "Thời gian lao động thặng dư thay đổi"
    ],
    "dapAnDung": 2,
    "giaiThich": "Bản chất của phương pháp sản xuất giá trị thặng dư tuyệt đối là **kéo dài ngày lao động** (ngày lao động thay đổi), trong khi thời gian lao động tất yếu và giá trị sức lao động không đổi.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 706,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Những ý kiến dưới đây về phương pháp sản xuất giá trị thặng dư tương đối, ý kiến nào đúng?",
    "dapAn": [
      "Ngày lao động không đổi",
      "Thời gian lao động cần thiết và giá trị sức lao động thay đổi",
      "Hạ thấp giá trị sức lao động",
      "Cả a, b, c đều đúng"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong sản xuất giá trị thặng dư tương đối, độ dài ngày lao động giữ nguyên (A), nhưng nhờ tăng NSLĐ xã hội làm hạ thấp giá trị sức lao động (C), rút ngắn thời gian lao động tất yếu và kéo dài thời gian lao động thặng dư (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 708,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng về đặc điểm của giá trị thặng dư siêu ngạch trong sản xuất công nghiệp:",
    "dapAn": [
      "Không cố định ở doanh nghiệp nào.",
      "Chỉ có ở doanh nghiệp có năng suất cá biệt cao hơn năng suất lao động xã hội",
      "Là động lực trực tiếp, mạnh mẽ của các nhà tư bản",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu rõ giá trị thặng dư siêu ngạch là hiện tượng tạm thời ở từng xí nghiệp cá biệt (không cố định ở doanh nghiệp nào - A), chỉ xuất hiện ở doanh nghiệp có NSLĐ cá biệt cao hơn NSLĐ xã hội (B), và là động lực mạnh nhất thúc đẩy nhà tư bản cải tiến kỹ thuật (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 709,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị thặng dư tương đối và giá trị thặng dư siêu ngạch giống nhau ở những điểm nào?",
    "dapAn": [
      "Đều dựa trên tiền đề tăng NSLĐ.",
      "Rút ngắn thời gian lao động cần thiết",
      "Kéo dài thời gian lao động thặng dư.",
      "Cả a, b và c."
    ],
    "dapAnDung": 3,
    "giaiThich": "Cả hai phương pháp đều dựa trên cơ sở tăng năng suất lao động, qua đó rút ngắn thời gian lao động tất yếu (cá biệt hoặc xã hội) để kéo dài thời gian lao động thặng dư.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 714,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nếu nhà tư bản trả công theo đúng giá trị sức lao động thì có còn bóc lột giá trị thặng dư không?",
    "dapAn": [
      "Không",
      "Có",
      "Bị lỗ vốn",
      "Hoà vốn"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 chỉ rõ: dù nhà tư bản tuân thủ trao đổi ngang giá (trả công đúng bằng giá trị sức lao động), giá trị thặng dư vẫn được tạo ra nhờ giá trị sử dụng đặc biệt của sức lao động tạo ra giá trị mới lớn hơn giá trị bản thân nó.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 719,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý không đúng về lợi nhuận và giá trị thặng dư.",
    "dapAn": [
      "Bản chất của lợi nhuận là giá trị thặng dư",
      "Lợi nhuận và giá trị thặng dư luôn luôn bằng nhau",
      "Giá trị thặng dư được hình thành từ sản xuất còn lợi nhuận hình thành trên thị trường",
      "Cả a và c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 chỉ ra về lượng, `p` và `m` chỉ bằng nhau khi hàng hóa bán đúng giá trị; trên thị trường giá cả lên xuống quanh giá trị nên `p` có thể lớn hơn, nhỏ hơn hoặc bằng `m`, không phải luôn luôn bằng nhau.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 720,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng về tỷ suất lợi nhuận và tỷ suất giá trị thặng dư",
    "dapAn": [
      "p' < m'",
      "m' nói lên thực chất mức độ bóc lột",
      "p' chỉ ra nơi đầu tư có lợi cho nhà tư bản",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Do `p' = m/(c+v)` còn `m' = m/v` nên luôn có `p' < m'` (A); `m'` phản ánh trình độ bóc lột (B), còn `p'` phản ánh mức doanh lợi giúp nhà tư bản chọn ngành đầu tư có lợi (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 721,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chi phí TBCN là:",
    "dapAn": [
      "Tổng số tiền nhà tư bản ứng ra",
      "Số tiền nhà tư bản mua máy móc, nguyên vật liệu",
      "Chi phí về TLSX và sức lao động",
      "Chi phí tư bản (c) và (v)"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu công thức chi phí sản xuất TBCN `k = c + v`. Phương án A sai vì tư bản ứng trước `K` có thể lớn hơn phần `c` khấu hao trong 1 năm.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 722,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng về tư bản bất biến, tư bản khả biến, tư bản cố định, tư bản lưu động:",
    "dapAn": [
      "Tư bản bất biến không thay đổi về lượng trong quá trình sản xuất.",
      "Tư bản cố định là một bộ phận của tư bản bất biến",
      "Tư bản khả biến là một bộ phận của tư bản lưu động.",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tư bản bất biến không đổi về lượng trong quá trình sản xuất (A); tư bản cố định là một bộ phận của tư bản bất biến (B); tư bản khả biến (`v`) cùng với nguyên nhiên vật liệu hợp thành tư bản lưu động nên `v` là một bộ phận của tư bản lưu động (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 723,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng trong các nhận xét dưới đây:",
    "dapAn": [
      "Phạm trù tư bản bất biến rộng hơn phạm trù tư bản cố định",
      "Phạm trù tư bản khả biến hẹp hơn phạm trù tư bản lưu động.",
      "Tư bản cố định không thay đổi về lượng trong quá trình sản xuất.",
      "Cả a, b, c đều đúng."
    ],
    "dapAnDung": 3,
    "giaiThich": "Tư bản bất biến (`c`) bao gồm cả tư bản cố định và nguyên nhiên vật liệu nên rộng hơn tư bản cố định (A); tư bản lưu động gồm `v` và nguyên nhiên vật liệu nên `v` hẹp hơn tư bản lưu động (B); tư bản cố định thuộc `c` nên giá trị không đổi về lượng trong sản xuất (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 724,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền công danh nghĩa phụ thuộc các nhân tố nào?",
    "dapAn": [
      "Trình độ chuyên môn và kinh nghiệm của người lao động",
      "Mức độ phức tạp hay giản đơn của công việc.",
      "Quan hệ cung cầu về hàng hoá sức lao động",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Mức tiền công danh nghĩa chịu ảnh hưởng bởi trình độ chuyên môn, kinh nghiệm (A), tính chất giản đơn hay phức tạp của công việc (B) và quan hệ cung – cầu sức lao động trên thị trường (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 725,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Những ý kiến dưới đây về sản xuất giá trị thặng dư của CNTB ngày nay, nhận xét nào đúng?",
    "dapAn": [
      "Máy móc thiết bị hiện đại thay thế lao động sống nhiều hơn.",
      "Tăng NSLĐ và khối lượng giá trị thặng dư",
      "Tỷ suất giá trị thặng dư tăng lên.",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong CNTB hiện đại, tự động hóa và máy móc hiện đại thay thế nhiều lao động sống (A), thúc đẩy NSLĐ tăng mạnh làm khối lượng và tỷ suất giá trị thặng dư ngày càng tăng cao (B, C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 727,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu là nguồn gốc của tích luỹ tư bản:",
    "dapAn": [
      "Tài sản kế thừa.",
      "Lợi nhuận",
      "Của cải tiết kiệm của nhà tư bản",
      "Cả a, b và c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 khẳng định nguồn gốc duy nhất của tích lũy tư bản là giá trị thặng dư, mà lợi nhuận là hình thái biểu hiện của giá trị thặng dư (không phải tài sản kế thừa hay của cải tiết kiệm).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 728,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Để có thể tăng quy mô tích luỹ, các nhà tư bản sử dụng nhiều biện pháp. Biện pháp nào đúng?",
    "dapAn": [
      "Tăng m'",
      "Giảm v",
      "Tăng NSLĐ",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu các biện pháp tăng quy mô tích lũy gồm nâng cao tỷ suất giá trị thặng dư `m'` (A), cắt giảm tiền công/giá trị sức lao động `v` (B), và tăng năng suất lao động xã hội (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 729,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quy luật chung của tích luỹ tư bản là gì? ý nào sau đây không đúng:",
    "dapAn": [
      "Giai cấp tư sản ngày càng giàu có, mâu thuẫn trong CNTB tăng lên.",
      "Cấu tạo hữu cơ của tư bản tăng lên",
      "Tích tụ và tập trung tư bản tăng lên",
      "Quá trình bần cùng hoá giai cấp vô sản."
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 nêu 3 hệ quả mang tính quy luật của tích lũy tư bản gồm: (1) tăng cấu tạo hữu cơ của tư bản (B), (2) tăng tích tụ và tập trung tư bản (C), và (3) làm tăng chênh lệch thu nhập / bần cùng hóa giai cấp công nhân (D). Phương án A không phải một trong ba nội dung quy luật/hệ quả kinh tế trực tiếp được liệt kê.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 730,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tích tụ tư bản là:",
    "dapAn": [
      "Là tăng quy mô tư bản cá biệt bằng cách tư bản hoá giá trị thặng dư",
      "Là kết quả trực tiếp của tích luỹ tư bản",
      "Làm cho tư bản xã hội tăng",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu rõ: tích tụ tư bản là sự tăng quy mô tư bản cá biệt bằng cách tư bản hóa giá trị thặng dư (A), là kết quả trực tiếp của tích lũy tư bản (B), và làm tăng đồng thời quy mô tư bản xã hội (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 731,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tập trung tư bản là gì? ý nào sau đây là sai:",
    "dapAn": [
      "Là sự hợp nhất nhiều tư bản cá biệt nhỏ thành một tư bản cá biệt lớn",
      "Làm cho tư bản xã hội tăng",
      "Phản ánh quan hệ trực tiếp các nhà tư bản với nhau",
      "Cả a và c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 khẳng định tập trung tư bản là sự hợp nhất các tư bản cá biệt sẵn có (A, C đúng), nên chỉ làm tăng quy mô tư bản cá biệt mà **không** làm tăng quy mô tư bản xã hội (B sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 733,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tích tụ và tập trung tư bản khác nhau ở:",
    "dapAn": [
      "Nguồn gốc trực tiếp của tư bản tích tụ và tập trung.",
      "Tích tụ tư bản vừa làm tăng quy mô tư bản cá biệt vừa làm tăng quy mô tư bản xã hội.",
      "Tập trung tư bản chỉ làm tăng quy mô tư bản cá biệt, không làm tăng quy mô tư bản xã hội.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, tích tụ và tập trung tư bản khác nhau cả về nguồn gốc trực tiếp (từ `m` hay từ các tư bản cá biệt sẵn có - A) lẫn tác động tới quy mô tư bản xã hội (B, C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 735,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cách diễn đạt dưới đây các ý nào đúng?",
    "dapAn": [
      "Tiền công phụ thuộc vào giá trị sức lao động",
      "Giá trị sức lao động phụ thuộc vào giá trị tư liệu tiêu dùng và dịch vụ.",
      "Giá trị tư liệu tiêu dùng và dịch vụ phụ thuộc vào tiền công của người lao động làm việc trong các ngành đó.",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tiền công (giá cả sức lao động) phụ thuộc vào giá trị sức lao động (A); giá trị sức lao động được đo bằng giá trị tư liệu tiêu dùng và dịch vụ (B); và giá trị tư liệu tiêu dùng lại chịu tác động của chi phí tiền công trong các ngành sản xuất ra chúng (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 736,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nguồn trực tiếp của tập trung tư bản là:",
    "dapAn": [
      "Giá trị thặng dư",
      "Tư bản có sẵn trong xã hội",
      "Tiền tiết kiệm trong dân cư",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Tập trung tư bản hình thành bằng cách hợp nhất, sáp nhập các tư bản cá biệt có sẵn trong xã hội (không phải trực tiếp từ `m` như tích tụ).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 737,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tích tụ tư bản không có nguồn trực tiếp từ:",
    "dapAn": [
      "Giá trị thặng dư",
      "Lợi nhuận",
      "Các tư bản cá biệt",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Tích tụ tư bản có nguồn trực tiếp từ giá trị thặng dư (lợi nhuận được tư bản hóa), không phải từ việc hợp nhất các tư bản cá biệt sẵn có (đây là nguồn của tập trung tư bản).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 738,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ giữa tích tụ và tập trung tư bản. Chọn các ý đúng:",
    "dapAn": [
      "Tích tụ tư bản làm cho cạnh tranh gay gắt hơn dẫn đến tập trung tư bản nhanh hơn.",
      "Tập trung tư bản tạo điều kiện tăng cường bóc lột giá trị thặng dư nên đẩy nhanh tích tụ tư bản.",
      "Cả tích tụ và tập trung tư bản đều thúc đẩy quá trình tích luỹ tư bản.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tích tụ và tập trung tư bản tác động qua lại thúc đẩy lẫn nhau: tích tụ làm quy mô doanh nghiệp lớn lên, cạnh tranh gay gắt hơn dẫn đến tập trung (A); tập trung tạo thực lực lớn hơn để thu nhiều `m`, đẩy nhanh tích tụ (B); cả hai đều thúc đẩy tích lũy tư bản (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 739,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các quan hệ dưới đây, quan hệ nào thuộc phạm trù cấu tạo kỹ thuật của tư bản?",
    "dapAn": [
      "Phản ánh mặt hiện vật của tư bản",
      "Phản ánh mặt giá trị của tư bản",
      "Quan hệ giữa tư bản bất biến và tư bản khả biến.",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 nêu rõ: nếu quan sát qua hình thái hiện vật thì tỷ lệ giữa số lượng tư liệu sản xuất và số lượng sức lao động là cấu tạo kỹ thuật của tư bản; còn mặt giá trị (`c/v`) thuộc cấu tạo giá trị/hữu cơ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 740,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các quan hệ dưới đây, quan hệ nào không thuộc phạm trù cấu tạo giá trị của tư bản?",
    "dapAn": [
      "Quan hệ giữa tư bản bất biến và tư bản khả biến.",
      "Phản ánh mặt hiện vật của tư bản",
      "Tỷ lệ về số lượng giá trị giữa tư bản bất biến và tư bản khả biến để tiến hành sản xuất",
      "Phản ánh mặt giá trị của tư bản"
    ],
    "dapAnDung": 1,
    "giaiThich": "Mặt hiện vật thuộc phạm trù cấu tạo kỹ thuật, còn cấu tạo giá trị phản ánh tỷ lệ về lượng giá trị giữa tư bản bất biến (`c`) và tư bản khả biến (`v`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 741,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các quan hệ dưới đây, hãy nhận dạng quan hệ nào thuộc phạm trù cấu tạo hữu cơ của tư bản.",
    "dapAn": [
      "Quan hệ giữa TLSX và sức lao động sử dụng TLSX đó",
      "Quan hệ giữa tư bản bất biến và tư bản khả biến",
      "Phản ánh mặt hiện vật của tư bản và mặt giá trị của tư bản",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 định nghĩa cấu tạo hữu cơ của tư bản là cấu tạo giá trị (`c/v` - B) do cấu tạo kỹ thuật (quan hệ hiện vật giữa TLSX và sức lao động - A) quyết định và phản ánh sự biến đổi của cấu tạo kỹ thuật, thống nhất cả hai mặt hiện vật và giá trị (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 743,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thời gian chu chuyển của tư bản gồm thời gian sản xuất và thời gian lưu thông. Thời gian sản xuất không gồm ?",
    "dapAn": [
      "Thời gian lao động",
      "Thời gian tiêu thụ hàng hoá",
      "Thời gian dự trữ sản xuất",
      "Thời gian gián đoạn lao động"
    ],
    "dapAnDung": 1,
    "giaiThich": "Thời gian sản xuất gồm thời gian lao động, thời gian gián đoạn lao động và thời gian dự trữ sản xuất. Thời gian tiêu thụ (bán) hàng hóa thuộc thời gian lưu thông.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 745,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Những yếu tố dưới đây, yếu tố nào không thuộc tư bản cố định",
    "dapAn": [
      "Nguyên vật liệu, điện, nước dùng cho sản xuất",
      "Các phương tiện vận tải",
      "Máy móc, nhà xưởng",
      "Cả b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Nguyên vật liệu, điện, nước chuyển toàn bộ giá trị một lần vào sản phẩm sau mỗi chu kỳ nên thuộc tư bản lưu động; phương tiện vận tải, máy móc, nhà xưởng thuộc tư bản cố định.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 746,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các yếu tố dưới đây, yếu tố nào thuộc tư bản lưu động",
    "dapAn": [
      "Đất đai làm mặt bằng sản xuất",
      "Máy móc, nhà xưởng",
      "Tiền lương",
      "Cả a và b"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, tư bản lưu động gồm giá trị sức lao động (tiền lương) và nguyên, nhiên, vật liệu. Đất đai, máy móc, nhà xưởng thuộc tư bản cố định.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 750,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chi phí thực tế của xã hội để sản xuất hàng hoá là:",
    "dapAn": [
      "Chi phí lao động sống và lao động quá khứ",
      "Chi phí tư bản bất biến và tư bản khả biến",
      "Chi phí sức lao động của toàn xã hội",
      "Chi phí về tiền vốn, máy móc, nguyên liệu"
    ],
    "dapAnDung": 0,
    "giaiThich": "Chi phí thực tế của xã hội để sản xuất hàng hóa chính là tổng lượng lao động xã hội cần thiết (gồm lao động quá khứ `c` và lao động sống `v + m`) tạo nên giá trị hàng hóa `G = c + v + m`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 751,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chi phí thực tế của xã hội tạo ra:",
    "dapAn": [
      "Tạo ra sản phẩm cần thiết và sản phẩm thặng dư",
      "Tạo ra giá trị thặng dư",
      "Tạo ra giá trị hàng hoá",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Hao phí lao động thực tế của xã hội (lao động quá khứ `c` + lao động sống `v + m`) tạo ra toàn bộ giá trị hàng hóa (`G`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 752,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chi phí thực tế của xã hội và chi phí sản xuất TBCN, chọn các ý đúng trong các ý dưới đây:",
    "dapAn": [
      "Chi phí thực tế của xã hội là chi phí về lao động xã hội cần thiết",
      "Chi phí sản xuất TBCN là chi phí tư bản bất biến và khả biến",
      "Chi phí sản xuất TBCN nhỏ hơn chi phí thực tế của xã hội",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Chi phí thực tế của xã hội là hao phí lao động xã hội cần thiết (`c + v + m` - A), còn chi phí sản xuất TBCN chỉ là chi phí tư bản (`k = c + v` - B), nên chi phí sản xuất TBCN luôn nhỏ hơn chi phí thực tế của xã hội một lượng bằng `m` (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 753,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tỷ suất lợi nhuận phản ánh:",
    "dapAn": [
      "Trình độ bóc lột của tư bản",
      "Nghệ thuật quản lý của tư bản",
      "Hiệu quả của tư bản đầu tư",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 nêu rõ: tỷ suất lợi nhuận (`p'`) phản ánh mức doanh lợi (hiệu quả) đầu tư tư bản, còn `m'` phản ánh trình độ bóc lột.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 754,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá cả sản xuất được xác định theo công thức nào?",
    "dapAn": [
      "c + v + m",
      "c + v",
      "k + p",
      "k + p̄"
    ],
    "dapAnDung": 3,
    "giaiThich": "*(Ghi chú câu gốc lỗi mất dấu gạch ngang trên chữ `p̄`, làm hai phương án C và D đều in thành `k + p`).* Theo Giáo trình 2021, công thức giá cả sản xuất là `GCSX = k + p̄` (chi phí sản xuất cộng với lợi nhuận bình quân).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 755,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lợi nhuận thương nghiệp có được là do bán hàng hoá với mức giá:",
    "dapAn": [
      "Cao hơn giá trị",
      "Bằng giá trị",
      "Bằng chi phí sản xuất TBCN",
      "Thấp hơn giá trị"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, nhà tư bản công nghiệp bán hàng hóa cho nhà tư bản thương nghiệp với giá thấp hơn giá trị (cao hơn chi phí sản xuất), để nhà tư bản thương nghiệp bán ra đúng **bằng giá trị** của hàng hóa và thu được lợi nhuận thương nghiệp.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 756,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chi phí lưu thông thuần tuý gồm những bộ phận nào?",
    "dapAn": [
      "Chi phí xây dựng của hàng",
      "Tiền lương trả nhân viên",
      "Chi phí cho quảng cáo",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Chi phí lưu thông thuần túy là những chi phí gắn với quá trình mua bán thuần túy (làm thay đổi hình thái giá trị từ hàng sang tiền), không làm tăng giá trị hàng hóa, gồm chi phí xây dựng/thuê cửa hàng, tiền lương nhân viên bán hàng, chi phí quảng cáo, sổ sách.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 757,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản cho vay không ra đời từ:",
    "dapAn": [
      "Tư bản tiền tệ",
      "Tư bản công nghiệp",
      "Tư bản thương nghiệp",
      "Cả b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tư bản cho vay hình thành trực tiếp từ lượng **tư bản tiền tệ** nhàn rỗi tạm thời trong xã hội (không trực tiếp xuất thân từ tư bản công nghiệp hay tư bản thương nghiệp đang vận động sản xuất, kinh doanh hàng hóa). *(Ghi chú: về nguồn gốc sâu xa, lượng tiền nhàn rỗi đó vẫn phát sinh trong quá trình tuần hoàn của tư bản công nghiệp và thương nghiệp).*",
    "ghiChu": "(Ghi chú: về nguồn gốc sâu xa, lượng tiền nhàn rỗi đó vẫn phát sinh trong quá trình tuần hoàn của tư bản công nghiệp và thương nghiệp)",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 758,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lợi tức là một phần của:",
    "dapAn": [
      "Lợi nhuận",
      "Lợi nhuận siêu ngạch",
      "Lợi nhuận bình quân",
      "Lợi nhuận ngân hàng"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích đúng định nghĩa trong Giáo trình 2021: \"lợi tức là một phần của lợi nhuận bình quân mà người đi vay phải trả cho người cho vay\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 759,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lợi nhuận bình quân phụ thuộc vào",
    "dapAn": [
      "Tỷ suất lợi nhuận bình quân",
      "Tỷ suất lợi nhuận",
      "Tỷ suất giá trị thặng dư",
      "Tỷ suất lợi tức"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo công thức `p̄ = p̄' × K` trong Giáo trình 2021, với các tư bản ứng trước (`K`) bằng nhau, lợi nhuận bình quân phụ thuộc trực tiếp vào tỷ suất lợi nhuận bình quân (`p̄'`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 760,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thị giá cổ phiếu phụ thuộc vào",
    "dapAn": [
      "Mệnh giá cổ phiếu và lợi tức cổ phần",
      "Lợi tức cổ phần và lãi suất tiền gửi ngân hàng",
      "Lãi suất tiền gửi ngân hàng và mệnh giá cổ phiếu",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Thị giá cổ phiếu (giá cả tư bản giả) tỷ lệ thuận với cổ tức (lợi tức cổ phần) dự kiến nhận được và tỷ lệ nghịch với tỷ suất lợi tức (lãi suất) tiền gửi ngân hàng: `Thị giá cổ phiếu = Cổ tức / Lãi suất tiền gửi ngân hàng`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 763,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Địa tô chênh lệch I thu được trên:",
    "dapAn": [
      "Ruộng đất có độ màu mỡ trung bình",
      "Ruộng đất tốt",
      "Ruộng đất ở vị trí thuận lợi",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, địa tô chênh lệch I thu được trên những ruộng đất có độ màu mỡ tự nhiên trung bình và tốt (so với đất xấu nhất) hoặc có vị trí địa lý, điều kiện tự nhiên thuận lợi.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 765,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Loại ruộng đất nào chỉ có địa tô tuyệt đối?",
    "dapAn": [
      "Ruộng tốt",
      "Ruộng trung bình",
      "Ruộng có vị trí thuận lợi",
      "Ruộng xấu"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ruộng đất xấu nhất (có điều kiện tự nhiên và vị trí kém nhất) không có phần lợi nhuận siêu ngạch chênh lệch nên không có địa tô chênh lệch, mà chỉ phải nộp địa tô tuyệt đối do độc quyền tư hữu ruộng đất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 766,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Địa tô tuyệt đối có ở loại ruộng đất nào?",
    "dapAn": [
      "Ruộng đất tốt",
      "Ruộng đất trung bình",
      "Ruộng đất xấu",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu rõ địa tô tuyệt đối là địa tô thu được trên mọi mảnh đất cho thuê (tốt, trung bình hay xấu), không kể độ màu mỡ tự nhiên thuận lợi hay do thâm canh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 767,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Loại ruộng đất nào có địa tô tuyệt đối và địa tô chênh lệch?",
    "dapAn": [
      "Ruộng đất tốt",
      "Ruộng đất trung bình",
      "Ruộng đất có vị trí thuận lợi",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Mọi loại đất cho thuê đều có địa tô tuyệt đối; ngoài ra những ruộng đất tốt, trung bình hoặc ở vị trí thuận lợi đều tạo ra năng suất cao hơn đất xấu nhất nên có thêm địa tô chênh lệch.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 768,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá cả ruộng đất phụ thuộc các nhân tố nào?",
    "dapAn": [
      "Độ màu mỡ của đất",
      "Vị trí của đất",
      "Mức địa tô của đất",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo công thức trong Giáo trình 2021, giá cả đất đai phụ thuộc trực tiếp vào mức địa tô của đất (C) và tỷ suất lợi tức tiền gửi ngân hàng; trong đó mức địa tô lại chịu tác động bởi độ màu mỡ (A) và vị trí của đất (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 769,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong CNTB giá cả đất đai ngày càng tăng lên vì:",
    "dapAn": [
      "Tỷ suất lợi tức có xu hướng giảm",
      "Đất đai ngày càng khan hiếm",
      "Địa tô ngày càng tăng",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Từ công thức `Giá cả đất đai = Địa tô / Tỷ suất lợi tức nhận gửi của ngân hàng`, khi tỷ suất lợi tức có xu hướng giảm (A), đất đai ngày càng khan hiếm (B) và địa tô ngày càng tăng (C), giá cả đất đai tất yếu tăng lên.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 770,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng trong các ý dưới đây",
    "dapAn": [
      "Tư bản cho vay là tư bản tiềm thế",
      "Tư bản ngân hàng là tư bản tiềm thế",
      "Tư bản ngân hàng là tư bản hoạt động",
      "Cả a và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tư bản cho vay là tư bản tiềm thế (vốn nhàn rỗi chưa trực tiếp đưa vào sản xuất kinh doanh), còn tư bản ngân hàng trực tiếp thực hiện nghiệp vụ kinh doanh tiền tệ, tín dụng nên là tư bản hoạt động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 771,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng trong các ý dưới đây:",
    "dapAn": [
      "Địa tô chênh lệch gắn với độc quyền tư hữu ruộng đất",
      "Địa tô chênh lệch gắn với độc quyền kinh doanh trong nông nghiệp",
      "Địa tô tuyệt đối gắn với độc quyền kinh doanh trong nông nghiệp",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Địa tô chênh lệch phát sinh từ độc quyền **kinh doanh** nông nghiệp trên ruộng đất có hạn (B đúng); còn địa tô tuyệt đối mới gắn với độc quyền **tư hữu** ruộng đất (A và C bị đảo ngược khái niệm nên đều sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 772,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ý nào trong các ý dưới đây không đúng?",
    "dapAn": [
      "Tư bản cho vay là tư bản tiềm thế",
      "Tư bản ngân hàng là tư bản tiềm thế",
      "Tư bản ngân hàng là tư bản hoạt động",
      "Cả a và c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Tư bản ngân hàng là tư bản đang hoạt động kinh doanh tiền tệ, tín dụng (C đúng), không phải tư bản tiềm thế (tính chất này thuộc về tư bản cho vay - A đúng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 773,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi tỷ suất giá trị thặng dư không đổi thì tỷ suất lợi nhuận phụ thuộc vào:",
    "dapAn": [
      "Cấu tạo kỹ thuật của tư bản",
      "Cấu tạo giá trị của tư bản",
      "Cấu tạo hữu cơ của tư bản",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu cấu tạo hữu cơ của tư bản (`c/v`) ảnh hưởng ngược chiều đến tỷ suất lợi nhuận; mà cấu tạo hữu cơ chính là cấu tạo giá trị phản ánh sự biến đổi của cấu tạo kỹ thuật, nên cả ba mặt này đều có liên hệ với tỷ suất lợi nhuận.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 776,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thị giá cổ phiếu không phụ thuộc vào các yếu tố nào?",
    "dapAn": [
      "Mệnh giá cổ phiếu",
      "Lợi tức cổ phần",
      "Lãi suất tiền gửi ngân hàng",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Thị giá cổ phiếu trên thị trường chứng khoán phụ thuộc vào cổ tức (lợi tức cổ phần) và lãi suất tiền gửi ngân hàng (cùng cung – cầu thị trường), không phụ thuộc vào mệnh giá danh nghĩa ghi trên cổ phiếu.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 777,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Những ý kiến nào dưới đây không đúng?",
    "dapAn": [
      "Lợi tức nhỏ hơn lợi nhuận bình quân",
      "Lợi nhuận thương nghiệp bằng lợi nhuận bình quân",
      "Địa tô là một phần của lợi nhuận bình quân",
      "Cả a và b"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 khẳng định địa tô là phần giá trị thặng dư còn lại **ngoài** lợi nhuận bình quân (sau khi đã khấu trừ lợi nhuận bình quân), không phải một phần của lợi nhuận bình quân. Các ý A, B đều đúng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 778,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá cả ruộng đất không phụ thuộc trực tiếp vào:",
    "dapAn": [
      "Độ màu mỡ của đất",
      "Mức địa tô của đất",
      "Tỷ suất lợi tức tiền gửi ngân hàng",
      "Cả b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo công thức trong Giáo trình 2021 (`Giá cả đất đai = Địa tô / Tỷ suất lợi tức nhận gửi của ngân hàng`), giá cả ruộng đất phụ thuộc trực tiếp vào mức địa tô (B) và tỷ suất lợi tức tiền gửi ngân hàng (C), chứ không trực tiếp phụ thuộc vào độ màu mỡ tự nhiên của đất trong công thức tính.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 779,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mệnh đề nào không đúng dưới đây:",
    "dapAn": [
      "Cổ phiếu và đất tự nhiên đều không có giá trị",
      "Giá cả của đất là địa tô được tư bản hoá",
      "Giá cổ phiếu chỉ phụ thuộc vào mệnh giá cổ phiếu",
      "Giá cả ruộng đất và cổ phiếu đều phụ thuộc vào tỷ suất lợi tức tiền gửi ngân hàng"
    ],
    "dapAnDung": 2,
    "giaiThich": "Thị giá cổ phiếu phụ thuộc vào lợi tức cổ phần và lãi suất tiền gửi ngân hàng, không phụ thuộc vào mệnh giá. Các mệnh đề A, B, D đều đúng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 781,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong giai đoạn CNTB tự do cạnh tranh, quy luật giá trị thặng dư biểu hiện thành",
    "dapAn": [
      "Quy luật giá cả sản xuất",
      "Quy luật tích luỹ tư bản",
      "Quy luật tỷ suất lợi nhuận bình quân",
      "Quy luật lợi nhuận độc quyền cao"
    ],
    "dapAnDung": 2,
    "giaiThich": "Khi tư bản tự do di chuyển giữa các ngành, giá trị thặng dư biểu hiện thành lợi nhuận bình quân, do đó quy luật giá trị thặng dư biểu hiện thành quy luật tỷ suất lợi nhuận bình quân (còn quy luật giá trị biểu hiện thành quy luật giá cả sản xuất - A).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 783,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tỷ suất lợi tức thay đổi trong phạm vi nào?",
    "dapAn": [
      "Lớn hơn không (z' >0)",
      "Bằng tỷ suất lợi nhuận bình quân (z' = p')",
      "Lớn hơn tỷ suất lợi nhuận bình quân (z' > p')",
      "Cả a, b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trong điều kiện bình thường, tỷ suất lợi tức vận động trong giới hạn `0 < z' < p̄'` (lớn hơn 0 và nhỏ hơn tỷ suất lợi nhuận bình quân). Các phương án B (`z' = p̄'`) và C (`z' > p̄'`) đều sai vì khi đó người đi vay không còn lợi nhuận doanh nghiệp.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 784,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sự phân chia giá trị thặng dư giữa tư bản công nghiệp và tư bản thương nghiệp dựa vào đâu?",
    "dapAn": [
      "Khối lượng giá trị thặng dư",
      "Tỷ suất giá trị thặng dư",
      "Tỷ suất lợi nhuận",
      "Tỷ suất lợi nhuận bình quân"
    ],
    "dapAnDung": 3,
    "giaiThich": "Cả tư bản công nghiệp và tư bản thương nghiệp đều tham gia quá trình bình quân hóa tỷ suất lợi nhuận; phần giá trị thặng dư nhượng lại cho tư bản thương nghiệp được phân chia sao cho cả hai bên đều thu được tỷ suất lợi nhuận bình quân.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 785,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu là sự khác nhau giữa địa tô phong kiến và địa tô TBCN?",
    "dapAn": [
      "Địa tô phong kiến dựa trên cưỡng bức siêu kinh tế",
      "Địa tô TBCN dựa trên quan hệ kinh tế",
      "Địa tô phong kiến là toàn bộ sản phẩm thặng dư của nông dân",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Địa tô phong kiến dựa trên cưỡng bức siêu kinh tế (A) và chiếm đoạt toàn bộ sản phẩm thặng dư, đôi khi cả sản phẩm tất yếu của nông dân (C); còn địa tô TBCN dựa trên quan hệ kinh tế tự do thỏa thuận qua hợp đồng thuê đất giữa 3 giai cấp (địa chủ – tư bản nông nghiệp – công nhân nông nghiệp) và chỉ là phần giá trị thặng dư dôi ra ngoài lợi nhuận bình quân (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 786,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mua bán ruộng đất và mua bán cổ phiếu có điểm gì giống nhau",
    "dapAn": [
      "Đều không dựa trên cơ sở giá trị",
      "Đều do quan hệ cung cầu chi phối",
      "Đều phụ thuộc vào tỷ suất lợi tức tiền gửi ngân hàng",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Cả đất tự nhiên và cổ phiếu đều không do lao động tạo ra nên không có giá trị nội tại (A), giá cả mua bán đều chịu tác động của cung – cầu (B) và đều tỷ lệ nghịch với tỷ suất lợi tức tiền gửi ngân hàng (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 787,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong các mệnh đề dưới đây hãy chọn các mệnh đề đúng:",
    "dapAn": [
      "Giá trị hàng hoá do lao động sống và lao động quá khứ hợp thành.",
      "Lao động sống tạo ra giá trị thặng dư",
      "Lao động sống là nguồn gốc của giá trị thặng dư và giá trị",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giá trị hàng hóa (`c + v + m`) gồm lao động quá khứ (`c`) và lao động sống (`v + m`) (A); lao động sống tạo ra giá trị mới và là nguồn gốc của cả giá trị lẫn giá trị thặng dư (B, C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 788,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ai là người nghiên cứu giá trị thặng dư trước lợi nhuận, tiền công, địa tô:",
    "dapAn": [
      "W.Petty",
      "A.Smith",
      "D.Ricardo",
      "C.Mác"
    ],
    "dapAnDung": 3,
    "giaiThich": "Các nhà kinh tế cổ điển (W. Petty, A. Smith, D. Ricardo) chỉ nghiên cứu các hình thái cụ thể như lợi nhuận, tiền công, địa tô mà chưa tách riêng được phạm trù giá trị thặng dư chung; C. Mác là người đầu tiên nghiên cứu giá trị thặng dư một cách độc lập trước khi phân tích các hình thái biểu hiện của nó.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 789,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nếu lao động là hàng hoá thì mệnh đề nào dưới đây đúng?",
    "dapAn": [
      "Giá trị mới do công nhân tạo ra bằng giá trị sức lao động",
      "Khi nhà tư bản trả công cho công nhân bằng giá trị sức lao động sẽ không có bóc lột.",
      "Lợi nhuận của nhà tư bản là kết quả của mua rẻ, bán đắt, gian lận.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Đây là lập luận phản chứng của C. Mác: nếu \"lao động\" là hàng hóa và được trao đổi ngang giá thì tiền công phải bằng toàn bộ giá trị mới do công nhân tạo ra (A), dẫn đến không còn bóc lột (B), và lợi nhuận chỉ có thể do mua rẻ bán đắt, gian lận (C) — điều mâu thuẫn với thực tế kinh tế thị trường.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 791,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi nghiên cứu phương thức sản xuất TBCN, C.Mác bắt đầu từ:",
    "dapAn": [
      "Nền sản xuất của cải vật chất",
      "Công thức chung của tư bản",
      "Sản xuất hàng hoá giản đơn và hàng hoá",
      "Quá trình sản xuất giá trị thặng dư"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trong bộ *Tư bản*, C. Mác bắt đầu phân tích từ tế bào kinh tế cơ bản nhất của xã hội tư bản là **hàng hóa** và sản xuất hàng hóa giản đơn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 793,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi so sánh sức lao động và lao động ý kiến nào sau đây không đúng?",
    "dapAn": [
      "Sức lao động là khả năng lao động còn lao động là sức lao động đã được tiêu dùng.",
      "Sức lao động là hàng hoá còn lao động không là hàng hoá",
      "Cả sức lao động và lao động đều là hàng hoá",
      "Cả a, b"
    ],
    "dapAnDung": 2,
    "giaiThich": "Chỉ có sức lao động (khả năng lao động) mới là hàng hóa; còn lao động là quá trình tiêu dùng sức lao động trong sản xuất nên không phải là hàng hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 794,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sản phẩm xã hội cần thiết là:",
    "dapAn": [
      "Sản phẩm thiết yếu của xã hội",
      "Sản phẩm để thoả mãn nhu cầu tối thiểu của con người",
      "Sản phẩm xã hội để tái sản xuất sức lao động",
      "Sản phẩm xã hội để tái sản xuất mở rộng."
    ],
    "dapAnDung": 2,
    "giaiThich": "Sản phẩm cần thiết (tương ứng thời gian lao động tất yếu) là phần sản phẩm dùng để bù đắp và tái sản xuất sức lao động của người lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 796,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các cách diễn đạt giá trị hàng hoá dưới đây cách nào đúng:",
    "dapAn": [
      "Giá trị hàng hoá = giá trị TLSX + giá trị mới",
      "Giá trị hàng hoá = giá trị cũ + giá trị sức lao động",
      "Giá trị hàng hoá = giá trị TLSX + giá trị thặng dư",
      "Cả a, b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo `G = c + (v + m)`, giá trị hàng hóa gồm giá trị tư liệu sản xuất (`c`) cộng với giá trị mới (`v + m`). Phương án B thiếu `m`; phương án C thiếu `v`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 797,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các nhận xét dưới đây nhận xét nào đúng?",
    "dapAn": [
      "Giá trị thặng dư cũng là giá trị",
      "Giá trị thặng dư và giá trị có cùng nguồn gốc và bản chất",
      "Giá trị thặng dư là giá trị mới do công nhân làm thuê tạo ra",
      "Cả a, b và c đều đúng"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giá trị thặng dư có cùng bản chất với giá trị (đều do lao động trừu tượng của công nhân tạo ra) và là một bộ phận của giá trị mới (`v + m`) do công nhân làm thuê tạo ra.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 798,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong các nhận xét dưới đây về vai trò của tư bản bất biến trong quá trình sản xuất giá trị thặng dư, nhận xét nào đúng?",
    "dapAn": [
      "Tư bản bất biến là điều kiện không thể thiếu để sản xuất giá trị thặng dư",
      "Tư bản bất biến và tư bản khả biến đều là nguồn gốc của giá trị thặng dư",
      "Tư bản bất biến chuyển dần giá trị sang sản phẩm mới",
      "Cả a, b, c đều sai"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 nêu rõ tư bản bất biến không tạo ra giá trị thặng dư (B sai) nhưng là điều kiện cần thiết không thể thiếu để quá trình sản xuất giá trị thặng dư diễn ra. Phương án C sai vì chỉ tư bản cố định mới chuyển dần, còn nguyên nhiên vật liệu chuyển một lần.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 799,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhận xét nào dưới đây không đúng về tỷ suất giá trị thặng dư. Tỷ suất giá trị thặng dư phản ánh:",
    "dapAn": [
      "Trình độ bóc lột của tư bản đối với lao động làm thuê",
      "Hiệu quả của tư bản",
      "Ngày lao động chia thành 2 phần: lao động cần thiết và lao động thặng dư theo tỷ lệ nào.",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Tỷ suất giá trị thặng dư (`m'`) phản ánh trình độ bóc lột và tỷ lệ phân chia ngày lao động thành thời gian tất yếu và thời gian thặng dư (A, C đúng); còn hiệu quả của tư bản đầu tư do tỷ suất lợi nhuận (`p'`) phản ánh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 802,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi xem xét phương pháp sản xuất giá trị thặng dư tuyệt đối, ý kiến nào dưới đây là đúng?",
    "dapAn": [
      "Giá trị sức lao động không thay đổi",
      "Thời gian lao động cần thiết thay đổi",
      "Ngày lao động không thay đổi",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trong sản xuất giá trị thặng dư tuyệt đối, năng suất lao động không đổi nên giá trị sức lao động và thời gian lao động tất yếu (cần thiết) không thay đổi, chỉ có ngày lao động kéo dài ra.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 805,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sản xuất giá trị thặng dư tương đối và giá trị thặng dư siêu ngạch không giống nhau ở điểm nào?",
    "dapAn": [
      "Đều dựa trên tiền đề tăng NSLĐ xã hội",
      "Đều rút ngắn thời gian lao động cần thiết",
      "Ngày lao động không thay đổi",
      "Đều dựa trên tiền đề tăng NSLĐ"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 chỉ rõ giá trị thặng dư tương đối dựa trên tăng NSLĐ **xã hội**, còn giá trị thặng dư siêu ngạch dựa trên tăng NSLĐ **cá biệt** của từng xí nghiệp. Do đó nói cả hai đều dựa trên tăng NSLĐ xã hội là không đúng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 808,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong các nhận định dưới đây về lợi nhuận và giá trị thặng dư, nhận định nào đúng?",
    "dapAn": [
      "Bản chất của lợi nhuận là giá trị thặng dư",
      "Lợi nhuận và giá trị thặng dư luôn luôn bằng nhau",
      "Lợi nhuận và giá trị thặng dư phụ thuộc vào quan hệ cung cầu",
      "Cả a, b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 nêu rõ lợi nhuận chỉ là hình thái biểu hiện của giá trị thặng dư trên bề mặt thị trường. Phương án B sai vì `p` và `m` chỉ bằng nhau khi bán đúng giá trị; C sai vì `m` được tạo ra trong sản xuất, không phụ thuộc cung – cầu.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 809,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nguồn gốc của địa tô TBCN là gì?",
    "dapAn": [
      "Do độ màu mỡ của đất đem lại",
      "Do độc quyền tư hữu ruộng đất",
      "Là một phần giá trị thặng dư do lao động tạo ra",
      "Là số tiền người thuê đất trả cho chủ sở hữu đất"
    ],
    "dapAnDung": 2,
    "giaiThich": "Địa tô TBCN là phần giá trị thặng dư dôi ra ngoài lợi nhuận bình quân do công nhân nông nghiệp làm thuê tạo ra (không phải do đất đai tự sinh ra).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 811,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quỹ tài chính của các hộ gia đình được hình thành từ đâu?",
    "dapAn": [
      "Tiền lương của các thành viên gia đình",
      "Từ các hoạt động kinh tế của gia đình",
      "Từ tiền lương và các hoạt động sản xuất kinh doanh của gia đình.",
      "Từ tổng thu nhập của các thành viên gia đình"
    ],
    "dapAnDung": 3,
    "giaiThich": "Quỹ tài chính hộ gia đình được hình thành từ toàn bộ các nguồn thu nhập của các thành viên trong gia đình (tiền lương, tiền công, thu nhập từ kinh doanh, đầu tư, trợ cấp...).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 812,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quỹ tài chính gia đình được hình thành từ:",
    "dapAn": [
      "Từ các hoạt động của các thành viên trong gia đình.",
      "Từ tiền lương, lợi nhuận, lợi tức của gia đình",
      "Từ tiền lương và các khoản thu nhập khác của cả gia đình.",
      "Cả a và b"
    ],
    "dapAnDung": 2,
    "giaiThich": "Quỹ tài chính gia đình bao gồm tiền lương và mọi khoản thu nhập hợp pháp khác của cả gia đình (rộng và đầy đủ hơn A, B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 813,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lợi tức tín dụng gồm có:",
    "dapAn": [
      "Lợi tức tiền gửi",
      "Lợi tức tiền vay",
      "Lợi tức tiền vay trừ lợi tức tiền gửi",
      "Lợi tức tiền gửi và lợi tức tiền vay"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong hoạt động tín dụng ngân hàng có hai chiều quan hệ là huy động vốn (trả lợi tức tiền gửi) và cấp tín dụng (thu lợi tức tiền vay).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 815,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức thu nhập lợi tức ứng với nguyên tắc phân phối nào?",
    "dapAn": [
      "Theo vốn",
      "Theo lao động",
      "Theo vốn cho vay",
      "Cả a và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Người có vốn tiền tệ nhàn rỗi đưa vào cho vay để hưởng lợi tức, tức là phân phối thu nhập dựa trên quyền sở hữu vốn (vốn cho vay).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 816,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong chế độ phong kiến có hình thức địa tô nào?",
    "dapAn": [
      "Tô hiện vật",
      "Tô tiền",
      "Tô lao dịch",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong lịch sử chế độ phong kiến, địa tô phong kiến phát triển qua ba hình thức kế tiếp nhau: tô lao dịch, tô hiện vật và tô tiền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 817,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Bản chất tiền công TBCN là giá cả sức lao động. Đó là loại tiền công gì?",
    "dapAn": [
      "Tiền công theo thời gian",
      "Tiền công theo sản phẩm",
      "Tiền công danh nghĩa",
      "Tiền công thực tế"
    ],
    "dapAnDung": 2,
    "giaiThich": "Tiền công danh nghĩa là số tiền mà nhà tư bản trả trực tiếp cho công nhân khi mua sức lao động, biểu hiện trực tiếp giá cả bằng tiền của sức lao động trên thị trường.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 818,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khối lượng giá trị thặng dư phản ánh gì?",
    "dapAn": [
      "Trình độ bóc lột của tư bản đối với lao động làm thuê",
      "Phạm vi bóc lột của tư bản đối với lao động làm thuê",
      "Quy mô bóc lột của tư bản đối với lao động làm thuê",
      "Khả năng bóc lột của tư bản"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 nêu rõ: tỷ suất giá trị thặng dư (`m'`) phản ánh trình độ khai thác, còn khối lượng giá trị thặng dư (`M`) phản ánh **quy mô** giá trị thặng dư (quy mô bóc lột) mà chủ sở hữu tư liệu sản xuất thu được.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 820,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chi phí lưu thông của tư bản thương nghiệp gồm có:",
    "dapAn": [
      "Chi phí đóng gói, vận chuyển, bảo quản",
      "Chi phí lưu thông thuần tuý, chi phí lưu thông bổ sung",
      "Chi phí lưu thông thuần tuý, khuyến mãi, quảng cáo",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo lý luận kinh tế chính trị Mác – Lênin, toàn bộ chi phí lưu thông của tư bản thương nghiệp được chia thành 2 loại: chi phí lưu thông thuần túy (gắn với mua bán) và chi phí lưu thông bổ sung (đóng gói, vận chuyển, bảo quản).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 823,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Địa tô chênh lệch I và chênh lệch II khác nhau ở:",
    "dapAn": [
      "Địa tô chênh lệch I có trên ruộng đất tốt và trung bình về màu mỡ.",
      "Địa tô chênh lệch II có trên ruộng đất có vị trí thuận lợi.",
      "Địa tô chênh lệch I do độ màu mỡ tự nhiên của đất mang lại, địa tô chênh lệch II do độ màu mỡ nhân tạo đem lại.",
      "Địa tô chênh lệch II có thể chuyển thành địa tô chênh lệch I."
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 phân biệt: địa tô chênh lệch I gắn với điều kiện tự nhiên (độ màu mỡ tự nhiên cao, vị trí thuận lợi), còn địa tô chênh lệch II gắn với việc đầu tư, thâm canh làm tăng độ màu mỡ nhân tạo của đất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 824,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong các cách diễn đạt dưới đây, cách nào không đúng?",
    "dapAn": [
      "Trên ruộng đất tốt, sau khi đã thâm canh có địa tô: Tuyệt đối + chênh lệch I + chênh lệch II.",
      "Trên loại đất có vị trí thuận lợi có địa tô: tuyệt đối + chênh lệch I.",
      "Trên loại đất xấu nhưng ở vị trí thuận lợi có địa tô: tuyệt đối + chênh lệch I.",
      "Trên loại đất xấu không có địa tô tuyệt đối."
    ],
    "dapAnDung": 3,
    "giaiThich": "Mọi loại đất cho thuê (kể cả đất xấu nhất) đều phải nộp địa tô tuyệt đối cho địa chủ do độc quyền tư hữu ruộng đất (trên đất xấu chỉ không có địa tô chênh lệch I). Do đó D sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 825,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi nào tỷ suất lợi nhuận bằng tỷ suất giá trị thặng dư?",
    "dapAn": [
      "Khi cung = cầu",
      "Khi mua và bán hàng hoá đều đúng giá trị.",
      "Cả a và b",
      "Không khi nào."
    ],
    "dapAnDung": 3,
    "giaiThich": "Vì `p' = m/(c+v)` và `m' = m/v`, mà mọi quá trình sản xuất đều cần tư liệu sản xuất (`c > 0`), nên mẫu số `c + v > v`, dẫn đến `p' < m'` luôn xảy ra, không bao giờ `p' = m'`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 826,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi nào lợi nhuận bằng giá trị thặng dư?",
    "dapAn": [
      "Khi cung = cầu",
      "Khi mua và bán hàng hoá đều đúng giá trị.",
      "Cả a và b",
      "Không khi nào."
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 nêu rõ: khi bán hàng hóa đúng giá trị (bán ngang giá, `G = k + m = k + p`), lợi nhuận thu được bằng đúng giá trị thặng dư (`p = m`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 828,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư bản khả biến thuộc phạm trù tư bản nào?",
    "dapAn": [
      "Tư bản sản xuất",
      "Tư bản lưu động",
      "Tư bản ứng trước",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tư bản khả biến (`v`) vừa là một bộ phận của tư bản sản xuất (đối lập với `c`), vừa nằm trong tư bản lưu động (cùng nguyên nhiên vật liệu), và là một bộ phận của tư bản ứng trước ban đầu (`K = c + v`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 829,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nguồn gốc của giá trị thặng dư là do:",
    "dapAn": [
      "Máy móc tạo ra",
      "Vốn đầu tư của chủ tư bản sinh ra",
      "Hàng hóa sức lao động tạo thành",
      "Tài buôn bán của các nhà tư bản"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 khẳng định nguồn gốc của giá trị thặng dư là do hao phí sức lao động của công nhân làm thuê tạo ra trong quá trình sử dụng hàng hóa sức lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 830,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phương pháp sản xuất giá trị thặng dư tuyệt đối và tương đối đều làm giảm giá trị sức lao động. Nhận định trên đúng hay sai?",
    "dapAn": [
      "Sai",
      "Đúng"
    ],
    "dapAnDung": 0,
    "giaiThich": "*(Ghi chú: câu gốc chỉ có 2 phương án A và B theo dạng Đúng/Sai).* Chỉ phương pháp sản xuất giá trị thặng dư tương đối mới làm giảm giá trị sức lao động (nhờ tăng NSLĐ xã hội); còn phương pháp tuyệt đối giữ nguyên giá trị sức lao động.",
    "ghiChu": "",
    "nghiLoi": "Không có đúng 4 đáp án A-D (có 2: ['A', 'B']); File Đáp án ghi chú đề gốc lỗi: (Ghi chú: câu gốc chỉ có 2 phương án A và B theo dạng Đúng/Sai)",
    "canhBao": [
      "IT_PHUONG_AN:2",
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 831,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phương pháp sản xuất giá trị thặng dư tuyệt đối và tương đối đều làm tăng tỉ suất giá trị thặng dư. Nhận định trên đúng hay sai?",
    "dapAn": [
      "Sai",
      "Đúng"
    ],
    "dapAnDung": 1,
    "giaiThich": "*(Ghi chú: câu gốc chỉ có 2 phương án A và B theo dạng Đúng/Sai).* Cả hai phương pháp đều nhằm kéo dài thời gian lao động thặng dư tương đối so với thời gian lao động tất yếu, qua đó làm tăng tỷ suất giá trị thặng dư (`m'`).",
    "ghiChu": "",
    "nghiLoi": "Không có đúng 4 đáp án A-D (có 2: ['A', 'B']); File Đáp án ghi chú đề gốc lỗi: (Ghi chú: câu gốc chỉ có 2 phương án A và B theo dạng Đúng/Sai)",
    "canhBao": [
      "IT_PHUONG_AN:2",
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 832,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Giá trị thặng dư là:",
    "dapAn": [
      "Do nhà tư bản có được khi buôn bán",
      "Do tư bản bất biến trực tiếp tạo ra",
      "Do tư bản khả biến trực tiếp tạo ra",
      "Cả 3 Phương án trên"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, tư bản khả biến (`v` - sức lao động) trực tiếp tạo ra giá trị thặng dư thông qua lao động trừu tượng; tư bản bất biến (`c`) chỉ là điều kiện, còn lưu thông (buôn bán) không tạo ra `m`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 834,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nội dung nào dưới đây là đúng khi xem xét phương pháp sản xuất giá trị thặng dư tương đối?",
    "dapAn": [
      "Thời gian lao động thặng dư không thay đổi",
      "Ngày lao động kéo dài ra",
      "Thời gian lao động tất yếu được rút ngắn",
      "Giá trị sức lao động không đổi"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 định nghĩa giá trị thặng dư tương đối thu được nhờ rút ngắn thời gian lao động tất yếu (do hạ thấp giá trị sức lao động) trong khi ngày lao động không đổi hoặc rút ngắn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 838,
    "chuong": 3,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lợi nhuận là:",
    "dapAn": [
      "Là biểu hiện bên ngoài của giá trị thặng dư",
      "Kí hiệu là p",
      "Là phạm trù lịch sử",
      "Cả 3 Phương án trên"
    ],
    "dapAnDung": 3,
    "giaiThich": "Lợi nhuận (ký hiệu là `p`) là biểu hiện bên ngoài của giá trị thặng dư trên bề mặt nền kinh tế thị trường TBCN và là một phạm trù lịch sử gắn với sản xuất hàng hóa tư bản chủ nghĩa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 843,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Cho biết ý nghĩa của việc phát hiện ra tính chất hai mặt của lao động sản xuất hàng hoá của C.Mác. Chọn các ý đúng dưới đây:",
    "dapAn": [
      "Chia tư bản thành tư bản bất biến và khả biến",
      "Giải thích quá trình chuyển giá trị cũ sang sản phẩm và tạo ra giá trị mới của sản phẩm",
      "Hình thành công thức giá trị hàng hoá = c + v + m",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Phát hiện tính chất hai mặt của lao động (lao động cụ thể và lao động trừu tượng) giúp C. Mác giải thích quá trình lao động cụ thể chuyển giá trị cũ (`c`) và lao động trừu tượng tạo giá trị mới (`v + m`) (B), từ đó phân chia tư bản thành `c` và `v` (A) và xây dựng công thức giá trị hàng hóa `G = c + v + m` (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 844,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Ai là người đầu tiên hình thành công thức tính giá trị của hàng hoá (giá trị hàng hoá = c + v + m):",
    "dapAn": [
      "C.Mác",
      "W.Petty",
      "A.Smith",
      "Ricardo"
    ],
    "dapAnDung": 0,
    "giaiThich": "Nhờ phát hiện ra tính chất hai mặt của lao động và phân chia tư bản thành `c` và `v`, C. Mác là người đầu tiên xây dựng hoàn chỉnh công thức cơ cấu giá trị hàng hóa `G = c + v + m`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 845,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Sức lao động là:",
    "dapAn": [
      "Toàn bộ thể lực và trí lực trong một con người đang sống và được vận dụng để sản xuất ra giá trị sử dụng nào đó.",
      "Là khả năng lao động, được tiêu dùng trong quá trình sản xuất.",
      "Là hoạt động có mục đích của con người để tạo ra của cải.",
      "Cả a và b."
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, sức lao động là toàn bộ năng lực thể chất và tinh thần tồn tại trong cơ thể con người đang sống (A), tức là khả năng lao động được đem ra tiêu dùng trong quá trình sản xuất (B). Phương án C là định nghĩa về \"lao động\", không phải \"sức lao động\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 846,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Công thức tính giá trị hàng hoá là: c + v + m. Ý nào là không đúng trong các ý sau:",
    "dapAn": [
      "Lao động cụ thể bảo toàn và chuyển giá trị TLSX (c) sang sản phẩm",
      "Lao động trừu tượng tạo ra giá trị mới (v+m)",
      "Lao động trừu tượng tạo nên toàn bộ giá trị (c + v + m)",
      "Cả a, b và c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, lao động trừu tượng chỉ tạo ra bộ phận giá trị mới `(v + m)` (B đúng), còn giá trị cũ (`c`) là do lao động cụ thể bảo toàn và chuyển từ tư liệu sản xuất sang sản phẩm (A đúng). Do đó nói lao động trừu tượng tạo ra toàn bộ `(c + v + m)` là sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 847,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Những nhân tố nào dưới đây có ảnh hưởng đến quy mô tích luỹ?",
    "dapAn": [
      "Năng suất lao động và cường độ lao động",
      "Đại lượng tư bản ứng trước.",
      "Sự chênh lệch giữa tư bản sử dụng và tư bản tiêu dùng",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 liệt kê 4 nhân tố chủ yếu ảnh hưởng đến quy mô tích lũy tư bản: trình độ khai thác sức lao động (cường độ lao động, `m'`), năng suất lao động xã hội (A), sử dụng hiệu quả máy móc – chênh lệch giữa tư bản sử dụng và tư bản tiêu dùng (C), và đại lượng tư bản ứng trước (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 848,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Những nhân tố nào có ảnh hưởng đến thời gian sản xuất",
    "dapAn": [
      "Dự trữ sản xuất",
      "Tính chất của ngành sản xuất",
      "Năng suất lao động",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Thời gian sản xuất gồm thời gian lao động, thời gian gián đoạn lao động và thời gian dự trữ sản xuất; do đó chịu ảnh hưởng của mức dự trữ sản xuất (A), đặc điểm tự nhiên/kỹ thuật của ngành sản xuất (B) và năng suất lao động (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 849,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Những giải pháp nào giúp cho rút ngắn thời gian sản xuất",
    "dapAn": [
      "Chọn loại sản phẩm",
      "Áp dụng kỹ thuật tiên tiến, cải tiến tổ chức sản xuất",
      "Tăng NSLĐ và cường độ lao động",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Để rút ngắn thời gian sản xuất, doanh nghiệp có thể lựa chọn cơ cấu sản phẩm phù hợp (A), ứng dụng kỹ thuật tiên tiến và cải tiến tổ chức sản xuất để giảm thời gian gián đoạn (B), đồng thời tăng năng suất và cường độ lao động (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 850,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Những giải pháp nào có thể rút ngắn thời gian lưu thông",
    "dapAn": [
      "Giảm giá cả",
      "Nâng cao chất lượng hàng hoá",
      "Cải tiến phương thức bán hàng, quảng cáo.",
      "Cả a, b, c."
    ],
    "dapAnDung": 3,
    "giaiThich": "Thời gian lưu thông (mua nguyên liệu và bán hàng hóa) có thể được rút ngắn thông qua chính sách giá cả hợp lý (A), nâng cao chất lượng hàng hóa để tăng sức cạnh tranh (B), và cải tiến phương thức bán hàng, tiếp thị, quảng cáo (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 851,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Hãy nhận dạng những dấu hiệu nào không thuộc phạm trù hao mòn hữu hình:",
    "dapAn": [
      "Giảm khả năng sử dụng",
      "Do sử dụng",
      "Tác động của tự nhiên",
      "Khấu hao nhanh"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu rõ hao mòn hữu hình là sự mất mát về giá trị sử dụng và giá trị (A) do quá trình sử dụng (B) và tác động của tự nhiên (C) gây ra. \"Khấu hao nhanh\" (D) là phương pháp thu hồi vốn cố định nhằm chống hao mòn vô hình, không phải dấu hiệu hao mòn hữu hình.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 852,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Bạn cho biết cuộc đại khủng hoảng kinh tế của CNTB nổ ra vào thời kỳ nào?",
    "dapAn": [
      "1929 - 1933",
      "1954 - 1958",
      "1960 - 1963",
      "1973- 1975"
    ],
    "dapAnDung": 0,
    "giaiThich": "Cuộc Đại suy thoái (đại khủng hoảng kinh tế nghiêm trọng nhất trong lịch sử CNTB thế kỷ XX) nổ ra vào giai đoạn 1929 – 1933, bắt đầu từ Mỹ và lan rộng ra toàn thế giới tư bản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 853,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khủng hoảng kinh tế trong nông nghiệp có đặc điểm gì khác so với trong công nghiệp?",
    "dapAn": [
      "Không có tính chu kỳ đều đặn và thường kéo dài hơn",
      "Có tính chu kỳ đều đặn hơn",
      "Thời gian khủng hoảng ngắn hơn",
      "Cả b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Do sản xuất nông nghiệp phụ thuộc nhiều vào điều kiện tự nhiên, tính thời vụ, chu kỳ sinh trưởng sinh học và quan hệ địa tô gắn với ruộng đất, nên khủng hoảng kinh tế trong nông nghiệp thường không có tính chu kỳ đều đặn như công nghiệp và kéo dài, khó phục hồi hơn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 854,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhận xét nào dưới đây là đúng?",
    "dapAn": [
      "Khủng hoảng kinh tế là nguyên nhân gây ra thất nghiệp",
      "Chống khủng hoảng kinh tế phải chấp nhận thất nghiệp",
      "Khủng hoảng kinh tế là nguyên nhân gia tăng thất nghiệp",
      "Cả a, b và c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Thất nghiệp đã tồn tại thường xuyên trong CNTB do tích lũy tư bản làm tăng cấu tạo hữu cơ (`c/v` tăng, nhu cầu sức lao động giảm tương đối), chứ không phải chỉ do khủng hoảng sinh ra (A sai). Tuy nhiên khi khủng hoảng kinh tế nổ ra, sản xuất đình trệ khiến tỷ lệ thất nghiệp tăng vọt (C đúng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 855,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Vai trò của nhà nước đối với khủng hoảng kinh tế",
    "dapAn": [
      "Sự can thiệp của nhà nước tư bản vào kinh tế có thể chống được khủng hoảng kinh tế.",
      "Sự can thiệp của nhà nước vào kinh tế không chống được khủng hoảng kinh tế.",
      "Sự can thiệp của nhà nước vào kinh tế có thể hạn chế tác động phá hoại của khủng hoảng kinh tế",
      "Cả a + c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Nhà nước tư sản thông qua các chính sách tài khóa, tiền tệ và điều tiết vĩ mô không thể xóa bỏ hoàn toàn khủng hoảng kinh tế (vì mâu thuẫn cơ bản của CNTB vẫn tồn tại - A sai), nhưng có thể làm dịu bớt và hạn chế tác động phá hoại của khủng hoảng (C đúng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 856,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tỷ suất lợi tức là tỷ số tính theo phần trăm giữa tổng số lợi tức và số tư bản tiền tệ cho vay trong thời gian nào?",
    "dapAn": [
      "1 tháng",
      "3 tháng",
      "12 tháng",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo thông lệ và lý luận kinh tế chính trị, tỷ suất lợi tức (`z'`) thường được tính theo đơn vị thời gian là 1 năm (tức 12 tháng), tương ứng với tỷ suất lợi nhuận bình quân hằng năm.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 857,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn ý kiến đúng về giá cả ruộng đất và giá cả hàng hoá thông thường",
    "dapAn": [
      "Đều là sự biểu hiện bằng tiền của giá trị hàng hoá",
      "Đều chịu sự ảnh hưởng của quan hệ cung cầu",
      "Giá trị của chúng đều do lao động xã hội hao phí quyết định",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Đất đai tự nhiên không do lao động tạo ra nên không có giá trị (A, C sai), nhưng đều được mua bán trên thị trường nên giá cả ruộng đất cũng như giá cả hàng hóa thông thường đều chịu sự tác động của quan hệ cung – cầu (B đúng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 858,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Giá trị sử dụng hàng hoá sức lao động…",
    "dapAn": [
      "Thoả mãn nhu cầu của người mua nó",
      "Công dụng của hàng hoá sức lao động",
      "Tính có ích của hàng hoá sức lao động",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021, cũng như mọi hàng hóa khác, giá trị sử dụng của hàng hóa sức lao động là công dụng, tính có ích của nó nhằm thỏa mãn nhu cầu của người mua (ở đây là nhu cầu tạo ra giá trị lớn hơn).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 859,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tỉ suất giá trị thặng dư biểu hiện…",
    "dapAn": [
      "trình độ bóc lột của tư bản đối với lao động làm thuê",
      "quy mô bóc lột của tư bản đối với lao động làm thuê",
      "tính chất bóc lột của tư bản đối với lao động làm thuê",
      "phạm vi bóc lột của tư bản đối với lao động làm thuê"
    ],
    "dapAnDung": 0,
    "giaiThich": "Giáo trình 2021 khẳng định: \"Tỷ suất giá trị thặng dư phản ánh trình độ khai thác sức lao động làm thuê\" (còn quy mô thuộc về khối lượng giá trị thặng dư).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 861,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân nào dẫn đến sự bình quân hoá lợi nhuận?",
    "dapAn": [
      "Cạnh tranh giữa các nước",
      "Cạnh tranh trong nội bộ ngành",
      "Cạnh tranh giữa các ngành",
      "Cạnh tranh giữa các khu vực"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 nêu rõ: \"Cạnh tranh giữa các ngành là cơ chế cho sự hình thành lợi nhuận bình quân\" (thông qua tự do di chuyển vốn từ ngành tỷ suất lợi nhuận thấp sang ngành cao).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 862,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Lợi nhuận bình quân là gì?",
    "dapAn": [
      "Lợi nhuận trung bình của các nhà tư bản kinh doanh trong lĩnh vực ngân hàng",
      "Lợi nhuận trung bình của các nhà tư bản kinh doanh trong lĩnh vực công nghiệp",
      "Lợi nhuận bằng nhau của những tư bản như nhau đầu tư vào các ngành khác nhau",
      "Lợi nhuận trung bình tính cho 1 đồng vốn sau khi đã trừ đi mọi chi phí"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích đúng định nghĩa lợi nhuận bình quân trong Giáo trình 2021 (`p̄ = p̄' × K`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 863,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khi tỉ lệ phân chia giữa tích luỹ và tiêu dùng đã được xác định thì quy mô tích luỹ phụ thuộc vào khối lượng giá trị thặng dư. Muốn tăng khối lượng giá trị thặng dư thì nhân tố quyết định là…",
    "dapAn": [
      "tăng cường bóc lột giá trị thặng dư",
      "tăng năng suất lao động",
      "chênh lệch giữa tư bản sử dụng và tư bản tiêu dùng",
      "quy mô của tư bản ứng trước"
    ],
    "dapAnDung": 0,
    "giaiThich": "Trong 4 nhân tố ảnh hưởng đến quy mô tích lũy được Giáo trình 2021 trình bày, nâng cao trình độ khai thác sức lao động (tăng `m'`) đứng đầu và là nhân tố quyết định nhất làm tăng khối lượng giá trị thặng dư (`M = m' × V`).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 864,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Cấu tạo hữu cơ (c/v) phản ánh…",
    "dapAn": [
      "trình độ ứng dụng khoa học - kĩ thuật vào sản xuất",
      "trình độ phát triển của quy mô sản xuất",
      "mức độ bóc lột của tư bản đối với lao động làm thuê",
      "sự phát triển của nền sản xuất xã hội theo chiều sâu"
    ],
    "dapAnDung": 0,
    "giaiThich": "Cấu tạo hữu cơ (`c/v`) là cấu tạo giá trị phản ánh sự biến đổi của cấu tạo kỹ thuật; khi khoa học – kỹ thuật phát triển, mỗi công nhân vận hành nhiều máy móc, nguyên liệu hơn làm `c/v` tăng lên.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 865,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhân tố nào dưới đây KHÔNG ảnh hưởng đến tỉ suất lợi nhuận?",
    "dapAn": [
      "Tỉ suất giá trị thặng dư",
      "Cấu tạo hữu cơ của tư bản",
      "Tốc độ chu chuyển của tư bản",
      "Cạnh tranh"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu 4 nhân tố ảnh hưởng trực tiếp đến tỷ suất lợi nhuận (`p'`) là: tỷ suất giá trị thặng dư (A), cấu tạo hữu cơ của tư bản (B), tốc độ chu chuyển của tư bản (C), và tiết kiệm tư bản bất biến. Cạnh tranh là cơ chế bình quân hóa tỷ suất lợi nhuận giữa các ngành, không phải nhân tố trong công thức quyết định `p'`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 866,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn phương án đúng nhất: giới hạn của phương pháp sản xuất giá trị thặng dư tuyệt đối là...",
    "dapAn": [
      "Độ dài ngày lao động không thể vượt quá 24 giờ",
      "Sự đấu tranh quyết liệt của phong trào công nhân đòi giảm giờ làm",
      "Phụ thuộc vào thể chất và tinh thần của người công nhân",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 chỉ ra ngày lao động không thể kéo dài bằng ngày tự nhiên 24 giờ (A) vì bị giới hạn về thể chất, tinh thần sinh lý của công nhân (C) và vấp phải sự đấu tranh quyết liệt của công nhân đòi rút ngắn ngày lao động (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 867,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Ngày lao động là 8 giờ, tỉ suất giá trị thặng dư là m’ = 100%, nhà tư bản tăng ngày lao động lên 1 giờ và giá trị sức lao động giảm đi 25%. Vậy tỉ suất giá trị thặng dư mới sẽ là…",
    "dapAn": [
      "150%",
      "200%",
      "250%",
      "300%"
    ],
    "dapAnDung": 1,
    "giaiThich": "Ban đầu: ngày lao động 8 giờ và `m' = 100%` nên thời gian lao động tất yếu `t = 4 giờ`, thời gian lao động thặng dư `t' = 4 giờ`. Sau đó: ngày lao động mới là `8 + 1 = 9 giờ`; giá trị sức lao động giảm 25% nên `t_mới = 4 × (1 - 25%) = 3 giờ`; suy ra `t'_mới = 9 - 3 = 6 giờ`. Tỷ suất giá trị thặng dư mới: `m'_mới = (6 / 3) × 100% = 200%`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 869,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhân tố nào ảnh hưởng đến tốc độ chu chuyển của tư bản?",
    "dapAn": [
      "Thời gian sản xuất trong một vòng tuần hoàn",
      "Thời gian tồn tại của tư bản cố định trong một vòng tuần hoàn",
      "Thời gian sản xuất và thời gian lưu thông để thực hiện một vòng tuần hoàn",
      "Thời gian lưu thông để bán hàng hoá và thu về giá trị thặng dư"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo công thức trong Giáo trình 2021 (`n = CH / ch`), tốc độ chu chuyển `n` phụ thuộc vào thời gian một vòng chu chuyển (`ch`), mà `ch = thời gian sản xuất + thời gian lưu thông`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 871,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Giải pháp quan trọng nhất để giảm thời gian sản xuất, tăng tốc độ chu chuyển của tư bản là…",
    "dapAn": [
      "sử dụng nguồn lao động có tay nghề thành thạo",
      "sử dụng máy móc thiết bị công nghệ hiện đại",
      "cải tiến, thay đổi các biện pháp tổ chức quản lí sản xuất",
      "chính sách thưởng, phạt hợp lí đối với người lao động"
    ],
    "dapAnDung": 1,
    "giaiThich": "Ứng dụng máy móc thiết bị và công nghệ hiện đại giúp tăng mạnh năng suất lao động và rút ngắn trực tiếp thời gian gia công, chế tạo sản phẩm, từ đó giảm thời gian sản xuất hiệu quả nhất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 872,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân cơ bản làm cho tư bản cố định hao mòn hữu hình là…",
    "dapAn": [
      "ứng dụng tiến bộ khoa học - kĩ thuật mới",
      "cung lớn hơn cầu về tư bản cố định",
      "tăng năng suất lao động trong ngành chế tạo máy",
      "do sử dụng và tác động của tự nhiên gây ra"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trích đúng định nghĩa hao mòn hữu hình trong Giáo trình 2021 (A và C là nguyên nhân của hao mòn vô hình).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 873,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Sự phân chia tư bản thành tư bản bất biến và tư bản khả biến là để biết…",
    "dapAn": [
      "Đặc điểm chuyển giá trị của từng loại tư bản vào sản phẩm",
      "Vai trò của lao động quá khứ và lao động sống trong việc tạo ra giá trị sử dụng",
      "Nguồn gốc của giá trị thặng dư",
      "Tính chất hai mặt của lao động sản xuất hàng hóa"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 nêu rõ: việc phân chia tư bản thành `c` và `v` nhằm khẳng định nguồn gốc duy nhất của giá trị thặng dư là do hao phí lao động sống (`v`) tạo ra.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 874,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "M = m’.v là công thức tính…",
    "dapAn": [
      "Giá trị thặng dư",
      "Khối lượng giá trị thặng dư",
      "Tỉ suất giá trị thặng dư",
      "Lượng giá trị hàng hóa"
    ],
    "dapAnDung": 1,
    "giaiThich": "Giáo trình 2021 nêu công thức tính khối lượng giá trị thặng dư: `M = m' × V` (với `V` là tổng tư bản khả biến).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 882,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tỉ suất giá trị thặng dư được tính theo công thức nào?",
    "dapAn": [
      "m'=m/c",
      "m'=m/v",
      "m'=m/v x 100%",
      "m'=m/(c+v) x 100%"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích đúng công thức trong Giáo trình 2021: `m' = (m / v) × 100%`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 884,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tập trung tư bản là gì?",
    "dapAn": [
      "Kết hợp nhiều xí nghiệp nhỏ thành một xí nghiệp lớn",
      "Sự tăng lên của quy mô tư bản cá biệt mà không làm tăng quy mô tư bản xã hội do hợp nhất các tư bản cá biệt vào một chỉnh thể tạo thành một tư bản cá biệt lớn hơn",
      "Tập trung sản xuất vào một xí nghiệp lớn để hạ giá thành sản phẩm, do đó thu được nhiều lợi nhuận hơn",
      "Đầu tư thêm tư bản vào nhiều ngành sản xuất: đem lại nhiều lợi nhuận hơn"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trích nguyên văn định nghĩa tập trung tư bản trong Giáo trình 2021.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 886,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Hao mòn vô hình tư bản cố định khác hao mòn hữu hình ở chỗ",
    "dapAn": [
      "Tuỳ thuộc vào thời gian khấu hao.",
      "Tuỳ thuộc vào cường độ sử dụng.",
      "Ảnh hưởng tiến bộ kĩ thuật.",
      "Tùy thuộc vào tổng lượng giá trị tư bản cố định."
    ],
    "dapAnDung": 2,
    "giaiThich": "Hao mòn hữu hình do sử dụng và tác động tự nhiên; còn hao mòn vô hình xuất phát từ tiến bộ kỹ thuật (tăng NSLĐ sản xuất tư liệu lao động, xuất hiện máy móc mới năng suất cao hơn, rẻ hơn).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 887,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chính sách giao ruộng đất lâu dài cho nông dân ở Việt Nam dựa trên cơ sở lí luận địa tô",
    "dapAn": [
      "Chênh lệch I",
      "Chênh lệch II",
      "Tuyệt đối",
      "Độc quyền"
    ],
    "dapAnDung": 1,
    "giaiThich": "*(Ghi chú câu gốc lỗi OCR xuống dòng ở đề bài và ghép `Chênh lệch II Độc quyền` vào phương án D).* Chính sách giao ruộng đất lâu dài cho nông dân dựa trên cơ sở lý luận **địa tô chênh lệch II** (khuyến khích người nông dân yên tâm đầu tư vốn, thâm canh nâng cao độ màu mỡ nhân tạo của đất để hưởng lợi nhuận siêu ngạch trong thời gian dài).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 891,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đối tượng lao động là:",
    "dapAn": [
      "Các vật có trong tự nhiên",
      "Những vật mà lao động của con người tác động vào nhằm thay đổi nó cho phù hợp với mục đích của con người",
      "Những vật dùng để truyền dẫn sức lao động của con người",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Đây là định nghĩa chuẩn về đối tượng lao động trong quá trình lao động sản xuất (phương án C là tư liệu lao động).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 892,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Căn cứ vào đâu để phân chia thành tái sản xuất cá biệt và tái sản xuất xã hội",
    "dapAn": [
      "Căn cứ vào phạm vi sản xuất",
      "Căn cứ vào tốc độ sản xuất",
      "Căn cứ vào tính chất sản xuất",
      "Căn cứ vào nội dung sản xuất"
    ],
    "dapAnDung": 0,
    "giaiThich": "Xét theo phạm vi sản xuất (quy mô từng đơn vị kinh tế riêng lẻ hay toàn bộ nền kinh tế quốc dân), tái sản xuất được chia thành tái sản xuất cá biệt và tái sản xuất xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 893,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Căn cứ vào đâu để chia ra thành tái sản xuất giản đơn và tái sản xuất mở rộng",
    "dapAn": [
      "Căn cứ vào phạm vi",
      "Căn cứ vào nội dung",
      "Căn cứ vào tính chất",
      "Căn cứ vào quy mô"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 phân chia tái sản xuất giản đơn (lặp lại với quy mô như cũ) và tái sản xuất mở rộng (tăng quy mô nhờ tích lũy tư bản) dựa vào **quy mô** tái sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 896,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tiền công thực tế là gì?",
    "dapAn": [
      "Là tổng số tiền nhận được thực tế trong 1 tháng.",
      "Là số tiền trong sổ lương + tiền thưởng + các nguồn thu nhập khác",
      "Là số lượng hàng hoá và dịch vụ mua được bằng tiền công danh nghĩa.",
      "Là giá cả của sức lao động."
    ],
    "dapAnDung": 2,
    "giaiThich": "Tiền công thực tế phản ánh sức mua thực sự của tiền công danh nghĩa, được đo bằng số lượng tư liệu tiêu dùng và dịch vụ mua được.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 897,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Hình thức tiền công nào không phải là cơ bản?",
    "dapAn": [
      "Tiền công tính theo thời gian",
      "Tiền công tính theo sản phẩm",
      "Tiền công danh nghĩa",
      "Cả a và b"
    ],
    "dapAnDung": 2,
    "giaiThich": "Hai hình thức trả công cơ bản của CNTB là tiền công tính theo thời gian (A) và tiền công tính theo sản phẩm (B); còn tiền công danh nghĩa và tiền công thực tế là hai mặt biểu hiện của tiền công.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 898,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tiêu chí nào là cơ bản để xác định chính xác tiền công?",
    "dapAn": [
      "Số lượng tiền công",
      "Tiền công tháng",
      "Tiền công ngày",
      "Tiền công giờ"
    ],
    "dapAnDung": 3,
    "giaiThich": "Vì độ dài ngày lao động hay số ngày làm việc trong tháng có thể thay đổi, tiền công tính theo đơn vị một giờ lao động là thước đo chính xác nhất mức giá cả sức lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 899,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhân tố nào quyết định trực tiếp tiền công tính theo sản phẩm?",
    "dapAn": [
      "Định mức sản phẩm",
      "Đơn giá sản phẩm",
      "Số lượng sản phẩm",
      "Cả b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Tiền công tính theo sản phẩm được xác định trực tiếp bằng tích giữa đơn giá của một sản phẩm (B) và số lượng sản phẩm người lao động hoàn thành (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 900,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Người lao động nhận khoán công việc, khi hoàn thành nhận được một số lượng tiền thì đó là?",
    "dapAn": [
      "Tiền công tính theo thời gian",
      "Tiền công thực tế",
      "Tiền công danh nghĩa",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Khoản tiền cụ thể mà người lao động nhận được sau khi hoàn thành công việc là hình thái tiền công danh nghĩa (xét về hình thức trả công thì nhận khoán thuộc tiền công theo sản phẩm, nhưng không có trong các phương án A, B, C, D).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 901,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tiền công tính theo thời gian và tiền công tính theo sản phẩm có quan hệ với nhau thế nào?",
    "dapAn": [
      "Không có quan hệ gì",
      "Hai hình thức tiền công áp dụng cho các loại công việc có đặc điểm khác nhau.",
      "Trả công theo sản phẩm dễ quản lý hơn trả công theo thời gian.",
      "Tiền công tính theo sản phẩm là hình thức chuyển hoá của tiền công tính theo thời gian."
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo lý luận kinh tế chính trị Mác – Lênin, đơn giá sản phẩm thực chất được tính toán dựa trên tiền công theo thời gian chia cho định mức sản lượng trong thời gian đó; do vậy tiền công theo sản phẩm là hình thức chuyển hóa của tiền công theo thời gian.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 902,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Sản xuất giá trị thặng dư là quy luật kinh tế tuyệt đối của CNTB; Quy luật này có vai trò thế nào? Chọn ý đúng dưới đây:",
    "dapAn": [
      "Quy định sự vận động của CNTB",
      "Động lực phát triển của CNTB",
      "Là nguyên nhân của các mâu thuẫn cơ bản của CNTB",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Quy luật giá trị thặng dư quy định bản chất và sự vận động của CNTB (A), là động lực thúc đẩy phát triển lực lượng sản xuất (B), đồng thời làm sâu sắc thêm các mâu thuẫn cơ bản của CNTB (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 903,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quy mô tích luỹ tư bản phụ thuộc các nhân tố nào?",
    "dapAn": [
      "Khối lượng giá trị thặng dư",
      "Tỷ lệ phân chia khối lượng giá trị thặng dư thành 2 phần là thu nhập và tích luỹ.",
      "Các yếu tố ảnh hưởng đến khối lượng giá trị thặng dư",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu quy mô tích lũy phụ thuộc vào khối lượng giá trị thặng dư (A), tỷ lệ phân chia giữa tích lũy và tiêu dùng (B), và các nhân tố tác động tới khối lượng giá trị thặng dư như `m'`, NSLĐ, hiệu quả sử dụng máy móc, quy mô tư bản ứng trước (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 904,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân cơ bản của khủng hoảng kinh tế TBCN là:",
    "dapAn": [
      "Bắt nguồn từ mâu thuẫn cơ bản của CNTB",
      "Do sản xuất không có kế hoạch",
      "Do chạy theo lợi nhuận",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Nguyên nhân sâu xa và cơ bản nhất của khủng hoảng kinh tế TBCN là mâu thuẫn giữa tính chất xã hội hóa của lực lượng sản xuất với chế độ chiếm hữu tư nhân tư bản chủ nghĩa về tư liệu sản xuất (biểu hiện ra là sản xuất vô tổ chức và sức mua có hạn của quần chúng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 905,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tỷ suất lợi tức phụ thuộc vào:",
    "dapAn": [
      "p'",
      "Sự phân chia p thành lợi tức và lợi nhuận doanh nghiệp",
      "Quan hệ cung cầu về tư bản cho vay",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu tỷ suất lợi tức chịu ảnh hưởng chủ yếu bởi tỷ suất lợi nhuận bình quân (`p'` / `p̄'` - A), tỷ lệ phân chia lợi nhuận bình quân thành lợi tức và lợi nhuận doanh nghiệp (B), và quan hệ cung – cầu về tư bản cho vay (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 906,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Lợi nhuận ngân hàng được xác định theo:",
    "dapAn": [
      "Tỷ suất lợi nhuận",
      "Tỷ suất lợi nhuận bình quân",
      "Tỷ suất giá trị thặng dư",
      "Tỷ suất lợi tức"
    ],
    "dapAnDung": 1,
    "giaiThich": "Tư bản ngân hàng cũng tham gia quá trình cạnh tranh giữa các ngành; nếu tỷ suất lợi nhuận ngân hàng thấp hơn hoặc cao hơn mức chung thì vốn sẽ dịch chuyển, do đó lợi nhuận ngân hàng được xác định theo tỷ suất lợi nhuận bình quân tính trên vốn tự có của ngân hàng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 907,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Những nhân tố nào ảnh hưởng đến tỷ suất lợi nhuận?",
    "dapAn": [
      "Tỷ suất giá trị thặng dư",
      "Cấu tạo hữu cơ của tư bản",
      "Tốc độ chu chuyển của tư bản",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 liệt kê rõ các nhân tố ảnh hưởng đến tỷ suất lợi nhuận gồm tỷ suất giá trị thặng dư (A), cấu tạo hữu cơ của tư bản (B), tốc độ chu chuyển của tư bản (C) và tiết kiệm tư bản bất biến.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 908,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong các nhân tố ảnh hưởng đến tỷ suất lợi nhuận, nhân tố nào ảnh hưởng thuận chiều.",
    "dapAn": [
      "Cấu tạo hữu cơ của tư bản",
      "Tốc độ chu chuyển của tư bản",
      "Tư bản bất biến",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021, tốc độ chu chuyển của tư bản càng lớn thì tỷ lệ giá trị thặng dư hằng năm tăng lên, làm tỷ suất lợi nhuận tăng (tác động thuận chiều). Cấu tạo hữu cơ của tư bản (`c/v`) và tăng tư bản bất biến (`c`) đều tác động ngược chiều làm giảm `p'`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 909,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhân tố nào dưới đây có ảnh hưởng ngược chiều với tỷ suất lợi nhuận",
    "dapAn": [
      "Tỷ suất giá trị thặng dư",
      "Tốc độ chu chuyển của tư bản",
      "Cấu tạo hữu cơ của tư bản",
      "Cả a và b"
    ],
    "dapAnDung": 2,
    "giaiThich": "Khi cấu tạo hữu cơ `c/v` tăng lên (tức `c` tăng nhanh hơn `v`), mẫu số `(c + v)` tăng nhanh hơn tử số `m`, làm tỷ suất lợi nhuận `p' = m/(c+v)` giảm xuống (ngược chiều). Tỷ suất giá trị thặng dư và tốc độ chu chuyển tác động thuận chiều.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 910,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân có địa tô chênh lệch II là do:",
    "dapAn": [
      "Do độ màu mỡ tự nhiên của đất",
      "Do vị trí thuận lợi của đất",
      "Do đầu tư thêm mà có",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Giáo trình 2021 nêu rõ địa tô chênh lệch II thu được do đầu tư thêm tư bản để thâm canh, làm tăng độ màu mỡ nhân tạo của đất (A và B thuộc địa tô chênh lệch I).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 913,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chính sách thuế nông nghiệp của nhà nước dựa trên cơ sở nào?",
    "dapAn": [
      "Lý luận địa tô của C.Mác",
      "Chiến lược phát triển kinh tế của đất nước",
      "Điều kiện cụ thể của từng vùng",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 nêu rõ lý luận địa tô của C. Mác là cơ sở khoa học để xây dựng các chính sách kinh tế liên quan đến thuế và điều tiết địa tô (A), đồng thời trong thực tiễn phải kết hợp với chiến lược phát triển kinh tế (B) và điều kiện cụ thể của từng vùng, hạng đất (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 914,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguồn gốc tiền lương của người lao động ở đâu?",
    "dapAn": [
      "Trong quỹ lương của doanh nghiệp",
      "Quỹ tiêu dùng tập thể",
      "Quỹ bảo hiểm xã hội",
      "Quỹ phúc lợi xã hội"
    ],
    "dapAnDung": 0,
    "giaiThich": "Tiền lương của người lao động được chi trả trực tiếp từ quỹ tiền lương của doanh nghiệp (hạch toán vào chi phí sản xuất kinh doanh), không phải từ quỹ phúc lợi hay bảo hiểm xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 917,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Yếu tố ảnh hưởng đến quy mô tích lũy:",
    "dapAn": [
      "Sử dụng hiệu quả máy móc",
      "Năng suất lao động xã hội",
      "Trình độ khai thác sức lao động",
      "Cả 3 phương án đều đúng"
    ],
    "dapAnDung": 3,
    "giaiThich": "Giáo trình 2021 liệt kê đầy đủ cả ba yếu tố trên (sử dụng hiệu quả máy móc, năng suất lao động xã hội và trình độ khai thác sức lao động) là những nhân tố chủ yếu ảnh hưởng đến quy mô tích lũy tư bản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 918,
    "chuong": 3,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Công thức tính tỉ suất lợi nhuận:",
    "dapAn": [
      "p’ = c/p.100%",
      "p’ = p/(v).100%",
      "p’ = p/(c+v).100%",
      "p’ = p/c.100%"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trích đúng công thức tính tỷ suất lợi nhuận trong Giáo trình 2021: `p' = [p / (c + v)] × 100%`.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 919,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi CNTB độc quyền ra đời sẽ:",
    "dapAn": [
      "Phủ định các quy luật trong giai đoạn CNTB tự do cạnh tranh",
      "Phủ định các quy luật kinh tế của sản xuất hàng hoá",
      "Làm cho các quy luật kinh tế của sản xuất hàng hoá và của CNTB có hình thức biểu hiện mới",
      "Không làm thay đổi các quy luật kinh tế nói chúng."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, độc quyền không thủ tiêu các quy luật của sản xuất hàng hóa và của CNTB (như quy luật giá trị, quy luật giá trị thặng dư) mà chỉ làm cho chúng có hình thức biểu hiện mới (như quy luật giá cả độc quyền, quy luật lợi nhuận độc quyền cao). Các phương án A, B (phủ định quy luật) và D (không làm thay đổi) đều sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 920,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trình độ xã hội hoá lực lượng sản xuất phát triển cao đặt ra:",
    "dapAn": [
      "Nhà nước can thiệp vào kinh tế với vai trò quản lý chung",
      "Nhà nước không nên can thiệp vào kinh tế",
      "Nhà nước chỉ nên đóng vai trò \"người gác cổng\"",
      "Nhà nước chỉ nên can thiệp vào kinh tế đối ngoại"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a - Nguyên nhân hình thành độc quyền nhà nước), sự phát triển của trình độ xã hội hóa lực lượng sản xuất dẫn đến yêu cầu khách quan là nhà nước với tư cách đại biểu cho toàn bộ xã hội phải quản lý, điều tiết sản xuất và phân phối từ một trung tâm.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 921,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sự hoạt động của quy luật giá trị được biểu hiện",
    "dapAn": [
      "Giá cả thị trường xoay quanh giá trị xã hội của hàng hoá",
      "Giá cả thị trường xoay quanh giá cả sản xuất",
      "Giá cả thị trường xoay quanh giá cả độc quyền",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Quy luật giá trị biểu hiện qua các giai đoạn lịch sử khác nhau: trong sản xuất hàng hóa giản đơn, giá cả thị trường xoay quanh giá trị xã hội (A); trong CNTB tự do cạnh tranh, xoay quanh giá cả sản xuất (B); trong CNTB độc quyền, xoay quanh giá cả độc quyền (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 922,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Xuất khẩu hàng hoá là:",
    "dapAn": [
      "Đưa hàng hoá ra nước ngoài",
      "Đưa hàng hoá ra bán ở nước ngoài để thực hiện giá trị",
      "Xuất khẩu giá trị ra nước ngoài",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Xuất khẩu hàng hóa (đặc trưng của CNTB tự do cạnh tranh) là việc đưa hàng hóa sản xuất trong nước ra bán ở thị trường nước ngoài nhằm thực hiện giá trị (thu tiền về), khác với xuất khẩu tư bản (C - đưa giá trị/vốn ra nước ngoài để bóc lột giá trị thặng dư).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 923,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Xuất khẩu hàng hoá phát triển mạnh vào giai đoạn nào?",
    "dapAn": [
      "Từ cuối thế kỷ 17",
      "Trong thế kỷ 18",
      "Cuối thế kỷ 18 - thế kỷ 19",
      "Cuối thế kỷ 19 - đầu thế kỷ 20"
    ],
    "dapAnDung": 2,
    "giaiThich": "Đây là giai đoạn của CNTB tự do cạnh tranh sau Cách mạng công nghiệp, khi sản xuất cơ khí phát triển mạnh cần thị trường tiêu thụ hàng hóa bên ngoài. Sang cuối thế kỷ XIX - đầu thế kỷ XX (D), xuất khẩu tư bản mới trở thành đặc điểm phổ biến.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 924,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các cường quốc đế quốc xâm chiếm thuộc địa nhằm:",
    "dapAn": [
      "Đảm bảo nguồn nguyên liệu",
      "Khống chế thị trường",
      "Thực hiện mục đích kinh tế - chính trị - quân sự",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.đ), các cường quốc đế quốc ráo riết tranh giành thuộc địa nhằm đảm bảo nguồn nguyên liệu (A), khống chế thị trường tiêu thụ và đầu tư (B), đồng thời thực hiện các mục đích kinh tế - chính trị - quân sự (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 925,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các cuộc xâm chiếm thuộc địa của các nước đế quốc diễn ra mạnh mẽ vào thời kỳ nào?",
    "dapAn": [
      "Thế kỷ 17",
      "Thế kỷ 18",
      "Cuối thế kỷ 18 - đầu thế kỷ 19",
      "Cuối thế kỷ 19 - đầu thế kỷ 20"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1), cuối thế kỷ XIX đầu thế kỷ XX là thời kỳ chủ nghĩa tư bản chuyển sang giai đoạn độc quyền (chủ nghĩa đế quốc), cuộc đấu tranh phân chia lãnh thổ và xâm chiếm thuộc địa diễn ra quyết liệt nhất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 926,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cuối thế kỷ 19 đầu thế kỷ 20 các nước đế quốc có thuộc địa nhiều nhất xếp theo thứ tự nào là đúng?",
    "dapAn": [
      "Anh - Nga - Pháp - Mỹ",
      "Anh - Pháp - Nga - Mỹ",
      "Pháp - Anh - Nga - Mỹ",
      "Nga - Anh - Mỹ"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo số liệu lịch sử về diện tích và quy mô thuộc địa cuối thế kỷ XIX đầu thế kỷ XX (được V.I. Lênin trích dẫn trong tác phẩm *Chủ nghĩa đế quốc, giai đoạn tột cùng của chủ nghĩa tư bản*), thứ tự các cường quốc có thuộc địa nhiều nhất là: Anh (đứng đầu), tiếp theo là Nga, Pháp, Đức/Mỹ (trong các phương án đã cho, Anh - Nga - Pháp - Mỹ là chính xác).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 927,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong giai đoạn CNTB độc quyền",
    "dapAn": [
      "Quy luật giá trị không còn hoạt động",
      "Quy luật giá trị vẫn hoạt động",
      "Quy luật giá trị lúc hoạt động, lúc không hoạt động",
      "Quy luật giá trị hoạt động kém hiệu quả"
    ],
    "dapAnDung": 1,
    "giaiThich": "Độc quyền không xóa bỏ sản xuất hàng hóa nên quy luật giá trị vẫn hoạt động khách quan, chỉ biểu hiện dưới hình thức mới là quy luật giá cả độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 928,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ chế kinh tế của CNTB độc quyền nhà nước gồm:",
    "dapAn": [
      "Cơ chế thị trường và độc quyền tư nhân",
      "Độc quyền tư nhân và sự điều tiết của nhà nước",
      "Cơ chế thị trường, độc quyền tư nhân và sự can thiệp của nhà nước",
      "Cơ chế thị trường và sự điều tiết của nhà nước"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2.c), cơ chế điều tiết kinh tế độc quyền nhà nước là sự dung hợp của cả ba cơ chế: thị trường, độc quyền tư nhân và điều tiết của nhà nước nhằm phục vụ lợi ích của chủ nghĩa tư bản độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 929,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhà nước can thiệp vào các khâu nào của quá trình sản xuất?",
    "dapAn": [
      "Sản xuất",
      "Sản xuất và tiêu dùng",
      "Phân phối và trao đổi",
      "Sản xuất - phân phối - trao đổi - tiêu dùng"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a - Bản chất của độc quyền nhà nước), ngày nay nhà nước tư sản điều tiết bằng các đòn bẩy kinh tế vào tất cả các khâu của quá trình tái sản xuất xã hội: sản xuất, phân phối, trao đổi, tiêu dùng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 930,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức tồn tại của các tập đoàn tư bản tài chính của CNTB ngày nay thường dưới dạng:",
    "dapAn": [
      "Công - nông nghiệp - dịch vụ",
      "Công - nông - thương - tín - dịch vụ, hoặc công nghiệp - quân sự - dịch vụ quốc phòng.",
      "Công - nông nghiệp - dịch vụ kết hợp với quân sự - dịch vụ quốc phòng.",
      "Cả a, b và c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.b), phạm vi liên kết của tư bản tài chính ngày nay mở rộng ra nhiều ngành, dưới hình thức tổ hợp đa dạng kiểu: công - nông - thương - tín - dịch vụ hay công nghiệp - quân sự - dịch vụ quốc phòng...",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 931,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong CNTB ngày nay, những cơ quan nào nằm trong bộ máy điều tiết kinh tế của CNTB",
    "dapAn": [
      "Cơ quan lập pháp",
      "Cơ quan hành pháp",
      "Cơ quan tư pháp",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2.c), bộ máy điều tiết kinh tế gồm cả ba nhánh quyền lực: cơ quan lập pháp (A), hành pháp (B) và tư pháp (C), cùng sự tham gia về nhân sự của đại biểu các tập đoàn độc quyền lớn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 932,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Về kinh tế, xuất khẩu tư bản nhà nước thường hướng vào:",
    "dapAn": [
      "Ngành có lợi nhuận cao",
      "Ngành công nghệ mới",
      "Ngành kết cấu hạ tầng",
      "Ngành có vốn chu chuyển nhanh"
    ],
    "dapAnDung": 2,
    "giaiThich": "Xuất khẩu tư bản nhà nước (vốn đầu tư lớn, thu hồi chậm, lợi nhuận thấp nhưng cần thiết cho nền kinh tế) thường hướng vào xây dựng kết cấu hạ tầng ở nước nhập khẩu tư bản, tạo điều kiện thuận lợi cho tư bản tư nhân đầu tư.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 933,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Về kinh tế, xuất khẩu tư bản nhà nước nhằm mục đích:",
    "dapAn": [
      "Thu nhiều lợi nhuận",
      "Tạo điều kiện cho các nước nhập khẩu tư bản phát triển",
      "Khống chế kinh tế các nước nhập khẩu tư bản.",
      "Tạo môi trường thuận lợi cho xuất khẩu tư bản tư nhân."
    ],
    "dapAnDung": 3,
    "giaiThich": "Về mặt kinh tế, nhà nước tư sản xuất khẩu tư bản vào các ngành kết cấu hạ tầng ở nước nhận đầu tư nhằm dọn đường, tạo môi trường thuận lợi cho xuất khẩu tư bản tư nhân thu lợi nhuận cao.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 934,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Xuất khẩu tư bản tư nhân thường hướng vào ngành:",
    "dapAn": [
      "Vốn chu chuyển nhanh",
      "Vốn chu chuyển nhanh, lợi nhuận cao",
      "Lợi nhuận cao, vốn chu chuyển chậm",
      "Kết cấu hạ tầng sản xuất, xã hội"
    ],
    "dapAnDung": 1,
    "giaiThich": "Tư bản tư nhân hoạt động vì mục tiêu tối đa hóa lợi nhuận độc quyền trong thời gian ngắn nhất, nên thường đầu tư vào các ngành có tốc độ chu chuyển vốn nhanh và tỷ suất lợi nhuận cao.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 935,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong giai đoạn CNTB độc quyền quy luật giá trị có biểu hiện mới, thành:",
    "dapAn": [
      "Quy luật giá cả sản xuất",
      "Quy luật giá cả độc quyền",
      "Quy luật lợi nhuận độc quyền",
      "Quy luật lợi nhuận bình quân"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trong CNTB tự do cạnh tranh, quy luật giá trị biểu hiện thành quy luật giá cả sản xuất (A); sang giai đoạn CNTB độc quyền, tổ chức độc quyền áp đặt giá cả độc quyền nên quy luật giá trị biểu hiện thành quy luật giá cả độc quyền (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 936,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong giai đoạn CNTB độc quyền, quy luật giá trị thặng dư biểu hiện thành",
    "dapAn": [
      "Quy luật giá cả độc quyền",
      "Quy luật lợi nhuận độc quyền cao",
      "Quy luật lợi nhuận bình quân",
      "Quy luật giá cả sản xuất"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trong CNTB tự do cạnh tranh, quy luật giá trị thặng dư biểu hiện thành quy luật lợi nhuận bình quân (C); trong CNTB độc quyền, nó biểu hiện thành quy luật lợi nhuận độc quyền cao (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 937,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nguồn gốc của lợi nhuận độc quyền cao là:",
    "dapAn": [
      "Lao động không công của công nhân trong xí nghiệp độc quyền",
      "Phần lao động không công của công nhân trong xí nghiệp ngoài độc quyền.",
      "Phần giá trị thặng dư của các xí nghiệp tư bản vừa, nhỏ",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), nguồn gốc của lợi nhuận độc quyền cao gồm: lao động không công của công nhân trong xí nghiệp độc quyền (A), phần lao động không công của công nhân trong xí nghiệp ngoài độc quyền (B), phần giá trị thặng dư của các nhà tư bản vừa và nhỏ bị mất đi do thua thiệt trong cạnh tranh (C), cùng lao động của người sản xuất nhỏ và nhân dân các nước thuộc địa, phụ thuộc.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 938,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhà nước tư sản đảm nhận đầu tư vào ngành nào?",
    "dapAn": [
      "Đầu tư lớn, thu hồi vốn nhanh, lợi nhuận ít",
      "Đầu tư lớn, thu hồi vốn chậm, lợi nhuận cao",
      "Đầu tư không lớn, thu hồi vốn nhanh, lợi nhuận cao",
      "Đầu tư lớn, thu hồi vốn chậm, lợi nhuận ít"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a - Nguyên nhân thứ hai hình thành độc quyền nhà nước), nhà nước tư sản đảm nhận các ngành có vốn đầu tư lớn, thu hồi vốn chậm và ít lợi nhuận (như kết cấu hạ tầng, năng lượng, giao thông, nghiên cứu cơ bản) mà tư nhân không thể hoặc không muốn làm.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 939,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phương thức sản xuất TBCN có những giai đoạn nào?",
    "dapAn": [
      "CNTB tự do cạnh tranh và CNTB độc quyền",
      "CNTB hiện đại và CNTB độc quyền",
      "CNTB hiện đại và CNTB tự do cạnh tranh",
      "CNTB ngày nay và CNTB độc quyền"
    ],
    "dapAnDung": 0,
    "giaiThich": "Phương thức sản xuất TBCN phát triển qua hai giai đoạn nối tiếp nhau: giai đoạn CNTB tự do cạnh tranh và giai đoạn CNTB độc quyền (chủ nghĩa đế quốc).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 940,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sự hình thành các tổ chức độc quyền dựa trên cơ sở…",
    "dapAn": [
      "sản xuất nhỏ phân tán",
      "tích tụ tập trung sản xuất và sự ra đời của các xí nghiệp quy mô lớn",
      "sự xuất hiện các thành tựu mới của khoa học",
      "sự hoàn thiện quan hệ sản xuất - tư bản chủ nghĩa"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a và II.1.a), tích tụ và tập trung sản xuất đạt tới trình độ cao, hình thành các xí nghiệp quy mô lớn chiếm tỷ trọng nhỏ nhưng chi phối thị trường, là cơ sở trực tiếp dẫn đến sự ra đời của các tổ chức độc quyền. **",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 941,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn đáp án đúng nhất: Mục đích của Hội chủ xí nghiệp trong chủ nghĩa tư bản độc quyền nhà nước là chi phối đường lối…",
    "dapAn": [
      "Kinh tế và văn hóa của nhà nước",
      "Chính trị và quân sự của nhà nước",
      "Kinh tế và chính trị của nhà nước",
      "Văn hóa và quân sự của nhà nước"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2.a), các hội chủ xí nghiệp hoạt động thông qua các đảng phái tư sản, cung cấp kinh phí và quyết định nhân sự, đường lối chính trị, kinh tế của các đảng và nhà nước tư sản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 942,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu là biểu hiện chủ yếu của chủ nghĩa tư bản độc quyền nhà nước?",
    "dapAn": [
      "Sự điều tiết chính trị của nhà nước",
      "Sự điều tiết quân sự của nhà nước",
      "Sự điều tiết kinh tế của nhà nước",
      "Cả A, B, C"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2), CNTB độc quyền nhà nước có 3 đặc trưng kinh tế chủ yếu: (1) sự kết hợp về nhân sự, (2) sự hình thành, phát triển sở hữu nhà nước, và (3) độc quyền nhà nước trở thành công cụ để nhà nước điều tiết nền kinh tế. Các phương án A, B (điều tiết chính trị, quân sự) không phải tên đặc trưng kinh tế chủ yếu.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 943,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong chủ nghĩa tư bản độc quyền nhà nước, sở hữu độc quyền nhà nước là sở hữu:",
    "dapAn": [
      "Công cộng",
      "Tập thể của giai cấp tư sản độc quyền",
      "Tư nhân tư bản chủ nghĩa",
      "Hỗn hợp"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2.b), sở hữu trong độc quyền nhà nước là sở hữu tập thể của giai cấp tư sản, của tư bản độc quyền nhằm ủng hộ và phục vụ lợi ích của tư bản độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 944,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng nhất: sở hữu nhà nước trong chủ nghĩa tư bản độc quyền nhà nước bao gồm:",
    "dapAn": [
      "Những động sản cần thiết cho hoạt động của bộ máy nhà nước",
      "Những bất động sản cần thiết cho hoạt động của bộ máy nhà nước",
      "Những xí nghiệp cần thiết cho hoạt động của bộ máy nhà nước",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2.b), sở hữu nhà nước không chỉ bao gồm những động sản (A) và bất động sản (B) cần cho hoạt động của bộ máy nhà nước, mà còn gồm cả những doanh nghiệp/xí nghiệp nhà nước (C) trong công nghiệp và kết cấu hạ tầng kinh tế - xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 945,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sự ra đời của tư bản tài chính là kết quả của sự phát triển…",
    "dapAn": [
      "độc quyền ngân hàng",
      "sự phát triển của thị trường tài chính",
      "độc quyền công nghiệp",
      "quá trình xâm nhập liên kết độc quyền ngân hàng với độc quyền công nghiệp"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.b), tư bản tài chính là kết quả của sự hợp nhất, xâm nhập và liên kết chặt chẽ giữa độc quyền ngân hàng với độc quyền công nghiệp. **",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 946,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chủ nghĩa tư bản độc quyền là một…",
    "dapAn": [
      "Phương thức sản xuất mới",
      "Hình thái kinh tế - xã hội mới",
      "Nấc thang mới trong quá trình phát triển của chủ nghĩa tư bản",
      "Cả A, B, C đều sai"
    ],
    "dapAnDung": 2,
    "giaiThich": "CNTB độc quyền không phải là một phương thức sản xuất mới (A) hay hình thái kinh tế - xã hội mới (B), mà là một giai đoạn phát triển mới (nấc thang mới) trong lòng phương thức sản xuất TBCN.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 947,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chủ nghĩa tư bản độc quyền xuất hiện vào thời kỳ lịch sử nào?",
    "dapAn": [
      "Cuối thế kỷ XVI đầu thế kỷ XVII",
      "Cuối thế kỷ XVII đầu thế kỷ XVIII",
      "Cuối thế kỷ XVIII đầu thế kỷ XIX",
      "Cuối thế kỷ XIX đầu thế kỷ XX"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), từ cuối thế kỷ XIX đầu thế kỷ XX, trong nền kinh tế thị trường các nước tư bản chủ nghĩa đã xuất hiện các tổ chức độc quyền, đánh dấu bước chuyển sang giai đoạn CNTB độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 948,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Vai trò mới của ngân hàng trong giai đoạn chủ nghĩa tư bản độc quyền là gì?",
    "dapAn": [
      "Đầu tư tư bản",
      "Khống chế hoạt động của nền kinh tế tư bản chủ nghĩa",
      "Trung tâm tín dụng",
      "Trung tâm thanh toán"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.b), từ chỗ chỉ là trung gian thanh toán (D) và tín dụng (C), ngân hàng độc quyền đã nắm hầu hết lượng tiền tệ xã hội nên có quyền lực \"vạn năng\", khống chế mọi hoạt động của nền kinh tế - xã hội TBCN.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 949,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "CNTB độc quyền là…",
    "dapAn": [
      "Một PTSX mới",
      "Một giai đoạn phát triển của PTSX TBCN",
      "Một hình thái kinh tế- xã hội",
      "Một nấc thang phát triển của LLSX"
    ],
    "dapAnDung": 1,
    "giaiThich": "CNTB độc quyền là giai đoạn phát triển cao của phương thức sản xuất tư bản chủ nghĩa (sau giai đoạn tự do cạnh tranh), không phải PTSX mới (A) hay hình thái kinh tế - xã hội riêng biệt (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 950,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "“Chế độ tham dự” của tư bản tài chính được thiết lập do…",
    "dapAn": [
      "quyết định của nhà nước",
      "yêu cầu tổ chức của các ngân hàng",
      "yêu cầu của các tổ chức độc quyền công nghiệp",
      "số cổ phiếu khống chế nắm công ty mẹ, con, cháu"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.b), thực chất của \"chế độ tham dự\" là nhà tài chính hoặc tập đoàn tài chính mua số cổ phiếu khống chế để chi phối \"công ty mẹ\", rồi từ đó chi phối tiếp \"công ty con\", \"công ty cháu\" theo kiểu móc xích.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 951,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Xuất khẩu tư bản là đặc điểm của…",
    "dapAn": [
      "các nước giàu có",
      "chủ nghĩa tư bản",
      "chủ nghĩa tư bản độc quyền",
      "chủ nghĩa tư bản tự do cạnh tranh"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.c), xuất khẩu hàng hóa là đặc điểm của CNTB tự do cạnh tranh, còn xuất khẩu tư bản trở thành phổ biến là một trong 5 đặc điểm kinh tế cơ bản của chủ nghĩa tư bản độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 952,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong chủ nghĩa tư bản độc quyền, vì sao cạnh tranh không bị thủ tiêu?",
    "dapAn": [
      "Vì các tổ chức độc quyền cạnh tranh với nhau",
      "Vì tổ chức độc quyền cạnh tranh với các công ty ngoài độc quyền",
      "Vì các xí nghiệp trong nội bộ tổ chức độc quyền cạnh tranh với nhau",
      "Vì cạnh tranh là quy luật khách quan của kinh tế hàng hoá"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.2), độc quyền sinh ra từ cạnh tranh tự do nhưng không thủ tiêu cạnh tranh vì nền kinh tế vẫn là kinh tế hàng hóa, trong đó cạnh tranh là quy luật khách quan. Các phương án A, B, C chỉ là các hình thức biểu hiện của cạnh tranh trong giai đoạn độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 954,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Xuất khẩu tư bản là:",
    "dapAn": [
      "Đầu tư trực tiếp ra nước ngoài, cho nước ngoài vay",
      "Cho nước ngoài vay hàng hóa",
      "Mang hàng hoá ra bán ở nước ngoài để thực hiện giá trị",
      "Đầu tư tiền tệ và hàng hóa ra nước ngoài"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.c), xuất khẩu tư bản là xuất khẩu giá trị ra nước ngoài (đầu tư tư bản ra nước ngoài dưới hình thức đầu tư trực tiếp hoặc gián tiếp như cho vay thu lợi tức) nhằm thu giá trị thặng dư ở nước nhập khẩu tư bản. Phương án C là xuất khẩu hàng hóa; B và D không chính xác về bản chất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 955,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mục đích của xuất khẩu tư bản là…",
    "dapAn": [
      "Để giải quyết nguồn tư bản \"thừa\" trong nước",
      "Chiếm đoạt giá trị thặng dư và các nguồn lợi khác ở nước nhập khẩu tư bản",
      "Thực hiện giá trị và chiếm các nguồn lợi khác của nước nhập khẩu tư bản",
      "Giúp đỡ các nước nhập khẩu tư bản phát triển"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.c), xuất khẩu tư bản là đầu tư tư bản ra nước ngoài nhằm mục đích thu được (chiếm đoạt) giá trị thặng dư và các nguồn lợi nhuận khác ở các nước nhập khẩu tư bản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 956,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cuối thế kỉ XIX đầu thế kỉ XX, nước đế quốc có thuộc địa nhiều nhất là…",
    "dapAn": [
      "Anh",
      "Pháp",
      "Nga",
      "Mỹ"
    ],
    "dapAnDung": 0,
    "giaiThich": "Vào cuối thế kỷ XIX đầu thế kỷ XX, Đế quốc Anh là cường quốc thực dân lớn nhất thế giới (được mệnh danh là \"đế chế mặt trời không bao giờ lặn\"), đứng đầu về diện tích và dân số thuộc địa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 957,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu KHÔNG phải là cách hình thành sở hữu nhà nước trong chủ nghĩa tư bản độc quyền nhà nước?",
    "dapAn": [
      "Xây dựng các xí nghiệp nhà nước",
      "Mua lại các xí nghiệp tư nhân",
      "Giải thể xí nghiệp",
      "Cổ phần hóa xí nghiệp"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2.b), sở hữu nhà nước hình thành bằng các cách: xây dựng doanh nghiệp nhà nước bằng vốn ngân sách (A), quốc hữu hóa bằng cách mua lại xí nghiệp tư nhân (B), mua cổ phần của doanh nghiệp tư nhân (D), mở rộng doanh nghiệp nhà nước bằng vốn tích lũy. Giải thể xí nghiệp làm mất doanh nghiệp, không tạo ra sở hữu nhà nước.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 958,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu là đặc điểm kinh tế cơ bản của chủ nghĩa tư bản độc quyền?",
    "dapAn": [
      "Xuất khẩu hàng hóa",
      "Xuất khẩu lao động",
      "Xuất khẩu tư bản",
      "Cả A, B, C"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trong 5 đặc điểm kinh tế cơ bản của độc quyền theo V.I. Lênin (Giáo trình 2021, Mục II.1), đặc điểm thứ ba là \"Xuất khẩu tư bản trở thành phổ biến\". Xuất khẩu hàng hóa (A) là đặc điểm của giai đoạn tự do cạnh tranh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 959,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu là đặc điểm kinh tế cơ bản của chủ nghĩa tư bản độc quyền?",
    "dapAn": [
      "Sự hình thành và phát triển sở hữu của nhà nước tư sản",
      "Sự điều tiết kinh tế của nhà nước tư sản",
      "Tư bản tài chính và đầu sỏ tài chính",
      "Cả A, B, C"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.b), \"Sức mạnh của các tổ chức độc quyền do tư bản tài chính và hệ thống tài phiệt (đầu sỏ tài chính) chi phối\" là đặc điểm kinh tế cơ bản của CNTB độc quyền. Còn A và B là đặc trưng của CNTB *độc quyền nhà nước*.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 960,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng nhất, chức năng của sở hữu nhà nước trong chủ nghĩa tư bản độc quyền nhà nước là:",
    "dapAn": [
      "Mở rộng sản xuất tư bản chủ nghĩa",
      "Giải phóng tư bản của tổ chức độc quyền tư nhân",
      "Làm chỗ dựa về kinh tế cho nhà nước hoạt động",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2.b), sở hữu nhà nước thực hiện 3 chức năng cơ bản: (1) mở rộng sản xuất TBCN (A); (2) tạo điều kiện thuận lợi cho việc di chuyển/giải phóng tư bản của tổ chức độc quyền tư nhân từ ngành ít lãi sang ngành hiệu quả hơn (B); (3) làm chỗ dựa kinh tế cho sự điều tiết của nhà nước (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 961,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các tổ chức độc quyền sử dụng loại giá cả nào?",
    "dapAn": [
      "Giá cả chính trị",
      "Giá cả độc quyền cao",
      "Giá cả độc quyền thấp",
      "Giá cả sản xuất"
    ],
    "dapAnDung": 1,
    "giaiThich": "Trong câu hỏi trắc nghiệm không có phương án \"Cả B và C\" hay \"Giá cả độc quyền\" chung, các tổ chức độc quyền luôn hướng tới áp đặt **giá cả độc quyền cao** khi bán sản phẩm (câu 43 nhấn mạnh giá cả độc quyền cao; đối chiếu với câu 110 có phương án gộp hoặc câu 56 nêu rõ \"cao khi bán và thấp khi mua\").",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 963,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chủ nghĩa tư bản độc quyền ra đời là do sự phát triển của:",
    "dapAn": [
      "Lực lượng sản xuất",
      "Tư liệu sinh hoạt",
      "Tư liệu tiêu dùng",
      "Cả A, B, C"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), nguyên nhân đầu tiên dẫn đến sự ra đời của độc quyền là sự phát triển của lực lượng sản xuất dưới tác động của tiến bộ khoa học - kỹ thuật, đòi hỏi các doanh nghiệp có quy mô vốn lớn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 964,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong chủ nghĩa tư bản độc quyền, khoa học kỹ thuật phát triển dẫn đến:",
    "dapAn": [
      "Xuất hiện nhiều ngành nghề mới",
      "Năng suất lao động tăng",
      "Các xí nghiệp phải liên kết với nhau",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), những thành tựu khoa học - kỹ thuật mới cuối thế kỷ XIX làm xuất hiện nhiều ngành sản xuất mới đòi hỏi quy mô lớn (A), thúc đẩy tăng năng suất lao động (B) và buộc các xí nghiệp phải tích tụ, tập trung, liên kết với nhau (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 965,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong thời kỳ CNTB độc quyền:",
    "dapAn": [
      "Mâu thuẫn giữa giai cấp tư sản và vô sản không thay đổi",
      "Mâu thuẫn trên có phần dịu đi",
      "Mâu thuẫn trên ngày càng sâu sắc hơn",
      "Đời sống của giai cấp công nhân và nhân dân lao động dần được cải thiện hơn"
    ],
    "dapAnDung": 2,
    "giaiThich": "Sự thống trị của độc quyền với giá cả độc quyền, lợi nhuận độc quyền cao và sự phân hóa giàu - nghèo gia tăng làm cho mâu thuẫn giữa giai cấp tư sản và giai cấp vô sản ngày càng sâu sắc hơn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 966,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Yếu tố nào dưới đây KHÔNG phải là nguồn gốc lợi nhuận của lợi nhuận độc quyền cao?",
    "dapAn": [
      "Lao động của công nhân làm việc trong các xí nghiệp độc quyền",
      "Lao động không công của công nhân làm việc trong các xí nghiệp ngoài độc quyền",
      "Giá trị thặng dư của các nhà tư bản vừa và nhỏ thu được",
      "Lao động thặng dư và đôi khi cả phần lao động tất yếu của những người sản xuất nhỏ, nhân dân lao động ở các nước tư bản và các nước thuộc địa và phụ thuộc"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), nguồn gốc lợi nhuận độc quyền cao bao gồm phần giá trị thặng dư của các nhà tư bản vừa và nhỏ **bị mất đi** do thua thiệt trong cạnh tranh, chứ không phải phần họ **thu được** (phần thu được thuộc về chính các nhà tư bản vừa và nhỏ đó).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 967,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mục đích chính của xuất khẩu tư bản trong chủ nghĩa tư bản độc quyền:",
    "dapAn": [
      "Thu lợi nhuận nhiều hơn so với đầu tư trong nước",
      "Giúp đỡ các nước ngoài phát triển",
      "Thực hiện giá trị sử dụng hàng hóa",
      "Cả A, B, C"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.c), các tập đoàn độc quyền đưa tư bản ra nước ngoài để tìm kiếm nơi đầu tư có lợi nhất, thu được giá trị thặng dư và lợi nhuận cao hơn ở trong nước.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 968,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Dựa vào hình thức đầu tư, có hình thức xuất khẩu tư bản nào?",
    "dapAn": [
      "Xuất khẩu tư bản nhà nước",
      "Xuất khẩu tư bản tư nhân",
      "Xuất khẩu tư bản trực tiếp và xuất khẩu tư bản gián tiếp",
      "Xuất khẩu tư bản nhà nước và xuất khẩu tư bản tư nhân"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.c), xét theo hình thức đầu tư, xuất khẩu tư bản gồm hai hình thức: đầu tư trực tiếp (FDI) và đầu tư gián tiếp (FPI, cho vay...). Còn nhà nước và tư nhân (A, B, D) là phân loại theo *chủ thể* xuất khẩu tư bản. **",
    "ghiChu": "(Lưu ý: Câu gốc viết nhầm chính tả \"tử bản\")",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 969,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Dựa vào chủ thể xuất khẩu tư bản, có hình thức xuất khẩu tư bản:",
    "dapAn": [
      "Trực tiếp",
      "Gián tiếp",
      "Trực tiếp và gián tiếp",
      "Nhà nước và tư nhân"
    ],
    "dapAnDung": 3,
    "giaiThich": "Xét theo chủ thể thực hiện xuất khẩu tư bản, có hai hình thức là xuất khẩu tư bản nhà nước và xuất khẩu tư bản tư nhân. Trực tiếp và gián tiếp (A, B, C) là phân loại theo *hình thức đầu tư*.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 971,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong chủ nghĩa tư bản độc quyền nhà nước, đâu là công cụ để nhà nước điều tiết kinh tế?",
    "dapAn": [
      "Hệ thống chính trị",
      "Hệ thống tín dụng - tiền tệ",
      "Hệ thống quân sự",
      "Hệ thống nhân sự"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2.c), nhà nước tư sản điều tiết kinh tế thông qua các công cụ chủ yếu như ngân sách, thuế, hệ thống tiền tệ - tín dụng, doanh nghiệp nhà nước, kế hoạch hóa và công cụ hành chính - pháp lý.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 972,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong chủ nghĩa tư bản độc quyền nhà nước, đâu KHÔNG phải là công cụ để nhà nước điều tiết kinh tế?",
    "dapAn": [
      "Pháp luật",
      "Ngân sách",
      "Quân sự",
      "Thuế"
    ],
    "dapAnDung": 2,
    "giaiThich": "Pháp luật (A), ngân sách (B), thuế (D) đều là các công cụ điều tiết kinh tế của nhà nước tư sản được nêu trong Giáo trình 2021 (Mục II.2.c); quân sự là công cụ chính trị - bạo lực, không phải công cụ điều tiết kinh tế trực tiếp.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 974,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các tổ chức độc quyền áp đặt giá cả độc quyền như thế nào?",
    "dapAn": [
      "Giá cả cao khi bán và giá cả thấp khi mua",
      "Giá cả thấp khi bán và giá cả cao khi mua",
      "Giá cả cao khi bán và giá cả thị trường khi mua",
      "Giá cả thị trường khi bán và giá cả thấp khi mua"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), các tổ chức độc quyền luôn áp đặt giá cả độc quyền cao khi bán hàng hóa và giá cả độc quyền thấp khi mua nguyên liệu đầu vào để thu lợi nhuận độc quyền cao.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 975,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Độc quyền nhà nước trong chủ nghĩa tư bản hình thành nhằm…",
    "dapAn": [
      "phục vụ lợi ích của các tổ chức ngoài độc quyền, duy trì sự phát triển của tự do cạnh tranh trong sản xuất",
      "phục vụ lợi ích của các tổ chức độc quyền tư nhân và tiếp tục duy trì, phát triển chủ nghĩa tư bản",
      "giảm bớt lợi ích của các tổ chức độc quyền tư nhân, thay đổi nền sản xuất tư bản chủ nghĩa",
      "gia tăng lợi ích của tất cả chủ thể trong nền kinh tế, duy trì sự bình đẳng trong cạnh tranh"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a - Bản chất của độc quyền nhà nước), độc quyền nhà nước trong CNTB hình thành nhằm phục vụ lợi ích của các tổ chức độc quyền tư nhân và tiếp tục duy trì, phát triển chủ nghĩa tư bản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 976,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhà nước tư sản sử dụng công cụ gì để điều tiết kinh tế trong chủ nghĩa tư bản độc quyền nhà nước?",
    "dapAn": [
      "Chỉ dùng ngân sách",
      "Chỉ dùng thuế",
      "Chỉ lập kế hoạch",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2.c), nhà nước tư sản kết hợp nhiều công cụ điều tiết kinh tế, trong đó có cả ngân sách, thuế và kế hoạch hóa/chương trình hóa kinh tế (các phương án A, B, C đều có từ \"chỉ\" nên từng ý riêng lẻ không đầy đủ, chọn D để bao gồm cả ba công cụ).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 977,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Loại cạnh tranh nào dưới đây không thể hiện sự cạnh tranh giữa các tổ chức độc quyền?",
    "dapAn": [
      "Cạnh tranh giữa các tổ chức độc quyền với các doanh nghiệp ngoài độc quyền",
      "Cạnh tranh giữa các tổ chức độc quyền với nhau",
      "Cạnh tranh giữa các chủ thể sản xuất kinh doanh nhỏ và vừa",
      "Cạnh tranh trong nội bộ các tổ chức độc quyền"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.2), 3 loại cạnh tranh gắn với tổ chức độc quyền là: (1) giữa độc quyền với ngoài độc quyền (A); (2) giữa các tổ chức độc quyền với nhau (B); (3) trong nội bộ tổ chức độc quyền (D). Cạnh tranh giữa các chủ thể nhỏ và vừa (C) đã tồn tại từ trước khi có độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 978,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu là loại cạnh tranh mới xuất hiện trong chủ nghĩa tư bản độc quyền?",
    "dapAn": [
      "Cạnh tranh giữa các tổ chức độc quyền",
      "Cạnh tranh giữa các xí nghiệp nhỏ",
      "Cạnh tranh giữa các xí nghiệp lớn",
      "Cạnh tranh giữa các xí nghiệp lớn và nhỏ"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.2), bên cạnh cạnh tranh giữa các xí nghiệp nhỏ và vừa có từ trước, giai đoạn độc quyền làm xuất hiện thêm các loại cạnh tranh mới, trong đó có cạnh tranh giữa các tổ chức độc quyền với nhau.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 979,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu là loại cạnh tranh mới xuất hiện trong chủ nghĩa tư bản độc quyền?",
    "dapAn": [
      "Cạnh tranh giữa các xí nghiệp lớn ngoài độc quyền",
      "Cạnh tranh giữa các xí nghiệp nhỏ ngoài độc quyền",
      "Cạnh tranh giữa các xí nghiệp ngoài độc quyền và các tổ chức độc quyền",
      "Cạnh tranh giữa các xí nghiệp lớn và nhỏ ngoài độc quyền"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.2), đây là loại cạnh tranh thứ nhất trong ba loại cạnh tranh mới xuất hiện ở trạng thái độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 980,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong chủ nghĩa tư bản độc quyền, loại cạnh tranh nào mới xuất hiện?",
    "dapAn": [
      "Cạnh tranh giữa các xí nghiệp lớn",
      "Cạnh tranh giữa các xí nghiệp nhỏ",
      "Cạnh tranh trong nội bộ tổ chức độc quyền",
      "Cạnh tranh giữa các xí nghiệp vừa và nhỏ"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.2), cạnh tranh trong nội bộ các tổ chức độc quyền (giành cổ phần khống chế, thị phần, lợi ích) là một trong ba loại cạnh tranh mới xuất hiện trong giai đoạn độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 981,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong chủ nghĩa tư bản độc quyền, quy luật lợi nhuận độc quyền cao phản ánh:",
    "dapAn": [
      "Giá cả và giá trị",
      "Chính trị và quân sự",
      "Thống trị và bóc lột",
      "Văn hóa và xã hội"
    ],
    "dapAnDung": 2,
    "giaiThich": "Lợi nhuận độc quyền cao không chỉ phản ánh quan hệ bóc lột giá trị thặng dư như trước mà còn phản ánh sự thống trị của các tổ chức độc quyền thông qua địa vị độc quyền (áp đặt giá cả, chèn ép đối thủ và người sản xuất nhỏ).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 982,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu là đặc điểm kinh tế cơ bản của chủ nghĩa tư bản độc quyền?",
    "dapAn": [
      "Sự kết hợp về nhân sự giữa tổ chức độc quyền và nhà nước tư sản",
      "Sự hình thành và phát triển sở hữu của nhà nước tư sản",
      "Sự điều tiết kinh tế của nhà nước tư sản",
      "Sự phân chia thế giới về kinh tế giữa các tổ chức độc quyền"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.d), cạnh tranh phân chia thị trường thế giới về mặt kinh tế giữa các tập đoàn độc quyền là đặc điểm thứ tư trong 5 đặc điểm kinh tế cơ bản của độc quyền. Các phương án A, B, C là đặc trưng của *độc quyền nhà nước*.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 984,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khẳng định nào dưới đây là SAI khi nói về quan hệ cạnh tranh trong trạng thái độc quyền?",
    "dapAn": [
      "Độc quyền không thủ tiêu cạnh tranh, trái lại làm cho cạnh tranh trở nên đa dạng, gay gắt hơn",
      "Độc quyền thủ tiêu cạnh tranh, làm cho cạnh tranh giữa các chủ thể sản xuất trở nên bình đẳng",
      "Độc quyền sinh ra từ cạnh tranh tự do",
      "Cạnh tranh và độc quyền luôn cùng tồn tại song hành với nhau"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.2), độc quyền sinh ra từ cạnh tranh tự do nhưng **không thủ tiêu cạnh tranh**; trái lại, làm cho cạnh tranh trở nên đa dạng, gay gắt và không hoàn hảo hơn. Do đó B là khẳng định sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 985,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Dưới chủ nghĩa tư bản, tích tụ và tập trung sản xuất cao, biểu hiện ở…",
    "dapAn": [
      "số lượng các xí nghiệp tư bản lớn chiếm tỉ trọng nhỏ trong nền kinh tế, nhưng nắm giữ và chi phối thị trường",
      "số lượng các xí nghiệp tư bản lớn chiếm tỉ trọng lớn trong nền kinh tế, nắm giữ và chi phối thị trường",
      "số lượng các xí nghiệp tư bản nhỏ chiếm tỉ trọng lớn trong nền kinh tế, nắm giữ và chi phối thị trường",
      "số lượng các xí nghiệp tư bản nhỏ chiếm tỉ trọng lớn trong nền kinh tế, không nắm giữ và chi phối thị trường"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.a), tích tụ và tập trung sản xuất cao biểu hiện ở việc số lượng các xí nghiệp tư bản lớn tuy chỉ chiếm tỷ trọng nhỏ trong tổng số doanh nghiệp của nền kinh tế nhưng lại nắm giữ và chi phối phần lớn sản lượng và thị trường.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 986,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu là đặc điểm kinh tế cơ bản của chủ nghĩa tư bản độc quyền?",
    "dapAn": [
      "Sự điều tiết kinh tế của nhà nước tư sản",
      "Sự phân chia thế giới về lãnh thổ giữa các cường quốc đế quốc",
      "Sự kết hợp về nhân sự giữa tổ chức độc quyền và nhà nước tư sản",
      "Sự hình thành và phát triển sở hữu của nhà nước tư sản"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.đ), phân định khu vực lãnh thổ ảnh hưởng (phân chia thế giới về lãnh thổ) giữa các cường quốc đế quốc là đặc điểm thứ năm trong 5 đặc điểm kinh tế cơ bản của CNTB độc quyền. Các phương án A, C, D là đặc trưng của *độc quyền nhà nước*.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 987,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng nhất: Một trong những biểu hiện của chủ nghĩa tư bản độc quyền nhà nước là?",
    "dapAn": [
      "Sự kết hợp về nhân sự giữa tổ chức độc quyền và nhà nước tư sản",
      "Sự hình thành và phát triển sở hữu của nhà nước tư sản",
      "Sự điều tiết kinh tế của nhà nước tư sản",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2), cả 3 phương án (kết hợp nhân sự giữa tổ chức độc quyền và nhà nước tư sản; hình thành và phát triển sở hữu nhà nước; sự điều tiết kinh tế của nhà nước tư sản) đều là 3 đặc trưng/biểu hiện kinh tế chủ yếu của CNTB độc quyền nhà nước.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 988,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các hình thức liên kết của tổ chức độc quyền là…",
    "dapAn": [
      "liên kết ngang và liên kết dọc",
      "liên kết giữa xí nghiệp độc quyền với xí nghiệp ngoài độc quyền",
      "liên kết giữa các xí nghiệp ngoài độc quyền với nhau",
      "liên kết dọc và liên kết giữa các xí nghiệp ngoài độc quyền"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.a), khi mới bắt đầu độc quyền hóa, các tổ chức độc quyền hình thành theo liên kết ngang (cùng ngành), sau đó phát triển theo liên kết dọc (mở rộng ra nhiều ngành có liên hệ dây chuyền).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 992,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mục đích của các tổ chức độc quyền là",
    "dapAn": [
      "chiếm đoạt giá trị thặng dư của người khác.",
      "khống chế thị trường.",
      "gây thiệt hại cho các đối thủ cạnh tranh.",
      "củng cố vai trò của tổ chức độc quyền."
    ],
    "dapAnDung": 0,
    "giaiThich": "Mục đích cao nhất của tổ chức độc quyền là thu **lợi nhuận độc quyền cao**, thực chất là chiếm đoạt giá trị thặng dư không chỉ của công nhân trong xí nghiệp mình mà cả của công nhân ngoài độc quyền, tư bản vừa và nhỏ, người sản xuất nhỏ... Các phương án B, C, D chỉ là phương tiện hoặc hệ quả để đạt mục đích đó.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 994,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Bản chất của chủ nghĩa tư bản độc quyền nhà nước là",
    "dapAn": [
      "sự kết hợp tổ chức độc quyền tư nhân và nhà nước tư sản.",
      "nhà nước tư sản can thiệp vào kinh tế, chi phối độc quyền.",
      "các tổ chức độc quyền phụ thuộc vào nhà nước.",
      "sự thoả hiệp giữa nhà nước và tổ chức độc quyền."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), CNTB độc quyền nhà nước là sự kết hợp sức mạnh của các tổ chức độc quyền tư nhân với sức mạnh của nhà nước tư sản thành một cơ chế thống nhất nhằm phục vụ lợi ích của độc quyền tư nhân và duy trì CNTB.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 996,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sở hữu độc quyền nhà nước là sự kết hợp của",
    "dapAn": [
      "sở hữu nhà nước và sở hữu tư nhân chủ nghĩa tư bản.",
      "sở hữu nhà nước và sở hữu độc quyền tư nhân.",
      "sở hữu của nhà nước tư sản.",
      "sở hữu của nhiều nước tư bản."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2.b), sở hữu trong độc quyền nhà nước biểu hiện ở sự tăng cường mối quan hệ và đan kết giữa sở hữu nhà nước và sở hữu độc quyền tư nhân trong quá trình tuần hoàn của tổng tư bản xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 997,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong chủ nghĩa tư bản ngày nay, trùm tài chính thống trị nền kinh tế thông qua",
    "dapAn": [
      "“chế độ tham dự.",
      "“chế độ uỷ nhiệm”.",
      "kết hợp “chế độ tham dự” và “chế độ uỷ nhiệm”.",
      "các tổ chức tài chính quốc tế."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.b), ngày nay khi cổ phiếu mệnh giá nhỏ được phát hành rộng rãi, \"chế độ tham dự\" được bổ sung thêm bằng \"chế độ ủy nhiệm\" (đại cổ đông thay mặt cổ đông nhỏ quyết định phương hướng công ty) để thống trị nền kinh tế.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 999,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Độc quyền là sự liên minh giữa các doanh nghiệp lớn, có khả năng thâu tóm việc sản xuất và tiêu thụ một số loại hàng hoá, có khả năng định ra giá cả độc quyền, nhằm thu:",
    "dapAn": [
      "giá trị thặng dư tuyệt đối.",
      "giá trị thặng dư tương đối.",
      "lợi nhuận bình quân.",
      "lợi nhuận độc quyền cao."
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo đúng định nghĩa trong Giáo trình 2021 (Mục I.1.a): \"Độc quyền là sự liên minh giữa các doanh nghiệp lớn, có khả năng thâu tóm việc sản xuất và tiêu thụ một số loại hàng hóa, có khả năng định ra giá cả độc quyền, nhằm thu **lợi nhuận độc quyền cao**\". **",
    "ghiChu": "(Lưu ý: Câu gốc cắt phần cuối câu dẫn xuống phương án A)",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1003,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng về thứ tự từ thấp đến cao của các hình thức tổ chức độc quyền?",
    "dapAn": [
      "Syndicate, cartel, trust, consortium",
      "Cartel, syndicate, trust, consortium",
      "Trust, cartel, syndicate, consortium",
      "Cartel, consortium, syndicate, trust"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.a), về mặt lịch sử, các hình thức tổ chức độc quyền cơ bản từ thấp đến cao gồm: Cartel (cácten) -> Syndicate (xanhđica) -> Trust (tờrớt) -> Consortium (côngxoócxiom).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1005,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức xuất khẩu tư bản để xây dựng xí nghiệp mới hoặc mua lại những xí nghiệp đang hoạt động ở nước nhận đầu tư là",
    "dapAn": [
      "đầu tư gián tiếp.",
      "đầu tư trực tiếp.",
      "viện trợ không hoàn lại.",
      "cho vay để thu lợi tức."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.c), đây là định nghĩa chính xác của hình thức xuất khẩu tư bản đầu tư trực tiếp (FDI) nhằm trực tiếp kinh doanh thu lợi nhuận cao. **",
    "ghiChu": "(Lưu ý: Câu gốc viết nhầm \"tự bản\")",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1006,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức đầu tư thông qua việc cho vay để thu lợi tức, mua cổ phần, cổ phiếu, trái phiếu, các giấy tờ có giá khác mà nhà đầu tư không trực tiếp tham gia quản lí hoạt động đầu tư là",
    "dapAn": [
      "đầu tư gián tiếp.",
      "đầu tư trực tiếp.",
      "viện trợ không hoàn lại.",
      "hỗ trợ phát triển chính thức."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.c), đây là định nghĩa nguyên văn của hình thức đầu tư gián tiếp (FPI).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1007,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Biểu hiện mới của tích tụ và tập trung tư bản là",
    "dapAn": [
      "sự xuất hiện của các tổ chức độc quyền: cartel, syndicate.",
      "sự xuất hiện của các tổ chức độc quyền trust, consortium.",
      "sự xuất hiện của các tổ chức độc quyền tư nhân, các doanh nghiệp quy mô lớn.",
      "sự xuất hiện của các công ty độc quyền xuyên quốc gia bên cạnh sự phát triển của các xí nghiệp vừa và nhỏ."
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.a), ngày nay tập trung sản xuất và các tổ chức độc quyền có biểu hiện mới là sự xuất hiện các công ty độc quyền xuyên quốc gia (TNCs) bên cạnh sự phát triển của các xí nghiệp vừa và nhỏ. Các hình thức cartel, syndicate, trust, consortium (A, B) là biểu hiện truyền thống.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1008,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Biểu hiện mới của xuất khẩu tư bản thể hiện ở đại bộ phận dòng đầu tư tư bản",
    "dapAn": [
      "chảy qua chảy lại giữa các nước đang phát triển với nhau.",
      "từ các nước tư bản phát triển sang các nước kém phát triển.",
      "chảy qua chảy lại giữa các nước tư bản phát triển với nhau.",
      "từ các nước đang phát triển sang các nước phát triển."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.c), khác với trước kia (chảy từ nước phát triển sang kém phát triển - B), những thập kỷ gần đây đại bộ phận dòng đầu tư lại chảy qua chảy lại giữa các nước tư bản phát triển với nhau do có ngành hàm lượng KH-KT cao và môi trường ổn định. **",
    "ghiChu": "(Lưu ý: Câu gốc viết nhầm \"từ bản\")",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1009,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Biểu hiện mới của xuất khẩu tư bản thể hiện ở chủ thể xuất khẩu tư bản có sự thay đổi lớn, trong đó nổi bật là",
    "dapAn": [
      "các công ty xuyên quốc gia; sự xuất hiện nhiều chủ thể xuất khẩu tư bản từ các nước đang phát triển.",
      "các công ty xuyên quốc gia; sự xuất hiện nhiều chủ thể xuất khẩu tư bản từ các nước phát triển.",
      "Sự xuất hiện nhiều chủ thể xuất khẩu tư bản từ các nước phát triển, các doanh nghiệp vừa và nhỏ",
      "Sự xuất hiện nhiều chủ thể xuất khẩu tư bản từ các nước đang phát triển; các doanh nghiệp quy mô vừa và nhỏ"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.c - Thứ hai), chủ thể xuất khẩu tư bản có sự thay đổi lớn: vai trò của các công ty xuyên quốc gia (TNCs) ngày càng to lớn và đã xuất hiện nhiều chủ thể xuất khẩu tư bản từ các nước đang phát triển. **",
    "ghiChu": "(Lưu ý: Câu gốc viết nhầm \"từ bản\")",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1010,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khẳng định nào dưới đây là sai khi nói về vai trò tích cực của chủ nghĩa tư bản",
    "dapAn": [
      "Chủ nghĩa tư bản chuyển nền sản xuất nhỏ thành nền sản xuất lớn hiện đại",
      "Chủ nghĩa tư bản thực hiện xã hội hóa sản xuất",
      "Chủ nghĩa tư bản thúc đẩy lực lượng sản xuất phát triển nhanh chóng",
      "Chủ nghĩa tư bản thực hiện tư nhân hóa sản xuất"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.3.a), 3 vai trò tích cực của CNTB là: thúc đẩy lực lượng sản xuất phát triển nhanh chóng (C); chuyển nền sản xuất nhỏ thành nền sản xuất lớn hiện đại (A); thực hiện **xã hội hóa sản xuất** (B). Do đó D (\"tư nhân hóa sản xuất\") là khẳng định sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1011,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Mục đích chủ yếu của các conglomerate là",
    "dapAn": [
      "thu lợi nhuận từ sản xuất.",
      "thu lợi nhuận từ dịch vụ cho sản xuất.",
      "thu lợi nhuận từ kinh doanh chứng khoán.",
      "thu lợi nhuận từ sản xuất kinh doanh."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.a), Conglomerate là sự kết hợp hàng chục hãng vừa và nhỏ không liên quan trực tiếp về sản xuất/dịch vụ, mục đích chủ yếu là thu lợi nhuận từ kinh doanh chứng khoán.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1013,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các xí nghiệp tư bản tham gia trust trở thành những cổ đông để",
    "dapAn": [
      "thu lợi nhuận theo số lượng hàng hoá.",
      "thu lợi nhuận bình quân.",
      "thu lợi nhuận theo số lượng cổ phần.",
      "thu lợi nhuận tối đa."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.a), trong trust, cả việc sản xuất và tiêu thụ hàng hóa đều do một ban quản trị chung quản lý; các xí nghiệp tham gia trở thành cổ đông để thu lợi nhuận theo số lượng cổ phần.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1014,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức tổ chức độc quyền trong đó các xí nghiệp tư bản lớn kí các hiệp nghị thỏa thuận với nhau về giá cả, sản lượng hàng hóa, thị trường tiêu thụ, kì hạn thanh toán là",
    "dapAn": [
      "cartel",
      "syndicate",
      "trust",
      "consortium"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.a), đây là định nghĩa nguyên văn của Cartel (cácten).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1015,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khẳng định nào dưới đây là sai khi nói về cartel?",
    "dapAn": [
      "Các xí nghiệp tham gia cartel vẫn độc lập cả về sản xuất và lưu thông hàng hóa",
      "Các thành viên tham gia cartel chỉ cam kết thực hiện đúng hiệp nghị đã kí, nếu làm sai sẽ bị phạt tiền theo quy định của hiệp nghị.",
      "Cartel là liên minh độc quyền vững chắc.",
      "Cartel thường tan vỡ trước kì hạn."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.a), các xí nghiệp tham gia cartel vẫn độc lập cả sản xuất và lưu thông (A), chỉ cam kết hiệp nghị và chịu phạt nếu làm sai (B), do đó cartel là liên minh độc quyền **không vững chắc** và thường tan vỡ trước kỳ hạn (D). Vậy C là khẳng định sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1016,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các xí nghiệp tư bản tham gia syndicate thi",
    "dapAn": [
      "vẫn giữ độc lập về sản xuất, chỉ không độc lập ở khâu lưu thông hàng hoá.",
      "vẫn giữ độc lập về lưu thông hàng hoá, mất độc lập ở khâu sản xuất.",
      "độc lập cả về sản xuất và lưu thông hàng hoá.",
      "không độc lập cả về sản xuất và lưu thông hàng hoá."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.a), các xí nghiệp tham gia syndicate vẫn giữ độc lập về sản xuất, chỉ không độc lập ở khâu lưu thông hàng hóa (mọi việc mua bán do ban quản trị chung đảm nhận).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1017,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhà kinh điển nào sau đây nghiên cứu sâu về CNTB độc quyền?",
    "dapAn": [
      "C.Mác",
      "Ph.Ăngghen",
      "Mác và Ăngghen",
      "V.I.Lênin"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Lời mở đầu Chương 4), C. Mác và Ph. Ăngghen nghiên cứu chủ yếu về CNTB tự do cạnh tranh (dù C. Mác có dự báo về độc quyền), còn **V.I. Lênin** là người nghiên cứu sâu sắc và xây dựng hệ thống lý luận về CNTB độc quyền và độc quyền nhà nước.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1019,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kết luận sau đây là của ai? \"tự do cạnh tranh đẻ ra tập trung sản xuất và sự tập trung sản xuất này khi phát triển đến mức độ nhất định, lại dẫn tới độc quyền\"",
    "dapAn": [
      "C.Mác",
      "Ph. Ăngghen",
      "Lênin",
      "Cả C.Mác và Ph. Ăngghen"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a, chú thích 1, tr. 402 tập 27 *V.I. Lênin: Toàn tập*), câu trích dẫn nguyên văn này là của V.I. Lênin (khi tổng kết dự báo của C. Mác và thực tiễn chủ nghĩa đế quốc).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1023,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Xuất khẩu tư bản nhà nước nhằm mục đích?",
    "dapAn": [
      "Quân sự",
      "Kinh tế",
      "Chính trị",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Xuất khẩu tư bản nhà nước hướng tới cả mục đích kinh tế (tạo môi trường cho tư bản tư nhân, thu lợi), chính trị (duy trì sự lệ thuộc, thực thi chủ nghĩa thực dân mới) và quân sự (đặt căn cứ quân sự, lôi kéo đồng minh).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1024,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong giai đoạn CNTB độc quyền có những hình thức cạnh tranh nào? Chọn phương án trả lời đúng nhất trong các phương án sau:",
    "dapAn": [
      "Cạnh tranh giữa tổ chức độc quyền với xí nghiệp ngoài độc quyền",
      "Cạnh tranh giữa các tổ chức độc quyền với nhau",
      "Cạnh tranh trong nội bộ tổ chức độc quyền",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.2), trong giai đoạn độc quyền tồn tại cả 3 hình thức cạnh tranh mới: giữa độc quyền với ngoài độc quyền (A), giữa các tổ chức độc quyền với nhau (B), và trong nội bộ tổ chức độc quyền (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1026,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn mệnh đề đúng trong các mệnh đề dưới đây:",
    "dapAn": [
      "Độc quyền là con đẻ của cạnh tranh, đối lập với cạnh tranh và thủ tiêu cạnh tranh",
      "Độc quyền là con đẻ của cạnh tranh, đối lập với cạnh tranh nhưng không thủ tiêu cạnh tranh.",
      "Cạnh tranh sinh ra độc quyền, chúng không đối lập nhau.",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.2), độc quyền sinh ra từ cạnh tranh tự do, đối lập với cạnh tranh tự do nhưng **không thủ tiêu cạnh tranh**, trái lại làm cạnh tranh trở nên đa dạng và gay gắt hơn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1027,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kết quả canh tranh giữa các tổ chức độc quyền trong cùng một ngành",
    "dapAn": [
      "Một sự thoả hiệp",
      "Một bên phá sản",
      "Hai bên cùng phát triển",
      "Một sự thoả hiệp hoặc một bên phá sản"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.2), cạnh tranh giữa các tổ chức độc quyền trong cùng một ngành thường kết thúc bằng một sự thỏa hiệp hoặc bằng sự phá sản của một bên cạnh tranh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1030,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong thời kỳ CNTB độc quyền quan hệ giá trị và giá cả hàng hoá sẽ thế nào nếu xét toàn bộ hệ thống kinh tế TBCN",
    "dapAn": [
      "Tổng giá cả > tổng giá trị",
      "Tổng giá cả < tổng giá trị",
      "Tổng giá cả = tổng giá trị",
      "Tổng giá cả ≠ tổng giá trị"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021, độc quyền không thủ tiêu quy luật giá trị; xét trên phạm vi toàn xã hội (toàn bộ hệ thống kinh tế TBCN), giá cả độc quyền lên xuống xoay quanh giá trị nên **tổng giá cả vẫn bằng tổng giá trị**. **",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1031,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý sai về quan hệ giá cả độc quyền với giá trị",
    "dapAn": [
      "Giá cả độc quyền cao > giá trị",
      "Giá cả độc quyền thấp < giá trị",
      "Giá cả độc quyền thoát ly giá trị",
      "Giá cả độc quyền vẫn dựa trên cơ sở giá trị"
    ],
    "dapAnDung": 2,
    "giaiThich": "Dù giá cả độc quyền cao lớn hơn giá trị (A) và giá cả độc quyền thấp nhỏ hơn giá trị (B), nhưng giá cả độc quyền vẫn dựa trên cơ sở giá trị (D), không thể thoát ly hoàn toàn khỏi giá trị. Do đó C là ý sai. **",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1034,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong cơ chế của CNTB độc quyền nhà nước thì:",
    "dapAn": [
      "Tổ chức độc quyền phụ thuộc vào nhà nước.",
      "Nhà nước phụ thuộc vào tổ chức độc quyền",
      "Nhà nước không phụ thuộc vào tổ chức độc quyền",
      "Nhà nước chi phối tổ chức độc quyền"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a - Bản chất của độc quyền nhà nước), sự kết hợp sức mạnh giữa độc quyền tư nhân và nhà nước \"làm cho bộ máy nhà nước ngày càng phụ thuộc vào các tổ chức độc quyền\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1035,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong lịch sử hình thức can thiệp phi kinh tế là của nhà nước nào?",
    "dapAn": [
      "Phong kiến",
      "CNTB tự do cạnh tranh",
      "CNTB độc quyền",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Can thiệp phi kinh tế (dùng bạo lực, pháp luật hành chính, cưỡng bức siêu kinh tế, quân sự...) đã tồn tại ở nhà nước phong kiến (A), nhà nước TBCN tự do cạnh tranh (B - như quá trình tích lũy nguyên thủy tước đoạt nông dân, xâm chiếm thuộc địa) và tiếp tục được sử dụng ở CNTB độc quyền (C - chiến tranh, thiết quân luật, đảo chính...).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1036,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn câu trả lời chính xác nhất về CNTB ngày nay; CNTB ngày nay là:",
    "dapAn": [
      "CNTB độc quyền",
      "CNTB độc quyền nhà nước",
      "CNTB hiện đại",
      "Giai đoạn ngày nay của CNTB độc quyền"
    ],
    "dapAnDung": 3,
    "giaiThich": "CNTB ngày nay (CNTB hiện đại) không phải là một hình thái mới tách rời mà là **giai đoạn phát triển ngày nay của CNTB độc quyền** (với những biểu hiện mới về kinh tế của độc quyền và độc quyền nhà nước như trình bày ở Mục III Giáo trình 2021).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1037,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đặc điểm của CNTB ngày nay được biểu hiện ở:",
    "dapAn": [
      "Sự xuất hiện các hình thức độc quyền mới",
      "Biểu hiện mới của CNTB độc quyền",
      "Biểu hiện mới của CNTB độc quyền nhà nước",
      "Biểu hiện mới về kinh tế của CNTB độc quyền và CNTB độc quyền nhà nước"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo cấu trúc Mục III Giáo trình 2021, CNTB ngày nay được khái quát qua hai nội dung lớn: (1) Biểu hiện mới của độc quyền và (2) Biểu hiện mới của độc quyền nhà nước. Phương án D bao quát đầy đủ cả hai mặt này.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1038,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức độc quyền nào mới có trong CNTB ngày nay?",
    "dapAn": [
      "Công -xoóc-xi-om",
      "Công -xoóc-xi-om, con sơn.",
      "Conglomeret.",
      "Conglomeret và con sơn."
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.a), từ sự liên kết cả chiều dọc và chiều ngang trong điều kiện mới, những hình thức tổ chức độc quyền mới đã ra đời là **concern** (con sơn) và **conglomerate** (conglomeret). Còn consortium (công-xoóc-xi-om) đã xuất hiện từ giai đoạn đầu của CNTB độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1039,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Conglomeret là:",
    "dapAn": [
      "Tổ chức độc quyền đa ngành có hàng trăm doanh nghiệp.",
      "Kết hợp vài ba chục hãng vừa và nhỏ không có sự liên quan nào về sản xuất và dịch vụ cho sản xuất",
      "Tổ chức độc quyền gồm hàng trăm doanh nghiệp có quan hệ chặt chẽ nhau về sản xuất và dịch vụ.",
      "Kết hợp nhiều doanh nghiệp vừa và nhỏ có quan hệ chặt chẽ về sản xuất và dịch vụ."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.a), Conglomerate là sự kết hợp của hàng chục hãng vừa và nhỏ không có sự liên quan trực tiếp về sản xuất hoặc dịch vụ cho sản xuất (mục đích chính là kinh doanh chứng khoán). Phương án A, C mô tả *Concern*.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1040,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức tổ chức và cơ chế thống trị của tư bản tài chính trong CNTB ngày nay thay đổi là do:",
    "dapAn": [
      "Lực lượng sản xuất phát triển, nhiều ngành mới xuất hiện",
      "Ý muốn thống trị của tư bản tài chính",
      "Mục đích thu lợi nhuận độc quyền",
      "Sự điều tiết của nhà nước"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.b), do sự phát triển mạnh mẽ của cách mạng khoa học - công nghệ hiện đại (lực lượng sản xuất phát triển), xuất hiện nhiều ngành kinh tế mới thuộc \"phần mềm\" (dịch vụ, bảo hiểm...), buộc tư bản tài chính phải thay đổi hình thức liên kết và cơ chế thống trị cho thích ứng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1041,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong CNTB ngày nay, xuất khẩu tư bản chủ yếu theo hướng:",
    "dapAn": [
      "Nước TB phát triển xuất khẩu sang các nước kém phát triển.",
      "Các nước tư bản phát triển xuất khẩu lẫn nhau",
      "Các nước kém phát triển xuất khẩu lẫn nhau",
      "Cả a và b"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.c - Thứ nhất), những thập kỷ gần đây đại bộ phận dòng đầu tư tư bản chảy qua lại giữa các nước tư bản phát triển với nhau (thay vì chủ yếu chảy sang các nước kém phát triển như trước kia).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1042,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chủ thể xuất khẩu tư bản của CNTB ngày nay chủ yếu là:",
    "dapAn": [
      "Các nhà tư bản tư nhân",
      "Các tổ chức độc quyền tư nhân trong một nước",
      "Các tổ chức độc quyền xuyên quốc gia",
      "Nhà nước tư sản."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.c - Thứ hai), ngày nay vai trò của các công ty/tổ chức độc quyền xuyên quốc gia (TNCs) trong xuất khẩu tư bản ngày càng to lớn và giữ vị trí chủ yếu.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1043,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức xuất khẩu chủ yếu của CNTB ngày nay là:",
    "dapAn": [
      "Đầu tư trực tiếp",
      "Đầu tư gián tiếp",
      "Đầu tư trực tiếp kết hợp đầu tư gián tiếp.",
      "Xuất khẩu tư bản kết hợp xuất khẩu hàng hoá"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.c - Thứ ba), ngày nay hình thức xuất khẩu tư bản rất đa dạng, trong đó sự đan xen, kết hợp giữa xuất khẩu tư bản với xuất khẩu hàng hóa, dịch vụ, chất xám không ngừng tăng lên. *(Hoặc xét riêng vốn thì đầu tư trực tiếp kết hợp gián tiếp, nhưng Giáo trình nhấn mạnh sự đan xen giữa xuất khẩu tư bản và xuất khẩu hàng hóa).*",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1045,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hệ thống kinh tế thế giới của CNTB hình thành từ khi nào?",
    "dapAn": [
      "Có phương thức sản xuất TBCN",
      "Xuất hiện CNTB độc quyền",
      "Xuất hiện CNTB độc quyền nhà nước",
      "Xuất hiện các công ty xuyên quốc gia."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo lý luận của V.I. Lênin, chỉ đến khi xuất hiện CNTB độc quyền (cuối thế kỷ XIX đầu thế kỷ XX) với việc xuất khẩu tư bản phổ biến và sự phân chia thị trường thế giới giữa các liên minh độc quyền quốc tế thì hệ thống kinh tế thế giới của CNTB mới thực sự hình thành.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1046,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng dưới đây: trong CNTB độc quyền:",
    "dapAn": [
      "Do độc quyền thống trị nên không còn cạnh tranh.",
      "Vẫn còn cạnh tranh nhưng cạnh tranh đỡ gay gắt hơn.",
      "Chỉ còn cạnh tranh giữa các ngành, không còn cạnh tranh trong nội bộ ngành.",
      "Cạnh tranh có những hình thức mới."
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.2), độc quyền không thủ tiêu cạnh tranh (A sai), không làm cạnh tranh đỡ gay gắt hơn (B sai), không chỉ còn cạnh tranh giữa các ngành (C sai), mà làm cho cạnh tranh trở nên đa dạng, gay gắt hơn với **những hình thức mới**.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1047,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đầu tư nước ngoài và xuất khẩu tư bản là:",
    "dapAn": [
      "Hai hình thức đầu tư khác nhau",
      "Một hình thức đầu tư, khác nhau về tên gọi",
      "Giống nhau về mục đích, khác nhau về phương thức",
      "Tên gọi của đầu tư nước ngoài trong những điều kiện khác nhau"
    ],
    "dapAnDung": 3,
    "giaiThich": "Về bản chất kinh tế, đầu tư nước ngoài (thuật ngữ kinh tế học hiện đại) và xuất khẩu tư bản (thuật ngữ kinh tế chính trị Mác - Lênin) đều chỉ hoạt động đưa vốn ra nước ngoài đầu tư, là tên gọi phản ánh cùng một hiện tượng trong những bối cảnh lịch sử - lý luận khác nhau.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1050,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hãy chỉ ra nhận định đúng về chủ nghĩa tư bản độc quyền ?",
    "dapAn": [
      "Không vì lợi ích của các tổ chức độc quyền, vì lợi ích của đại đa số nhân dân lao động.",
      "Kết hợp với nhà nước hình thành độc quyền nhà nước chi phối quan hệ, đường lối đối nội và đối ngoại của quốc gia",
      "Không kết hợp với các nhân viên chính phủ để thực hiện mục đích lợi ích nhóm",
      "Độc quyền không có khả năng và không bành trướng sang các lĩnh vực chính trị, xã hội"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.b - Tác động tiêu cực thứ ba), độc quyền có khả năng bành trướng sang chính trị, xã hội, kết hợp với nhà nước hình thành độc quyền nhà nước, chi phối cả quan hệ, đường lối đối nội, đối ngoại của quốc gia vì lợi ích của các tổ chức độc quyền. Các phương án A, C, D đều phủ nhận sai lệch bản chất này.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1052,
    "chuong": 4,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhận định nào sau đây là đúng ?",
    "dapAn": [
      "Các nhà tài phiệt hoàn toàn không chi phối đời sống kinh tế, chính trị của xã hội",
      "Các nhà tài phiệt chỉ chi phối hoạt động chính trị của xã hội",
      "Các nhà tài phiệt chỉ chi phối hoạt động kinh tế của xã hội",
      "Các nhà tài phiệt chi phối toàn bộ đời sống kinh tế, chính trị của toàn xã hội"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.b), sự phát triển của tư bản tài chính dẫn đến hình thành một nhóm nhỏ những nhà tư bản kếch xù gọi là tài phiệt (đầu sỏ tài chính) **chi phối toàn bộ đời sống kinh tế, chính trị của toàn xã hội**.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1054,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong CNTB ngày nay xuất hiện nhiều doanh nghiệp vừa và nhỏ. Nguyên nhân là:",
    "dapAn": [
      "Lực lượng sản xuất phát triển cho phép chuyên môn hoá sản xuất sâu.",
      "Các doanh nghiệp vừa và nhỏ thích ứng nhanh với biến động của thị trường.",
      "Doanh nghiệp vừa và nhỏ dễ đổi mới trang thiết bị kỹ thuật.",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.a), sự xuất hiện nhiều doanh nghiệp vừa và nhỏ là do: (1) ứng dụng KH-CN cho phép tiêu chuẩn hóa và chuyên môn hóa sản xuất sâu hình thành hệ thống gia công (A); (2) doanh nghiệp vừa và nhỏ linh hoạt thích ứng nhanh với biến động thị trường (B); và (3) dễ đổi mới trang thiết bị kỹ thuật mà không cần nhiều chi phí bổ sung (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1055,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân hình thành các công ty xuyên quốc gia là:",
    "dapAn": [
      "Cạnh tranh quốc tế",
      "Lực lượng sản xuất phát triển cao làm xuất hiện quá trình quốc tế hoá kinh tế.",
      "Do sự điều tiết của các nước TBCN",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.a và d), xu hướng quốc tế hóa, toàn cầu hóa đời sống kinh tế trên cơ sở lực lượng sản xuất phát triển cao đã thúc đẩy các tổ chức độc quyền bành trướng ra phạm vi quốc tế, trở thành các công ty xuyên quốc gia (TNCs).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1056,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân hình thành lợi nhuận độc quyền là:",
    "dapAn": [
      "Do cạnh tranh nội bộ ngành",
      "Do sự thèm khao khát giá trị thặng dư của các nhà tư bản",
      "Do địa vị độc quyền đem lại",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), lợi nhuận độc quyền là lợi nhuận thu được cao hơn lợi nhuận bình quân, **do sự thống trị (địa vị độc quyền) của các tổ chức độc quyền đem lại** thông qua việc áp đặt giá cả độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1057,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân cốt lõi từ chủ nghĩa tư bản tự do cạnh tranh lên chủ nghĩa tư bản độc quyền là…",
    "dapAn": [
      "Tự do sản xuất dẫn đến độc quyền",
      "Tự do cạnh tranh đẻ ra tập trung sản xuất dẫn đến độc quyền",
      "Tích tụ sản xuất dẫn đến độc quyền",
      "Cả A, B, C đều sai"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo luận điểm kinh điển của V.I. Lênin (Giáo trình 2021, Mục I.1.a), nguyên nhân cốt lõi là: \"tự do cạnh tranh đẻ ra tập trung sản xuất và sự tập trung sản xuất này, khi phát triển tới một mức độ nhất định, lại dẫn tới độc quyền\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1058,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân ra đời của chủ nghĩa tư bản độc quyền là do:",
    "dapAn": [
      "Cạnh tranh tự do",
      "Khủng hoảng kinh tế",
      "Tác động của khoa học công nghệ",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), ba nguyên nhân chủ yếu hình thành độc quyền là: (1) sự phát triển của lực lượng sản xuất và tác động của khoa học - công nghệ (C); (2) cạnh tranh tự do gay gắt (A); (3) khủng hoảng kinh tế (như năm 1873) và sự phát triển của hệ thống tín dụng (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1059,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn đáp án đúng nhất, chủ nghĩa tư bản độc quyền ra đời dưới sự tác động của…",
    "dapAn": [
      "Quy luật giá trị",
      "Sự phát triển khoa học kỹ thuật và quy luật giá trị",
      "Quy luật cung - cầu",
      "Quy luật cạnh tranh"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), sự ra đời của độc quyền là kết quả của tiến bộ khoa học - kỹ thuật kết hợp với sự tác động mạnh mẽ của các quy luật kinh tế thị trường (quy luật giá trị, giá trị thặng dư, cạnh tranh, tích lũy...). Phương án B đầy đủ hơn các phương án chỉ nêu một quy luật đơn lẻ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1060,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân xuất khẩu tư bản trong chủ nghĩa tư bản độc quyền là do:",
    "dapAn": [
      "Một số nước tư bản “thiếu tư bản”",
      "Một số nước nhỏ, lạc hậu thiếu lao động",
      "Một số nước tư bản “thiếu tư bản” và một số nước nhỏ lạc hậu thiếu lao động",
      "Một số nước tư bản “thừa tư bản” và một số nước nhỏ lạc hậu thiếu tư bản"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ở các nước tư bản phát triển tích lũy được lượng tư bản khổng lồ (tình trạng \"thừa tư bản\" tương đối vì đầu tư trong nước lợi nhuận giảm), trong khi các nước nhỏ, lạc hậu lại thiếu vốn nhưng giàu tài nguyên và nhân công rẻ -> dẫn tới xuất khẩu tư bản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1061,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đâu là chính sách điều tiết kinh tế của nhà nước trong chủ nghĩa tư bản độc quyền nhà nước?",
    "dapAn": [
      "Chính sách chống tham nhũng",
      "Chính sách dân số",
      "Chính sách chống lạm phát",
      "Chính sách chống tệ nạn xã hội"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.2.b), trong điều tiết kinh tế vĩ mô của CNTB độc quyền nhà nước, \"Chống lạm phát và chống thất nghiệp được ưu tiên\". Các phương án A, B, D là chính sách xã hội, hành chính hoặc dân số, không phải chính sách điều tiết kinh tế trực tiếp.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1062,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong chủ nghĩa tư bản độc quyền nhà nước, nhà nước tư sản đưa ra chính sách điều tiết kinh tế nào?",
    "dapAn": [
      "Chính sách chống tham nhũng",
      "Chính sách tăng trưởng kinh tế",
      "Chính sách chống tệ nạn xã hội",
      "Chính sách dân số"
    ],
    "dapAnDung": 1,
    "giaiThich": "Chính sách tăng trưởng kinh tế (thông qua ngân sách, thuế, tín dụng, đầu tư công...) là chính sách điều tiết kinh tế vĩ mô cốt lõi của nhà nước tư sản. Các phương án A, C, D thuộc lĩnh vực xã hội - pháp lý. **",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1063,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đâu là chính sách điều tiết kinh tế của nhà nước tư sản trong chủ nghĩa tư bản độc quyền nhà nước?",
    "dapAn": [
      "Chính sách đối nội",
      "Chính sách kinh tế đối ngoại",
      "Chính sách đối ngoại",
      "Cả A, B. C"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a - Nguyên nhân thứ tư), cùng với quốc tế hóa đời sống kinh tế, nhà nước tư sản phải dùng chính sách kinh tế đối ngoại để điều tiết quan hệ kinh tế quốc tế, hỗ trợ các tập đoàn độc quyền. Phương án A, C là chính sách chính trị chung, không đặc thù cho điều tiết kinh tế.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1064,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn phương án đúng nhất: Tác động của xuất khẩu tư bản trong chủ nghĩa tư bản độc quyền:",
    "dapAn": [
      "Giúp các nước nhỏ lạc hậu phát triển kinh tế",
      "Tăng tính phụ thuộc",
      "Bành trướng sự thống trị của tư bản tài chính",
      "Cả A, B, C"
    ],
    "dapAnDung": 3,
    "giaiThich": "Xuất khẩu tư bản có tác động hai mặt: đối với nước nhận đầu tư, một mặt giúp thúc đẩy kinh tế, tiếp nhận vốn và công nghệ (A); mặt khác làm tăng sự lệ thuộc về kinh tế - chính trị (B) và giúp các tập đoàn tư bản tài chính bành trướng sự thống trị toàn cầu (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1065,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Yếu tố nào dưới đây không phải là nguyên nhân dẫn đến sự hình thành độc quyền?",
    "dapAn": [
      "Sự phát triển của lực lượng sản xuất",
      "Sự thủ tiêu cạnh tranh trong giai đoạn độc quyền",
      "Khủng hoảng kinh tế trong toàn bộ nền sản xuất tư bản chủ nghĩa",
      "Sự phát triển của hệ thống tín dụng tư bản chủ nghĩa"
    ],
    "dapAnDung": 1,
    "giaiThich": "Độc quyền **không thủ tiêu cạnh tranh**, hơn nữa đây cũng không thể là nguyên nhân dẫn đến sự hình thành độc quyền (tự do cạnh tranh mới là nguyên nhân). Ba yếu tố A, C, D đều là 3 nguyên nhân hình thành độc quyền được nêu trong Giáo trình 2021 (Mục I.1.a).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1066,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Ở các nước tư bản phát triển hiện nay, nguyên nhân nào dã dẫn đến sự xuất hiện của các doanh nghiệp vừa và nhỏ?",
    "dapAn": [
      "Việc ứng dụng thành tựu khoa học và công nghệ cho phép tiêu chuẩn hóa và chuyên môn hoá sản xuất sâu, dẫn đến hình thành hệ thống gia công các doanh nghiệp nhỏ có những thế mạnh riêng",
      "Sự tích tụ và tập trung sản xuất dẫn đến hình thành các xí nghiệp quy mô vừa và nhỏ",
      "Các doanh nghiệp có quy mô lớn bị phá sản, các doanh nghiệp vừa và nhỏ có cơ hội nắm bắt nhu cầu của thị trường",
      "Các doanh nghiệp quy mô nhỏ có lợi thế về vốn, độc lập trong sản xuất kinh doanh"
    ],
    "dapAnDung": 0,
    "giaiThich": "Phương án A tổng hợp chính xác hai nguyên nhân được nêu nguyên văn trong Giáo trình 2021 (Mục III.1.a). Các phương án B, C, D đều sai (tích tụ tập trung tạo doanh nghiệp *lớn*, doanh nghiệp nhỏ *yếu thế về vốn* chứ không có lợi thế về vốn).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1067,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhận định nào dưới dây là sai khi nói về giới hạn phát triển của chủ nghĩa tư bản?",
    "dapAn": [
      "Mục đích của nền sản xuất tư bản chủ nghĩa vẫn tập trung chủ yếu vì lợi ích của thiểu số giai cấp tư sản.",
      "Mục đích của nền sản xuất tư bản chủ nghĩa hiện nay tập trung chủ yếu vì lợi ích chung của tất cả các giai cấp.",
      "Chủ nghĩa tư bản đã và đang tiếp tục tham gia gây chiến tranh và xung đột ở nhiều nơi trên thế giới.",
      "Sự phân hoá giàu-nghèo trong lòng các nước tư bản và có xu hướng ngày càng sâu sắc."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.3.b), giới hạn thứ nhất của CNTB khẳng định: mục đích của nền sản xuất TBCN vẫn tập trung chủ yếu **vì lợi ích của thiểu số giai cấp tư sản** (A), chứ không phải vì lợi ích chung của tất cả các giai cấp. Do đó B là nhận định sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1068,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Mục đích của syndicate là",
    "dapAn": [
      "thống nhất việc sản xuất và tiêu thụ hàng hoá để thu được lợi nhuận theo số lượng cổ phần.",
      "thống nhất đầu mối mua và bán để mua nguyên liệu với giá rẻ, bán hàng hoá với giá đắt nhằm thu được lợi nhuận bình quân.",
      "thống nhất đầu mối mua và bán để mua nguyên liệu với giá rẻ bán hàng hoá với giá đắt nhằm thu được lợi nhuận độc quyền cao.",
      "thống nhất việc sản xuất hàng hoá để thu được lợi nhuận độc quyền cao"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.a), mục đích của syndicate là thống nhất đầu mối mua và bán để mua nguyên liệu giá rẻ, bán hàng hóa giá đắt nhằm thu **lợi nhuận độc quyền cao** (B sai vì ghi \"lợi nhuận bình quân\"; A là đặc điểm của *trust*). **",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1069,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân ra đời của CNTB độc quyền là:",
    "dapAn": [
      "Do cuộc đấu tranh của giai cấp công nhân và nhân dân lao động",
      "Do sự can thiệp của nhà nước tư sản",
      "Do sự tập trung sản xuất dưới tác động của cách mạng- khoa học - công nghệ",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), CNTB độc quyền ra đời do sự phát triển của LLSX (tác động của KH-KT đẩy nhanh tập trung sản xuất), cạnh tranh và khủng hoảng/tín dụng. Đấu tranh của công nhân (A) hay can thiệp nhà nước (B) không phải là nguyên nhân ra đời của CNTB độc quyền tư nhân.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1070,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Các tổ chức độc quyền của các quốc gia cạnh tranh trên thị trường quốc tế dẫn đến:",
    "dapAn": [
      "Thôn tính nhau",
      "Đấu tranh không khoan nhượng",
      "Thoả hiệp với nhau hình thành các tổ chức độc quyền quốc tế",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1.d), sự đụng độ khốc liệt trên trường quốc tế giữa các tổ chức độc quyền tất yếu dẫn đến xu hướng thỏa hiệp, ký kết hiệp định để củng cố địa vị độc quyền, hình thành các liên minh độc quyền quốc tế (cartel, syndicate, trust quốc tế).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1071,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Biện pháp canh tranh mà tổ chức độc quyền thường sử dụng đối với các xí nghiệp độc quyền:",
    "dapAn": [
      "Thương lượng",
      "Thôn tính",
      "Phân chia thị trường, nguồn nguyên liệu...",
      "Độc chiếm nguồn nguyên liệu, sức lao động..."
    ],
    "dapAnDung": 2,
    "giaiThich": "Trong cạnh tranh giữa các tổ chức độc quyền với nhau (khác với chèn ép các doanh nghiệp *ngoài độc quyền* bằng cách độc chiếm đầu vào), các tổ chức độc quyền thường cạnh tranh rồi đi tới thỏa hiệp **phân chia thị trường tiêu thụ, nguồn nguyên liệu**... để củng cố lợi ích độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1072,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Mục đích canh tranh trong nội bộ tổ chức độc quyền",
    "dapAn": [
      "Giành thị phần",
      "Giành tỷ lệ sản xuất cao hơn",
      "Cả a và b",
      "Thôn tính nhau"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.2), các doanh nghiệp thành viên trong nội bộ tổ chức độc quyền cạnh tranh với nhau để giành lợi thế trong hệ thống, cụ thể là giành thị phần tiêu thụ (A), giành tỷ lệ sản xuất/hạn ngạch cao hơn (B) và chiếm cổ phần khống chế.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1073,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân ra đời của CNTB độc quyền nhà nước là do:",
    "dapAn": [
      "Trình độ xã hội hoá cao của lực lượng sản xuất",
      "Do mâu thuẫn cơ bản của CNTB",
      "Xu hướng quốc tế hoá kinh tế",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), các nguyên nhân hình thành độc quyền nhà nước bao gồm: trình độ xã hội hóa cao của LLSX đòi hỏi điều tiết từ trung tâm (A), mâu thuẫn cơ bản của CNTB ngày càng gay gắt (B), và xu hướng quốc tế hóa kinh tế cùng xung đột lợi ích quốc tế (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1074,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Sự xuất hiện của CNTB độc quyền nhà nước làm cho:",
    "dapAn": [
      "Mâu thuẫn giai cấp vô sản và tư sản giảm đi",
      "Làm cho mâu thuẫn trên sâu sắc hơn",
      "Làm hạn chế tác động tiêu cực của độc quyền",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "Sự can thiệp, điều tiết của nhà nước tư sản thông qua các công cụ kinh tế, pháp luật và chính sách an sinh xã hội giúp phần nào điều chỉnh, hạn chế bớt những tác động tiêu cực thái quá của độc quyền tư nhân để duy trì sự ổn định của CNTB (không làm mất hay làm mâu thuẫn giai cấp tự động biến mất, nhưng thực tế xoa dịu tạm thời hoặc hạn chế tác động tiêu cực nhất định).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1075,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "CNTB độc quyền nhà nước là:",
    "dapAn": [
      "Một quan hệ kinh tế, chính trị, xã hội",
      "Một chính sách trong giai đoạn độc quyền",
      "Một kiểu tổ chức kinh tế - xã hội",
      "Một cơ chế điều tiết của nhà nước tư sản"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.a), \"Độc quyền nhà nước trong nền kinh tế thị trường tư bản chủ nghĩa có sự thống nhất của những **quan hệ kinh tế - chính trị** gắn bó chặt chẽ với nhau\" — tức là một quan hệ kinh tế, chính trị, xã hội (hình thức vận động mới của QHSX TBCN), chứ không chỉ đơn thuần là một chính sách (B) hay một cơ chế điều tiết (D).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1076,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đặc điểm của Concern (Con-sơn) là:",
    "dapAn": [
      "Độc quyền đa ngành, có hàng trăm công ty quan hệ với nhau, phân bố ở nhiều nước",
      "Độc quyền trong 1 ngành, quy mô rất lớn, ở nhiều nước",
      "Độc quyền đa ngành, quy mô lớn, trong một nước",
      "Độc quyền đơn ngành, quy mô lớn, ở nhiều nước"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.a), Concern là tổ chức độc quyền đa ngành, gồm hàng trăm xí nghiệp có quan hệ với những ngành khác nhau và được phân bố ở nhiều nước.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1077,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân xuất hiện độc quyền đa ngành là:",
    "dapAn": [
      "Sự điều tiết của nhà nước.",
      "Đối phó với luật chống độc quyền",
      "Do kinh doanh đơn ngành dễ bị phá sản trong điều kiện cạnh tranh quyết liệt",
      "Cả b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.1.a), hai nguyên nhân chủ yếu dẫn đến độc quyền đa ngành là: (1) cạnh tranh gay gắt khiến kinh doanh đơn ngành dễ bị phá sản (C); và (2) để đối phó với luật chống độc quyền ở các nước tư bản (B).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1078,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đâu không phải là nguyên nhân hình thành các tổ chức độc quyền ?",
    "dapAn": [
      "Do nhà nước xã hội chủ nghĩa",
      "Do cạnh tranh tự do",
      "Do khủng hoảng và sự phát triển của các tổ chức tín dụng",
      "Do sự phát triển của lực lượng sản xuất"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ba nguyên nhân hình thành các tổ chức độc quyền TBCN theo Giáo trình 2021 (Mục I.1.a) là: sự phát triển của lực lượng sản xuất (D), cạnh tranh tự do (B), khủng hoảng và sự phát triển của hệ thống tín dụng (C). Nhà nước xã hội chủ nghĩa (A) không liên quan đến sự hình thành độc quyền TBCN.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1079,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Hãy chỉ ra tác động tiêu cực của độc quyền?",
    "dapAn": [
      "Phá vỡ cạnh tranh hoàn hảo gây thiệt hại cho người tiêu dùng và xã hội.",
      "Tăng năng suất lao động",
      "Góp phần thúc đẩy nền kinh tế phát triển theo hướng sản xuất lớn hiện đại",
      "Thúc đẩy tiến bộ kỹ thuật"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.b), tác động tiêu cực thứ nhất của độc quyền là làm cho cạnh tranh không hoàn hảo (phá vỡ cạnh tranh hoàn hảo), áp đặt giá bán cao, giá mua thấp gây thiệt hại cho người tiêu dùng và xã hội. Các phương án B, C, D là 3 tác động *tích cực* của độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1080,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Hãy chỉ ra tác động tiêu cực của độc quyền",
    "dapAn": [
      "Tạo ra sức mạnh kinh tế góp phần thúc đẩy nền kinh tế phát triển theo hướng sản xuất lớn hiện đại",
      "Nâng cao năng lực cạnh tranh của bản thân các tổ chức độc quyền.",
      "Độc quyền có thể kìm hãm sự phát triển kinh tế, xã hội.",
      "Tạo ra khả năng to lớn trong việc nghiên cứu và triển khai các hoạt động khoa học kỹ thuật"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.b), tác động tiêu cực thứ hai của độc quyền là có thể kìm hãm sự tiến bộ kỹ thuật, theo đó kìm hãm sự phát triển kinh tế - xã hội. Các phương án A, B, D là 3 tác động *tích cực* của độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1081,
    "chuong": 4,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Hãy chỉ ra tác động tích cực của độc quyền ?",
    "dapAn": [
      "Độc quyền chi phối các quan hệ kinh tế, xã hội, làm tăng sự phân hóa giàu nghèo",
      "Độc quyền có thể kìm hãm tiến bộ kỹ thuật, theo đó kìm hãm sự phát triển kinh tế, xã hội",
      "Độc quyền xuất hiện phá vỡ cạnh tranh hoàn hảo gây thiệt hại cho người tiêu dùng và xã hội",
      "Độc quyền tạo ra khả năng to lớn trong việc nghiên cứu và triển khai các hoạt động khoa học kỹ thuật, thúc đẩy tiến bộ kỹ thuật"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục I.1.b), đây là tác động tích cực thứ nhất của độc quyền nhờ khả năng tập trung nguồn lực tài chính lớn. Các phương án A, B, C đều là 3 tác động *tiêu cực* của độc quyền.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1083,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kế hoạch xây dựng CNXH của Lênin gồm những nội dung gì?",
    "dapAn": [
      "Phát triển LLSX, CNH đất nước",
      "Xây dựng QHSX XHCN",
      "Tiến hành CM tư tưởng, văn hoá",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Theo lý luận của V.I. Lênin về xây dựng CNXH (thể hiện qua Chính sách kinh tế mới NEP và các tác phẩm cuối đời), kế hoạch xây dựng CNXH phải tiến hành đồng bộ cả ba mặt: phát triển lực lượng sản xuất và công nghiệp hóa đất nước (A), xây dựng quan hệ sản xuất XHCN (B) và tiến hành cách mạng tư tưởng, văn hóa (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1084,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiến lên CNXH bỏ qua chế độ TBCN là bỏ qua:",
    "dapAn": [
      "Bỏ qua tất cả cái gì có trong CNTB",
      "Bỏ qua sự thống trị của QHSX TBCN",
      "Bỏ qua sự thống trị của kiến trúc thượng tầng TBCN",
      "Cả b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021, theo Văn kiện Đại hội IX của Đảng) \"Bỏ qua chế độ TBCN\" là bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất TBCN (B) và kiến trúc thượng tầng TBCN (C), chứ không phải bỏ qua tất cả thành tựu văn minh nhân loại đạt được trong CNTB (nên A sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1085,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thành phần kinh tế là khu vực kinh tế, kiểu quan hệ kinh tế dựa trên:",
    "dapAn": [
      "Một hình thức sở hữu nhất định về TLSX",
      "Một QHSX nhất định",
      "Một trình độ nhất định của LLSX",
      "Cả a, b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo lý luận kinh tế chính trị Mác – Lênin (và mục I.3.b Giáo trình 2021), hình thức sở hữu về tư liệu sản xuất là cơ sở hình thành nên các thành phần kinh tế tương ứng; mỗi thành phần kinh tế đại diện cho một kiểu quan hệ kinh tế gắn với một hình thức sở hữu nhất định về TLSX.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1086,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hệ thống lợi ích kinh tế do nhân tố nào quyết định",
    "dapAn": [
      "QHSX",
      "LLSX",
      "KTTT",
      "PTSX"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), địa vị của chủ thể trong hệ thống quan hệ sản xuất xã hội (trước hết là quan hệ sở hữu về TLSX) quyết định vị trí, vai trò và lợi ích kinh tế của mỗi chủ thể; không có lợi ích kinh tế nằm ngoài quan hệ sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1087,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phạm trù chiếm hữu là:",
    "dapAn": [
      "Hành vi chưa xuất hiện trong xã hội nguyên thuỷ",
      "Biểu hiện quan hệ giữa người với tự nhiên trong quá trình sản xuất ra của cải vật chất.",
      "Là quan hệ giữa người với người trong việc chiếm hữu của cải.",
      "Là phạm trù lịch sử"
    ],
    "dapAnDung": 1,
    "giaiThich": "(Ngoài giáo trình 2021, theo giáo trình Kinh tế chính trị truyền thống) Chiếm hữu là hành vi con người tác động, khai thác và nắm giữ các sản phẩm, lực lượng của tự nhiên (quan hệ người – tự nhiên) trong quá trình sản xuất, có tính vĩnh viễn gắn với sản xuất vật chất (khác với sở hữu là quan hệ giữa người với người).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1088,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phạm trù sở hữu:",
    "dapAn": [
      "Là điều kiện trước tiên của hoạt động sản xuất vật chất",
      "Là biểu hiện quan hệ giữa người với tự nhiên trong quá trình sản xuất",
      "Là hình thức xã hội của chiếm hữu trong một xã hội nhất định.",
      "Là phạm trù vĩnh viễn"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), sở hữu là quan hệ giữa con người với con người trong quá trình sản xuất và tái sản xuất xã hội trên cơ sở chiếm hữu nguồn lực và kết quả lao động trong một điều kiện lịch sử nhất định (tức hình thức xã hội của chiếm hữu). Nó mang tính lịch sử (D sai), không phải quan hệ người – tự nhiên (B sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1089,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn mệnh đề đúng dưới đây:",
    "dapAn": [
      "Khái niệm sở hữu đồng nghĩa với khái niệm chiếm hữu",
      "Người sở hữu có thể là người chiếm hữu",
      "Người sở hữu đương nhiên là người chiếm hữu",
      "Người chiếm hữu đương nhiên là người sở hữu"
    ],
    "dapAnDung": 1,
    "giaiThich": "Sở hữu (quan hệ xã hội về quyền đối với tài sản) và chiếm hữu (nắm giữ, sử dụng thực tế đối tượng) không đồng nhất (A sai). Người sở hữu có thể trực tiếp chiếm hữu hoặc giao cho người khác chiếm hữu (như cho thuê, ủy quyền quản lý), nên C và D đều sai vì dùng từ \"đương nhiên\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1090,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thế nào là quan hệ sở hữu:",
    "dapAn": [
      "Là quan hệ giữa người với người, giữa các giai cấp về đối tượng sở hữu",
      "Là quan hệ giữa chủ thể sở hữu với đối tượng sở hữu",
      "Là quan hệ giữa các chủ thể sở hữu với nhau.",
      "Cả a, b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), sở hữu được hiểu là quan hệ giữa con người với con người (giữa các chủ thể, các giai cấp) trong quá trình sản xuất và tái sản xuất xã hội trên cơ sở chiếm hữu các nguồn lực và kết quả lao động (đối tượng sở hữu). B sai vì quan hệ giữa chủ thể và đối tượng chỉ là chiếm hữu vật lý/kỹ thuật.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1091,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thế nào là chế độ sở hữu:",
    "dapAn": [
      "Là quan hệ giữa người với tự nhiên trong quá trình sản xuất của cải vật chất",
      "Là hình thức xã hội của chiếm hữu trong một xã hội",
      "Là quan hệ giữa người với người trong việc chiếm hữu TLSX",
      "Là phạm trù sở hữu được thể chế hoá thành quyền sở hữu được thực hiện thông qua một cơ chế nhất định."
    ],
    "dapAnDung": 3,
    "giaiThich": "Chế độ sở hữu là hình thức thể chế hóa về mặt pháp luật và cơ chế thực thi đối với quan hệ sở hữu trong một chế độ xã hội cụ thể (phân biệt với chiếm hữu ở A, sở hữu nói chung ở B và C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1092,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn mệnh đề đúng dưới đây:",
    "dapAn": [
      "Trong mỗi PTSX có 1 loại hình sở hữu TLSX đặc trưng",
      "Mỗi PTSX có 1 hình thức sở hữu TLSX",
      "Mỗi PTSX có nhiều hình thức sở hữu TLSX",
      "Cả a và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong một PTSX (nhất là trong thời kỳ quá độ hoặc ngay cả trong CNTB) tồn tại nhiều hình thức sở hữu TLSX đan xen (C), nhưng luôn có một loại hình sở hữu TLSX đặc trưng giữ vai trò thống trị hoặc chủ đạo quy định bản chất của PTSX đó (A).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1093,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn phương án đúng:",
    "dapAn": [
      "Sự thay đổi của các hình thức sở hữu là quá trình lịch sử tự nhiên",
      "Sự biến đổi các hình thức sở hữu do con người quy định",
      "Các hình thức sở hữu TLSX do nhà nước đặt ra",
      "Cả a, b, c đều đúng"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), sở hữu chịu sự quy định trực tiếp của trình độ lực lượng sản xuất; khi LLSX phát triển, quan hệ sở hữu tất yếu biến đổi theo quy luật khách quan (quá trình lịch sử – tự nhiên), không phải do ý muốn chủ quan của con người hay nhà nước đặt ra (B, C, D sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1094,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sở hữu xét về mặt pháp lý là",
    "dapAn": [
      "Quy định về quyền kế thừa, thế chấp đối tượng sở hữu",
      "Quy định về quyền chuyển nhượng, cho thuê đối tượng sở hữu",
      "Thể chế hoá về mặt pháp luật quan hệ giữa người với người về đối tượng sở hữu.",
      "Mang lại thu nhập cho chủ sở hữu"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), về nội dung pháp lý, sở hữu thể hiện những quy định mang tính chất pháp luật về quyền hạn, nghĩa vụ của chủ thể sở hữu. A và B chỉ là các quyền cụ thể phái sinh, còn D thuộc nội dung kinh tế của sở hữu.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1095,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các HTX kiểu mới được xây dựng và hoạt động theo nguyên tắc:",
    "dapAn": [
      "Tự nguyện, cùng có lợi",
      "Bình đẳng, quản lý dân chủ",
      "Có sự lãnh đạo của Đảng và quản lý của nhà nước",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021, theo Luật HTX và quan điểm của Đảng về kinh tế tập thể) HTX kiểu mới hoạt động dựa trên nguyên tắc tự nguyện, cùng có lợi (A), bình đẳng, quản lý dân chủ (B) và đặt dưới sự lãnh đạo của Đảng, quản lý của Nhà nước (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1096,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong kinh tế tập thể thực hiện nguyên tắc phân phối nào?",
    "dapAn": [
      "Theo lao động",
      "Vốn đóng góp",
      "Mức độ tham gia dịch vụ",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Trong kinh tế tập thể (HTX), thu nhập được phân phối kết hợp theo kết quả lao động (A), theo vốn đóng góp (B) và theo mức độ tham gia dịch vụ của thành viên đối với HTX (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1097,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kinh tế tiểu chủ có đặc điểm:",
    "dapAn": [
      "Chưa sử dụng lao động làm thuê",
      "Có sử dụng lao động làm thuê nhưng rất nhỏ",
      "Chỉ dựa vào lao động bản thân và gia đình",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "(Ngoài giáo trình 2021) Kinh tế cá thể và tiểu chủ đều dựa trên tư hữu nhỏ về TLSX và lao động bản thân/gia đình, nhưng điểm phân biệt là kinh tế cá thể chưa sử dụng lao động làm thuê (A, C), còn kinh tế tiểu chủ có sử dụng lao động làm thuê với quy mô rất nhỏ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1098,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức tổ chức sản xuất kinh doanh điển hình của kinh tế cá thể tiểu chủ là:",
    "dapAn": [
      "Kinh tế hộ gia đình",
      "Kinh tế trang trại",
      "Công ty trách nhiệm 1 thành viên",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "(Ngoài giáo trình 2021) Kinh tế hộ gia đình là hình thức tổ chức phổ biến và điển hình nhất của kinh tế cá thể, tiểu chủ ở nước ta (trong nông nghiệp, tiểu thủ công nghiệp, dịch vụ nhỏ).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1099,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Điểm giống nhau cơ bản của kinh tế cá thể và tiểu chủ là:",
    "dapAn": [
      "Sử dụng lao động bản thân và gia đình",
      "Chưa sử dụng lao động làm thuê",
      "Dựa trên cơ sở tư hữu nhỏ về TLSX",
      "Có sử dụng một số lao động làm thuê"
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Cả kinh tế cá thể và tiểu chủ đều có bản chất chung là dựa trên chế độ tư hữu nhỏ về tư liệu sản xuất. A và B chỉ đúng với kinh tế cá thể, D chỉ đúng với kinh tế tiểu chủ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1100,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Điểm khác nhau cơ bản giữa kinh tế cá thể và kinh tế tiểu chủ là ở:",
    "dapAn": [
      "Kinh tế cá thể chỉ sử dụng lao động bản thân và gia đình.",
      "Kinh tế tiểu chủ có sử dụng lao động làm thuê nhưng không đáng kể",
      "Kinh tế cá thể có thể trở thành kinh tế tiểu chủ",
      "Kinh tế tiểu chủ có thể trở thành kinh tế cá thể"
    ],
    "dapAnDung": 1,
    "giaiThich": "(Ngoài giáo trình 2021) Tiêu chí phân biệt trực tiếp giữa hai loại hình này là kinh tế tiểu chủ bắt đầu có sử dụng một số ít lao động làm thuê (không đáng kể), trong khi kinh tế cá thể thuần túy dựa vào lao động bản thân và gia đình.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1101,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các thành phần kinh tế vừa thống nhất vừa mâu thuẫn với nhau. Chúng thống nhất vì:",
    "dapAn": [
      "Đều chịu sự chi phối của kinh tế thị trường có sự quản lý của nhà nước.",
      "Đều nằm trong 1 hệ thống phân công lao động xã hội",
      "Do kinh tế nhà nước giữ vai trò chủ đạo và chi phối.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Các thành phần kinh tế trong nền kinh tế thị trường định hướng XHCN thống nhất với nhau vì cùng nằm trong một hệ thống phân công lao động xã hội (B), cùng chịu sự chi phối của cơ chế thị trường có quản lý của Nhà nước (A) và sự dẫn dắt, chi phối của kinh tế nhà nước giữ vai trò chủ đạo (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1102,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sự khác nhau chủ yếu giữa kinh tế thị trường TBCN và kinh tế thị trường định hướng XHCN là gì?",
    "dapAn": [
      "Mục đích trực tiếp của nền kinh tế thị trường",
      "Chế độ công hữu giữ vai trò khác nhau trong 2 mô hình kinh tế thị trường",
      "Vị trí của nguyên tắc phân phối theo lao động",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3), KTTT định hướng XHCN khác với KTTT TBCN ở mục tiêu (\"dân giàu, nước mạnh, dân chủ, công bằng, văn minh\" thay vì lợi nhuận tối đa cho giai cấp tư sản – A), vai trò nền tảng/chủ đạo của chế độ công hữu (B) và vị trí của nguyên tắc phân phối theo lao động, hiệu quả kinh tế và phúc lợi xã hội (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1103,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ chế kế hoạch tập trung bao cấp có đặc trưng chủ yếu gì?",
    "dapAn": [
      "Nhà nước quản lý nền kinh tế bằng mệnh lệnh hành chính",
      "Cơ quan hành chính can thiệp quá sâu vào hoạt động kinh doanh của các doanh nghiệp.",
      "Coi thường quan hệ hàng hoá - tiền tệ",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Cơ chế kế hoạch hóa tập trung quan liêu bao cấp trước Đổi mới đặc trưng bởi: Nhà nước quản lý bằng mệnh lệnh hành chính áp đặt từ trên xuống (A), cơ quan hành chính can thiệp sâu vào hoạt động doanh nghiệp (B) và coi nhẹ, phủ nhận quan hệ hàng hóa – tiền tệ, quy luật thị trường (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1104,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Câu nói: \" ở đâu không có lợi ích chung, ở đó không có sự thống nhất về mục đích\" là của ai?",
    "dapAn": [
      "C.Mác",
      "Ph.Ăngghen",
      "V.I.Lênin",
      "Hồ Chí Minh"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b, tr. 331), câu trích \"ở đâu không có lợi ích chung thì ở đó không thể có sự thống nhất về mục đích và cũng không thể có sự thống nhất về hành động được\" là của Ph. Ăngghen (C. Mác và Ph. Ăngghen: Toàn tập, t. 8, tr. 21).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1105,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ nào có vai trò quyết định đến phân phối?",
    "dapAn": [
      "Quan hệ sở hữu TLSX",
      "Quan hệ tổ chức quản lý",
      "Quan hệ xã hội, đạo đức.",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.d), \"Quan hệ phân phối bị chi phối và quyết định bởi quan hệ sở hữu về tư liệu sản xuất\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1106,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phân phối theo lao động căn cứ vào số lượng, chất lượng lao động làm cơ sở. Chất lượng lao động biểu hiện ở đâu?",
    "dapAn": [
      "Thời gian lao động",
      "Năng suất lao động",
      "Cường độ lao động",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "(Ngoài giáo trình 2021) Trong phân phối theo lao động, số lượng lao động được đo bằng thời gian lao động và cường độ lao động, còn chất lượng lao động (trình độ tay nghề, mức độ phức tạp của lao động) biểu hiện tập trung ở năng suất lao động và chất lượng sản phẩm.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1107,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Số lượng lao động biểu hiện ở tiêu chí nào?",
    "dapAn": [
      "Thời gian lao động",
      "Chất lượng sản phẩm",
      "Năng suất lao động",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "(Ngoài giáo trình 2021) Số lượng lao động hao phí được đo trực tiếp bằng thời gian lao động (và cường độ lao động). Chất lượng sản phẩm (B) và năng suất lao động (C) là biểu hiện của chất lượng lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1108,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quỹ phúc lợi xã hội được hình thành từ các nguồn nào?",
    "dapAn": [
      "Sự đóng góp của doanh nghiệp và cá nhân",
      "Từ nhà nước",
      "Từ cá nhân và tổ chức nước ngoài",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Quỹ phúc lợi xã hội được hình thành từ nhiều nguồn: ngân sách nhà nước (B), sự đóng góp của doanh nghiệp và cá nhân (A) cũng như các nguồn viện trợ, tài trợ của cá nhân, tổ chức nước ngoài (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1110,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong kinh tế cá thể tồn tại nguyên tắc phân phối nào?",
    "dapAn": [
      "Theo giá trị sức lao động",
      "Theo vốn và năng lực kinh doanh",
      "Theo lao động",
      "Ngoài thù lao lao động"
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Vì người sản xuất cá thể tự sở hữu TLSX nhỏ và trực tiếp bỏ sức lao động của bản thân, gia đình để tạo ra sản phẩm, không thuê mướn nhân công nên thu nhập của họ thực chất là phân phối theo lao động (kết quả lao động của chính họ).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1111,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kinh tế tư nhân, kinh tế cá thể và kinh tế tư bản tư nhân giống nhau ở điểm cơ bản nào?",
    "dapAn": [
      "Sử dụng lao động làm thuê, tuy mức độ khác nhau.",
      "Tư hữu TLSX, tuy mức độ khác nhau",
      "Sử dụng lao động bản thân và gia đình là chủ yếu.",
      "Bóc lột giá trị thặng dư ở mức độ khác nhau."
    ],
    "dapAnDung": 1,
    "giaiThich": "Điểm chung bản chất nhất của các loại hình kinh tế này là đều dựa trên chế độ sở hữu tư nhân (tư hữu) về tư liệu sản xuất, chỉ khác nhau về quy mô sở hữu (tư hữu nhỏ hay tư hữu lớn) và việc có thuê lao động hay không (A, C, D không đúng cho tất cả).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1112,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ giữa con người với con người trong quá trình sản xuất và tái sản xuất xã hội trên cơ sở chiếm hữu nguồn lực của quá trình sản xuất và kết quả lao động tương ứng của quá trình sản xuất hay tái sản xuất ấy trong một điều kiện lịch sử nhất định là nội dung thể hiện khái niệm nào?",
    "dapAn": [
      "Sở hữu",
      "Chiếm hữu",
      "Tư hữu",
      "Công hữu"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), đây là định nghĩa nguyên văn của khái niệm **Sở hữu**.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1113,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sở hữu chịu sự quy định trực tiếp của yếu tố nào dưới đây?",
    "dapAn": [
      "Sự phát triển của kiến trúc thượng tầng",
      "Trình độ của lực lượng sản xuất",
      "Trình độ của quan hệ sản xuất",
      "Sự phù hợp của quan hệ sản xuất"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), \"sở hữu chịu sự quy định trực tiếp của trình độ lực lượng sản xuất mà trong đó xã hội ấy đang vận động\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1114,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sở hữu bao gồm những nội dung nào?",
    "dapAn": [
      "Kinh tế và pháp lí",
      "Chủ thể sở hữu và đối tượng sở hữu",
      "Kinh tế và quản lí",
      "Chủ thể sở hữu và pháp lí"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), \"Sở hữu bao hàm nội dung kinh tế và nội dung pháp lý\", hai nội dung này thống nhất biện chứng trong một chỉnh thể.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1115,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sở hữu phản ánh việc chiếm hữu các yếu tố nào dưới đây?",
    "dapAn": [
      "Quá trình sản xuất và kết quả của lao động",
      "Quá trình trao đổi và kết quả của lao động",
      "Các nguồn lực của sản xuất và kết quả của lao động",
      "Các nguồn lực đầu vào và tổ chức quản lí sản xuất"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), \"sở hữu phản ánh việc chiếm hữu trước hết các yếu tố tiền đề (các nguồn lực) của sản xuất, kế đến là chiếm hữu kết quả của lao động trong quá trình sản xuất và tái sản xuất xã hội\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1116,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các thành phần kinh tế dựa trên chế độ công hữu là",
    "dapAn": [
      "kinh tế nhà nước và kinh tế tư nhân",
      "kinh tế nhà nước và kinh tế tập thể",
      "kinh tế tư nhân và kinh tế tập thể",
      "kinh tế tư nhân và kinh tế có vốn đầu tư nước ngoài"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), các thành phần kinh tế dựa trên chế độ công hữu là kinh tế nhà nước và kinh tế tập thể. Kinh tế tư nhân và có vốn đầu tư nước ngoài không dựa trên công hữu.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1117,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thành phần kinh tế tư nhân dựa trên chế độ sở hữu nào?",
    "dapAn": [
      "Công hữu",
      "Công cộng",
      "Tư nhân",
      "Tập thể"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), kinh tế tư nhân là thành phần kinh tế dựa trên chế độ sở hữu tư nhân (tư hữu) về tư liệu sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1118,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Điền từ ngữ thích hợp vào chỗ chấm: Trong nền kinh tế thị trường định hướng xã hội chủ nghĩa, ...(1)... đóng vai trò chủ đạo, cùng với ...(2)... ngày càng trở thành nền tảng vững chắc của nền kinh tế quốc dân.",
    "dapAn": [
      "(1) kinh tế nhà nước; (2) kinh tế tư nhân",
      "(1) kinh tế nhà nước; (2) kinh tế tập thể",
      "(1) kinh tế tư nhân; (2) kinh tế tập thể",
      "(1) kinh tế tư nhân; (2) kinh tế nhà nước"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), kinh tế nhà nước đóng vai trò chủ đạo, cùng với kinh tế tập thể ngày càng trở thành nền tảng vững chắc của nền kinh tế quốc dân.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1119,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khẳng định nào dưới đây là sai khi nói về vai trò của kinh tế nhà nước?",
    "dapAn": [
      "Kinh tế nhà nước là đòn bẩy để thúc đẩy tăng trưởng nhanh, bền vững và giải quyết các vấn đề xã hội",
      "Kinh tế nhà nước đứng độc lập, tách rời với toàn bộ nền kinh tế và các thành phần kinh tế khác",
      "Kinh tế nhà nước mở đường, hướng dẫn, hỗ trợ các thành phần kinh tế khác cùng phát triển",
      "Kinh tế nhà nước làm lực lượng vật chất để Nhà nước thực hiện chức năng điều tiết, quản lí nền kinh tế."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), \"kinh tế nhà nước không đứng độc lập, tách rời mà luôn có mối quan hệ gắn bó hữu cơ với toàn bộ nền kinh tế\". Các phương án A, C, D đều đúng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1120,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhận định nào dưới đây là sai khi nói về vị trí, quan hệ giữa các thành phần kinh tế?",
    "dapAn": [
      "Mỗi thành phần kinh tế đều là một bộ phận cấu thành của nền kinh tế quốc dân",
      "Các thành phần kinh tế cùng tồn tại và phát triển, đều bình đẳng trước pháp luật",
      "Các chủ thể thuộc các thành phần kinh tế bình đẳng, hợp tác, cạnh tranh cùng phát triển theo pháp luật",
      "Các thành phần kinh tế tách biệt, đối lập nhau và không bình đẳng trước pháp luật"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), các thành phần kinh tế đều là bộ phận cấu thành của nền kinh tế quốc dân, bình đẳng trước pháp luật, cùng tồn tại, hợp tác và cạnh tranh lành mạnh (A, B, C đúng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1122,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nền kinh tế thị trường định hướng xã hội chủ nghĩa thực hiện nhiều hình thức phân phối khác nhau, thực chất là",
    "dapAn": [
      "thực hiện các lợi ích kinh tế.",
      "điều chỉnh quan hệ sở hữu.",
      "thực hiện trách nhiệm kinh tế.",
      "thực hiện lợi ích xã hội"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.d), \"Thực hiện nhiều hình thức phân phối (thực chất là thực hiện các lợi ích kinh tế) ở nước ta...\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1123,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Những quy tắc, luật pháp, bộ máy quản lí và cơ chế vận hành nhằm điều chỉnh các hoạt động của con người trong một chế độ xã hội là nội dung thể hiện khái niệm nào?",
    "dapAn": [
      "Thể chế",
      "Quy luật",
      "Nguyên tắc",
      "Quản lí"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.a), đây là định nghĩa nguyên văn của khái niệm **Thể chế**.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1124,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hệ thống quy tắc, luật pháp, bộ máy quản lí và cơ chế vận hành nhằm điều chỉnh hành vi của các chủ thể kinh tế, các hành vi sản xuất kinh doanh và các quan hệ kinh tế là nội dung thể hiện khái niệm nào?",
    "dapAn": [
      "Cơ cấu kinh tế",
      "Cơ cấu giai cấp",
      "Thể chế kinh tế",
      "Thể chế chính trị"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.a), đây là định nghĩa nguyên văn của khái niệm **Thể chế kinh tế**.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1125,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Yếu tố nào dưới đây không phải là bộ phận cơ bản của thể chế kinh tế?",
    "dapAn": [
      "Hệ thống pháp luật về kinh tế của nhà nước",
      "Các quy tắc xã hội không được nhà nước thừa nhận",
      "Hệ thống các chủ thể thực hiện các hoạt động kinh tế",
      "Các cơ chế, phương pháp thực hiện, vận hành nền kinh tế"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.a), các bộ phận cơ bản của thể chế kinh tế gồm: hệ thống pháp luật về kinh tế của nhà nước và **các quy tắc xã hội được nhà nước thừa nhận** (nên B sai vì ghi \"không được nhà nước thừa nhận\"); hệ thống các chủ thể thực hiện hoạt động kinh tế; các cơ chế, phương pháp, thủ tục thực hiện.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1126,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Việc hoàn thiện thể chế kinh tế thị trường định hướng xã hội chủ nghĩa xuất phát từ lí do nào dưới đây?",
    "dapAn": [
      "Hệ thống thể chế hiệu quả, đồng bộ các yếu tố thị trường và các loại thị trường",
      "Hệ thống đã đầy đủ các yếu tố thị trường, các loại thị trường nên cần phải hoàn thiện",
      "Thể chế kinh tế thị trường đã đồng bộ, hệ thống thể chế đầy đủ nhưng còn kém hiệu lực",
      "Thể chế còn chưa đồng bộ, hệ thống thể chế chưa đầy đủ, kém hiệu lực"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.b), có 3 lý do phải hoàn thiện thể chế KTTT định hướng XHCN: thứ nhất là chưa đồng bộ; thứ hai là hệ thống thể chế chưa đầy đủ; thứ ba là còn kém hiệu lực, hiệu quả, thiếu các yếu tố và loại thị trường.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1127,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Việc thể chế hoá đầy đủ quyền tài sản của Nhà nước, tổ chức và cá nhân bao gồm các quyền cơ bản nào dưới đây?",
    "dapAn": [
      "Quyền sở hữu, quyền tự do, quyền chiếm đoạt và hưởng lợi từ tài sản",
      "Quyền sở hữu, quyền sử dụng, quyền định đoạt và hưởng lợi từ tài sản",
      "Quyền chuyển nhượng, quyền sở hữu, quyền định đoạt và hưởng lợi từ tài sản",
      "Quyền tự do, quyền sáng tạo, quyền tự quyết và hưởng lợi từ tài sản"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.a), hoàn thiện thể chế về sở hữu đòi hỏi \"thể chế hóa đầy đủ quyền tài sản (quyền sở hữu, quyền sử dụng, quyền định đoạt và hưởng lợi từ tài sản) của Nhà nước, tổ chức và cá nhân\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1128,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nội dung nào dưới đây là SAI khi nói về việc hoàn thiện thể chế phát triển các thành phần kinh tế, các loại hình doanh nghiệp?",
    "dapAn": [
      "Thực hiện nhất quán một chế độ pháp lí kinh doanh cho các doanh nghiệp, không phân biệt hình thức sở hữu và thành phần kinh tế",
      "Mọi doanh nghiệp thuộc các thành phần kinh tế đều bình đẳng và cạnh tranh lành mạnh theo pháp luật",
      "Thực hiện nhất quán một chế độ pháp lí kinh doanh cho các doanh nghiệp, có sự phân biệt hình thức sở hữu và thành phần kinh tế",
      "Mọi doanh nghiệp thuộc các thành phần kinh tế đều hoạt động theo cơ chế thị trường"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.a), nội dung đúng là thực hiện nhất quán một chế độ pháp lý kinh doanh cho các doanh nghiệp, **không phân biệt** hình thức sở hữu và thành phần kinh tế (như nêu ở A).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1129,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sự thoả mãn nhu cầu của con người mà sự thoả mãn nhu cầu này phải được nhận thức và đặt trong mối quan hệ xã hội ứng với trình độ phát triển nhất định của nền sản xuất xã hội đó là nội dung thể hiện khái niệm nào?",
    "dapAn": [
      "Lợi ích",
      "Giá trị sử dụng",
      "Nhu cầu",
      "Hưởng thụ"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.a), đây là định nghĩa nguyên văn của khái niệm **Lợi ích**.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1130,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lợi ích vật chất đóng vai trò gì đối với hoạt động của mỗi cá nhân, tổ chức và xã hội?",
    "dapAn": [
      "Phụ thuộc",
      "Quyết định",
      "Độc lập",
      "Bổ trợ"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.a), \"xuyên suốt quá trình tồn tại của con người và đời sống xã hội thì lợi ích vật chất đóng vai trò quyết định thúc đẩy hoạt động của mỗi cá nhân, tổ chức cũng như xã hội\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1131,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Về bản chất, lợi ích phản ánh mục đích và động cơ của các quan hệ kinh tế giữa các chủ thể trong nền sản xuất xã hội là",
    "dapAn": [
      "lợi ích xã hội",
      "lợi ích tinh thần",
      "lợi ích công cộng",
      "lợi ích kinh tế"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.a), \"Về bản chất, lợi ích kinh tế phản ánh mục đích và động cơ của các quan hệ giữa các chủ thể trong nền sản xuất xã hội\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1134,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khẳng định nào dưới đây là SAI khi nói về biểu hiện của lợi ích kinh tế?",
    "dapAn": [
      "Gắn với các chủ thể kinh tế khác nhau là những lợi ích giống nhau",
      "Về lâu dài, đã tham gia vào hoạt động kinh tế thì lợi ích kinh tế là lợi ích quyết định",
      "Trong nền kinh tế thị trường, ở đâu có hoạt động sản xuất kinh doanh, lao động, ở đó có quan hệ lợi ích và lợi ích kinh tế",
      "Gắn với các chủ thể kinh tế khác nhau là những lợi ích tương ứng"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.a), gắn với các chủ thể kinh tế khác nhau là những lợi ích **tương ứng** (như D nêu, ví dụ chủ doanh nghiệp là lợi nhuận, người lao động là thu nhập), chứ không giống nhau.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1135,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Điểm chung của tất cả các hoạt động kinh tế trong nền kinh tế thị trường là hướng tới…",
    "dapAn": [
      "lợi ích",
      "tự chủ",
      "trách nhiệm",
      "cạnh tranh"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.a), \"điểm chung của hết thảy các hoạt động đó là hướng tới lợi ích\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1136,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các loại thị trường cơ bản như thị trường hàng hoá, dịch vụ; thị trường vốn; thị trường công nghệ; thị trường hàng hoá sức lao động... cần phải được hoàn thiện là nội dung của việc hoàn thiện thể chế nào dưới đây?",
    "dapAn": [
      "Thể chế để phát triển đồng bộ, vận hành thông suốt các loại thị trường",
      "Thể chế phát triển đồng bộ các yếu tố thị trường",
      "Thể chế gắn kết tăng trưởng kinh tế với bảo đảm phát triển bền vững",
      "Thể chế phát triển các thành phần kinh tế, các loại hình doanh nghiệp"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), đây là nội dung thứ hai (\"Hai là, hoàn thiện thể chế để phát triển đồng bộ, vận hành thông suốt các loại thị trường\"), phân biệt với mục \"các yếu tố thị trường\" (hàng hóa, giá cả, cạnh tranh, cung cầu) ở B.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1137,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hình thức lợi ích nào là cơ sở thúc đẩy sự phát triển của các lợi ích khác?",
    "dapAn": [
      "Lợi ích xã hội",
      "Lợi ích công cộng",
      "Lợi ích tập thể",
      "Lợi ích kinh tế"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.a), \"Lợi ích kinh tế là cơ sở thúc đẩy sự phát triển các lợi ích khác\" (tạo điều kiện vật chất cho lợi ích chính trị, xã hội, văn hóa).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1138,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan điểm của Đảng và Nhà nước ta về lợi ích kinh tế là: Coi lợi ích kinh tế là…",
    "dapAn": [
      "động lực của các hoạt động kinh tế; phải tôn trọng lợi ích cá nhân chính đáng.",
      "yếu tố không quyết định hoạt động kinh tế; phải tôn trọng lợi ích cá nhân đáng.",
      "trở ngại của các hoạt động kinh tế; phải nhấn mạnh lợi ích tập thể chính đáng.",
      "nhân tố phụ thuộc hoạt động kinh tế; phải đảm bảo lợi ích doanh nghiệp chính đáng."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.a), \"quan điểm của Đảng và Nhà nước ta là: coi lợi ích kinh tế là động lực của các hoạt động kinh tế; phải tôn trọng lợi ích cá nhân chính đáng\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1139,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sự thiết lập những tương tác giữa con người với con người, giữa các cộng đồng người, giữa các tổ chức kinh tế, giữa các bộ phận hợp thành nền kinh tế, giữa con người với tổ chức kinh tế, giữa quốc gia với phần còn lại của thế giới nhằm mục tiêu xác lập các lợi ích kinh tế trong mối liên hệ với trình độ phát triển của lực lượng sản xuất và kiến trúc thượng tầng tương ứng của một giai đoạn phát triển xã hội nhất định là nội dung của khái niệm nào?",
    "dapAn": [
      "Lợi ích kinh tế",
      "Quan hệ lợi ích kinh tế",
      "Lợi ích vật chất",
      "Quan hệ lợi ích tập thể"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), đây là định nghĩa nguyên văn của khái niệm **Quan hệ lợi ích kinh tế**.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1140,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ nào dưới đây KHÔNG phải là biểu hiện của quan hệ lợi ích kinh tế?",
    "dapAn": [
      "Quan hệ giữa một tổ chức kinh tế với một cá nhân trong tổ chức kinh tế đó",
      "Quan hệ giữa các chủ thể, các tổ chức, các bộ phận khác nhau hợp thành nền kinh tế",
      "Quan hệ giữa một tổ chức kinh tế với một cá nhân ngoài tổ chức kinh tế đó",
      "Quan hệ giữa một quốc gia với các quốc gia khác trên thế giới"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), quan hệ lợi ích kinh tế biểu hiện theo chiều dọc (giữa tổ chức kinh tế với cá nhân **trong** tổ chức kinh tế đó – A), chiều ngang (giữa các chủ thể, tổ chức, bộ phận hợp thành nền kinh tế – B) và giữa quốc gia với phần còn lại của thế giới (D). Phương án C nêu \"cá nhân ngoài tổ chức\" là không đúng với diễn đạt trong giáo trình.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1141,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ lợi ích kinh tế thống nhất với nhau vì…",
    "dapAn": [
      "một chủ thể có thể trở thành bộ phận cấu thành của chủ thể khác do đó lợi ích của chủ thể này được thực hiện thì lợi ích của chủ thể khác cũng được thực hiện.",
      "các chủ thể hành động theo những phương thức khác nhau để thực hiện lợi ích của mình.",
      "các chủ thể cạnh tranh với nhau; ngăn cản, làm tổn hại đến lợi ích của chủ thể khác để thực hiện lợi ích của mình.",
      "một chủ thể càng thu được nhiều lợi ích kinh tế thì lợi ích của những chủ thể khác càng bị tổn hại."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), đây là nguyên nhân trực tiếp tạo nên sự thống nhất trong quan hệ lợi ích kinh tế. B, C, D mô tả sự cạnh tranh và mâu thuẫn lợi ích.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1142,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trường hợp nào dưới đây KHÔNG thể hiện sự thống nhất trong quan hệ lợi ích kinh tế?",
    "dapAn": [
      "Doanh nghiệp hoạt động càng có hiệu quả, lợi ích doanh nghiệp càng được đảm bảo thì lợi ích của người lao động càng được thực hiện tốt",
      "Lợi ích của người lao động càng được thực hiện tốt thì người lao động càng tích cực làm việc và từ đó lợi ích của doanh nghiệp càng được thực hiện tốt.",
      "Người sử dụng lao động luôn tìm cách cắt giảm tới mức thấp nhất các khoản chi phí, trong đó có tiền lương của người lao động để tăng lợi nhuận.",
      "Doanh nghiệp cải tiến kĩ thuật, nâng cao chất lượng sản phẩm, thu được nhiều lợi nhuận thì nền kinh tế, đất nước càng phát triển."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), việc chủ doanh nghiệp cắt giảm tiền lương của người lao động để tăng lợi nhuận là biểu hiện của **sự mâu thuẫn** trong quan hệ lợi ích kinh tế, không phải sự thống nhất (A, B, D là thống nhất).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1143,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi các chủ thể kinh tế hành động theo những phương thức khác nhau để thực hiện các lợi ích của mình, sự khác nhau đó đến mức đối lập thì trở thành…",
    "dapAn": [
      "hợp tác.",
      "mâu thuẫn.",
      "thống nhất.",
      "cạnh tranh."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), \"Sự khác nhau đó đến mức đối lập thì trở thành mâu thuẫn\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1144,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Vì lợi ích của mình, các cá nhân hay doanh nghiệp có thể làm hàng giả, buôn lậu, trốn thuế. Khi đó, quan hệ lợi ích của cá nhân, doanh nghiệp và lợi ích của xã hội như thế nào?",
    "dapAn": [
      "Mâu thuẫn với nhau",
      "Thống nhất với nhau",
      "Độc lập với nhau",
      "Hợp tác với nhau"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), các hành vi làm hàng giả, buôn lậu, trốn thuế làm lợi ích cá nhân/doanh nghiệp và lợi ích xã hội mâu thuẫn với nhau (càng thu nhiều lợi nhuận bất chính thì người tiêu dùng và xã hội càng bị tổn hại).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1145,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong trường hợp có mâu thuẫn về quan hệ lợi ích kinh tế, khi chủ doanh nghiệp càng thu được nhiều lợi nhuận thì…",
    "dapAn": [
      "lợi ích kinh tế của người tiêu dùng, của xã hội càng được đảm bảo",
      "lợi ích kinh tế của người tiêu dùng, của xã hội càng bị tổn hại",
      "lợi ích kinh tế của người tiêu dùng, của xã hội càng gia tăng",
      "lợi ích kinh tế của người tiêu dùng, của xã hội vẫn như cũ"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), \"Khi đó, chủ doanh nghiệp càng thu được nhiều lợi nhuận, lợi ích kinh tế của người tiêu dùng, của xã hội càng bị tổn hại\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1146,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong các hình thức lợi ích kinh tế, lợi ích nào là cơ sở, nền tảng của các lợi ích khác?",
    "dapAn": [
      "Lợi ích cá nhân",
      "Lợi ích của nhóm",
      "Lợi ích tập thể",
      "Lợi ích"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), \"Trong các hình thức lợi ích kinh tế, lợi ích cá nhân là cơ sở, nền tảng của các lợi ích khác\" vì nhu cầu cơ bản trước hết thuộc về cá nhân và cá nhân cấu thành nên tập thể, xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1147,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quan hệ nào dưới đây không phải là quan hệ lợi ích kinh tế cơ bản trong nền kinh tế thị trường?",
    "dapAn": [
      "Quan hệ lợi ích giữa người lao động và người sử dụng lao động",
      "Quan hệ lợi ích giữa những người sử dụng lao động",
      "Quan hệ lợi ích giữa các lợi ích tinh thần của con người",
      "Quan hệ giữa những người lao động"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), 4 quan hệ lợi ích kinh tế cơ bản là: người lao động – người sử dụng lao động (A); giữa những người sử dụng lao động (B); giữa những người lao động (D); và giữa lợi ích cá nhân, lợi ích nhóm và lợi ích xã hội. Lợi ích tinh thần không phải quan hệ lợi ích kinh tế cơ bản.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1148,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khẳng định nào dưới đây là đúng khi nói về vai trò của lợi ích xã hội đối với lợi ích cá nhân?",
    "dapAn": [
      "Lợi ích xã hội đóng vai trò định hướng cho lợi ích cá nhân và các hoạt động thực hiện lợi ích cá nhân",
      "Lợi ích xã hội đóng vai trò quyết định cho lợi ích cá nhân và các hoạt động thực hiện lợi ích cá nhân",
      "Lợi ích xã hội đóng vai trò giám sát cho lợi ích cá nhân và các hoạt động thực hiện lợi ích cá nhân.",
      "Lợi ích xã hội độc lập, tách biệt với lợi ích cá nhân và các hoạt động thực hiện lợi ích cá nhân"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), \"lợi ích xã hội đóng vai trò định hướng cho lợi ích cá nhân và các hoạt động thực hiện lợi ích cá nhân\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1149,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi bán sức lao động, người lao động nhận được tiền lương (hay tiền công) và chịu sự quản lí, điều hành của người sử dụng lao động là nội dung thể hiện cho quan hệ lợi ích kinh tế nào dưới đây?",
    "dapAn": [
      "Quan hệ lợi ích giữa người lao động và người sử dụng lao động",
      "Quan hệ lợi ích giữa những người sử dụng lao động",
      "Quan hệ giữa lợi ích cá nhân, lợi ích nhóm và lợi ích xã hội",
      "Quan hệ lợi ích giữa những người lao động"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), đây là mô tả trực tiếp quan hệ lợi ích cơ bản thứ nhất: giữa người lao động và người sử dụng lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1150,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Lợi ích kinh tế của người sử dụng lao động thu được trong quá trình kinh doanh là…",
    "dapAn": [
      "chi phí",
      "lợi nhuận",
      "đầu tư",
      "quy mô"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), \"Lợi ích kinh tế của người sử dụng lao động thể hiện tập trung ở lợi nhuận mà họ thu được trong quá trình kinh doanh\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1151,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi bán sức lao động của mình cho người sử dụng lao động, lợi ích kinh tế của người lao động là …",
    "dapAn": [
      "lãi suất",
      "thu nhập",
      "chi phí",
      "lợi nhuận"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), \"Lợi ích kinh tế của người lao động thể hiện tập trung ở thu nhập (trước hết là tiền lương, tiền thưởng)\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1152,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Điều kiện quan trọng để thực hiện lợi ích kinh tế giữa người lao động và người sử dụng lao động là…",
    "dapAn": [
      "gia tăng sự cạnh tranh trong quan hệ lợi ích giữa hai bên",
      "tạo lập sự thống nhất trong quan hệ lợi ích giữa hai bên",
      "gia tăng mâu thuẫn trong quan hệ lợi ích giữa hai bên",
      "giảm tiền lương của người lao động, tăng lợi nhuận của người sử dụng lao động"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), \"tạo lập sự thống nhất trong quan hệ lợi ích giữa người lao động và người sử dụng lao động là điều kiện quan trọng để thực hiện lợi ích kinh tế của cả hai bên\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1153,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Vì lợi ích của mình, người sử dụng lao động luôn tìm cách cắt giảm tới mức thấp nhất các khoản chi phí, trong đó có tiền lương của người lao động để tăng lợi nhuận. Điều này làm cho quan hệ lợi ích giữa người sử dụng lao động và người lao động như thế nào?",
    "dapAn": [
      "Mâu thuẫn với nhau",
      "Thống nhất với nhau",
      "Hợp tác với nhau",
      "Đồng thuận với nhau"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), vì tổng thu nhập tại một thời điểm là xác định nên lợi nhuận tăng thì tiền lương giảm và ngược lại, tạo ra mâu thuẫn lợi ích giữa hai bên.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1154,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nghiệp đoàn là tổ chức bảo vệ quyền lợi của …",
    "dapAn": [
      "lao động làm thuê",
      "người sử dụng lao động",
      "người lao động",
      "công nhân trong nhà máy"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), \"Công đoàn là tổ chức quan trọng nhất bảo vệ quyền lợi của người lao động. Người sử dụng lao động có các nghiệp đoàn, hội nghề nghiệp...\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1155,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong cơ chế thị trường, những người sử dụng lao động vừa là đối tác, vừa là đối thủ của nhau là sự thể hiện quan hệ lợi ích của các chủ thể nào dưới đây?",
    "dapAn": [
      "Quan hệ lợi ích giữa người lao động và người sử dụng lao động",
      "Quan hệ lợi ích giữa những người sử dụng lao động",
      "Quan hệ giữa lợi ích cá nhân, lợi ích nhóm và lợi ích xã hội",
      "Quan hệ lợi ích giữa những người lao động"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), \"Trong cơ chế thị trường, những người sử dụng lao động vừa là đối tác, vừa là đối thủ của nhau\" trong quan hệ giữa những người sử dụng lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1156,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nếu có nhiều người bán sức lao động, người lao động phải cạnh tranh với nhau là sự thể hiện quan hệ lợi ích giữa các chủ thể nào dưới đây?",
    "dapAn": [
      "Quan hệ lợi ích giữa người lao động và người sử dụng lao động",
      "Quan hệ lợi ích giữa những người sử dụng lao động",
      "Quan hệ giữa lợi ích cá nhân, lợi ích nhóm và lợi ích xã hội",
      "Quan hệ lợi ích giữa những người lao động"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), khi có nhiều người bán sức lao động, họ phải cạnh tranh với nhau (có thể làm giảm lương hoặc mất việc), thuộc quan hệ lợi ích giữa những người lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1157,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các cá nhân, tổ chức hoạt động trong cùng ngành, cùng lĩnh vực, liên kết với nhau trong hành động để thực hiện tốt hơn lợi ích riêng (lợi ích cá nhân, tổ chức) của họ hình thành nên…",
    "dapAn": [
      "“lợi ích nhóm”",
      "“lợi ích tập thể”",
      "“lợi ích xã hội”",
      "“lợi ích cá nhân”"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), liên kết của các cá nhân, tổ chức hoạt động trong **cùng ngành, cùng lĩnh vực** hình thành nên \"lợi ích nhóm\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1158,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các cá nhân, tổ chức hoạt động trong các ngành, lĩnh vực khác nhau nhưng có mối liên hệ với nhau, liên kết với nhau trong hành động để thực hiện tốt hơn lợi ích riêng của mình hình thành nên…",
    "dapAn": [
      "“đồng lợi ích”",
      "“nhóm lợi ích”",
      "“tổng lợi ích”",
      "“lợi ích nhóm”"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), liên kết của các cá nhân, tổ chức hoạt động trong **các ngành, lĩnh vực khác nhau** nhưng có mối liên hệ với nhau hình thành nên \"nhóm lợi ích\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1159,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các cá nhân, tổ chức nào dưới đây không phải là biểu hiện của lợi ích nhóm?",
    "dapAn": [
      "Các hiệp hội ngành nghề",
      "Mô hình liên kết giữa doanh nghiệp kinh doanh bất động sản - ngân hàng thương mại - người mua nhà",
      "Các nhóm dân cư chung một số lợi ích theo vùng, theo sở thích",
      "Các tổ chức chính trị-xã hội"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), các hiệp hội ngành nghề (A), nhóm dân cư chung lợi ích theo vùng/sở thích (C), tổ chức chính trị – xã hội (D) là ví dụ của **lợi ích nhóm** (cùng ngành/nhóm). Còn liên kết doanh nghiệp BĐS – ngân hàng – người mua nhà (B) là các chủ thể khác ngành/lĩnh vực, thuộc **nhóm lợi ích**.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1160,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các cá nhân, tổ chức nào dưới đây là biểu hiện của nhóm lợi ích?",
    "dapAn": [
      "Các hiệp hội ngành nghề",
      "Mô hình liên kết giữa “4 nhà” trong nông nghiệp: nhà nông - nhà doanh nghiệp - nhà khoa học - nhà nước",
      "Các nhóm dân cư chung một số lợi ích theo vùng, theo sở thích",
      "Các tổ chức chính trị-xã hội"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), mô hình \"4 nhà\" là sự liên kết giữa các chủ thể thuộc các ngành, lĩnh vực khác nhau nên là biểu hiện của **nhóm lợi ích**; A, C, D là biểu hiện của \"lợi ích nhóm\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1161,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nguyên tắc giải quyết mâu thuẫn giữa các lợi ích kinh tế là…",
    "dapAn": [
      "đặt lợi ích của doanh nghiệp lên trên hết, khi có mâu thuẫn thì các bên tự hoà giải.",
      "đặt lợi ích của nhóm lên trên hết, không nhân nhượng và không có sự tham gia của các bên",
      "phải có sự tham gia của các bên liên quan, có nhân nhượng và đặt lợi ích của đất nước lên trên hết",
      "phải có sự tham gia của các bên liên quan, không nhân nhượng và đặt lợi ích của cá nhân lên trên hết."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục III.2.d), \"Nguyên tắc giải quyết mâu thuẫn giữa các lợi ích kinh tế là phải có sự tham gia của các bên liên quan, có nhân nhượng và phải đặt lợi ích đất nước lên trên hết\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1194,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Yếu tố đảm bảo sự hài hoà lợi ích kinh tế trong nền kinh tế thị trường định hướng xã hội chủ nghĩa là",
    "dapAn": [
      "kinh tế thị trường và sự can thiệp của doanh nghiệp.",
      "kinh tế thị trường và sự can thiệp của nhà nước.",
      "kinh tế thị trường thuần tuý.",
      "dân cư, tập thể, người lao động."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.2), để có sự hài hòa giữa các lợi ích kinh tế thì chỉ có kinh tế thị trường là không đủ mà cần có sự can thiệp của Nhà nước.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1195,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Vai trò của nhà nước trong việc bảo đảm hài hoà các quan hệ lợi ích không thể hiện ở nội dung nào dưới đây?",
    "dapAn": [
      "Bảo vệ Lợi ích hợp pháp, tạo môi trường thuận lợi cho hoạt động tìm kiếm lợi ích của các chủ thể kinh tế",
      "Gia tăng xung đột lợi ích giữa cá nhân - doanh nghiệp - xã hội",
      "Kiểm soát, ngăn ngừa các quan hệ lợi ích có ảnh hưởng tiêu cực đối với sự phát triển xã hội",
      "Giải quyết những mâu thuẫn trong quan hệ lợi ích kinh tế"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.2), Nhà nước có 4 vai trò: bảo vệ lợi ích hợp pháp, tạo môi trường thuận lợi (A); điều hòa lợi ích giữa cá nhân – doanh nghiệp – xã hội (không phải \"gia tăng xung đột\"); kiểm soát, ngăn ngừa quan hệ lợi ích tiêu cực (C); giải quyết mâu thuẫn (D).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1196,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sở hữu nhà nước được hình thành bằng cách:",
    "dapAn": [
      "Xây dựng xí nghiệp nhà nước bằng ngân sách",
      "Quốc hữu hoá",
      "Mua cổ phần của doanh nghiệp tư nhân",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Sở hữu nhà nước được hình thành qua các con đường: đầu tư ngân sách xây dựng xí nghiệp/công trình nhà nước (A), quốc hữu hóa (B) và mua cổ phần của doanh nghiệp tư nhân (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1197,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "V.I.Lênin chia PTSX-CSCN thành mấy giai đoạn?",
    "dapAn": [
      "Hai giai đoạn: CNXH và CNCS",
      "Ba giai đoạn: TKQĐ, CNXH và CNCS",
      "Bốn giai đoạn TKQĐ, CNXH, CNXH phát triển và CNCS"
    ],
    "dapAnDung": 0,
    "giaiThich": "(Ngoài giáo trình 2021, theo tác phẩm *Nhà nước và cách mạng* của V.I. Lênin) Kế thừa C. Mác trong *Phê phán Cương lĩnh Gôta*, V.I. Lênin chia xã hội cộng sản chủ nghĩa thành 2 giai đoạn: giai đoạn thấp (CNXH) và giai đoạn cao (CNCS); thời kỳ quá độ nằm trước giai đoạn thấp. *(Lưu ý: Câu gốc khuyết phương án D).*",
    "ghiChu": "",
    "nghiLoi": "Không có đúng 4 đáp án A-D (có 3: ['A', 'B', 'C']); File Đáp án ghi chú đề gốc lỗi: (Lưu ý: Câu gốc khuyết phương án D)",
    "canhBao": [
      "IT_PHUONG_AN:3",
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1198,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thời kỳ quá độ lên CNXH là tất yếu đối với:",
    "dapAn": [
      "Các nước bỏ qua CNTB lên CNXH",
      "Các nước TBCN kém phát triển lên CNXH",
      "Tất cả các nước xây dựng CNXH"
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Theo chủ nghĩa Mác – Lênin, bất kỳ quốc gia nào muốn đi lên CNXH (dù là nước TBCN phát triển hay nước bỏ qua CNTB) đều tất yếu phải trải qua thời kỳ quá độ cải biến cách mạng từ xã hội cũ sang xã hội mới. *(Lưu ý: Câu gốc khuyết phương án D).*",
    "ghiChu": "",
    "nghiLoi": "Không có đúng 4 đáp án A-D (có 3: ['A', 'B', 'C']); File Đáp án ghi chú đề gốc lỗi: (Lưu ý: Câu gốc khuyết phương án D)",
    "canhBao": [
      "IT_PHUONG_AN:3",
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1199,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thực chất của TKQĐ lên CNXH là gì?",
    "dapAn": [
      "Là cuộc cải biến cách mạng về kinh tế",
      "Là cuộc cải biến cách mạng về chính trị",
      "Là cuộc cải biến cách mạng về tư tưởng và văn hoá",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Thực chất của TKQĐ lên CNXH là cuộc cải biến cách mạng sâu sắc, triệt để và toàn diện trên mọi lĩnh vực của đời sống xã hội: kinh tế (A), chính trị (B), tư tưởng và văn hóa (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1200,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "V.I.Lênin nêu ra mấy thành phần kinh tế trong TKQĐ ở nước Nga?",
    "dapAn": [
      "Hai thành phần",
      "Ba thành phần",
      "Bốn thành phần",
      "Năm thành phần"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021, theo tác phẩm *Bàn về thuế lương thực* 1921) V.I. Lênin chỉ ra 5 thành phần kinh tế ở nước Nga thời kỳ quá độ: (1) kinh tế nông dân kiểu gia trưởng, (2) sản xuất hàng hóa nhỏ, (3) chủ nghĩa tư bản tư nhân, (4) chủ nghĩa tư bản nhà nước, (5) chủ nghĩa xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1201,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong TKQĐ lên CNXH có những mâu thuẫn cơ bản nào?",
    "dapAn": [
      "Mâu thuẫn giữa CNXH với CNTB",
      "Mâu thuẫn giữa CNXH với trình tự phát triển tiểu tư sản",
      "Mâu thuẫn giữa giai cấp công nhân và nhân dân lao động với giai cấp tư sản.",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Nền kinh tế nhiều thành phần trong TKQĐ chứa đựng các mâu thuẫn giữa CNXH với CNTB (A), giữa CNXH với khuynh hướng tự phát tiểu tư sản (B) và giữa giai cấp công nhân, nhân dân lao động với giai cấp tư sản (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1202,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tư tưởng về quá độ lên CNXH bỏ qua TBCN do ai nêu ra",
    "dapAn": [
      "C.Mác",
      "Ph.Ăngghen",
      "V.I.Lênin",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) C. Mác và Ph. Ăngghen đã đặt nền móng cho tư tưởng quá độ \"rút ngắn\" bỏ qua giai đoạn phát triển TBCN đối với các nước tiền tư bản (như nước Nga), sau đó V.I. Lênin phát triển thành học thuyết hoàn chỉnh tại Đại hội II Quốc tế Cộng sản (1920).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1203,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nước ta quá độ lên CNXH là tất yếu lịch sử vì:",
    "dapAn": [
      "Phù hợp quy luật phát triển khách quan của lịch sử loài người.",
      "Phù hợp với đặc điểm thời đại",
      "Do cách mạng nước ta phát triển theo con đường độc lập dân tộc gắn liền với CNXH",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Sự lựa chọn con đường quá độ lên CNXH ở Việt Nam xuất phát từ quy luật phát triển khách quan của lịch sử nhân loại (A), phù hợp với đặc điểm thời đại mở đầu từ Cách mạng tháng Mười Nga (B) và thực tiễn cách mạng Việt Nam đi theo con đường độc lập dân tộc gắn liền với CNXH (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1204,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nội dung nhiệm vụ phát triển LLSX gồm có:",
    "dapAn": [
      "Xây dựng cơ sở vật chất - kỹ thuật cho CNXH",
      "Tiến hành CNH, HĐH đất nước",
      "Xây dựng con người, đào tạo lực lượng lao động mới",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Phát triển LLSX trong TKQĐ ở nước ta bao gồm xây dựng cơ sở vật chất – kỹ thuật cho CNXH (A) thông qua công nghiệp hóa, hiện đại hóa đất nước (B) và xây dựng con người, đào tạo nguồn nhân lực mới (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1205,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sở hữu tồn tại thế nào?",
    "dapAn": [
      "Tồn tại độc lập",
      "Tồn tại thông qua các thành phần kinh tế",
      "Tồn tại thông qua các hình thức tổ chức sản xuất kinh doanh",
      "Cả b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Sở hữu không tồn tại trừu tượng, độc lập (A sai) mà biểu hiện hiện thực thông qua các thành phần kinh tế (B) và các hình thức tổ chức sản xuất kinh doanh cụ thể (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1206,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn ý không đúng về việc xác lập sở hữu công cộng TLSX:",
    "dapAn": [
      "Là quá trình lâu dài, từ thấp đến cao và luôn luôn phù hợp với trình độ LLSX",
      "Cần tiến hành nhanh thông qua quốc hữu hoá",
      "Làm cho sở hữu công cộng có năng suất, chất lượng và hiệu quả cao hơn so với sở hữu tư nhân",
      "Cả a và c."
    ],
    "dapAnDung": 1,
    "giaiThich": "Việc xác lập sở hữu công cộng phải là quá trình lâu dài, từ thấp đến cao phù hợp với trình độ LLSX (A đúng) và nhằm đạt năng suất, chất lượng, hiệu quả cao hơn sở hữu tư nhân (C đúng). Việc nóng vội tiến hành nhanh bằng mệnh lệnh quốc hữu hóa bất chấp trình độ LLSX là sai lầm duy ý chí.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1207,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn các ý đúng về sở hữu và thành phần kinh tế:",
    "dapAn": [
      "Một hình thức sở hữu hình thành 1 thành phần kinh tế",
      "Một hình thức sở hữu có thể hình thành nhiều thành phần kinh tế",
      "Một thành phần kinh tế chỉ tồn tại thông qua 1 hình thức tổ chức sản xuất kinh doanh",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Một hình thức sở hữu có thể hình thành nhiều thành phần kinh tế khác nhau (ví dụ: sở hữu tư nhân hình thành kinh tế cá thể, tiểu chủ và kinh tế tư bản tư nhân), và một thành phần kinh tế có thể tồn tại qua nhiều hình thức tổ chức sản xuất kinh doanh (A, C, D sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1208,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thành phần kinh tế nhà nước hình thành bằng cách:",
    "dapAn": [
      "Nhà nước đầu tư xây dựng",
      "Quốc hữu hoá kinh tế tư bản tư nhân.",
      "Góp cổ phần khống chế với các doanh nghiệp thuộc các thành phần kinh tế khác",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Kinh tế nhà nước được hình thành bằng cách Nhà nước đầu tư xây dựng (A), quốc hữu hóa các cơ sở kinh tế tư bản tư nhân (B) và góp cổ phần chi phối/khống chế vào các doanh nghiệp thuộc thành phần kinh tế khác (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1209,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thành phần kinh tế nhà nước bao gồm:",
    "dapAn": [
      "Các DNNN, các tổ chức kinh tế của nhà nước",
      "Các tài sản thuộc sở hữu toàn dân.",
      "Các quỹ dự trữ quốc gia, quỹ bảo hiểm nhà nước.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Thành phần kinh tế nhà nước có phạm vi rộng, bao gồm các doanh nghiệp nhà nước và tổ chức kinh tế nhà nước (A), các tài sản thuộc sở hữu toàn dân như đất đai, tài nguyên (B), các quỹ dự trữ quốc gia, quỹ bảo hiểm nhà nước (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1210,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phạm trù kinh tế nhà nước:",
    "dapAn": [
      "Trùng với phạm trù kinh tế quốc doanh",
      "Rộng hơn phạm trù DNNN",
      "Hẹp hơn phạm trù DNNN",
      "Trùng với phạm trù DNNN"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), kinh tế nhà nước bao gồm cả doanh nghiệp nhà nước lẫn tài nguyên quốc gia, ngân sách, quỹ dự trữ quốc gia..., do đó phạm trù kinh tế nhà nước rộng hơn phạm trù DNNN.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1211,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong thành phần kinh tế nhà nước thực hiện nguyên tắc phân phối nào?",
    "dapAn": [
      "Theo lao động",
      "Theo hiệu quá sản xuất kinh doanh",
      "Ngoài thù lao lao động thông qua các quỹ phúc lợi xã hội và tập thể.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.d), trong kinh tế nhà nước thực hiện phân phối theo lao động (A), theo hiệu quả sản xuất kinh doanh (B) và phân phối ngoài thù lao lao động thông qua các quỹ phúc lợi xã hội, tập thể (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1212,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Kinh tế nhà nước giữ vai trò chủ đạo. Biểu hiện nào dưới đây không đúng về vai trò chủ đạo:",
    "dapAn": [
      "Chiếm tỷ trọng lớn",
      "Nắm các ngành then chốt, các lĩnh vực quan trọng",
      "Là nhân tố chính thúc đẩy tăng trưởng kinh tế nhanh và bền vững, có tác dụng chi phối các thành phần kinh tế khác.",
      "Đi đầu trong ứng dụng tiến bộ KHCN, là công cụ để định hướng và điều tiết kinh tế vĩ mô."
    ],
    "dapAnDung": 0,
    "giaiThich": "Vai trò chủ đạo của kinh tế nhà nước thể hiện ở việc nắm các ngành then chốt (B), là đòn bẩy thúc đẩy tăng trưởng và định hướng các thành phần khác (C), đi đầu ứng dụng KHCN và là công cụ điều tiết vĩ mô (D), chứ không nhất thiết phải chiếm tỷ trọng lớn nhất trong tổng GDP (A).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1213,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thành phần kinh tế tập thể bao gồm các hình thức tổ chức sản xuất kinh doanh nào?",
    "dapAn": [
      "Các HTX cổ phần, HTX dịch vụ đầu vào đầu ra.",
      "Kinh tế trang trại.",
      "Tổ, nhóm HTX và HTX",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Kinh tế tập thể gồm các tổ hợp tác (tổ, nhóm HTX) và hợp tác xã (C). Kinh tế trang trại (B) chủ yếu thuộc kinh tế cá thể/tư nhân; HTX cổ phần (A) là khái niệm không chuẩn xác về bản chất HTX.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1214,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Thành phần kinh tế tư bản tư nhân dựa trên:",
    "dapAn": [
      "Sở hữu tư nhân về TLSX",
      "Chế độ tư hữu nhỏ về TLSX",
      "Chế độ tư hữu lớn về TLSX",
      "Sử dụng lao động làm thuê"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) So với kinh tế cá thể, tiểu chủ (cũng dựa trên sở hữu tư nhân về TLSX – A, B), đặc trưng phân biệt của kinh tế tư bản tư nhân là dựa trên sở hữu tư nhân về TLSX gắn với **sử dụng lao động làm thuê** (bóc lột giá trị thặng dư) ở quy mô tư bản chủ nghĩa. *(Lưu ý: Câu A cũng đúng về mặt sở hữu nhưng D thể hiện đặc trưng bản chất phân biệt rõ nhất với kinh tế cá thể).*",
    "ghiChu": "(Lưu ý: Câu A cũng đúng về mặt sở hữu nhưng D thể hiện đặc trưng bản chất phân biệt rõ nhất với kinh tế cá thể)",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1215,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sử dụng thành phần kinh tế tư bản nhà nước có lợi gì?",
    "dapAn": [
      "Huy động và sử dụng được nguồn vốn lớn có hiệu quả",
      "Học tập được kinh nghiệm quản lý tiên tiến.",
      "Tiếp nhận được kỹ thuật công nghệ hiện đại",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Kinh tế tư bản nhà nước (liên doanh giữa Nhà nước với tư bản trong nước và nước ngoài) giúp huy động nguồn vốn lớn (A), học tập kinh nghiệm quản lý tiên tiến (B) và tiếp nhận kỹ thuật, công nghệ hiện đại (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1216,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các thành phần kinh tế mâu thuẫn với nhau vì:",
    "dapAn": [
      "Dựa trên các hình thức sở hữu khác nhau.",
      "Có lợi ích kinh tế khác nhau",
      "Có xu hướng vận động khác nhau",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Các thành phần kinh tế có sự khác nhau về hình thức sở hữu (A), dẫn đến khác nhau về lợi ích kinh tế (B) và xu hướng vận động (C), từ đó nảy sinh mâu thuẫn bên cạnh sự thống nhất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1217,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các thành phần kinh tế cùng hoạt động trong TKQĐ. Chúng quan hệ với nhau thế nào?",
    "dapAn": [
      "Tự nguyện hợp tác với nhau",
      "Đấu tranh loại trừ nhau",
      "Cạnh tranh với nhau",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b) và lý luận TKQĐ, các thành phần kinh tế vừa tự nguyện hợp tác (A), vừa cạnh tranh với nhau (C), vừa đấu tranh để giải quyết mâu thuẫn (B) theo quy định pháp luật.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1218,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Sự khác biệt cơ bản giữa kinh tế thị trường định hướng XHCN với kinh tế thị trường TBCN là:",
    "dapAn": [
      "Có sự điều tiết của nhà nước XHCN",
      "Nền kinh tế nhiều thành phần",
      "Vai trò chủ đạo của kinh tế nhà nước",
      "Có nhiều hình thức sở hữu TLSX"
    ],
    "dapAnDung": 2,
    "giaiThich": "Trong KTTT định hướng XHCN, đặc trưng về sở hữu có vai trò chủ đạo của kinh tế nhà nước (dựa trên công hữu) nhằm đảm bảo định hướng XHCN. Cả KTTT TBCN hiện đại cũng có nhiều thành phần kinh tế (B), nhiều hình thức sở hữu (D) và sự điều tiết của nhà nước (nhưng là nhà nước tư sản, khác ở bản chất nhà nước XHCN).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1219,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các quan hệ nào dưới đây không thuộc quan hệ tài chính?",
    "dapAn": [
      "Doanh nghiệp hoặc cá nhân nộp thuế, lệ phí cho nhà nước.",
      "Doanh nghiệp trả lương cho công nhân viên",
      "Cá nhân gửi tiền vào ngân hàng",
      "Cá nhân mua hàng hoá, dịch vụ"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Cá nhân mua hàng hóa, dịch vụ là quan hệ trao đổi – mua bán hàng hóa trực tiếp (ngang giá), không phải quan hệ phân phối tạo lập và sử dụng các quỹ tiền tệ (tài chính) như nộp thuế (A), trả lương từ quỹ tiền tệ doanh nghiệp (B) hay gửi tiết kiệm ngân hàng (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1220,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Những yếu tố nào dưới đây thuộc ngân sách nhà nước?",
    "dapAn": [
      "Các khoản thu từ thuế, phí, lệ phí",
      "Các khoản thu từ kinh tế nhà nước",
      "Các khoản viện trợ và nhà nước vay để bù đắp bội chi",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Nguồn thu ngân sách nhà nước gồm thuế, phí, lệ phí (A), thu từ hoạt động kinh tế nhà nước (B), và các khoản viện trợ, vay nợ bù đắp bội chi (C).",
    "ghiChu": "Lưu ý: giải thích trong nguồn có thể gộp khoản vay bù đắp bội chi với nguồn thu ngân sách; nên đối chiếu giáo trình.",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1221,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Yếu tố nào là chủ yếu nhất trong tổng thu của ngân sách nhà nước?",
    "dapAn": [
      "Các khoản thu từ kinh tế nhà nước",
      "Các khoản đóng góp của các tổ chức và cá nhân.",
      "Các khoản thu từ thuế",
      "Các nguồn viện trợ, tài trợ"
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Thuế là nguồn thu chủ yếu, ổn định và quan trọng nhất của ngân sách nhà nước trong nền kinh tế thị trường.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1222,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Bảo hiểm là một hình thức tài chính, nó xuất hiện do yêu cầu nào dưới đây?",
    "dapAn": [
      "Giải quyết rủi ro có thể xảy ra trong sản xuất",
      "Đảm bảo tuổi già, thất nghiệp",
      "Đảm bảo sức khoẻ, tai nạn lao động",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Bảo hiểm xuất hiện nhằm bù đắp rủi ro trong sản xuất kinh doanh (A) và bảo đảm an sinh xã hội cho người dân khi về già, thất nghiệp (B), ốm đau, tai nạn lao động (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1223,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ quan, tổ chức nào là chủ thể giám đốc tài chính?",
    "dapAn": [
      "Cơ quan nhà nước",
      "Các tổ chức tài chính",
      "Các chủ thể kinh tế trong nền kinh tế",
      "Các tổ chức quần chúng"
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021, theo ngân hàng câu hỏi KTCT phần Tài chính – Tín dụng) Mọi chủ thể tham gia quan hệ phân phối tài chính (Nhà nước, doanh nghiệp, tổ chức tài chính, hộ gia đình...) đều là chủ thể giám đốc tài chính trong phạm vi quỹ tiền tệ của mình.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1224,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đối tượng giám đốc tài chính là:",
    "dapAn": [
      "Các hoạt động sản xuất kinh doanh",
      "Các hoạt động kinh tế có liên quan đến các quan hệ phân phối tài chính",
      "Các hoạt động kinh tế tài chính",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "(Ngoài giáo trình 2021) Chức năng giám đốc của tài chính tác động đến các hoạt động kinh tế có liên quan đến quá trình tạo lập, phân phối và sử dụng các quỹ tiền tệ (quan hệ phân phối tài chính).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1225,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quỹ tài chính của các tổ chức xã hội được hình thành từ:",
    "dapAn": [
      "Chủ yếu từ ngân sách nhà nước và các nguồn thu khác",
      "Từ các hoạt động từ thiện",
      "Từ sự quyên góp, ủng hộ của dân cư",
      "Từ sự đóng góp, ủng hộ của nước ngoài."
    ],
    "dapAnDung": 0,
    "giaiThich": "(Ngoài giáo trình 2021) Ở Việt Nam, quỹ tài chính của các tổ chức chính trị – xã hội, tổ chức xã hội được hình thành chủ yếu từ nguồn ngân sách nhà nước cấp và các nguồn thu khác (hội phí, tài trợ, quyên góp).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1226,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chức năng của tín dụng là:",
    "dapAn": [
      "Phân phối lại vốn",
      "Phân phối vốn từ người chưa sử dụng tiền đến người cần sử dụng tiền ngay.",
      "Phân phối lại vốn và giám đốc các hoạt động kinh tế",
      "Giám sát hoạt động kinh tế của người vay vốn."
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Tín dụng có hai chức năng cơ bản: phân phối lại vốn nhàn rỗi theo nguyên tắc hoàn trả có kỳ hạn cả gốc lẫn lãi, và giám đốc (kiểm tra, giám sát) các hoạt động kinh tế của người vay vốn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1227,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đặc điểm tín dụng nhà nước là:",
    "dapAn": [
      "Thời hạn ngắn, lãi suất cao",
      "Thời hạn dài, lãi suất thấp",
      "Thời hạn dài, lãi suất cao",
      "Thời hạn và lãi suất do quan hệ cung - cầu quy định."
    ],
    "dapAnDung": 1,
    "giaiThich": "(Ngoài giáo trình 2021) Tín dụng nhà nước (vay qua công trái, trái phiếu chính phủ hoặc cho vay ưu đãi phục vụ mục tiêu kinh tế – xã hội) thường có đặc điểm thời hạn dài và lãi suất thấp/ưu đãi. **",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1228,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chức năng nào của tín dụng quan trọng nhất?",
    "dapAn": [
      "Chức năng phân phối",
      "Chức năng giám đốc",
      "Hai chức năng quan trọng như nhau",
      "Tuỳ điều kiện cụ thể mà hai chức năng trên có vai trò khác nhau."
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Hai chức năng phân phối lại vốn và giám đốc của tín dụng gắn bó mật thiết với nhau; tùy từng điều kiện và giai đoạn kinh tế cụ thể mà chức năng nào được phát huy vai trò nổi bật hơn.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1229,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu là chủ thể giám đốc của tín dụng?",
    "dapAn": [
      "Người cho vay",
      "Các cơ quan nhà nước",
      "Người cho vay và các tổ chức kinh doanh tín dụng.",
      "Cả a, b, c"
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Vì người cho vay và các tổ chức tín dụng (ngân hàng) phải thu hồi vốn gốc và lãi đúng hạn nên họ trực tiếp kiểm tra, giám sát hoạt động sử dụng vốn của người vay.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1230,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nhân tố nào quyết định lợi ích kinh tế?",
    "dapAn": [
      "Quan hệ sở hữu",
      "Quan hệ phân phối",
      "Quan hệ trao đổi",
      "Quan hệ tiêu dùng"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b và III.1.b), quan hệ sở hữu là cơ sở xác lập lợi ích kinh tế (\"Không xác lập quan hệ sở hữu sẽ không có cơ sở để thực hiện lợi ích kinh tế\").",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1231,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ cấu lợi ích nào dưới đây thuộc thành phần kinh tế nhà nước",
    "dapAn": [
      "Lợi ích nhà nước, lợi ích tập thể, lợi ích cá nhân",
      "Lợi ích doanh nghiệp, lợi ích xã hội, lợi ích cá nhân",
      "Lợi ích chủ doanh nghiệp, lợi ích cá nhân, lợi ích xã hội",
      "Lợi ích tập thể, lợi ích xã hội, lợi ích cá nhân."
    ],
    "dapAnDung": 0,
    "giaiThich": "(Ngoài giáo trình 2021) Trong kinh tế nhà nước (dựa trên sở hữu toàn dân/nhà nước), cơ cấu lợi ích kết hợp ba cấp độ: lợi ích nhà nước (đại diện lợi ích chung xã hội), lợi ích tập thể (doanh nghiệp/đơn vị) và lợi ích cá nhân người lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1232,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ cấu lợi ích trong thành phần kinh tế tập thể là gì?",
    "dapAn": [
      "Lợi ích tập thể, lợi ích xã hội, lợi ích cá nhân.",
      "Lợi ích doanh nghiệp, lợi ích xã hội, lợi ích cá nhân",
      "Lợi ích nhà nước, lợi ích tập thể, lợi ích cá nhân",
      "Lợi ích chủ doanh nghiệp, lợi ích cá nhân, lợi ích xã hội"
    ],
    "dapAnDung": 0,
    "giaiThich": "(Ngoài giáo trình 2021) Trong kinh tế tập thể (HTX), lợi ích tập thể của HTX giữ vị trí trung tâm, gắn với lợi ích xã hội và lợi ích cá nhân các thành viên.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1233,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ cấu lợi ích trong thành phần kinh tế tư bản nhà nước là",
    "dapAn": [
      "Lợi ích cá nhân, lợi ích xã hội, lợi ích tập thể",
      "Lợi ích chủ doanh nghiệp, lợi ích xã hội, lợi ích cá nhân",
      "Lợi ích doanh nghiệp, lợi ích xã hội, lợi ích cá nhân",
      "Lợi ích nhà nước, lợi ích tập thể, lợi ích cá nhân."
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Trong kinh tế tư bản nhà nước (liên doanh giữa nhà nước và tư bản), cơ cấu lợi ích gồm lợi ích doanh nghiệp (liên doanh), lợi ích xã hội và lợi ích cá nhân.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1234,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ cấu lợi ích trong thành phần kinh tế cá thể, tiểu chủ:",
    "dapAn": [
      "Lợi ích nhà nước, lợi ích tập thể, lợi ích cá nhân.",
      "Lợi ích tập thể, lợi ích xã hội, lợi ích cá nhân.",
      "Lợi ích cá nhân, lợi ích xã hội.",
      "Lợi ích doanh nghiệp, lợi ích xã hội, lợi ích cá nhân"
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Vì kinh tế cá thể, tiểu chủ dựa trên sở hữu tư nhân nhỏ và lao động gia đình (không phải tổ chức tập thể hay doanh nghiệp tư bản) nên cơ cấu lợi ích chủ yếu gồm lợi ích cá nhân (hộ) và lợi ích xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1235,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ cấu lợi ích trong thành phần kinh tế tư bản tư nhân là:",
    "dapAn": [
      "Lợi ích doanh nghiệp, lợi ích xã hội, lợi ích cá nhân",
      "Lợi ích cá nhân, lợi ích xã hội, lợi ích tập thể",
      "Lợi ích nhà nước, lợi ích tập thể, lợi ích cá nhân.",
      "Lợi ích chủ doanh nghiệp, lợi ích cá nhân, lợi ích xã hội"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Trong kinh tế tư bản tư nhân, lợi ích của chủ doanh nghiệp (nhà tư bản) là trung tâm, gắn với lợi ích cá nhân người lao động làm thuê và lợi ích xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1236,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ cấu lợi ích trong thành phần kinh tế có vốn đầu tư nước ngoài là:",
    "dapAn": [
      "Lợi ích nhà nước, lợi ích tập thể, lợi ích cá nhân.",
      "Lợi ích tập thể, lợi ích xã hội, lợi ích cá nhân.",
      "Lợi ích chủ đầu tư nước ngoài, lợi ích nhà nước, lợi ích người lao động",
      "Lợi ích doanh nghiệp, lợi ích xã hội, lợi ích cá nhân."
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Doanh nghiệp FDI kết hợp 3 nhóm lợi ích đặc thù: lợi ích chủ đầu tư nước ngoài (lợi nhuận), lợi ích Nhà nước Việt Nam (thuế, công nghệ, việc làm) và lợi ích người lao động (thu nhập).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1237,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Vì sao trong thành phần kinh tế dựa trên sở hữu công cộng phải thực hiện phân phối theo lao động?",
    "dapAn": [
      "Vì mọi người bình đẳng đối với TLSX",
      "Vì LLSX phát triển chưa cao",
      "Vì còn phân biệt các loại lao động",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Trong thành phần kinh tế công hữu ở giai đoạn CNXH/TKQĐ, mọi người bình đẳng về sở hữu TLSX (A) nên không phân phối theo vốn tư nhân; nhưng LLSX phát triển chưa đủ cao để phân phối theo nhu cầu (B) và vẫn còn sự khác biệt giữa các loại lao động (C), nên tất yếu phải phân phối theo lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1238,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nền tảng của nền kinh tế quốc dân theo định hướng XHCN là",
    "dapAn": [
      "Kinh tế nhà nước",
      "Kinh tế quốc doanh và tập thể",
      "Kinh tế quốc doanh, tập thể và CNTB nhà nước",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), kinh tế nhà nước (trước đây gọi là quốc doanh) cùng với kinh tế tập thể ngày càng trở thành nền tảng vững chắc của nền kinh tế quốc dân.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1239,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phân phối theo lao động là nguyên tắc cơ bản, áp dụng cho:",
    "dapAn": [
      "Thành phần kinh tế nhà nước",
      "Thành phần kinh tế nhà nước, kinh tế tập thể và kinh tế tư bản nhà nước",
      "Cho tất cả các thành phần kinh tế trong TKQĐ",
      "Chỉ áp dụng cho các thành phần dựa trên sở hữu công cộng về TLSX."
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo lý luận kinh tế chính trị, phân phối theo lao động là nguyên tắc đặc trưng của chế độ công hữu (kinh tế nhà nước và kinh tế tập thể); các thành phần khác (tư bản tư nhân, có vốn đầu tư nước ngoài, cá thể) còn áp dụng phân phối theo vốn, theo giá trị sức lao động hoặc kết quả kinh doanh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1240,
    "chuong": 5,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phân phối theo vốn kết hợp với phân phối theo lao động được áp dụng ở thành phần kinh tế nào?",
    "dapAn": [
      "Trong các HTX",
      "Cho kinh tế tập thể và kinh tế nhà nước.",
      "Cho kinh tế tập thể.",
      "Cho kinh tế tập thể và kinh tế tư bản nhà nước."
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Cả kinh tế tập thể (HTX kiểu mới phân phối theo lao động và vốn góp) và kinh tế tư bản nhà nước (liên doanh góp vốn kết hợp trả lương theo lao động) đều áp dụng kết hợp phân phối theo vốn và theo lao động.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1245,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguyên nhân tồn tại nhiều thành phần kinh tế trong TKQĐ ở nước ta là do:",
    "dapAn": [
      "Do trình độ LLSX còn nhiều thang bậc khác nhau, còn nhiều quan hệ sở hữu về TLSX",
      "Do xã hội cũ để lại",
      "Do quá trình cải tạo và xây dựng QHSX mới",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong thời kỳ quá độ, trình độ LLSX còn nhiều thang bậc khác nhau nên tồn tại nhiều quan hệ sở hữu về TLSX (A); đồng thời còn tồn tại các thành phần kinh tế do xã hội cũ để lại (B) cùng quá trình cải tạo, xây dựng QHSX mới (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1246,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Hãy chọn câu trả lời chính xác nhất trong các câu dưới đây: Ở nước ta hiện nay tồn tại nhiều hình thức phân phối thu nhập vì:",
    "dapAn": [
      "Còn tồn tại nhiều hình thức sở hữu TLSX",
      "Còn tồn tại nhiều thành phần kinh tế và hình thức tổ chức sản xuất kinh doanh",
      "Do LLSX có nhiều trình độ khác nhau.",
      "Còn tồn tại nhiều kiểu QHSX khác nhau"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.d), \"Quan hệ phân phối bị chi phối và quyết định bởi quan hệ sở hữu về tư liệu sản xuất. Nền kinh tế thị trường định hướng xã hội chủ nghĩa là nền kinh tế nhiều thành phần với sự đa dạng hóa các loại hình sở hữu và do vậy thích ứng với nó là các loại hình phân phối khác nhau\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1247,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tính chất của quan hệ phân phối do nhân tố nào quyết định?",
    "dapAn": [
      "Quan hệ sản xuất",
      "Lực lượng sản xuất",
      "Kiến trúc thượng tầng",
      "Hạ tầng cơ sở"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo kinh tế chính trị Mác – Lênin, phân phối là một khâu của quan hệ sản xuất, do quan hệ sản xuất (trước hết là quan hệ sở hữu về TLSX) quyết định tính chất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1248,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quan hệ phân phối có tính lịch sử. Yếu tố nào quy định tính lịch sử đó?",
    "dapAn": [
      "Phương thức sản xuất",
      "Lực lượng sản xuất",
      "Quan hệ sản xuất",
      "Kiến trúc thượng tầng"
    ],
    "dapAnDung": 0,
    "giaiThich": "(Ngoài giáo trình 2021) Mỗi phương thức sản xuất trong lịch sử có một kiểu quan hệ sản xuất và trình độ LLSX tương ứng, do đó quy định tính lịch sử của quan hệ phân phối gắn với phương thức sản xuất đó.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1249,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Dựa vào tiêu chí nào để đánh giá hiệu quả xây dựng QHSX mới ở nước ta?",
    "dapAn": [
      "Thúc đẩy lực lượng sản xuất phát triển, cải thiện đời sống.",
      "LLSX phát triển, thực hiện công bằng xã hội",
      "LLSX phát triển, QHSX phát triển vững chắc",
      "LLSX phát triển, cải thiện đời sống, thực hiện công bằng xã hội"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo quan điểm của Đảng (và tinh thần Giáo trình 2021 mục I.3.a, I.3.đ), tiêu chuẩn đánh giá hiệu quả xây dựng QHSX mới là có thúc đẩy LLSX phát triển, cải thiện đời sống nhân dân và thực hiện công bằng xã hội hay không (A và B chỉ mới nêu 2/3 tiêu chí).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1250,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn ý đúng về quan hệ giữa sản xuất với phân phối",
    "dapAn": [
      "Tồn tại độc lập với nhau",
      "Phân phối thụ động, do sản xuất quyết định",
      "Phân phối quyết định đến quy mô, cơ cấu của sản xuất",
      "Sản xuất quyết định phân phối, phân phối có tác động tích cực đối với sản xuất."
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo chủ nghĩa Mác – Lênin, sản xuất giữ vai trò quyết định (sản xuất ra đối tượng, quy mô, phương thức phân phối), nhưng phân phối không thụ động mà có tác động trở lại thúc đẩy hoặc kìm hãm sản xuất (nên A, B, C sai).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1252,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tiến lên CNXH bỏ qua chế độ TBCN, nhưng không thể bỏ qua:",
    "dapAn": [
      "Những thành tựu văn minh mà nhân loại đạt được trong CNTB, đặc biệt là KHCN.",
      "Những thành tựu của kinh tế thị trường",
      "Những tính quy luật của sự phát triển LLSX",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021, theo Văn kiện Đại hội IX của Đảng) Bỏ qua chế độ TBCN là bỏ qua sự thống trị của QHSX và KTTT TBCN, nhưng phải tiếp thu, kế thừa những thành tựu văn minh nhân loại đạt được dưới CNTB, nhất là KHCN (A), thành tựu của kinh tế thị trường (B) và các tính quy luật phát triển của LLSX (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1253,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Mô hình kinh tế thị trường định hướng XHCN ở nước ta được chính thức nêu ra ở Đại hội nào của Đảng CSVN.",
    "dapAn": [
      "Đại hội VI",
      "Đại hội VII",
      "Đại hội VIII",
      "Đại hội IX"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Tại Đại hội đại biểu toàn quốc lần thứ IX (năm 2001), Đảng Cộng sản Việt Nam lần đầu tiên chính thức xác định \"Kinh tế thị trường định hướng xã hội chủ nghĩa\" là mô hình kinh tế tổng quát của nước ta trong thời kỳ quá độ lên CNXH.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1254,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong TKQĐ ở nước ta, sở hữu nhà nước giữ vai trò gì?",
    "dapAn": [
      "Thống trị trong cơ cấu sở hữu ở nước ta",
      "Nền tảng trong cơ cấu sở hữu ở nước ta",
      "Chủ đạo trong cơ cấu sở hữu ở nước ta",
      "Quan trọng trong cơ cấu sở hữu ở nước ta"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), kinh tế nhà nước (dựa trên sở hữu nhà nước/toàn dân) giữ vai trò **chủ đạo**, không phải thống trị độc quyền (A sai) và cùng kinh tế tập thể tạo nền tảng (B chưa đầy đủ).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1255,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong TKQĐ ở nước ta, sở hữu nhà nước được thiết lập:",
    "dapAn": [
      "Đối với lĩnh vực kết cấu hạ tầng, tài nguyên, các tài sản quốc gia",
      "Ở các lĩnh vực then chốt của nền kinh tế",
      "Ở các lĩnh vực cung ứng hàng hoá, dịch vụ thông thường.",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong TKQĐ ở nước ta, sở hữu nhà nước được thiết lập đối với kết cấu hạ tầng, tài nguyên, tài sản quốc gia (A), các lĩnh vực then chốt của nền kinh tế (B) và có thể tham gia ở một số lĩnh vực cung ứng hàng hóa, dịch vụ thiết yếu/thông thường (C). *(Lưu ý: Theo Giáo trình 2021 mục I.3.b và II.2.a, doanh nghiệp nhà nước hiện nay chỉ tập trung vào ngành then chốt, thiết yếu, địa bàn chiến lược và lợi ích công cộng).*",
    "ghiChu": "(Lưu ý: Theo Giáo trình 2021 mục I.3.b và II.2.a, doanh nghiệp nhà nước hiện nay chỉ tập trung vào ngành then chốt, thiết yếu, địa bàn chiến lược và lợi ích công cộng)",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1256,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nông nghiệp trong TKQĐ ở nước ta có vai trò gì?",
    "dapAn": [
      "Cung cấp lương thực, thực phẩm cho xã hội",
      "Cung cấp nguyên liệu cho công nghiệp",
      "Là thị trường của công nghiệp, dịch vụ",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Nông nghiệp giữ vai trò nền tảng: cung cấp lương thực, thực phẩm cho xã hội (A), cung cấp nguyên liệu cho công nghiệp chế biến (B) và là thị trường tiêu thụ quan trọng của công nghiệp, dịch vụ (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1257,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Sự quản lý của nhà nước trong kinh tế thị trường định hướng XHCN và kinh tế thị trường TBCN khác nhau. Sự khác nhau đó chủ yếu do:",
    "dapAn": [
      "Mục tiêu phát triển kinh tế - xã hội",
      "Bản chất của nhà nước",
      "Các công cụ quản lý vĩ mô",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.c), sự quản lý của Nhà nước ở hai mô hình khác nhau chủ yếu do khác nhau về mục tiêu phát triển kinh tế – xã hội (A), bản chất giai cấp của Nhà nước (B: Nhà nước pháp quyền XHCN của dân, do dân, vì dân đặt dưới sự lãnh đạo của Đảng) và cách thức vận dụng các công cụ quản lý vĩ mô (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1258,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Hiện nay trong nền kinh tế thị trường ở nước ta, nhà nước có chức năng kinh tế gì?",
    "dapAn": [
      "Đảm bảo ổn định kinh tế - xã hội; tạo lập khuôn khổ pháp luật cho hoạt động kinh tế.",
      "Định hướng phát triển kinh tế và điều tiết các hoạt động kinh tế làm cho kinh tế tăng trưởng ổn định, hiệu quả.",
      "Hạn chế, khắc phục mặt tiêu cực của cơ chế thị trường.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.c), Nhà nước thực hiện đồng bộ các chức năng: bảo đảm ổn định kinh tế – xã hội, tạo lập khuôn khổ pháp luật (A); định hướng phát triển và điều tiết vĩ mô (B); hạn chế, khắc phục mặt tiêu cực, khuyết tật của cơ chế thị trường (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1259,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Hiện nay ở Việt Nam, nhà nước sử dụng các công cụ gì để điều tiết vĩ mô kinh tế thị trường?",
    "dapAn": [
      "Hệ thống pháp luật",
      "Kế hoạch hoá",
      "Lực lượng kinh tế của nhà nước, chính sách tài chính, tiền tệ, các công cụ điều tiết kinh tế đối ngoại.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.c), Nhà nước quản lý thông qua hệ thống pháp luật (A), chiến lược, kế hoạch, quy hoạch (B) cùng lực lượng kinh tế nhà nước, chính sách tài chính – tiền tệ và các công cụ kinh tế đối ngoại (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1260,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Xác định các câu trả lời đúng về sự điều tiết vĩ mô của nhà nước là nhằm:",
    "dapAn": [
      "Hạn chế tác động tiêu cực của cơ chế thị trường",
      "Phát huy tác động tích cực của cơ chế thị trường",
      "Đảm bảo cho nền kinh tế hoạt động có hiệu quả",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.c và II.1.b), điều tiết vĩ mô nhằm hạn chế tác động tiêu cực, khuyết tật của thị trường (A), phát huy mặt tích cực (B) và bảo đảm nền kinh tế tăng trưởng ổn định, hiệu quả (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1261,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tính tất yếu khách quan của kế hoạch hoá nền kinh tế được bắt nguồn từ:",
    "dapAn": [
      "Sự phát triển của kinh tế thị trường",
      "Tính chất xã hội hoá nền sản xuất",
      "Sự phát triển của QHSX",
      "Trình độ phân công lao động phát triển"
    ],
    "dapAnDung": 1,
    "giaiThich": "(Ngoài giáo trình 2021) Nền sản xuất càng xã hội hóa cao, sự phân công và liên kết giữa các ngành, các khâu càng chặt chẽ thì càng đòi hỏi phải có sự điều phối, kế hoạch hóa vĩ mô để bảo đảm các cân đối lớn của nền kinh tế.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1262,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tính cân đối của nền kinh tế là:",
    "dapAn": [
      "Sự cân đối giữa tích luỹ với tiêu dùng",
      "Sự cân đối giữa sản xuất với tiêu dùng",
      "Sự cân đối giữa sản xuất TLSX với sản xuất tư liệu tiêu dùng",
      "Là sự tương quan theo những tỷ lệ nhất định giữa nhu cầu xã hội và khả năng đáp ứng nhu cầu đó."
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Đây là định nghĩa chung và đầy đủ nhất về tính cân đối kinh tế; các phương án A, B, C chỉ là những biểu hiện cân đối bộ phận cụ thể.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1263,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung đổi mới kế hoạch hoá ở nước ta hiện nay là gì?",
    "dapAn": [
      "Kế hoạch hoá vĩ mô và vi mô",
      "Kế hoạch hoá định hướng dự báo thay cho kế hoạch hoá pháp lệnh",
      "Kết hợp kế hoạch với thị trường",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Đổi mới kế hoạch hóa ở Việt Nam gồm: kết hợp kế hoạch hóa vĩ mô với vi mô (A), chuyển từ kế hoạch hóa pháp lệnh (bao cấp) sang kế hoạch hóa định hướng, dự báo (B) và kết hợp kế hoạch với thị trường (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1264,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Mục đích kế hoạch hoá hiện nay ở nước ta là gì?",
    "dapAn": [
      "Xây dựng cơ chế thị trường định hướng XHCN.",
      "Tạo thế và lực để chủ động hội nhập kinh tế thế giới có hiệu quả",
      "Phát triển kinh tế ổn định và hiệu quả cao.",
      "Cả a, b, c."
    ],
    "dapAnDung": 3,
    "giaiThich": "Kế hoạch hóa hiện nay nhằm góp phần xây dựng cơ chế thị trường định hướng XHCN (A), tạo thế và lực để chủ động hội nhập kinh tế quốc tế hiệu quả (B) và bảo đảm phát triển kinh tế ổn định, hiệu quả cao (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1265,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Mô hình kinh tế khái quát trong TKQĐ ở nước ta là:",
    "dapAn": [
      "Kinh tế thị trường có sự quản lý của nhà nước",
      "Kinh tế nhiều thành phần theo định hướng XHCN",
      "Kinh tế thị trường định hướng XHCN",
      "Kinh tế nhiều thành phần có sự quản lý của nhà nước"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1) và Văn kiện Đại hội IX đến XIII của Đảng, mô hình kinh tế tổng quát trong thời kỳ quá độ lên CNXH ở nước ta là nền **kinh tế thị trường định hướng xã hội chủ nghĩa**.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1266,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "\"Khuyến khích làm giàu hợp pháp, đi đôi với xoá đói giảm nghèo\" là:",
    "dapAn": [
      "Một trong những giải pháp thực hiện mục tiêu công bằng xã hội trong phân phối thu nhập.",
      "Một trong những mục tiêu phân phối thu nhập trong TKQĐ",
      "Một trong những nội dung của chính sách xóa đói giảm nghèo.",
      "Một trong những giải pháp để thực hiện công bằng xã hội"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.2.c), thực hiện công bằng trong phân phối thu nhập đòi hỏi Nhà nước vừa thực hiện hiệu quả chính sách xóa đói, giảm nghèo, vừa có chính sách khuyến khích người dân làm giàu hợp pháp.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1267,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tên gọi chỉ mức độ phúc lợi vật chất của một cá nhân hay hộ gia đình được tính bằng số lượng hàng hoá và dịch vụ được tiêu dùng, gọi là:",
    "dapAn": [
      "Đời sống vật chất",
      "Tiền lương thực tế",
      "Mức sống",
      "Mức độ thoả mãn nhu cầu vật chất."
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Trong kinh tế học và kinh tế chính trị, khái niệm **Mức sống** (standard of living) dùng để chỉ mức độ phúc lợi vật chất của cá nhân hay hộ gia đình đo bằng lượng hàng hóa và dịch vụ được tiêu dùng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1268,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong các nguyên tắc phân phối dưới đây, nguyên tắc nào là chủ yếu nhất ở nước ta hiện nay?",
    "dapAn": [
      "Phân phối theo lao động",
      "Phân phối theo giá trị sức lao động",
      "Phân phối theo kết quả sản xuất kinh doanh",
      "Phân phối theo vốn hay tài sản."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.d), trong nhiều hình thức phân phối ở nước ta hiện nay, phân phối theo kết quả lao động và hiệu quả kinh tế (cùng phúc lợi xã hội) là hình thức chủ yếu nhất, phản ánh định hướng XHCN.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1269,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Điền từ ngữ thích hợp vào chỗ chấm: Kinh tế thị trường định hướng xã hội chủ nghĩa là nền kinh tế vận hành theo các ...(1)... của thị trường, đồng thời góp phần hướng tới từng bước xác lập một xã hội mà ở đó dân giàu, nước mạnh, ...(2)...,: văn minh; có sự điều tiết của Nhà nước do Đảng Cộng sản Việt Nam ...(3)...",
    "dapAn": [
      "(1) nguyên tắc; (2) công bằng, dân chủ; (3) lãnh đạo",
      "(1) quy luật; (2) công bằng, dân chủ; (3) quản lí",
      "(1) quy luật; (2) dân chủ, công bằng; (3) lãnh đạo",
      "(1) nguyên tắc; (2) dân chủ, công bằng; (3) lãnh đạo"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1), nguyên văn định nghĩa là: \"vận hành theo các **quy luật** của thị trường... dân giàu, nước mạnh, **dân chủ, công bằng**, văn minh; có sự điều tiết của Nhà nước do Đảng Cộng sản Việt Nam **lãnh đạo**\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1270,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam với sự hoạt động kinh tế của các chủ thể, hướng tới góp phần xác lập một hệ giá trị toàn diện bao gồm…",
    "dapAn": [
      "dân giàu, nước mạnh, dân chủ, công bằng, văn minh",
      "phát triển, bình đẳng, dân chủ, đoàn kết, văn minh",
      "dân giàu, tự chủ, tự do, công bằng, hiệu quả",
      "hiệu quả, chất lượng, năng suất, tiến bộ, văn minh"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1), hệ giá trị toàn diện gồm: \"dân giàu, nước mạnh, dân chủ, công bằng, văn minh\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1271,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khẳng định nào dưới đây là đúng khi nói về đặc trưng của nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam? Nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam…",
    "dapAn": [
      "mang các đặc trưng chung vốn có của kinh tế thị trường nói chung, không bao hàm các đặc trưng riêng của Việt Nam",
      "vừa bao hàm đầy đủ các đặc trưng chung vốn có của kinh tế thị trường nói chung vừa có những đặc trưng riêng của Việt Nam",
      "không bao hàm đầy đủ các đặc trưng chung vốn có của kinh tế thị trường mà có những đặc trưng riêng của Việt Nam",
      "chỉ bao hàm các đặc trưng của nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1), nền KTTT định hướng XHCN vừa phải bao hàm đầy đủ các đặc trưng chung vốn có của KTTT nói chung, vừa có những đặc trưng riêng của Việt Nam.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1273,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Phát triển kinh tế thị trường định hướng xã hội chủ nghĩa là tất yếu ở Việt Nam, không xuất phát từ những lí do cơ bản nào dưới đây?",
    "dapAn": [
      "Sự phù hợp với xu hướng phát triển khách quan của Việt Nam trong bối cảnh thế giới hiện nay",
      "Tính ưu việt của kinh tế thị trường trong thúc đẩy phát triển Việt Nam theo định hướng xã hội chủ nghĩa",
      "Sự phù hợp với nguyện vọng mong muốn dân giàu, nước mạnh, dân chủ, công bằng, văn minh của người dân Việt Nam",
      "Xu hướng tự khắc phục các thất bại và khuyết tật của thị trường, không cần sự can thiệp của Nhà nước"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2), có 3 lý do tất yếu tương ứng với A, B, C. Riêng D sai vì thị trường không thể tự khắc phục mọi khuyết tật mà cần có sự can thiệp, điều tiết kịp thời của Nhà nước pháp quyền XHCN.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1274,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Kinh tế thị trường định hướng xã hội chủ nghĩa hướng tới phát triển lực lượng sản xuất, xây dựng cơ sở vật chất - kĩ thuật của chủ nghĩa xã hội; nâng cao đời sống nhân dân, thực hiện “dân giàu, nước mạnh, dân chủ, công bằng, văn minh” là nội dung thể hiện đặc trưng nào của kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam?",
    "dapAn": [
      "về quan hệ sở hữu",
      "về quan hệ quản lí",
      "về mục tiêu",
      "về quan hệ phân phối"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.a), đây là nội dung đặc trưng **về mục tiêu** của KTTT định hướng XHCN ở Việt Nam.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1275,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khi đề cập đến sở hữu, hàm ý trong đó không bao gồm yếu tố nào dưới đây?",
    "dapAn": [
      "Chủ thể sở hữu",
      "Tính chất sở hữu",
      "Đối tượng sở hữu",
      "Lợi ích từ đối tượng sở hữu"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), \"Khi đề cập tới sở hữu hàm ý trong đó có chủ thể sở hữu, đối tượng sở hữu và lợi ích từ đối tượng sở hữu\" (A, C, D). \"Tính chất sở hữu\" không nằm trong 3 yếu tố cấu thành này.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1276,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam là nền kinh tế…",
    "dapAn": [
      "có nhiều hình thức sở hữu, nhiều thành phần kinh tế",
      "có một hình thức sở hữu, nhiều thành phần kinh tế",
      "có nhiều hình thức sở hữu, một thành phần kinh tế.",
      "có hai hình thức sở hữu, hai thành phần kinh tế."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), \"Kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam là nền kinh tế có nhiều hình thức sở hữu, nhiều thành phần kinh tế...\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1277,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam thành phần kinh tế nào dưới đây giữ vai trò chủ đạo?",
    "dapAn": [
      "Kinh tế tập thể",
      "Kinh tế nhà nước",
      "Kinh tế tư nhân",
      "Kinh tế có vốn đầu tư nước ngoài"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), \"kinh tế nhà nước giữ vai trò chủ đạo\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1278,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam, thành phần kinh tế nào là một động lực quan trọng của nền kinh tế quốc dân?",
    "dapAn": [
      "Kinh tế tư nhân",
      "Kinh tế nhà nước",
      "Kinh tế có vốn đầu tư nước ngoài",
      "Kinh tế tập thể"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), \"kinh tế tư nhân là một động lực quan trọng\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1279,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhà nước quản lí và thực hành cơ chế quản lí là Nhà nước pháp quyền xã hội chủ nghĩa của nhân dân, do nhân dân, vì nhân dân dưới sự lãnh đạo của Đảng Cộng sản, chịu sự làm chủ và giám sát của nhân dân là nội dung thể hiện đặc trưng nào của nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam?",
    "dapAn": [
      "về mục tiêu",
      "về quan hệ sở hữu và thành phần kinh tế",
      "về quan hệ quản lí nền kinh tế",
      "về quan hệ phân phối"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.c), đây là nội dung đặc trưng **về quan hệ quản lý nền kinh tế**.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1280,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong điều kiện nền kinh tế thị trường hiện nay, Nhà nước thông qua cơ chế, chính sách và các công cụ quản lí kinh tế để tác động vào thị trường không nhằm mục đích nào dưới đây?",
    "dapAn": [
      "Bảo đảm tính bền vững của các cân đối kinh tế vĩ mô",
      "Khắc phục những khuyết tật của kinh tế thị trường",
      "Điều tiết nền kinh tế theo cơ chế kế hoạch hoá tập trung",
      "Hỗ trợ thị trường trong nước khi cần thiết"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.c), Nhà nước tác động vào thị trường trên cơ sở tôn trọng các nguyên tắc thị trường để bảo đảm cân đối vĩ mô (A), khắc phục khuyết tật thị trường (B) và hỗ trợ thị trường trong nước khi cần (D), chứ không quay lại cơ chế kế hoạch hóa tập trung.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1281,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đảng Cộng sản Việt Nam lãnh đạo nền kinh tế thị trường định hướng xã hội chủ nghĩa thông qua…",
    "dapAn": [
      "pháp luật, chiến lược, kế hoạch và các chủ trương, quyết sách lớn",
      "cương lĩnh, đường lối phát triển kinh tế-xã hội và các chủ trương, quyết sách lớn",
      "cương lĩnh, pháp luật, chiến lược, kế hoạch và các chủ trương, quyết sách lớn",
      "pháp luật, chiến lược, quy hoạch và cơ chế, chính sách và các công cụ kinh tế"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.c), \"Đảng lãnh đạo nền kinh tế thị trường định hướng xã hội chủ nghĩa thông qua cương lĩnh, đường lối phát triển kinh tế - xã hội và các chủ trương, quyết sách lớn trong từng thời kỳ phát triển của đất nước\" (còn pháp luật, kế hoạch, quy hoạch là công cụ quản lý của Nhà nước).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1282,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam, việc phân phối kết quả làm ra (đầu ra) chủ yếu theo",
    "dapAn": [
      "kết quả lao động, hiệu quả kinh tế, mức độ đóng góp vốn cùng các nguồn lực khác và thông qua hệ thống an sinh xã hội, phúc lợi xã hội",
      "nguồn lực đầu vào, cơ hội phát triển của các chủ thể và thông qua hệ thống an sinh xã hội, phúc lợi xã hội",
      "hiệu quả kinh tế, tiếp cận và sử dụng các cơ hội và điều kiện phát triển của mọi chủ thể kinh tế",
      "mức độ đóng góp vốn, các nguồn lực đầu vào cùng các nguồn lực khác và thông qua hệ thống an sinh xã hội, phúc lợi xã hội"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.d), đây là nguyên văn nội dung phân phối đầu ra. B, C, D nhầm lẫn với phân phối đầu vào (tiếp cận yếu tố sản xuất, cơ hội phát triển).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1283,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung nào dưới đây không phải là tác dụng của việc thực hiện nhiều hình thức phân phối ở nước ta?",
    "dapAn": [
      "Thúc đẩy tăng trưởng kinh tế và tiến bộ xã hội",
      "Góp phần cải thiện và nâng cao đời sống cho nhân dân",
      "Bảo đảm công bằng xã hội trong sử dụng cắc nguồn lực kinh tế",
      "Thực hiện lợi ích nhóm trong sử dụng các nguồn lực kinh tế"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.d), việc thực hiện nhiều hình thức phân phối có tác dụng thúc đẩy tăng trưởng và tiến bộ xã hội (A), nâng cao đời sống nhân dân (B), bảo đảm công bằng xã hội trong sử dụng nguồn lực (C), không phải để thực hiện lợi ích nhóm (D).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1284,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Những hình thức phân phối nào phản ánh định hướng xã hội chủ nghĩa của nền kinh tế thị trường ở Việt Nam?",
    "dapAn": [
      "Phân phối theo lao động và hiệu quả kinh tế, phân phối theo phúc lợi",
      "Phân phối theo mức độ đóng góp vốn và phân phối các yếu tố sản xuất",
      "Phân phối theo lao động, theo mức độ đóng góp vốn và phân phối theo phúc lợi",
      "Phân phối theo quy mô vốn và hiệu quả kinh tế, phân phối theo phúc lợi"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.d), \"Trong các hình thức phân phối đó, phân phối theo lao động và hiệu quả kinh tế, phân phối theo phúc lợi là những hình thức phân phối phản ánh định hướng xã hội chủ nghĩa của nền kinh tế thị trường\". (Đóng góp vốn không phải đặc trưng riêng của định hướng XHCN).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1285,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đặc trưng nào phản ánh thuộc tính quan trọng mang tính định hướng xã hội chủ nghĩa của nền kinh tế thị trường ở Việt Nam?",
    "dapAn": [
      "về mục tiêu",
      "về quan hệ giữa gắn tăng trưởng kinh tế với công bằng xã hội",
      "về quan hệ phân phối",
      "về quan hệ quản lí nền kinh tế"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.đ), \"Đây [gắn tăng trưởng kinh tế với công bằng xã hội] là đặc trưng phản ánh thuộc tính quan trọng mang tính định hướng xã hội chủ nghĩa của nền kinh tế thị trường ở Việt Nam\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1286,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Hệ thống đường lối, chủ trương chiến lược, hệ thống luật pháp, chính sách quy định xác lập cơ chế vận hành, điều chỉnh chức năng, hoạt động, mục tiêu, phương thức hoạt động, các quan hệ lợi ích của các tổ chức, các chủ thể kinh tế nhằm hướng tới xác lập đồng bộ các yếu tố thị trường, các loại thị trường hiện đại theo hưởng góp phần thúc đẩy dân giàu, nước mạnh, dân chủ, công bằng, văn minh là nội dung thể hiện khái niệm nào dưới đây?",
    "dapAn": [
      "Thể chế kinh tế thị trường định hướng xã hội chủ nghĩa",
      "Thể chế sở hữu của nền kinh tế thị trường",
      "Thể chế chính trị của kinh tế thị trường định hướng xã hội chủ nghĩa",
      "Thể chế kinh tế thị trường tư bản chủ nghĩa"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.b), đây là định nghĩa nguyên văn của **Thể chế kinh tế thị trường định hướng xã hội chủ nghĩa**.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1287,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung nào dưới đây không liên quan đến việc hoàn thiện thể chế về sở hữu trong nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam?",
    "dapAn": [
      "Thể chế hoá đầy đủ quyền tài sản của Nhà nước, tổ chức và cá nhân",
      "Hoàn thiện pháp luật về quản lí, khai thác và sử dụng tài nguyên thiên nhiên",
      "Hoàn thiện pháp luật về đầu tư vốn nhà nước, quản lí và sử dụng có hiệu quả tài sản công",
      "Hoàn thiện thể chế để phát triển đồng bộ, vận hành thông suốt các loại thị trường"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2), A, B, C đều thuộc mục (a) hoàn thiện thể chế về sở hữu; còn D thuộc mục (b) hoàn thiện thể chế phát triển đồng bộ các yếu tố thị trường và các loại thị trường.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1288,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Việc hoàn thiện thể chế kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam KHÔNG bao gồm nội dung nào dưới đây?",
    "dapAn": [
      "Hoàn thiện thể chế về sở hữu, phát triển các thà nh phần kinh tế, các loại hình doanh nghiệp",
      "Hoàn thiện thể chế để hạn chế sự đồng bộ các yếu tố thị trường và các loại thị trường",
      "Hoàn thiện thể chế gắn tăng trưởng kinh tế với đảm bảo phát triển bền vững, tiến bộ và công bằng xã hội và thúc đẩy hội nhập quốc tế",
      "Hoàn thiện thể chế, đẩy mạnh, nâng cao năng lực lãnh đạo của Đảng và hệ thống chính trị"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2), mục tiêu là **phát triển đồng bộ** (chứ không phải \"hạn chế sự đồng bộ\") các yếu tố thị trường và các loại thị trường. A, C, D là 3 nội dung đúng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1289,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Việc hoàn thiện thể chế thu hút vốn đầu tư trực tiếp nước ngoài ở nước ta không được thực hiện theo hướng",
    "dapAn": [
      "chủ động lựa chọn các dự án đầu tư nước ngoài có chuyển giao công nghệ tiên tiến và quản trị hiện đại.",
      "chủ động lựa chọn các dự án đầu tư nước ngoài có cơ sở nghiên cứu và phát triển công nghệ tại Việt Nam.",
      "chủ động lựa chọn các dự án đầu tư nước ngoài tập trung vào các ngành công nghiệp nặng, khai thác tài nguyên thiên nhiên.",
      "chủ động lựa chọn các dự án đầu tư nước ngoài có cam kết liên kết, hỗ trợ doanh nghiệp trong nước tham gia chuỗi giá trị toàn cầu."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.a), Việt Nam chủ động lựa chọn các dự án FDI có chuyển giao công nghệ tiên tiến và quản trị hiện đại (A), có cơ sở R&D tại Việt Nam (B) và cam kết liên kết, hỗ trợ doanh nghiệp trong nước tham gia chuỗi giá trị toàn cầu (D), không ưu tiên khai thác tài nguyên thô hay công nghiệp nặng gây ô nhiễm.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1290,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khẳng định nào dưới đây là đúng khi nói về vai trò của lợi ích kinh tế đối với các chủ thể kinh tế - xã hội?",
    "dapAn": [
      "Lợi ích kinh tế là động lực gián tiếp của các chủ thể và hoạt động kinh tế - xã hội; là cơ sở thúc đẩy sự phát triển các lợi ích khác",
      "Lợi ích kinh tế mang tính chủ quan và phụ thuộc vào sự phát triển của các lợi ích khác",
      "Lợi ích kinh tế là động lực gián tiếp của các chủ thể và hoạt động kinh tế - xã hội; là động lực mạnh mẽ để phát triển kinh tế - xã hội",
      "Lợi ích kinh tế là động lực trực tiếp của các chủ thể và hoạt động kinh tế - xã hội; là cơ sở thúc đẩy sự phát triển các lợi ích khác"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.a), lợi ích kinh tế vừa là động lực **trực tiếp** (không phải gián tiếp như A, C) và mang tính **khách quan** (không phải chủ quan như B), đồng thời là cơ sở thúc đẩy các lợi ích khác.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1291,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Điền từ ngữ thích hợp vào chỗ chấm: Việc theo đuổi những lợi ích kinh tế không chính đáng, không hợp lí, không hợp pháp sẽ…",
    "dapAn": [
      "đóng góp vào sự phát triển của nền kinh tế - xã hội.",
      "gây trở ngại cho sự phát triển kinh tế - xã hội.",
      "đem lại lợi ích kinh tế hợp pháp cho các chủ thể.",
      "tạo ra động lực cho sự phát triển của các doanh nghiệp"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.a), \"Ngược lại, việc theo đuổi những lợi ích kinh tế không chính đáng, không hợp lý, không hợp pháp sẽ trở thành trở ngại cho sự phát triển kinh tế - xã hội\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1292,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khi nào thì quan hệ lợi ích kinh tế giữa doanh nghiệp và xã hội thống nhất với nhau?",
    "dapAn": [
      "Doanh nghiệp làm hàng giả, buôn lậu, trốn thuế",
      "Doanh nghiệp cải tiến kĩ thuật, nâng cao chất lượng sản phẩm",
      "Có các chính sách cản trở sự phát triển của doanh nghiệp",
      "Doanh nghiệp xả thải gây ô nhiễm môi trường"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), khi doanh nghiệp cải tiến kỹ thuật, nâng cao chất lượng sản phẩm để thu lợi nhuận hợp pháp thì lợi ích doanh nghiệp và xã hội thống nhất với nhau (còn A và D gây tổn hại lợi ích xã hội).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1293,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Các nhân tố ảnh hưởng đến quan hệ lợi ích kinh tế là",
    "dapAn": [
      "trình độ phát triển của lực lượng sản xuất; địa vị của chủ thể trong quan hệ sản xuất xã hội; chính sách phân phối thu nhập của nhà nước; hội nhập kinh tế quốc tế.",
      "trình độ phát triển của quan hệ sản xuất; địa vị của chủ thể trong quan hệ quản lí; chính sách phân phối thu nhập của nhà nước; hội nhập kinh tế quốc tế.",
      "địa vị của chủ thể trong quan hệ quản lí; trình độ phát triển của nền kinh tế thị trường; kế hoạch sản xuất kinh doanh của doanh nghiệp; hội nhập kinh tế quốc tế.",
      "trình độ phát triển của quan hệ sản xuất; nguồn nhân lực; chính sách giải quyết việc làm của nhà nước; chính sách đối ngoại."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), đây là nguyên văn 4 nhân tố ảnh hưởng đến quan hệ lợi ích kinh tế.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1294,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Yếu tố ảnh hưởng đến lợi ích kinh tế của các chủ thể sản xuất kinh doanh trên thị trường nội địa khi cạnh tranh với hàng hoá nước ngoài là…",
    "dapAn": [
      "hội nhập kinh tế quốc tế.",
      "trình độ phát triển của lực lượng sản xuất.",
      "địa vị của chủ thể trong hệ thống quan hệ sản xuất xã hội",
      "chính sách phân phối thu nhập của nhà nước."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), trong nhân tố thứ tư (hội nhập kinh tế quốc tế), lợi ích của doanh nghiệp, hộ gia đình sản xuất hàng hóa tiêu thụ trên thị trường nội địa chịu tác động từ sự cạnh tranh của hàng hóa nước ngoài.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1295,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Công đoàn là tổ chức quan trọng nhất bảo vệ quyền lợi của…",
    "dapAn": [
      "doanh nghiệp",
      "người sử dụng lao động",
      "người lao động",
      "công ty"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), \"Công đoàn là tổ chức quan trọng nhất bảo vệ quyền lợi của người lao động\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1296,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khẳng định nào dưới đây là đúng khi nói về phương thức thực hiện lợi ích kinh tế trong các quan hệ lợi ích chủ yếu của nền kinh tế thị trường định hướng xã hội chủ nghĩa?",
    "dapAn": [
      "Thực hiện lợi ích kinh tế theo nguyên tắc thị trường; theo chính sách của nhà nước và vai trò của các tổ chức xã hội",
      "Thực hiện lợi ích kinh tế theo các nguyên tắc của thị trường, chính sách của doanh nghiệp và vai trò của doanh nghiệp",
      "Thực hiện lợi ích kinh tế theo chính sách của nhà nước và vai trò của các tổ chức xã hội, không theo nguyên tắc thị trường",
      "Thực hiện lợi ích kinh tế theo nguyên tắc thị trường; không theo chính sách của nhà nước và vai trò của các tổ chức xã hội"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.b), có hai phương thức cơ bản để thực hiện lợi ích kinh tế: (1) theo nguyên tắc thị trường; (2) theo chính sách của nhà nước và vai trò của các tổ chức xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1314,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Thời đại mới - thời kỳ quá độ lên CNXH trên phạm vi toàn thế giới, bắt đầu từ:",
    "dapAn": [
      "Từ CM tháng II năm 1917",
      "Từ sau CM tháng 10 năm 1917 thành công",
      "Từ khi bắt đầu thực hiện chính sách kinh tế mới (NEP) 1921",
      "Từ sau khi Liên Xô kết thúc thời kỳ quá độ"
    ],
    "dapAnDung": 1,
    "giaiThich": "(Ngoài giáo trình 2021) Cách mạng xã hội chủ nghĩa tháng Mười Nga năm 1917 thắng lợi đã mở ra thời đại mới – thời đại quá độ từ chủ nghĩa tư bản lên chủ nghĩa xã hội trên phạm vi toàn thế giới.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1315,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "\"Vậy thì danh từ quá độ có nghĩa là gì? Áp dụng vào kinh tế phải chăng nó có nghĩa là: trong chế độ hiện nay có cả những nhân tố, những bộ phận, những mảng của CNTB lẫn CNXH đó sao\". Câu nói này của ai?",
    "dapAn": [
      "C.Mác",
      "Ph.Ăngghen",
      "V.I.Lênin",
      "J.Stalin"
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Đây là câu nói nổi tiếng của V.I. Lênin (trong tác phẩm *Bàn về bệnh ấu trĩ \"tả khuynh\" và tính tiểu tư sản*, năm 1918, hoặc *Bàn về thuế lương thực*) giải thích bản chất đan xen của nền kinh tế nhiều thành phần trong thời kỳ quá độ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1316,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Thời kỳ quá độ ở Liên Xô bắt đầu và kết thúc năm nào?",
    "dapAn": [
      "Từ 1917 - 1929",
      "Từ 1917 - 1932",
      "Từ 1917 - 1936",
      "Từ 1917 - 1938"
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Thời kỳ quá độ lên CNXH ở Liên Xô bắt đầu từ thắng lợi của Cách mạng tháng Mười năm 1917 và được đánh dấu kết thúc vào năm 1936 khi Hiến pháp Xô viết 1936 được thông qua, tuyên bố xây dựng thành công cơ bản chủ nghĩa xã hội ở Liên Xô.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1317,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tư tưởng quá độ bỏ qua chế độ TBCN lên CNXH lần đầu tiên thể hiện trong văn kiện nào của Đảng CSVN.",
    "dapAn": [
      "Năm 1930 trong cương lĩnh do đồng chí Trần Phú soạn thảo",
      "Năm 1951 trong văn kiện Đại hội II",
      "Năm 1960 trong văn kiện Đại hội III",
      "Năm 1976 trong văn kiện Đại hội IV"
    ],
    "dapAnDung": 0,
    "giaiThich": "(Ngoài giáo trình 2021) Trong *Luận cương chính trị* tháng 10/1930 do đồng chí Trần Phú soạn thảo (và Cương lĩnh chính trị đầu tiên năm 1930), Đảng ta đã xác định con đường cách mạng Việt Nam làm cách mạng tư sản dân quyền rồi tiến thẳng lên chủ nghĩa xã hội, bỏ qua thời kỳ phát triển tư bản chủ nghĩa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1318,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Thời kỳ quá độ lên CNXH ở nước ta bắt đầu từ khi nào?",
    "dapAn": [
      "Sau CM tháng 8 - 1945",
      "Sau khi miền Bắc được giải phóng (1954)",
      "Sau đại thắng mùa xuân 1975"
    ],
    "dapAnDung": 2,
    "giaiThich": "(Ngoài giáo trình 2021) Xét trên phạm vi cả nước, thời kỳ quá độ lên CNXH ở Việt Nam bắt đầu từ sau Đại thắng mùa xuân năm 1975 (khi đất nước thống nhất hoàn toàn; trước đó miền Bắc bắt đầu từ năm 1954). *(Lưu ý: Câu gốc chỉ có 3 phương án A, B, C, khuyết phương án D).*",
    "ghiChu": "",
    "nghiLoi": "Không có đúng 4 đáp án A-D (có 3: ['A', 'B', 'C']); File Đáp án ghi chú đề gốc lỗi: (Lưu ý: Câu gốc chỉ có 3 phương án A, B, C, khuyết phương án D)",
    "canhBao": [
      "IT_PHUONG_AN:3",
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1319,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong TKQĐ lên CNXH ở nước ta có những nhiệm vụ kinh tế cơ bản nào?",
    "dapAn": [
      "Phát triển LLSX, thực hiện CNH, HĐH đất nước",
      "Xây dựng QHSX mới theo định hướng XHCN",
      "Mở rộng và nâng cao hiệu quả kinh tế đối ngoại.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Nhiệm vụ kinh tế cơ bản trong TKQĐ ở Việt Nam gồm: phát triển LLSX gắn với CNH, HĐH (A), xây dựng QHSX mới định hướng XHCN (B) và mở rộng, nâng cao hiệu quả kinh tế đối ngoại (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1320,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "QHSX mới theo định hướng XHCN đang được xây dựng ở nước ta là thế nào?",
    "dapAn": [
      "Phải tuân theo quy luật: QHSX phù hợp với tính chất và trình độ phát triển của LLSX",
      "Đa dạng hoá về sở hữu, nhiều thành phần kinh tế",
      "Dựa trên nhiều phương thức tổ chức sản xuất kinh doanh, nhiều hình thức phân phối",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3), QHSX mới phải tuân theo quy luật phù hợp với trình độ LLSX (A), thực hiện đa dạng hóa sở hữu và nhiều thành phần kinh tế (B), nhiều hình thức tổ chức sản xuất kinh doanh và nhiều hình thức phân phối (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1321,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong TKQĐ ở nước ta sở hữu tư nhân:",
    "dapAn": [
      "Bị xoá bỏ",
      "Bị hạn chế",
      "Là hình thức sở hữu thống trị",
      "Tồn tại đan xen với các hình thức sở hữu khác."
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b), trong nền KTTT định hướng XHCN có nhiều hình thức sở hữu đan xen; sở hữu tư nhân không bị xóa bỏ (A sai), không thống trị (C sai), mà được khuyến khích phát triển bình đẳng, hợp tác, cạnh tranh cùng các hình thức sở hữu khác.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1322,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Sở hữu tư nhân ở nước ta gồm có:",
    "dapAn": [
      "Sở hữu cá thể",
      "Sở hữu tiểu chủ",
      "Sở hữu tư bản tư nhân",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Sở hữu tư nhân về TLSX ở nước ta biểu hiện qua ba hình thức: sở hữu cá thể (A), sở hữu tiểu chủ (B) và sở hữu tư bản tư nhân (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1323,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn ý đúng trong các ý dưới đây:",
    "dapAn": [
      "Sở hữu là mục đích của cách mạng XHCN",
      "Là hình thức, là phương tiện để phát triển LLSX, nâng cao đời sống nhân dân",
      "Công hữu càng nhiều thì tính chất XHCN càng cao",
      "Sở hữu nhà nước là sở hữu toàn dân"
    ],
    "dapAnDung": 1,
    "giaiThich": "Sở hữu không phải là mục đích tự thân của cách mạng XHCN (A sai), cũng không phải cứ công hữu càng nhiều càng tốt bất chấp trình độ LLSX (C sai), và sở hữu nhà nước không đồng nhất hoàn toàn với sở hữu toàn dân theo nghĩa hẹp (D không chính xác bằng B). Quan hệ sở hữu là hình thức, phương tiện để giải phóng và phát triển LLSX, nâng cao đời sống nhân dân.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1324,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Thành phần kinh tế tư bản nhà nước gồm:",
    "dapAn": [
      "Hình thức liên doanh giữa nhà nước với tư bản tư nhân trong nước",
      "Hình thức liên doanh giữa nhà nước với tư bản tư nhân nước ngoài.",
      "Xí nghiệp 100% vốn nước ngoài",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Theo lý luận kinh tế chính trị về TKQĐ (V.I. Lênin và văn kiện Đảng thời kỳ đầu Đổi mới), kinh tế tư bản nhà nước bao gồm các hình thức liên doanh giữa nhà nước với tư bản tư nhân trong nước (A), với tư bản nước ngoài (B), cũng như các hình thức tô nhượng, xí nghiệp 100% vốn nước ngoài chịu sự kiểm soát của nhà nước (C) *(trước khi FDI được tách thành thành phần kinh tế riêng).*",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1325,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Thành phần kinh tế có vốn đầu tư nước ngoài bao gồm:",
    "dapAn": [
      "Kinh tế nhà nước với tư nhân nước ngoài",
      "Giữa tư nhân trong nước với nước ngoài",
      "Kinh tế nhà nước với các nước XHCN",
      "Các DN có 100% vốn nước ngoài."
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Trong phân loại các thành phần kinh tế truyền thống ở Việt Nam, các doanh nghiệp liên doanh giữa nhà nước với tư bản nước ngoài (A) xếp vào kinh tế tư bản nhà nước, còn thành phần kinh tế có vốn đầu tư nước ngoài (FDI) tiêu biểu là các doanh nghiệp 100% vốn nước ngoài (và các doanh nghiệp có vốn góp trực tiếp của nước ngoài).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1326,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nền kinh tế nhiều thành phần vận động theo định hướng XHCN. Các công cụ để điều tiết sự vận động đó là:",
    "dapAn": [
      "Nhà nước điều tiết vĩ mô.",
      "Các chính sách tài chính tiền tệ.",
      "Vai trò chủ đạo của kinh tế nhà nước.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.b và I.3.c), định hướng XHCN được bảo đảm thông qua sự điều tiết vĩ mô của Nhà nước (A), các chính sách tài chính – tiền tệ (B) và vai trò chủ đạo của kinh tế nhà nước (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1327,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong kinh tế nông nghiệp, nông thôn hiện nay có sự tham gia của nhiều thành phần kinh tế, trong đó chủ yếu là:",
    "dapAn": [
      "Kinh tế nhà nước",
      "Kinh tế tập thể",
      "Kinh tế cá thể, tiểu chủ",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong nông nghiệp, nông thôn nước ta hiện nay có sự tham gia đồng thời của kinh tế nhà nước (nông, lâm trường, dịch vụ đầu vào – A), kinh tế tập thể (HTX nông nghiệp – B) và đông đảo kinh tế hộ gia đình/cá thể, tiểu chủ (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1328,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong nền kinh tế thị trường định hướng XHCN ở Việt Nam, nội dung quản lý kinh tế nhà nước là:",
    "dapAn": [
      "Quyết định chiến lược phát triển kinh tế - xã hội",
      "Xây dựng kế hoạch để thực hiện mục tiêu chiến lược",
      "Tổ chức thực hiện kế hoạch",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.c), Nhà nước quản lý nền kinh tế bằng việc quyết định chiến lược phát triển kinh tế – xã hội (A), xây dựng quy hoạch, kế hoạch thực hiện mục tiêu chiến lược (B) và tổ chức, điều hành thực hiện kế hoạch đó (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1329,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong TKQĐ lên CNXH ở nước ta, tài chính có vai trò gì dưới đây?",
    "dapAn": [
      "Điều tiết kinh tế",
      "Xác lập và tăng cường các quan hệ kinh tế - xã hội",
      "Tích tụ và tích luỹ vốn, cung ứng vốn cho các nhu cầu xây dựng và bảo vệ đất nước.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Tài chính có vai trò điều tiết kinh tế vĩ mô (A), xác lập và tăng cường các quan hệ kinh tế – xã hội thông qua phân phối (B), tích tụ, tích lũy và cung ứng vốn cho sự nghiệp xây dựng, bảo vệ Tổ quốc (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1330,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chính sách tài chính thường sử dụng công cụ nào là chủ yếu để điều tiết nền kinh tế?",
    "dapAn": [
      "Chính sách thuế",
      "Thuế thu nhập",
      "Chi tiêu của Chính phủ cho đầu tư phát triển kinh tế - xã hội",
      "Cả a và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Chính sách tài khóa (tài chính) sử dụng hai công cụ chủ yếu là chính sách thuế nói chung (A, rộng hơn chỉ thuế thu nhập ở B) và chi tiêu của Chính phủ cho đầu tư phát triển kinh tế – xã hội (C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1331,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chức năng giám đốc của tài chính là:",
    "dapAn": [
      "Giám đốc bằng biện pháp tổ chức, pháp luật các hoạt động kinh tế",
      "Giám đốc bằng đồng tiền các hoạt động kinh tế",
      "Sử dụng các đòn bẩy kinh tế để điều tiết hoạt động kinh tế",
      "Sử dụng các chính sách tài chính để điều tiết kinh tế"
    ],
    "dapAnDung": 1,
    "giaiThich": "(Ngoài giáo trình 2021) Chức năng giám đốc của tài chính là việc kiểm tra, giám sát các hoạt động kinh tế thông qua sự vận động của các nguồn vốn, quỹ tiền tệ (**giám đốc bằng đồng tiền**).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1332,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Bộ phận nào giữ vai trò quyết định trong hệ thống tài chính:",
    "dapAn": [
      "Ngân sách nhà nước",
      "Ngân sách và tài chính doanh nghiệp",
      "Tài chính các doanh nghiệp",
      "Hệ thống tín dụng"
    ],
    "dapAnDung": 0,
    "giaiThich": "(Ngoài giáo trình 2021) Trong hệ thống tài chính quốc gia (gồm ngân sách nhà nước, tài chính doanh nghiệp, bảo hiểm, tín dụng, tài chính hộ gia đình...), **Ngân sách nhà nước** là khâu chủ đạo, giữ vai trò quyết định.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1333,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Động lực quan trọng nhất của sự phát triển kinh tế là:",
    "dapAn": [
      "Lợi ích kinh tế",
      "Lợi ích chính trị xã hội",
      "Lợi ích văn hoá, tinh thần",
      "Cả b và c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục III.1.a), lợi ích kinh tế (lợi ích vật chất) là động lực trực tiếp và quan trọng nhất thúc đẩy các chủ thể và hoạt động kinh tế – xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1334,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong TKQĐ ở nước ta tồn tại nhiều nguyên tắc phân phối. Vì trong TKQĐ còn:",
    "dapAn": [
      "Nhiều hình thức sở hữu TLSX",
      "Nhiều thành phần kinh tế",
      "Nhiều hình thức kinh doanh",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.3.d), sự tồn tại nhiều hình thức sở hữu TLSX (A), nhiều thành phần kinh tế (B) và nhiều hình thức tổ chức kinh doanh (C) tất yếu dẫn đến sự tồn tại nhiều nguyên tắc phân phối khác nhau.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1335,
    "chuong": 5,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Thành phần kinh tế tư bản nhà nước ở Việt Nam hiện nay thể hiện ở:",
    "dapAn": [
      "Các doanh nghiệp liên doanh",
      "Các liên doanh giữa Việt Nam với nước ngoài",
      "Các liên doanh giữa kinh tế nhà nước với kinh tế tư bản tư nhân",
      "Các liên doanh giữa nhà nước với các thành phần kinh tế khác."
    ],
    "dapAnDung": 3,
    "giaiThich": "(Ngoài giáo trình 2021) Theo định nghĩa chuẩn trong giáo trình KTCT, kinh tế tư bản nhà nước ở Việt Nam thể hiện ở các hình thức hợp tác, liên doanh giữa kinh tế nhà nước với tư bản tư nhân trong nước và ngoài nước (tức với các thành phần kinh tế khác, bao quát hơn C).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1342,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Loại tái sản xuất nào làm tăng sản phẩm chủ yếu do tăng năng suất lao động và hiệu quả sử dụng các nguồn lực.",
    "dapAn": [
      "Tái sản xuất giản đơn",
      "Tái sản xuất mở rộng",
      "Tái sản xuất mở rộng theo chiều rộng",
      "Tái sản xuất mở rộng theo chiều sâu"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021 (kiến thức Kinh tế chính trị đại cương). Tái sản xuất mở rộng theo chiều sâu tăng sản lượng chủ yếu nhờ ứng dụng tiến bộ khoa học - công nghệ, tăng năng suất lao động và hiệu quả sử dụng nguồn lực; còn tái sản xuất mở rộng theo chiều rộng (C) tăng sản lượng nhờ mở rộng quy mô vốn, lao động, tài nguyên.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1343,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chọn ý sai về tái sản xuất mở rộng theo chiều rộng và tái sản xuất mở rộng theo chiều sâu.",
    "dapAn": [
      "Đều làm cho sản phẩm tăng lên",
      "Cả hai hình thức tái sản xuất đều dựa trên cơ sở tăng năng suất lao động và hiệu quả sử dụng các yếu tố đầu vào",
      "Tái sản xuất mở rộng theo chiều sâu sử dụng tài nguyên hiệu quả hơn và gây ra ô nhiễm ít hơn tái sản xuất mở rộng theo chiều rộng.",
      "Cả b và c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. Ý B sai vì chỉ tái sản xuất mở rộng theo chiều sâu mới dựa chủ yếu vào tăng năng suất lao động và hiệu quả sử dụng đầu vào; tái sản xuất mở rộng theo chiều rộng dựa chủ yếu vào tăng số lượng các yếu tố đầu vào (vốn, lao động, tài nguyên).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1344,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Để tăng trưởng kinh tế cao, kinh tế học hiện đại nêu ra các nhân tố nào?",
    "dapAn": [
      "Vốn, khoa học công nghệ và con người",
      "Đất đai, tư bản và cơ cấu kinh tế",
      "Cơ cấu kinh tế, thể chế chính trị và vai trò của nhà nước",
      "Cả a và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. Theo kinh tế học hiện đại, tăng trưởng kinh tế phụ thuộc vào cả các nhân tố kinh tế trực tiếp (vốn, khoa học - công nghệ, con người) lẫn các nhân tố thể chế - chính trị (cơ cấu kinh tế, thể chế chính trị và vai trò của nhà nước).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1345,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tăng trưởng kinh tế có vai trò thế nào?",
    "dapAn": [
      "Là điều kiện để khắc phục tình trạng đói nghèo, lạc hậu",
      "Để tạo thêm việc làm, giảm thất nghiệp",
      "Để củng cố an ninh, quốc phòng",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. Tăng trưởng kinh tế tạo tiền đề vật chất để xóa đói giảm nghèo, mở rộng sản xuất tạo việc làm và tăng tiềm lực củng cố an ninh, quốc phòng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1346,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiến bộ xã hội được thể hiện ở những mặt nào?",
    "dapAn": [
      "Tiến bộ về kinh tế",
      "Tiến bộ về chính trị, xã hội",
      "Đời sống văn hoá, tinh thần ngày càng được nâng cao",
      "Cả a, b, c đều đúng"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. Tiến bộ xã hội là khái niệm tổng hợp phản ánh sự phát triển đi lên trên cả phương diện kinh tế, chính trị - xã hội và đời sống văn hóa, tinh thần của nhân dân.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1348,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiêu chí nào là quan trọng nhất để đánh giá hiệu quả kinh tế",
    "dapAn": [
      "GNP",
      "GDP",
      "GNP hoặc GDP trên đầu người",
      "Năng suất lao động"
    ],
    "dapAnDung": 3,
    "giaiThich": "Trong kinh tế học và Giáo trình 2021, năng suất lao động (sản lượng tạo ra trên một đơn vị lao động) là thước đo cốt lõi nhất phản ánh hiệu quả sử dụng nguồn lực và trình độ phát triển kinh tế; các chỉ tiêu GDP, GNP chủ yếu phản ánh quy mô.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1349,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chỉ số phát triển con người (HDI) gồm những tiêu chí:",
    "dapAn": [
      "Tuổi thọ, GDP, trình độ dân trí",
      "Tuổi thọ bình quân, tỷ lệ người biết chữ, GDP/người.",
      "GDP/người, thành tựu giáo dục, tỷ lệ người cao tuổi.",
      "Tuổi thọ trung bình, thành tựu giáo dục, GDP/người."
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo UNDP, 3 trụ cột chính xác của HDI là sức khỏe (tuổi thọ trung bình), tri thức (thành tựu giáo dục) và mức sống (GDP/GNI bình quân đầu người). Phương án A, B, C dùng thuật ngữ chưa chuẩn hoặc sai thành phần (như tỷ lệ người cao tuổi).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1350,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi đồng nội tệ được định giá thấp sẽ:",
    "dapAn": [
      "Hạn chế nhập khẩu, khuyến khích xuất khẩu",
      "Khuyến khích nhập khẩu, hạn chế xuất khẩu",
      "Hạn chế cả xuất và nhập khẩu",
      "Khuyến khích cả xuất và nhập khẩu"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021 (kiến thức tỷ giá hối đoái). Khi đồng nội tệ định giá thấp (mất giá), hàng hóa trong nước trở nên rẻ hơn đối với người nước ngoài nên khuyến khích xuất khẩu, đồng thời hàng ngoại nhập đắt hơn nên hạn chế nhập khẩu.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1352,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu là động lực của công nghiệp hoá, hiện đại hoá?",
    "dapAn": [
      "Con người",
      "Mở rộng quan hệ kinh tế quốc tế",
      "Khoa học - công nghệ",
      "Hiệu quả kinh tế - xã hội"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo quan điểm chỉ đạo về CNH, HĐH của Đảng (từ Đại hội VIII và trong ngân hàng câu hỏi KTCT), khoa học và công nghệ là động lực của công nghiệp hóa, hiện đại hóa; kết hợp công nghệ truyền thống với công nghệ hiện đại.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1353,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đâu là tiêu chuẩn cơ bản để xác định phương án phát triển, lựa chọn dự án đầu tư và công nghệ trong quá trình công nghiệp hoá, hiện đại hoá?",
    "dapAn": [
      "Tăng NSLĐ",
      "Hiệu quả kinh tế - xã hội",
      "Kết hợp kinh tế với an ninh, quốc phòng",
      "Nâng cao đời sống nhân dân."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo quan điểm của Đảng về CNH, HĐH (ngoài phần liệt kê trực tiếp trong GT 2021), lấy hiệu quả kinh tế - xã hội làm tiêu chuẩn cơ bản để xác định phương án phát triển, lựa chọn dự án đầu tư và công nghệ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1354,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nông nghiệp theo nghĩa rộng là gì?",
    "dapAn": [
      "Là các hoạt động kinh tế ngoài trời",
      "Là ngành sản xuất mà đối tượng lao động là tự nhiên",
      "Là sự kết hợp giữa chăn nuôi với trồng trọt",
      "Là ngành nông nghiệp, lâm nghiệp và ngư nghiệp"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo cách phân loại ngành kinh tế quốc dân (và trong Giáo trình 2021 mục I.2.b luôn gắn \"nông, lâm, ngư nghiệp\"), nông nghiệp theo nghĩa rộng bao gồm cả nông nghiệp (trồng trọt, chăn nuôi), lâm nghiệp và ngư nghiệp.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1355,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Để đẩy mạnh ứng dụng tiến bộ KHCN trong nông nghiệp, nông thôn cần thực hiện những nội dụng nào dưới đây:",
    "dapAn": [
      "Cơ giới hoá",
      "Điện khí hoá",
      "Thuỷ lợi hoá",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), để CNH, HĐH nông nghiệp, nông thôn cần thực hiện đồng bộ cơ giới hóa, điện khí hóa, thủy lợi hóa, số hóa và ứng dụng công nghệ sinh học.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1356,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Công nghệ sinh học có tác dụng gì đối với nông nghiệp?",
    "dapAn": [
      "Tăng NSLĐ, tiết kiệm tài nguyên, bảo vệ môi trường",
      "Nâng cao chất lượng sản phẩm",
      "Tạo ra sản phẩm mới cho nông nghiệp",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b) và kiến thức khoa học - công nghệ, ứng dụng công nghệ sinh học giúp tạo giống/sản phẩm mới, nâng cao chất lượng, tăng năng suất lao động, tiết kiệm tài nguyên và bảo vệ môi trường.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1357,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong quan hệ kinh tế đối ngoại phải dựa trên nguyên tắc bình đẳng. Hiểu thế nào là đúng về nguyên tắc bình đẳng?",
    "dapAn": [
      "Là quan hệ giữa các quốc gia độc lập có chủ quyền",
      "Có quyền như nhau trong tự do kinh doanh, tự chủ kinh tế.",
      "Không phân biệt nước giàu, nước nghèo.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài phạm vi phân tích chi tiết của Chương 6 Giáo trình 2021. Nguyên tắc bình đẳng trong quan hệ kinh tế quốc tế đòi hỏi các quốc gia độc lập có chủ quyền có quyền ngang nhau trong tự do kinh doanh, tự chủ kinh tế, không phân biệt nước giàu hay nước nghèo.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1358,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Phân công lao động xã hội và phân công lao động quốc tế là:",
    "dapAn": [
      "Hai khái niệm giống nhau về bản chất, khác nhau về phạm vi",
      "Hai khái niệm giống nhau hoàn toàn",
      "Hai khái niệm khác nhau về nội dung",
      "Cả a, b, c đều sai"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. Cả hai đều là sự chuyên môn hóa lao động và sản xuất, nhưng phân công lao động xã hội diễn ra trong phạm vi một quốc gia, còn phân công lao động quốc tế mở rộng ra phạm vi toàn cầu.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1359,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nền kinh tế tri thức được xem là…",
    "dapAn": [
      "một phương thức sản xuất mới",
      "một hình thái kinh tế xã hội mới",
      "một giai đoạn mới của chủ nghĩa tư bản hiện đại",
      "một nấc thang phát triển của lực lượng sản xuất"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), \"kinh tế tri thức là trình độ phát triển cao của lực lượng sản xuất xã hội\". Nó không phải một phương thức sản xuất hay hình thái kinh tế - xã hội mới.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1360,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quá trình công nghiệp hoá, hiện đại hoá làm cho cơ cấu lao động chuyển dịch. ý nào dưới đây không đúng?",
    "dapAn": [
      "Lao động nông nghiệp giảm tuyệt đối và tương đối, lao động công nghiệp tăng tuyệt đối và tương đối.",
      "Lao động nông nghiệp chỉ giảm tuyệt đối, lao động công nghiệp chỉ tăng tương đối.",
      "Lao động ngành dịch vụ tăng nhanh hơn các ngành sản xuất vật chất.",
      "Tỷ trọng lao động trí tuệ trong nền kinh tế tăng lên."
    ],
    "dapAnDung": 1,
    "giaiThich": "Trong quá trình CNH, HĐH, lao động nông nghiệp giảm cả về số lượng tuyệt đối lẫn tỷ trọng tương đối, còn lao động công nghiệp - dịch vụ tăng cả tuyệt đối và tương đối (như nêu ở phương án A). Vì vậy B là ý sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1361,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ cấu kinh tế nhiều thành phần có vai trò gì?",
    "dapAn": [
      "Cho phép khai thác, sử dụng có hiệu quả các yếu tố sản xuất các nguồn lực và tiềm năng của nền kinh tế",
      "Thúc đẩy kinh tế hàng hoá phát triển, khoa học, công nghệ phát triển nhanh.",
      "Làm cho NSLĐ tăng, kinh tế tăng trưởng nhanh và hiệu quả.",
      "Cả a, b và c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Nền kinh tế nhiều thành phần cho phép khai thác hiệu quả mọi nguồn lực, thúc đẩy kinh tế hàng hóa và khoa học - công nghệ phát triển, qua đó nâng cao năng suất lao động và tốc độ tăng trưởng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1362,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong các luận điểm dưới đây, luận điểm nào không đúng?",
    "dapAn": [
      "CNH là tất yếu đối với mọi nước lạc hậu",
      "CNH là tất yếu đối với các nước nghèo, kém phát triển",
      "CNH là tất yếu đối với mọi nước đi lên CNXH.",
      "CNH là tất yếu đối với các nước chưa có nền sản xuất lớn, hiện đại."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), CNH là quy luật phổ biến mà mọi quốc gia đều phải trải qua (cả nước đi trước và nước đi sau, đặc biệt là nước lạc hậu, kém phát triển đi lên CNXH). Luận điểm A thu hẹp CNH chỉ dành cho \"mọi nước lạc hậu\" (hoặc theo ngân hàng câu hỏi KTCT, các phương án B, C, D đúng về tính tất yếu ở nước nghèo, nước đi lên CNXH, nước chưa có nền sản xuất lớn; A mang tính khẳng định sai lệch phạm vi quy luật phổ biến).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1364,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Các công cụ để nhà nước điều tiết hoạt động kinh tế đối ngoại là:",
    "dapAn": [
      "Thuế xuất nhập khẩu",
      "Đảm bảo tín dụng xuất khẩu, trợ cấp xuất khẩu",
      "Tỷ giá hối đoái, hạn ngạch",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài phạm vi liệt kê chi tiết của Chương 6 Giáo trình 2021. Nhà nước sử dụng tổng hợp các công cụ như thuế xuất nhập khẩu, tín dụng/trợ cấp xuất khẩu, tỷ giá hối đoái và hạn ngạch để điều tiết hoạt động kinh tế đối ngoại.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1365,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong hệ thống cơ cấu kinh tế, cơ cấu kinh tế giữ vị trí quan trọng nhất là?",
    "dapAn": [
      "Cơ cấu vùng kinh tế",
      "Cơ cấu ngành kinh tế",
      "Cơ cấu thành phần kinh tế",
      "Cơ cấu nguồn lực kinh tế"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), trong hệ thống cơ cấu kinh tế, cơ cấu ngành kinh tế (công nghiệp - nông nghiệp - dịch vụ) giữ vị trí quan trọng nhất vì phản ánh trình độ phát triển của nền kinh tế và kết quả CNH, HĐH.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1366,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cơ cấu kinh tế bao gồm…?",
    "dapAn": [
      "Cơ cấu ngành, cơ cấu vùng và cơ cấu thành phần kinh tế",
      "Cơ cấu ngành, cơ cấu vùng và cơ cấu nguồn lực kinh tế",
      "Cơ cấu ngành, cơ cấu vùng và cơ cấu nguồn lực",
      "Cơ cấu nguồn lực, cơ cấu vùng và cơ cấu ngành kinh tế"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), cơ cấu kinh tế là tổng thể cơ cấu các ngành, cơ cấu các vùng và cơ cấu các thành phần kinh tế. Các phương án khác chứa \"cơ cấu nguồn lực\" là sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1367,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Trong nền kinh tế tri thức, tri thức đóng vai trò là…",
    "dapAn": [
      "Quan hệ sản xuất",
      "Lực lượng sản xuất trực tiếp",
      "Lực lượng sản xuất gián tiếp",
      "Vật chất"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), trong nền kinh tế tri thức, tri thức trở thành lực lượng sản xuất trực tiếp, là vốn quý nhất và nguồn lực quan trọng hàng đầu.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1368,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Tiền đề của cuộc Cách mạng công nghiệp lần thứ nhất được phát triển trước hết trong lĩnh vực nào?",
    "dapAn": [
      "Cơ khí",
      "Điện",
      "Hóa chất",
      "Dệt vải"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), tiền đề của Cách mạng công nghiệp lần thứ nhất xuất phát từ sự trưởng thành về lực lượng sản xuất, trước hết trong lĩnh vực dệt vải ở nước Anh rồi lan tỏa sang các ngành khác.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1369,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cách mạng công nghiệp lần thứ nhất diễn ra vào khoảng thời gian nào?",
    "dapAn": [
      "Từ giữa thế kỉ XVI đến giữa thế kỉ XVII",
      "Từ giữa thế kỉ XVII đến giữa thế kỉ XVIII",
      "Từ giữa thế kỉ XVIII đến giữa thế kỉ XIX",
      "Từ giữa thế kỉ XIX đến giữa thế kỉ XX"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), Cách mạng công nghiệp lần thứ nhất khởi phát từ nước Anh, bắt đầu từ giữa thế kỷ XVIII đến giữa thế kỷ XIX.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1370,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cách mạng công nghiệp lần thứ hai diễn ra vào khoảng thời gian nào?",
    "dapAn": [
      "Từ giữa thế kỉ XVI đến giữa thế kỉ XVII",
      "Từ nửa cuối thế kỉ XVII đến giữa thế kỉ XVIII",
      "Từ nửa cuối thế kỉ XIX đến đầu thế kỉ XX",
      "Từ giữa thế kỉ XX đến đầu thế kỉ XXI"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), Cách mạng công nghiệp lần thứ hai diễn ra từ nửa cuối thế kỷ XIX đến đầu thế kỷ XX.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1372,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Công nghệ kỹ thuật số và internet đã tạo điều kiện để chuyển biến các nền kinh tế công nghiệp sang….",
    "dapAn": [
      "nền kinh tế tri thức",
      "nền kinh tế số hóa",
      "nền kinh tế độc quyền",
      "nền kinh tế thị trường"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a - Ba là, thúc đẩy đổi mới phương thức quản trị phát triển), thành tựu khoa học mang tính đột phá của Cách mạng công nghiệp lần thứ ba (công nghệ kỹ thuật số và internet) đã tạo điều kiện chuyển biến các nền kinh tế công nghiệp sang nền kinh tế tri thức.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1373,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cách mạng công nghiệp lần thứ nhất khởi phát ở quốc gia nào?",
    "dapAn": [
      "Anh",
      "Pháp",
      "Mỹ",
      "Đức"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), Cách mạng công nghiệp lần thứ nhất khởi phát từ nước Anh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1374,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Chuyển từ lao động thủ công sang lao động sử dụng máy móc, thực hiện cơ giới hoá sản xuất bằng việc sử dụng năng lượng nước và hơi nước là nội dung cơ bản của cuộc cách mạng công nghiệp nào?",
    "dapAn": [
      "Cách mạng công nghiệp lần thứ nhất",
      "Cách mạng công nghiệp lần thứ hai",
      "Cách mạng công nghiệp lần thứ ba",
      "Cách mạng công nghiệp lần thứ tư"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), đây là nội dung cơ bản nguyên văn của Cách mạng công nghiệp lần thứ nhất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1376,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cách mạng công nghiệp lần thứ ba bắt đầu vào khoảng thời gian nào?",
    "dapAn": [
      "Những năm cuối thập niên 40 của thế kỉ XX đến cuối thế kỉ XX",
      "Những năm cuối thập niên 50 của thế kỉ XX đến cuối thế kỉ XX",
      "Những năm đầu thập niên 60 của thế kỉ XX đến cuối thế kỉ XX",
      "Những năm đầu thập niên 70 của thế kỉ XX đến cuối thế kỉ XX"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), Cách mạng công nghiệp lần thứ ba bắt đầu từ khoảng những năm đầu thập niên 60 của thế kỷ XX đến cuối thế kỷ XX.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1377,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Internet ra đời vào khoảng thời gian nào của thế kỉ XX?",
    "dapAn": [
      "Thập niên 60",
      "Thập niên 70",
      "Thập niên 80",
      "Thập niên 90"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), Cách mạng công nghiệp lần thứ ba được xúc tác bởi chất bán dẫn, siêu máy tính (thập niên 1960), máy tính cá nhân (thập niên 1970 và 1980) và internet (thập niên 1990). Ghi chú: Phương án D trong file gốc bị khuyết chữ \"90\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1378,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cách mạng số, gắn với sự phát triển và phổ biến của internet kết nối vạn vật với nhau (Internet of Things - IoT) là cơ sở hình thành của cuộc cách mạng nào?",
    "dapAn": [
      "Cách mạng công nghiệp lần thứ nhất",
      "Cách mạng công nghiệp lần thứ hai",
      "Cách mạng công nghiệp lần thứ ba",
      "Cách mạng công nghiệp lần thứ tư"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), Cách mạng công nghiệp lần thứ tư được hình thành trên cơ sở cuộc cách mạng số, gắn với sự phát triển và phổ biến của Internet of Things (IoT).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1379,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nguồn vốn chủ yếu để công nghiệp hoá ở các nước tư bản cổ điển không đến từ nguồn nào dưới đây?",
    "dapAn": [
      "Khai thác lao động làm thuê",
      "Làm phá sản những người sản xuất nhỏ trong nông nghiệp",
      "Nhận viện trợ từ các quốc gia phát triển",
      "Xâm chiếm và cướp bóc thuộc địa"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), nguồn vốn CNH của các nước tư bản cổ điển chủ yếu đến từ khai thác lao động làm thuê, làm phá sản người sản xuất nhỏ trong nông nghiệp và xâm chiếm, cướp bóc thuộc địa; không phải từ viện trợ nước ngoài.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1380,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Con đường công nghiệp hoá kiểu Liên Xô thường ưu tiên phát triển ngành?",
    "dapAn": [
      "nông nghiệp",
      "công nghiệp nặng",
      "dịch vụ",
      "công nghiệp nhẹ"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), con đường CNH theo mô hình Liên Xô thường là ưu tiên phát triển công nghiệp nặng (trực tiếp là cơ khí, chế tạo máy).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1381,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Quốc gia nào lựa chọn mô hình công nghiệp hoá rút ngắn?",
    "dapAn": [
      "Anh",
      "Đức",
      "Liên Xô",
      "Hàn Quốc"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), Nhật Bản và các nước công nghiệp mới (NICs) như Hàn Quốc, Singapore đã tiến hành CNH theo chiến lược CNH rút ngắn. Anh, Đức theo mô hình cổ điển; Liên Xô theo mô hình kế hoạch hóa tập trung.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1382,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Ngày nay, các nước đi sau muốn rút ngắn thời gian thực hiện quá trình công nghiệp hoá, hiện đại hoá cần chú ý…",
    "dapAn": [
      "khai thác tốt lợi thế trong nước và tận dụng, tiếp thu những nguồn lực, thành tựu khoa học, công nghệ mới của các nước tiên tiến",
      "khai thác triệt để, tối đa các nguồn lực trong nước, không nên tiếp nhận chuyển giao công nghệ từ các nước khác",
      "chú trọng tiếp nhận chuyển giao công nghệ từ các nước tiên tiến, chỉ dựa vào nguồn lực từ các nước phát triển",
      "dựa vào nguồn lực vốn có của quốc gia, thực hiện các bước đi tuần tự từ công nghiệp hoá rồi đến hiện đại hoá"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), kinh nghiệm từ Nhật Bản và NICs cho thấy các nước đi sau cần khai thác tốt lợi thế trong nước kết hợp tận dụng, tiếp thu nguồn lực và thành tựu KH-CN hiện đại từ bên ngoài. Các phương án B, C, D đều phiến diện hoặc bảo thủ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1383,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nội dung nào dưới đây KHÔNG thể hiện vai trò của cách mạng công nghiệp đối với sự phát triển?",
    "dapAn": [
      "Thúc đẩy sự phát triển lực lượng sản xuất",
      "Thúc đẩy sự ra đời của các tổ chức độc quyền",
      "Thúc đẩy đổi mới phương thức quản trị phát triển",
      "Thúc đẩy hoàn thiện quan hệ sản xuất"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), vai trò của cách mạng công nghiệp gồm 3 mặt: (1) Thúc đẩy sự phát triển lực lượng sản xuất; (2) Thúc đẩy hoàn thiện quan hệ sản xuất; (3) Thúc đẩy đổi mới phương thức quản trị phát triển. Phương án B không nằm trong 3 vai trò khái quát này.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1385,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "“Chính phủ điện tử” là khái niệm xuất hiện từ cuộc cách mạng công nghiệp lần thứ mấy?",
    "dapAn": [
      "Lần thứ nhất",
      "Lần thứ hai",
      "Lần thứ ba",
      "Lần thứ tư"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), ở phần phân tích tác động của Cách mạng công nghiệp lần thứ ba (và đầu đoạn chuyển sang quản trị của nhà nước), công nghệ số và internet từ CMCN lần thứ ba đã hình thành hệ thống tin học hóa trong quản lý và \"chính phủ điện tử\" (sau đó CMCN lần thứ tư tiếp tục nâng cấp cùng với \"đô thị thông minh\").",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1386,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "“Đô thị thông minh” là khái niệm gắn với sự phát triển của cuộc cách mạng công nghiệp lần thứ mấy?",
    "dapAn": [
      "Lần thứ nhất",
      "Lần thứ hai",
      "Lần thứ ba",
      "Lần thứ tư"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), ở đoạn phân tích tác động của Cách mạng công nghiệp lần thứ tư, cơ quan công quyền dựa trên hạ tầng công nghệ số để điều hành xã hội theo mô hình \"chính phủ điện tử\", \"đô thị thông minh\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1387,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Điền từ ngữ thích hợp vào chỗ chấm: Công nghiệp hoá, hiện đại hoá là quá trình chuyển đổi căn bản ...(1)..., các hoạt động sản xuất kinh doanh, dịch vụ và quản lí kinh tế - xã hội, từ sử dụng sức lao động ...(2)... là chính sang sử dụng một cách phổ biến sức lao động với ...(3)..., phương tiện, phương pháp tiên tiến hiện đại dựa trên sự phát triển của công nghiệp và tiến bộ khoa học - công nghệ, nhằm tạo ra…...(4)... xã hội cao.",
    "dapAn": [
      "(1) toàn diện; (2) thủ công; (3) công nghệ; (4) năng suất lao động",
      "(1) chủ yếu; (2) thủ công; (3) khoa học; (4) năng suất lao động",
      "(1) toàn diện; (2) thủ công; (3) khoa học; (4) cường độ lao động",
      "(1) chủ yếu; (2) thủ công; (3) công nghệ; (4) cường độ lao động"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a): \"Công nghiệp hóa, hiện đại hóa là quá trình chuyển đổi căn bản, toàn diện các hoạt động sản xuất kinh doanh, dịch vụ và quản lý kinh tế - xã hội, từ sử dụng sức lao động thủ công là chính sang sử dụng một cách phổ biến sức lao động với công nghệ, phương tiện, phương pháp tiên tiến hiện đại... nhằm tạo ra năng suất lao động xã hội cao.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1389,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Nội dung nào dưới đây không phải là đặc điểm chủ yếu của nền kinh tế tri thức?",
    "dapAn": [
      "Công nghệ thông tin được ứng dụng rộng rãi trong mọi lĩnh vực và thiết lập được các mạng thông tin đa phương tiện phủ khắp nước",
      "Học tập trở thành yêu cầu thường xuyên đối với mọi người và phát triển con người trở thành nhiệm vụ trung tâm của xã hội",
      "Các ngành kinh tế dựa vào tri thức, dựa vào các thành tựu mới nhất của khoa học và công nghệ ngày càng tăng và chiếm đa số",
      "Các ngành kinh tế thủ công, dựa vào sức lao động của con người là chính ngày càng tăng và chiếm đa số"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), trong nền kinh tế tri thức, các ngành dựa vào tri thức và KH-CN mới ngày càng tăng và chiếm đa số; ngược lại, lao động cơ bắp/thủ công giảm đi vô cùng nhiều.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1392,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Toàn cầu hoá trên phương diện nào dưới đây là xu thế nổi trội nhất, vừa là trung tâm vừa là cơ sở và cũng là động lực thúc đẩy toàn cầu hoá các lĩnh vực khác?",
    "dapAn": [
      "Văn hoá",
      "Xã hội",
      "Chính trị",
      "Kinh tế"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.a), trong các phương diện của toàn cầu hóa, toàn cầu hóa kinh tế là xu thế nổi trội nhất, vừa là trung tâm, vừa là cơ sở và động lực thúc đẩy toàn cầu hóa các lĩnh vực khác.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1402,
    "chuong": 6,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Khi đồng nội tệ được định giá cao quá mức thì hoạt động xuất nhập khẩu sẽ:",
    "dapAn": [
      "Khuyến khích nhập khẩu, hạn chế xuất khẩu",
      "Hạn chế nhập khẩu, khuyến khích xuất khẩu",
      "Khuyến khích cả xuất và nhập khẩu",
      "Hạn chế nhập khẩu, khuyến khích tiêu dùng hàng nội địa"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. Đồng nội tệ định giá cao làm hàng nhập khẩu trở nên rẻ hơn (khuyến khích nhập khẩu) và hàng xuất khẩu đắt hơn trên thị trường quốc tế (hạn chế xuất khẩu).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1406,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tăng trưởng kinh tế là:",
    "dapAn": [
      "Tăng năng suất lao động",
      "Tăng hiệu quả của sản xuất",
      "Tăng quy mô sản lượng của nền kinh tế trong một thời kỳ nhất định",
      "Sự phát triển kinh tế và tiến bộ xã hội"
    ],
    "dapAnDung": 2,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021 (kiến thức kinh tế phát triển). Tăng trưởng kinh tế là sự gia tăng về quy mô sản lượng (GDP, GNP) của nền kinh tế trong một thời kỳ nhất định; khác với phát triển kinh tế (D) vốn bao hàm cả chuyển dịch cơ cấu và tiến bộ xã hội.",
    "ghiChu": "Ngoài giáo trình 2021 (kiến thức kinh tế phát triển/kinh tế vĩ mô); đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1407,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chỉ số nào được sử dụng để tính tốc độ tăng trưởng kinh tế",
    "dapAn": [
      "Mức tăng năng suất lao động",
      "Mức tăng vốn đầu tư",
      "Mức tăng GDP/người",
      "Mức tăng GNP hoặc GDP năm sau so với năm trước"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. Tốc độ tăng trưởng kinh tế được tính bằng tỷ lệ phần trăm gia tăng của tổng sản phẩm quốc nội (GDP) hoặc tổng sản phẩm quốc dân (GNP) năm sau so với năm trước.",
    "ghiChu": "Ngoài giáo trình 2021 (kiến thức kinh tế phát triển/kinh tế vĩ mô); đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1408,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn ý đúng về phát triển kinh tế",
    "dapAn": [
      "Phát triển kinh tế là tăng trưởng kinh tế bền vững",
      "Phát triển kinh tế là tăng trưởng kinh tế, hoàn thiện cơ cấu kinh tế và thể chế kinh tế.",
      "Phát triển kinh tế là tăng trưởng kinh tế và nâng cao chất lượng cuộc sống",
      "Phát triển kinh tế là tăng trưởng kinh tế gắn liền với hoàn thiện cơ cấu kinh tế, thể chế kinh tế và nâng cao chất lượng cuộc sống."
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. Phát triển kinh tế rộng hơn tăng trưởng kinh tế, bao gồm cả 3 mặt: tăng trưởng kinh tế, hoàn thiện cơ cấu/thể chế kinh tế và nâng cao chất lượng cuộc sống của nhân dân.",
    "ghiChu": "Ngoài giáo trình 2021 (kiến thức kinh tế phát triển/kinh tế vĩ mô); đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1409,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong các nhân tố tăng trưởng kinh tế, Đảng ta xác định nhân tố nào là cơ bản của tăng trưởng nhanh và bền vững",
    "dapAn": [
      "Vốn",
      "Con người",
      "Khoa học và công nghệ",
      "Cơ cấu kinh tế, thể chế kinh tế và vai trò nhà nước"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo quan điểm của Đảng Cộng sản Việt Nam (Đại hội VIII, IX và trong ngân hàng câu hỏi KTCT), con người là nguồn lực quý báu nhất, là nhân tố cơ bản nhất của tăng trưởng nhanh và bền vững.",
    "ghiChu": "Chỉ liên quan một phần đến giáo trình; đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1410,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Phát triển kinh tế bao gồm những nội dung nào dưới đây:",
    "dapAn": [
      "Sự gia tăng của GNP, hoặc GDP và GNP hoặc GDP trên đầu người.",
      "Cơ cấu kinh tế thay đổi theo hướng: tỷ trọng của công nghiệp và dịch vụ trong GNP tăng lên còn của nông nghiệp trong GNP giảm xuống.",
      "Chất lượng cuộc sống của đại đa số dân cư tăng lên cả về mặt vật chất, tinh thần và môi trường sinh thái được bảo vệ.",
      "Cả a, b, c"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. Phát triển kinh tế bao gồm cả sự gia tăng GDP/GNP và GDP/GNP bình quân đầu người (A), chuyển dịch cơ cấu ngành theo hướng tăng công nghiệp - dịch vụ và giảm nông nghiệp (B), cùng với nâng cao chất lượng cuộc sống và bảo vệ môi trường (C).",
    "ghiChu": "Ngoài giáo trình 2021 (kiến thức kinh tế phát triển/kinh tế vĩ mô); đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1411,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chọn ý đúng về tăng trưởng kinh tế và phát triển kinh tế",
    "dapAn": [
      "Muốn phát triển kinh tế thì cần phải tăng trưởng kinh tế",
      "Có thể có tăng trưởng kinh tế nhưng không có phát triển kinh tế",
      "Những nhân tố làm tăng trưởng kinh tế đều làm phát triển kinh tế",
      "Cả a, b, c đều đúng"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. Tăng trưởng là điều kiện cần của phát triển (A); có thể tăng trưởng mà chưa có phát triển nếu chất lượng sống, cơ cấu hoặc môi trường xấu đi (B); các nhân tố thúc đẩy tăng trưởng kinh tế cũng góp phần tạo điều kiện cho phát triển kinh tế (C).",
    "ghiChu": "Ngoài giáo trình 2021 (kiến thức kinh tế phát triển/kinh tế vĩ mô); đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1412,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quan hệ giữa tăng trưởng kinh tế, phát triển kinh tế và tiến bộ xã hội là:",
    "dapAn": [
      "Đồng nghĩa",
      "Độc lập với nhau",
      "Trái ngược nhau",
      "Có liên hệ với nhau và làm điều kiện cho nhau"
    ],
    "dapAnDung": 3,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. Ba phạm trù này gắn bó hữu cơ: tăng trưởng là cơ sở vật chất cho phát triển và tiến bộ xã hội; ngược lại, tiến bộ xã hội (giáo dục, y tế, công bằng) lại thúc đẩy tăng trưởng và phát triển bền vững.",
    "ghiChu": "Ngoài giáo trình 2021 (kiến thức kinh tế phát triển/kinh tế vĩ mô); đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1413,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Mục tiêu hàng đầu của phát triển kinh tế thị trường ở nước ta là gì?",
    "dapAn": [
      "Để tăng trưởng kinh tế nhanh và bền vững",
      "Giải phóng LLSX, huy động mọi nguồn lực cho công nghiệp hoá, hiện đại hoá, cải thiện đời sống nhân dân",
      "Để phù hợp xu thế quốc tế hoá, khu vực hoá kinh tế",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo đường lối phát triển KTTT định hướng XHCN của Đảng (Đại hội IX, XI), mục tiêu hàng đầu là giải phóng lực lượng sản xuất, huy động mọi nguồn lực cho CNH, HĐH và nâng cao đời sống nhân dân.",
    "ghiChu": "Chỉ liên quan một phần đến giáo trình; đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1414,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chủ trương trong quan hệ quốc tế của Việt Nam là:",
    "dapAn": [
      "Việt Nam sẵn sàng là bạn của các nước trong cộng đồng quốc tế.",
      "Việt Nam muốn là bạn, là đối tác của các nước trong cộng đồng quốc tế",
      "Việt Nam sẵn sàng là bạn, là đối tác tin cậy của các nước trong cộng đồng quốc tế",
      "Việt Nam sẵn sàng là bạn tin cậy của các nước trong cộng đồng quốc tế"
    ],
    "dapAnDung": 2,
    "giaiThich": "Đây là chủ trương đối ngoại chính thức được nêu tại Đại hội IX (2001) của Đảng Cộng sản Việt Nam (mở rộng từ \"muốn là bạn\" ở Đại hội VII sang \"sẵn sàng là bạn, là đối tác tin cậy\").",
    "ghiChu": "Ngoài giáo trình 2021 (kiến thức Lịch sử Đảng/văn kiện); đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1415,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Mối quan hệ giữa nội lực và ngoại lực trong phát triển kinh tế là:",
    "dapAn": [
      "Nội lực là chính",
      "Ngoại lực trong thời kỳ đầu là chính để phá vỡ \"cái vòng luẩn quẩn\"",
      "Nội lực là chính, ngoại lực là rất quan trọng trong thời kỳ đầu.",
      "Nội lực và ngoại lực quan trọng như nhau"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo đường lối của Đảng (Đại hội VIII, IX), phát triển kinh tế dựa vào nguồn lực trong nước là chính (quyết định), đi đôi với tranh thủ tối đa nguồn lực bên ngoài vốn rất quan trọng, đặc biệt trong giai đoạn đầu CNH.",
    "ghiChu": "Ngoài giáo trình 2021 (kiến thức Lịch sử Đảng/văn kiện); đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1416,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tỷ giá hối đoái thuộc về:",
    "dapAn": [
      "Chính sách tài chính",
      "Chính sách tiền tệ",
      "Chính sách kinh tế đối ngoại",
      "Cả a, b, c"
    ],
    "dapAnDung": 1,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. Trong kinh tế vĩ mô, tỷ giá hối đoái là một bộ phận/công cụ điều hành trực tiếp của chính sách tiền tệ quốc gia (do Ngân hàng Trung ương quản lý), dù nó cũng tác động mạnh đến hoạt động kinh tế đối ngoại.",
    "ghiChu": "Ngoài giáo trình 2021 (kiến thức kinh tế phát triển/kinh tế vĩ mô); đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1417,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Thực chất của CNH ở nước ta là gì?",
    "dapAn": [
      "Thay lao động thủ công lạc hậu bằng lao động sử dụng máy móc có NSLĐ xã hội cao.",
      "Tái sản xuất mở rộng",
      "Cải thiện, nâng cao đời sống nhân dân.",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b và I.2.a), thực chất của công nghiệp hóa là chuyển đổi nền sản xuất xã hội từ dựa trên lao động thủ công là chính sang dựa chủ yếu trên lao động bằng máy móc nhằm tạo ra năng suất lao động xã hội cao.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1418,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đường lối CNH ở nước ta lần đầu tiên được đề ra ở Đại hội nào của Đảng?",
    "dapAn": [
      "Đại hội II",
      "Đại hội III",
      "Đại hội IV",
      "Đại hội V"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo lịch sử Đảng Cộng sản Việt Nam (nguồn ngoài Giáo trình 2021), Đại hội đại biểu toàn quốc lần thứ III (9/1960) lần đầu tiên đề ra đường lối công nghiệp hóa xã hội chủ nghĩa ở miền Bắc (ưu tiên phát triển công nghiệp nặng một cách hợp lý).",
    "ghiChu": "Ngoài giáo trình 2021 (kiến thức Lịch sử Đảng/văn kiện); đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1419,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Những quan điểm mới về CNH-HĐH đất nước được đề ra ở Đại hội nào của Đảng?",
    "dapAn": [
      "Đại hội VI",
      "Đại hội VII",
      "Đại hội VIII",
      "Đại hội IX"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo lịch sử Đảng Cộng sản Việt Nam (nguồn ngoài Giáo trình 2021), Đại hội VIII (6/1996) đã tổng kết 10 năm đổi mới và đề ra 6 quan điểm mới về công nghiệp hóa, hiện đại hóa đất nước.",
    "ghiChu": "Ngoài giáo trình 2021 (kiến thức Lịch sử Đảng/văn kiện); đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1420,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chủ trương \"đẩy mạnh CNH, HĐH đất nước\" được đề ra ở Đại hội nào của Đảng?",
    "dapAn": [
      "Đại hội VI",
      "Đại hội VII",
      "Đại hội VIII",
      "Đại hội IX"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo lịch sử Đảng Cộng sản Việt Nam (nguồn ngoài Giáo trình 2021), Đại hội VIII (1996) đánh dấu bước chuyển sang thời kỳ mới — thời kỳ đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước.",
    "ghiChu": "Ngoài giáo trình 2021 (kiến thức Lịch sử Đảng/văn kiện); đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1421,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong quan hệ kinh tế đối ngoại, việc \"đảm bảo ổn định về môi trường chính trị, kinh tế xã hội\" là:",
    "dapAn": [
      "Điều kiện để thu hút vốn đầu tư nước ngoài.",
      "Để phát triển kinh tế có vốn đầu tư nước ngoài và kinh tế tư bản nhà nước.",
      "Giải pháp chủ yếu nhằm mở rộng, nâng cao hiệu quả kinh tế đối ngoại.",
      "Để thu hút khách du lịch nước ngoài."
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo ngân hàng câu hỏi Kinh tế chính trị Mác - Lênin (ngoài Giáo trình 2021), giữ vững ổn định chính trị - kinh tế - xã hội là giải pháp chủ yếu hàng đầu để mở rộng và nâng cao hiệu quả hoạt động kinh tế đối ngoại (chứ không chỉ phục vụ riêng FDI hay du lịch).",
    "ghiChu": "Chỉ liên quan một phần đến giáo trình; đáp án theo bộ đề.",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1422,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chủ thể nào sẽ được đặt vào vị trí trung tâm trong hội nhập kinh tế quốc tế của Việt Nam?",
    "dapAn": [
      "Đội ngũ trí thức",
      "Nhà nước",
      "Doanh nghiệp",
      "Người dân"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.3.a): \"Trong tiến trình hội nhập, người dân sẽ được đặt vào vị trí trung tâm, do đó, hội nhập kinh tế quốc tế phải được coi là sự nghiệp của toàn dân\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1423,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong hội nhập quốc tế toàn diện, chủ thể nào sẽ là lực lượng nòng cốt?",
    "dapAn": [
      "Doanh nghiệp và đội ngũ doanh nhân",
      "Người dân",
      "Nhà nước",
      "Đảng Cộng sản Việt Nam"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.3.a): \"hội nhập quốc tế toàn diện là sự hội nhập của toàn xã hội vào cộng đồng quốc tế, trong đó doanh nghiệp và đội ngũ doanh nhân sẽ là lực lượng nòng cốt\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1424,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Mối quan hệ tỉ lệ giữa các ngành, các vùng và các thành phần kinh tế là nội dung khái niệm nào?",
    "dapAn": [
      "Cơ cấu kinh tế",
      "Tăng trưởng kinh tế",
      "Phát triển kinh tế",
      "Biến đổi kinh tế"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b): \"Cơ cấu kinh tế là mối quan hệ tỷ lệ giữa các ngành, các vùng và các thành phần kinh tế.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1425,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quá trình công nghiệp hóa ở các nước tư bản cổ điển diễn ra khoảng bao nhiêu năm?",
    "dapAn": [
      "20 – 30 năm",
      "30 đến 40 năm",
      "40 đến 50 năm",
      "60 đến 80 năm"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), quá trình công nghiệp hóa của các nước tư bản cổ điển diễn ra trong một thời gian tương đối dài, trung bình 60 - 80 năm.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1426,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Các nước công nghiệp mới (Nics) trung bình mất khoảng bao nhiêu năm để thực hiện quá trình CNH, HĐH?",
    "dapAn": [
      "20 – 30 năm",
      "30 đến 40 năm",
      "40 đến 50 năm",
      "60 đến 80 năm"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), Nhật Bản và các nước NICs đã thực hiện thành công quá trình CNH, HĐH trong khoảng thời gian ngắn, trung bình khoảng 20 - 30 năm.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1428,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Điền từ ngữ thích hợp vào chỗ chấm: Cách mạng công nghiệp là những bước phát triển ...(1)... về chất trình độ của tư liệu lao động trên cơ sở những ...(2)... về kĩ thuật và công nghệ trong quá trình phát triển của nhân loại kéo theo sự thay đổi căn bản về phân công lao động xã hội cũng như tạo bước phát triển ...(3)... cao hơn hẳn nhờ áp dụng một cách phổ biến những tính năng mới trong kĩ thuật - công nghệ đó vào đời sống xã hội.",
    "dapAn": [
      "(1) đột phá; (2) phát minh nhảy vọt; (3) cường độ lao động",
      "(1) đột phá; (2) phát minh nhảy vọt; (3) năng suất lao động",
      "(1) nhảy vọt; (2) phát minh đột phá; (3) cường độ lao động",
      "(1) nhảy vọt; (2) phát minh đột phá; (3) năng suất lao động"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a): \"Cách mạng công nghiệp là những bước phát triển nhảy vọt về chất trình độ của tư liệu lao động trên cơ sở những phát minh đột phá về kỹ thuật và công nghệ... tạo bước phát triển năng suất lao động cao hơn hẳn...\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1430,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "C. Mác đã khái quát tính quy luật của cuộc Cách mạng công nghiệp lần thứ nhất qua ba giai đoạn phát triển lần lượt là…",
    "dapAn": [
      "hiệp tác giản đơn, đại công nghiệp và công trường thủ công",
      "công trường thủ công, hiệp tác giản đơn và đại công nghiệp",
      "hiệp tác giản đơn, công trường thủ công và đại công nghiệp",
      "đại công nghiệp, hiệp tác giản đơn và công trường thủ công"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), C. Mác khái quát ba giai đoạn phát triển lần lượt là: hiệp tác giản đơn, công trường thủ công và đại công nghiệp.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1431,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Điền từ ngữ thích hợp vào chỗ chấm: Nội dung của Cách mạng công nghiệp lần thứ hai được thể hiện ở việc sử dụng năng lượng ...(1)... và động cơ điện, để tạo ra các ...(2)... có tính chuyên môn hoá cao, chuyển nền sản xuất ...(3)... sang nền sản xuất điện - cơ khí và sang giai đoạn ...(4)... cục bộ trong sản xuất.",
    "dapAn": [
      "(1) điện; (2) dây chuyền sản xuất; (3) cơ khí; (4) tự động hoá",
      "(1) nước; (2) dây chuyền sản xuất; (3) tự động hoá; (4) cơ khí",
      "(1) nước; (2) xí nghiệp sản xuất; (3) cơ khí; (4) tự động hoá",
      "(1) điện; (2) dây chuyền sản xuất; (3) thủ công; (4) tự động hoá"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a): sử dụng năng lượng điện và động cơ điện, tạo ra các dây chuyền sản xuất có tính chuyên môn hóa cao, chuyển nền sản xuất cơ khí sang điện - cơ khí và sang giai đoạn tự động hóa cục bộ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1432,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Cuộc Cách mạng công nghiệp lần thứ hai có đặc trưng nào?",
    "dapAn": [
      "Sử dụng năng lượng nước và hơi nước để cơ khí hoá sản xuất",
      "Sử dụng năng lượng điện và động cơ điện để tạo ra dây chuyền sản xuất hàng loạt",
      "Sử dụng công nghệ thông tin và máy tính để tự động hoá sản xuất",
      "Sử dụng trí tuệ nhân tạo, liên kết giữa thế giới thực và ảo để thực hiện công việc thông minh"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), CMCN lần thứ hai sử dụng năng lượng điện và động cơ điện để tạo ra các dây chuyền sản xuất hàng loạt/chuyên môn hóa cao.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1433,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đặc trưng cơ bản của cuộc Cách mạng công nghiệp lần thứ ba là",
    "dapAn": [
      "sử dụng công nghệ thông tin và máy tính để tự động hoá sản xuất",
      "sử dụng năng lượng nước và hơi nước để cơ khí hoá sản xuất",
      "sử dụng năng lượng điện và động cơ điện để tạo ra dây chuyền sản xuất hàng loạt",
      "liên kết giữa thế giới thực và ảo để thực hiện công việc thông minh và hiệu quả nhất"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), đặc trưng cơ bản của CMCN lần thứ ba là sự xuất hiện công nghệ thông tin và tự động hóa sản xuất dựa trên máy tính, điện tử và số hóa.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1434,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Cách mạng công nghiệp lần thứ tư được đề cập lần đầu tiên tại Hội chợ triển lãm công nghệ Hannover (Cộng hoà liên bang Đức) vào năm nào?",
    "dapAn": [
      "2010",
      "2011",
      "2012",
      "2013"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), CMCN lần thứ tư được đề cập lần đầu tại Hội chợ Hannover năm 2011 (năm 2012 được Chính phủ Đức đưa vào Kế hoạch hành động chiến lược công nghệ cao).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1435,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Cách mạng công nghiệp lần thứ tư có sự xuất hiện các công nghệ mới là",
    "dapAn": [
      "công nghệ thông tin và máy tính",
      "trí tuệ nhân tạo, big data, in 3D,...",
      "động cơ điện, động cơ đốt trong,...",
      "ngành chế tạo ôtô, điện thoại,..."
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.a), CMCN lần thứ tư có biểu hiện đặc trưng là các công nghệ đột phá như trí tuệ nhân tạo (AI), dữ liệu lớn (big data), in 3D,... A là CMCN lần 3; C, D là CMCN lần 2.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1436,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quá trình chuyển đổi nền sản xuất xã hội từ dựa trên lao động thủ công là chính sang nền sản xuất xã hội dựa chủ yếu trên lao động bằng máy móc nhằm tạo ra năng suất lao động xã hội cao là nội dung của khái niệm nào?",
    "dapAn": [
      "Công nghiệp hoá",
      "Hiện đại hoá",
      "Tăng trưởng kinh tế",
      "Phát triển kinh tế"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), đây là định nghĩa nguyên văn của khái niệm \"Công nghiệp hóa\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1437,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quốc gia nào dưới đây tiêu biểu cho mô hình công nghiệp hoá cổ điển?",
    "dapAn": [
      "Anh",
      "Nhật Bản",
      "Hàn Quốc",
      "Đức"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), công nghiệp hóa của các nước tư bản cổ điển tiêu biểu là nước Anh.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1439,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Mô hình công nghiệp hoá kiểu Liên Xô bắt đầu vào khoảng thời gian nào và ở đâu?",
    "dapAn": [
      "Đầu những năm 1930 ở Liên Xô",
      "Đầu những năm 1945 ở Liên Xô",
      "Đầu những năm 1930 ở Đông Âu",
      "Đầu những năm 1945 ở Đông Âu"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), mô hình CNH kiểu Liên Xô bắt đầu từ đầu những năm 1930 ở Liên Xô, sau đó mới áp dụng cho Đông Âu sau năm 1945.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1440,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quốc gia nào thuộc nhóm các nước công nghiệp mới (NICs)?",
    "dapAn": [
      "Hoa Kỳ",
      "Singapore",
      "Việt Nam",
      "Trung Quốc"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), các nước công nghiệp mới (NICs) tiêu biểu được nêu là Hàn Quốc, Singapore.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1442,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhật Bản và các nước công nghiệp mới (NICs) đã sử dụng con đường nào để tiến hành công nghiệp hoá, hiện đại hoá?",
    "dapAn": [
      "Đầu tư nghiên cứu, chế tạo và hoàn thiện dần từ trình độ thấp đến trình độ cao",
      "Tiếp nhận đầu tư công nghệ hiện đại từ các nước phát triển hơn",
      "Xây dựng chiến lược phát triển khoa học - công nghệ nhiều tầng, kết hợp cả công nghệ truyền thống và công nghệ hiện đại",
      "Thực hiện công nghiệp hoá tách rời với hiện đại hoá, ưu tiên đầu tư các ngành công nghiệp nặng"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.1.b), Nhật Bản và NICs đã chọn con đường thứ ba: xây dựng chiến lược KH-CN nhiều tầng, kết hợp công nghệ truyền thống với hiện đại, vừa nghiên cứu chế tạo vừa tiếp nhận chuyển giao công nghệ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1443,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung nào sau đây KHÔNG phải là đặc điểm chủ yếu của quá trình công nghiệp hoá, hiện đại hoá ở Việt Nam?",
    "dapAn": [
      "Công nghiệp hoá, hiện đại hoá theo định hướng xã hội chủ nghĩa, thực hiện mục tiêu “dân giàu, nước mạnh, dân chủ, công bằng, văn minh”",
      "Công nghiệp hoá, hiện đại hoá gắn với phát triển kinh tế tri thức",
      "Công nghiệp hoá, hiện đại hoá trong điều kiện kinh tế thị trường định hướng xã hội chủ nghĩa",
      "Công nghiệp hoá, hiện đại hoá trong bối cảnh hạn chế hợp tác, hội nhập kinh tế quốc tế"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), đặc điểm thứ tư là CNH, HĐH trong bối cảnh toàn cầu hóa kinh tế và Việt Nam đang tích cực, chủ động hội nhập kinh tế quốc tế (trái ngược với \"hạn chế hợp tác\" ở D).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1444,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Quan điểm nào dưới đây KHÔNG đúng khi lí giải về tính tất yếu của quá trình công nghiệp hoá, hiện đại hoá ở nước ta?",
    "dapAn": [
      "Công nghiệp hoá là quy luật phổ biến của sự phát triển lực lượng sản xuất xã hội đối với mọi quốc gia",
      "Công nghiệp hoá, hiện đại hoá giúp nước ta xây dựng cơ sở vật chất - kĩ thuật để quá độ lên chủ nghĩa xã hội từ một nước có nền kinh tế kém phát triển",
      "Công nghiệp hoá, hiện đại hoá làm cho khối liên minh công nhân, nông dân và trí thức ngày càng được tăng cường, củng cố; nâng cao vai trò lãnh đạo của giai cấp công nhân",
      "Công nghiệp hoá, hiện đại hoá để phát triển cơ chế kinh tế tập trung, quan liêu, bao cấp"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.a), A, B, C đều là các lý do khách quan đúng. Cơ chế tập trung, quan liêu, bao cấp là cơ chế cũ đã bị xóa bỏ, không phải mục tiêu của CNH, HĐH hiện nay.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1445,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung nào dưới đây là đặc điểm chủ yếu của nền kinh tế tri thức?",
    "dapAn": [
      "Các ngành kinh tế thủ công, dựa vào sức lao động của con người là chính, ngày càng tăng và chiếm đa số",
      "Học tập trở thành yêu cầu thường xuyên đối với mọi người và phát triển công nghiệp nặng trở thành nhiệm vụ trung tâm của xã hội",
      "Tri thức trở thành lực lượng sản xuất trực tiếp, là nguồn lực quan trọng hàng đầu, quyết định sự tăng trưởng - phát triển kinh tế",
      "Trí tuệ nhân tạo được ứng dụng rộng rãi trong mọi lĩnh vực và thiết lập được các mạng thông tin đa phương tiện phủ khắp nước"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), đây là đặc điểm thứ nhất của nền kinh tế tri thức. A sai (ngành thủ công giảm), B sai (không lấy công nghiệp nặng làm trung tâm), D sai (trong giáo trình nêu \"công nghệ thông tin\" được ứng dụng rộng rãi, không phải chỉ \"trí tuệ nhân tạo\").",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1446,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung của công nghiệp hoá, hiện đại hoá ở Việt Nam là…",
    "dapAn": [
      "tạo lập những điều kiện và thực hiện các nhiệm vụ để chuyển đổi nền sản xuất - xã hội lạc hậu sang nền sản xuất - xã hội hiện đại",
      "tăng cường nhận viện trợ và thực hiện các nhiệm vụ để chuyển đổi nền sản xuất - xã hội lạc hậu sang nền sản xuất - xã hội hiện đại",
      "tạo lập những điều kiện trong nước và tăng cường nhận viện trợ nước ngoài để chuyển đổi nền sản xuất - xã hội lạc hậu sang nền sản xuất - xã hội hiện đại",
      "tăng cường hợp tác, đầu tư quốc tế, từng bước hoàn thiện lực lượng sản xuất phù hợp với trình độ phát triển của quan hệ sản xuất"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), nội dung CNH, HĐH ở Việt Nam gồm hai mặt lớn: (1) tạo lập các điều kiện cần thiết và (2) thực hiện các nhiệm vụ để chuyển đổi nền sản xuất - xã hội lạc hậu sang hiện đại. B, C nhấn mạnh sai vào \"nhận viện trợ\"; D đảo ngược QHSX - LLSX.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1447,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhiệm vụ nào dưới đây không phải là nhiệm vụ cần thực hiện để chuyển đổi nền sản xuất - xã hội lạc hậu sang nền sản xuất - xã hội hiện đại ở nước ta?",
    "dapAn": [
      "Đẩy mạnh ứng dụng những thành tựu của khoa học — công nghệ mới hiện đại",
      "Chuyển dịch cơ cấu kinh tế theo hướng hiện đại, hợp lí và hiệu quả",
      "Từng bước hoàn thiện lực lượng sản xuất phù hợp với trình độ phát triển của quan hệ sản xuất",
      "sẵn sàng thích ứng với tác động của bối cảnh cuộc Cách mạng công nghiệp lần thứ tư"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), nhiệm vụ đúng là \"Từng bước hoàn thiện quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất\". Phương án C đã đảo ngược hai khái niệm này nên là đáp án sai.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1449,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Chuyển dịch cơ cấu ngành kinh tế theo hướng nào dưới đây được coi là hiện đại và hiệu quả?",
    "dapAn": [
      "Tăng tỉ trọng ngành nông nghiệp và dịch vụ, giảm tỉ trọng ngành công nghiệp",
      "Tăng tỉ trọng ngành công nghiệp và dịch vụ, giảm tỉ trọng ngành nông nghiệp",
      "Tăng tỉ trọng ngành dịch vụ, giảm tỉ trọng ngành công nghiệp và nông nghiệp",
      "Tăng tỉ trọng ngành nông nghiệp, giảm tỉ trọng ngành công nghiệp và dịch vụ"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), chuyển dịch cơ cấu ngành kinh tế theo hướng hiện đại, hiệu quả là tăng tỷ trọng ngành công nghiệp và dịch vụ, giảm tỷ trọng ngành nông nghiệp trong GDP.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1450,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung nào dưới đây KHÔNG phải là yêu cầu cần đáp ứng của một cơ cấu kinh tế hợp lí, hiện đại và hiệu quả?",
    "dapAn": [
      "Khai thác, phân bổ và phát huy hiệu quả các nguồn lực trong nước, thu hút có hiệu quả các nguồn lực bên ngoài để phát triển kinh tế - xã hội",
      "Phù hợp với cơ cấu kinh tế của tất cả các nước tiên tiến, hiện đại, có nền kinh tế phát triển cao trên thế giới",
      "Cho phép ứng dụng những thành tựu khoa học - công nghệ mới, hiện đại vào các ngành, các vùng và các lĩnh vực của nền kinh tế",
      "Phù hợp với xu thế phát triển chung của nền kinh tế và yêu cầu của toàn cầu hoá và hội nhập quốc tế"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), 3 yêu cầu của cơ cấu kinh tế hợp lý gồm A, C, D. Không thể rập khuôn cơ cấu kinh tế của tất cả các nước phát triển vì mỗi nước có điều kiện và lợi thế riêng.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1451,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Một trong những nội dung chủ yếu mà công nghiệp hoá, hiện đại hoá ở Việt Nam cần thực hiện để thích ứng với tác động của cuộc Cách mạng công nghiệp lần thứ tư là",
    "dapAn": [
      "duy trì, củng cố khung pháp lí hiện tại để khẳng định vai trò quan trọng của Nhà nước về kinh tế",
      "hoàn thiện thể chế, xây dựng nền kinh tế dựa trên nền tảng đổi mới, sáng tạo",
      "hạn chế tối đa các nguồn lực của Nhà nước, của toàn dân để phục vụ cho nghiên cứu, triển khai, ứng dụng các thành tựu của cách mạng công nghiệp",
      "tập trung chủ yếu việc huy động, khai thác nguồn lực nước ngoài để phát triển nhanh chóng hạ tầng công nghệ thông tin và truyền thông"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), đây là nội dung thứ nhất để thích ứng với CMCN lần thứ tư. A sai (\"duy trì khung pháp lý hiện tại\"), C sai (\"hạn chế tối đa nguồn lực\"), D sai (\"tập trung chủ yếu nguồn lực nước ngoài\").",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1452,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Cơ cấu ngành kinh tế giữ vị trí quan trọng nhất trong hệ thống cơ cấu kinh tế vì…",
    "dapAn": [
      "phản ánh trình độ phát triển của nền kinh tế và kết quả của quá trình thực hiện công nghiệp hoá, hiện đại hoá",
      "là biểu hiện duy nhất của cơ cấu kinh tế và là thước đo kết quả của quá trình thực hiện công nghiệp hoá, hiện đại hoá",
      "tập trung mọi nguồn lực của nền kinh tế và quyết định kết quả của quá trình thực hiện công nghiệp hoá, hiện đại hoá",
      "không bị ảnh hưởng bởi các cơ cấu kinh tế khác và quyết định kết quả của quá trình thực hiện công nghiệp hoá, hiện đại hoá."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b): \"cơ cấu ngành kinh tế (công nghiệp - nông nghiệp - dịch vụ) giữ vị trí quan trọng nhất, vì nó phản ánh trình độ phát triển của nền kinh tế và kết quả của quá trình thực hiện công nghiệp hóa, hiện đại hóa.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1453,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhiệm vụ nào dưới đây không phải là nhiệm vụ mà công nghiệp hoá, hiện đại hoá ở nước ta cần thực hiện để ứng phó với những tác động tiêu cực của cuộc Cách mạng công nghiệp lần thứ tư?",
    "dapAn": [
      "Huy động tối đa các nguồn vốn viện trợ từ nước ngoài",
      "Thực hiện chuyển đổi số nền kinh tế và quản trị xã hội",
      "Đẩy mạnh công nghiệp hoá, hiện đại hoá nông nghiệp, nông thôn",
      "Phát triển nguồn nhân lực đặc biệt là nguồn nhân lực chất lượng cao"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), 4 nhiệm vụ ứng phó với tác động tiêu cực của CMCN 4.0 gồm: xây dựng hạ tầng CNTT-TT, chuyển đổi số (B), đẩy mạnh CNH-HĐH nông nghiệp nông thôn (C) và phát triển nguồn nhân lực chất lượng cao (D). Huy động viện trợ nước ngoài (A) không thuộc 4 nhiệm vụ này.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1454,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung nào có vai trò đặc biệt quan trọng trong quá trình thực hiện công nghiệp hoá, hiện đại hoá ở Việt Nam để thích ứng với tác động của cuộc Cách mạng công nghiệp lần thứ tư?",
    "dapAn": [
      "Phát triển nguồn nhân lực đặc biệt là nguồn nhân lực chất lượng cao",
      "Thực hiện chuyển đổi số nền kinh tế và quản trị xã hội",
      "Xây dựng và phát triển hạ tầng kĩ thuật về công nghệ thông tin và truyền thông",
      "Đẩy mạnh công nghiệp hoá, hiện đại hoá nông nghiệp, nông thôn"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b): \"trong thực hiện công nghiệp hóa, hiện đại hóa ở Việt Nam phải do con người quyết định. Do đó, phát triển nhân lực là nội dung đặc biệt quan trọng.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1455,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Một trong những giải pháp cơ bản nước ta cần thực hiện để nâng cao trình độ đào tạo, sử dụng nhân lực, nhân tài là…",
    "dapAn": [
      "đổi mới mạnh mẽ và đồng bộ lĩnh vực giáo dục - đào tạo theo hướng coi trọng chất lượng, hiệu quả và coi trọng trang bị nội dung kiến thức cho người học…",
      "quy hoạch lại mạng lưới cơ sở giáo dục nghề nghiệp, giáo dục đại học gắn với quy hoạch phát triển kinh tế - xã hội và phát triển nguồn nhân lực",
      "thắt chặt đầu tư cho phát triển nguồn nhân lực đặc biệt là đầu tư cho lĩnh vực giáo dục - đào tạo",
      "tổ chức nghiên cứu khoa học và đào tạo phải thay đổi cơ bản phương thức hoạt động, tách rời giữa nghiên cứu, đào tạo với doanh nghiệp"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), đây là giải pháp (2) trong 4 giải pháp phát triển nhân lực. Phương án A sai ở cụm \"coi trọng trang bị nội dung kiến thức\" (đúng phải là \"phát triển phẩm chất, năng lực\"); C sai ở \"thắt chặt đầu tư\"; D sai ở \"tách rời giữa nghiên cứu, đào tạo với doanh nghiệp\".",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1456,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung nào dưới đây KHÔNG phải là giải pháp cơ bản nước ta cần thực hiện để nâng cao trình độ đào tạo, sử dụng nhân lực, nhân tài?",
    "dapAn": [
      "Đổi mới mạnh mẽ và đồng bộ lĩnh vực giáo dục - đào tạo theo hướng coi trọng chất lượng, hiệu quả và coi trọng phát triển phẩm chất, năng lực của người học",
      "Quy hoạch lại mạng lưới cơ sở giáo dục nghề nghiệp, giáo dục đại học gắn với quy hoạch phát triển kinh tế - xã hội và phát triển nguồn nhân lực",
      "Tăng cường đầu tư cho phát triển nguồn nhân lực, trực tiếp nhất là đầu tư cho lĩnh vực giáo dục - đào tạo",
      "Tổ chức nghiên cứu khoa học và đào tạo phải thay đổi cơ bản phương thức hoạt động, tách rời giữa nghiên cứu, đào tạo với doanh nghiệp"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục I.2.b), giải pháp đúng phải là \"gắn kết giữa nghiên cứu, đào tạo với doanh nghiệp theo cơ chế hợp tác cùng có lợi\", không phải \"tách rời\" như ở D.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1457,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Điền từ ngữ thích hợp vào chỗ chấm: Hội nhập kinh tế quốc tế của một quốc gia là quá trình quốc gia đó thực hiện ...(1)... nền kinh tế của mình với nền kinh tế thế giới dựa trên sự ...(2)... lợi ích, đồng thời tuân thủ các ...(3)... quốc tế chung.",
    "dapAn": [
      "(1) gắn kết, (2) chia sẻ, (3) chuẩn mực",
      "(1) hoà nhập, (2) hợp nhất, (3) chuẩn mực",
      "(1) gắn kết, (2) hợp nhất, (3) chuẩn mực",
      "(1) hoà nhập, (2) chia sẻ, (3) chuẩn mực"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.a): \"Hội nhập kinh tế quốc tế của một quốc gia là quá trình quốc gia đó thực hiện gắn kết nền kinh tế của mình với nền kinh tế thế giới dựa trên sự chia sẻ lợi ích, đồng thời tuân thủ các chuẩn mực quốc tế chung.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1458,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tác động tích cực của hội nhập kinh tế quốc tế đối với nước ta là…",
    "dapAn": [
      "mở rộng thị trường, tiếp thu khoa học - công nghệ, vốn, chuyển dịch cơ cấu kinh tế trong nước; tạo cơ hội để nâng cao chất lượng nguồn nhân lực; thúc đẩy hội nhập của các lĩnh vực khác",
      "tạo cơ hội để nâng cao chất lượng nguồn nhân lực; thúc đẩy hội nhập của các lĩnh vực; có thể làm gia tăng sự phụ thuộc của nền kinh tế quốc gia vào thị trường bên ngoài",
      "mở rộng thị trường, tiếp thu khoa học - công nghệ, vốn, chuyển dịch cơ cấu kinh tế trong nước; làm gia tăng sự cạnh tranh gay gắt khiến nhiều doanh nghiệp và ngành kinh tế gặp khó khăn",
      "mở rộng thị trường, tiếp thu khoa học - công nghệ, vốn, chuyển dịch cơ cấu kinh tế trong nước; có thể dẫn đến phân phối không công bằng, có nguy cơ làm tăng khoảng cách giàu - nghèo và bất bình đẳng xã hội"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.a), cả 3 ý trong A đều là tác động tích cực. Các phương án B, C, D đều lẫn một tác động tiêu cực (phụ thuộc bên ngoài, doanh nghiệp khó khăn, bất bình đẳng).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1459,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Một trong những tác động tiêu cực của hội nhập kinh tế quốc tế đối với nước ta là…",
    "dapAn": [
      "tạo cơ hội để nâng cao chất lượng nguồn nhân lực",
      "tạo điều kiện để thúc đẩy hội nhập của các lĩnh vực văn hoá, chính trị, củng cố an ninh, quốc phòng",
      "mở rộng thị trường, tiếp thu khoa học - công nghệ, vốn, chuyển dịch cơ cấu kinh tế trong nước",
      "làm gia tăng sự phụ thuộc của nền kinh tế quốc gia vào thị trường bên ngoài"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), hội nhập kinh tế quốc tế có thể làm gia tăng sự phụ thuộc vào thị trường bên ngoài, dễ tổn thương trước biến động quốc tế. A, B, C đều là tác động tích cực.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1460,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung nào dưới đây không phải là tác động tích cực của hội nhập kinh tế quốc tế?",
    "dapAn": [
      "Tạo điều kiện mở rộng thị trường, tiếp thu khoa học - công nghệ, vốn, chuyển dịch cơ cấu kinh tế trong nước",
      "Làm gia tăng sự cạnh tranh gay gắt khiến nhiều doanh nghiệp và ngành kinh tế gặp khó khăn",
      "Tạo điều kiện để thúc đẩy hội nhập của các lĩnh vực văn hoá, chính trị, củng cố an ninh quốc phòng",
      "Tạo cơ hội để nâng cao chất lượng nguồn nhân lực"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.b), việc gia tăng cạnh tranh gay gắt khiến nhiều doanh nghiệp gặp khó khăn, thậm chí phá sản là tác động tiêu cực, không phải tích cực.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1461,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung nào dưới đây không phải là tác động tiêu cực của hội nhập kinh tế quốc tế?",
    "dapAn": [
      "Làm gia tăng cạnh tranh gay gắt khiến nhiều doanh nghiệp và ngành kinh tế nước ta gặp khó khăn trong phát triển, thậm chí phá sản",
      "Làm gia tăng sự phụ thuộc của nền kinh tế quốc gia vào thị trường bên ngoài",
      "Tạo điều kiện để thúc đẩy hội nhập của các lĩnh vực văn hoá, chính trị, củng cố an ninh - quốc phòng",
      "Có thể tạo ra một số thách thức với quyền lực nhà nước, chủ quyền quốc gia"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục II.2.a), thúc đẩy hội nhập văn hóa, chính trị, củng cố an ninh - quốc phòng là tác động tích cực; A, B, D là các tác động tiêu cực.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1462,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Việt Nam gia nhập Hiệp hội các quốc gia Đông Nam Á (ASEAN) vào năm nào?",
    "dapAn": [
      "1995",
      "1996",
      "1997",
      "1998"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo tiến trình hội nhập quốc tế của Việt Nam (nguồn ngoài Giáo trình 2021), Việt Nam chính thức gia nhập ASEAN ngày 28/7/1995.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1463,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Việt Nam tham gia Khu vực Thương mại tự do ASEAN (AFTA) vào năm nào?",
    "dapAn": [
      "1995",
      "1996",
      "1997",
      "1998"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo tiến trình hội nhập kinh tế quốc tế của Việt Nam (nguồn ngoài Giáo trình 2021), Việt Nam bắt đầu chính thức tham gia thực hiện Hiệp định ưu đãi thuế quan có hiệu lực chung (CEPT/AFTA) từ ngày 1/1/1996 (sau khi ký nghị định thư cuối năm 1995).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1464,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Việt Nam chính thức trở thành thành viên của Tổ chức Thương mại Thế giới (WTO) vào năm",
    "dapAn": [
      "2004",
      "2005",
      "2006",
      "2007"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo tiến trình hội nhập quốc tế của Việt Nam (nguồn ngoài Giáo trình 2021), Việt Nam chính thức trở thành thành viên thứ 150 của WTO ngày 11/1/2007 (lễ kết nạp tháng 11/2006, chính thức có hiệu lực từ 11/1/2007).",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1465,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung “Xây dựng nền kinh tế tự chủ phải trên cơ sở làm chủ công nghệ và chủ động, tích cực hội nhập, đa dạng hoá thị trường, nâng cao khả năng thích ứng của nền kinh tế” được Đảng ta nêu rõ trong văn bản nào?",
    "dapAn": [
      "Chiến lược phát triển kinh tế - xã hội 1991 - 2000",
      "Chiến lược phát triển kinh tế - xã hội 2001 – 2010",
      "Chiến lược phát triển kinh tế - xã hội 2011 - 2020",
      "Chiến lược phát triển kinh tế - xã hội 2021 - 2030"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (mục II.3.e và chú thích 1 từ Văn kiện Đại hội XIII), câu trích dẫn nguyên văn này nằm trong Chiến lược phát triển kinh tế - xã hội 2021 - 2030.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1466,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Hội nhập kinh tế quốc tế mang tính tất yếu khách quan vì",
    "dapAn": [
      "hội nhập kinh tế quốc tế là phương thức phát triển phổ biến của các nước",
      "hội nhập kinh tế quốc tế là xu hướng phát triển riêng của các nước lớn trên thế giới",
      "hội nhập kinh tế quốc tế góp phần hạn chế chủ quyền quốc gia của các nước kém phát triển",
      "hội nhập kinh tế quốc tế không phải là con đường giúp các nước kém phát triển khắc phục nguy cơ tụt hậu."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.a), hội nhập kinh tế quốc tế là phương thức phát triển phổ biến của các nước, nhất là các nước đang và kém phát triển. B, C, D đều sai sự thật.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1468,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Đối với các nước đang và kém phát triển thì hội nhập kinh tế quốc tế càng trở nên cần thiết, vì hội nhập kinh tế quốc tế…",
    "dapAn": [
      "là cơ hội để các nước này tiếp cận và sử dụng được các nguồn lực bên ngoài như tài chính, khoa học - công nghệ, kinh nghiệm của các nước cho phát triển",
      "có thể làm gia tăng sự phụ thuộc của nền kinh tế quốc gia vào thị trường bên ngoài",
      "tạo ra khoảng cách ngày càng xa giữa các nước phát triển với các nước đang và kém phát triển",
      "tạo điều kiện để các nước này tranh thủ nguồn viện trợ từ các nước phát triển trên thế giới"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.a), đây là lý do trực tiếp làm cho hội nhập trở thành phương thức phát triển phổ biến và cần thiết đối với các nước đang và kém phát triển.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1469,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khẳng định nào dưới đây là đúng khi nói về hội nhập kinh tế quốc tế?",
    "dapAn": [
      "Chỉ những nước phát triển mới đủ điều kiện tham gia hội nhập kinh tế quốc tế",
      "Các nước đang và kém phát triển không nên tham gia hội nhập kinh tế quốc tế",
      "Hội nhập kinh tế quốc tế là xu hướng chung của tất cả các nước trên thế giới",
      "Hội nhập kinh tế quốc tế là xu hướng riêng của các nước đang và kém phát triển"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.a), toàn cầu hóa kinh tế lôi cuốn tất cả các nước vào hệ thống phân công lao động quốc tế; không một quốc gia nào có thể đứng ngoài.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1470,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung của hội nhập kinh tế quốc tế ở nước ta là…",
    "dapAn": [
      "chuẩn bị các điều kiện để thực hiện hội nhập hiệu quả, thành công và thực hiện đa phương hoá các quan hệ đối ngoại",
      "chuẩn bị các điều kiện để thực hiện hội nhập hiệu quả, thành công và thực hiện đa dạng các hình thức, các mức độ hội nhập kinh tế quốc tế",
      "đa phương hoá các quan hệ đối ngoại và thực hiện các hình thức, các mức độ hội nhập kinh tế quốc tế",
      "thực hiện các hình thức, các mức độ hội nhập kinh tế quốc tế và phát huy nội lực"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.b), nội dung hội nhập kinh tế quốc tế gồm đúng 2 ý lớn: (1) chuẩn bị các điều kiện để hội nhập hiệu quả, thành công và (2) thực hiện đa dạng các hình thức, các mức độ hội nhập kinh tế quốc tế.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1471,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Tiến trình hội nhập kinh tế quốc tế được chia thành các mức độ cơ bản từ thấp đến cao là…",
    "dapAn": [
      "Thoả thuận thương mại ưu đãi (PTA), Khu vực mậu dịch tự do (FTA), Liên minh thuế quan (CU), Thị trường chung (hay thị trường duy nhất), Liên minh kinh tế - tiền tệ,...",
      "Khu vực mậu dịch tự do (FTA), Thoả thuận thương mại ưu đãi (PTA), Liên minh thuế quan (CU), Thị trường chung (hay thị trường duy nhất), Liên minh kinh tế - tiền tệ,...",
      "Liên minh thuế quan (CU), Thoả thuận thương mại ưu đãi (PTA), Khu vực mậu dịch tự do (FTA), Thị trường chung (hay thị trường duy nhất), Liên minh kinh tế - tiền tệ,...",
      "Khu vực mậu dịch tự do (FTA), Liên minh thuế quan (CU), Thị trường chung (hay thị trường duy nhất), Thoả thuận thương mại ưu đãi (PTA), Liên minh kinh tế - tiền tệ,..."
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.b), thứ tự từ thấp đến cao là: PTA -> FTA -> CU -> Thị trường chung -> Liên minh kinh tế - tiền tệ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1472,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nội dung nào dưới đây không phải là biện pháp mà nước ta cần thực hiện để xây dựng thành công nền kinh tế độc lập, tự chủ đi đôi với tích cực và chủ động hội nhập kinh tế quốc tế?",
    "dapAn": [
      "Hoàn thiện, bổ sung đường lối chung và đường lối kinh tế, xây dựng và phát triển đất nước",
      "Tăng cường mối quan hệ hợp tác với các nước phát triển trên thế giới bằng mọi giá",
      "Đẩy mạnh quan hệ kinh tế đối ngoại và chủ động hội nhập kinh tế quốc tế",
      "Tăng cường năng lực cạnh tranh của nền kinh tế bằng đổi mới, hoàn thiện thể chế kinh tế, hành chính"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.1.b và II.3.e), hội nhập không phải \"bằng mọi giá\" mà phải có lộ trình, giữ vững độc lập, tự chủ và lợi ích dân tộc. A, C, D là các biện pháp đúng trong 5 nhóm biện pháp ở mục II.3.e.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1475,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Điền từ ngữ thích hợp vào chỗ chấm: Nền kinh tế độc lập, tự chủ là nền kinh tế không bị ...(1) ., phụ thuộc vào nước khác, người khác hoặc vào một tổ chức kinh tế nào đó về đường lối, chính sách phát triển, không bị bất cứ ai dùng những điều kiện kinh tế, tài chính, thương mại, viện trợ... để ...(2)..., khống chế làm tổn hại... (3)... quốc gia và ...(4)... cơ bản của dân tộc.",
    "dapAn": [
      "(1) khống chế; (2) áp đặt; (3) lợi ích; (4) chủ quyền",
      "(1) lệ thuộc; (2) chi phối; (3) chủ quyền; (4) lợi ích",
      "(1) lệ thuộc; (2) áp đặt; (3) chủ quyền; (4) lợi ích",
      "(1) khống chế; (2) chi phối; (3) lợi ích; (4) chủ quyền"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (mục II.3.e): \"Nền kinh tế độc lập, tự chủ là nền kinh tế không bị lệ thuộc, phụ thuộc vào nước khác... để áp đặt, khống chế, làm tổn hại chủ quyền quốc gia và lợi ích cơ bản của dân tộc.\"",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1476,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nhiệm vụ nào được coi là nhiệm vụ trọng tâm nhằm xây dựng nền kinh tế độc lập, tự chủ, xây dựng cơ sở vật chất cho chủ nghĩa xã hội, giúp Việt Nam đi tắt, đón đầu, tránh nguy cơ tụt hậu xa hơn về kinh tế so với các nước khác?",
    "dapAn": [
      "Đẩy mạnh quan hệ kinh tế đối ngoại và chủ động hội nhập kinh tế quốc tế",
      "Đẩy mạnh công nghiệp hoá, hiện đại hoá đất nước",
      "Kết hợp chặt chẽ kinh tế với quốc phòng, an ninh và đối ngoại trong hội nhập quốc tế",
      "Đổi mới, hoàn thiện thể chế kinh tế, hành chính để tăng cường năng lực cạnh tranh của nền kinh tế"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (mục II.3.e), biện pháp thứ hai — đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước — được xác định là nhiệm vụ trọng tâm nhằm xây dựng nền kinh tế độc lập, tự chủ.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1504,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Nguồn vốn nào dưới đây mà ta có nghĩa vụ phải trả?",
    "dapAn": [
      "FDI.",
      "ODA",
      "Cả FDI và ODA",
      "Vốn liên doanh của nước ngoài"
    ],
    "dapAnDung": 1,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021. ODA (Hỗ trợ phát triển chính thức) phần lớn là vốn vay ưu đãi nên quốc gia tiếp nhận có nghĩa vụ hoàn trả cả gốc và lãi theo kỳ hạn; còn FDI và vốn liên doanh là đầu tư trực tiếp của nhà đầu tư nước ngoài.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1505,
    "chuong": 6,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khi nào nền kinh tế được gọi là nền kinh tế tri thức",
    "dapAn": [
      "Khi tổng sản phẩm các ngành kinh tế tri thức chiếm khoảng 70% tổng sản phẩm trong nước (GDP).",
      "Khi các ngành kinh tế tri thức chiếm 70% số ngành kinh tế",
      "Khi tri thức góp phần tạo ra khoảng 70% của GDP",
      "Cả a, b, c"
    ],
    "dapAnDung": 0,
    "giaiThich": "Ngoài phạm vi Chương 6 Giáo trình 2021 (theo tiêu chí của OECD và ngân hàng câu hỏi KTCT). Một nền kinh tế được coi là kinh tế tri thức khi tổng sản phẩm của các ngành kinh tế dựa vào tri thức chiếm khoảng 70% GDP.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": [
      "KHOA_THU_TU"
    ]
  },
  {
    "id": 1515,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Theo Giáo trình Kinh tế chính trị Mác - Lênin, quá trình phát triển của khoa học kinh tế chính trị có thể khái quát thành mấy thời kỳ lịch sử chủ yếu?",
    "dapAn": [
      "Hai thời kỳ: từ thời cổ đại đến thế kỷ XVIII và từ sau thế kỷ XVIII đến nay",
      "Ba thời kỳ: trọng thương, trọng nông và kinh tế chính trị cổ điển",
      "Hai thời kỳ: từ thế kỷ XV đến thế kỷ XVII và từ thế kỷ XVIII đến nay",
      "Bốn thời kỳ: cổ đại, trung đại, cận đại và hiện đại"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục I Chương 1), quá trình phát triển của khoa học kinh tế chính trị được khái quát thành hai thời kỳ lịch sử: từ thời cổ đại đến thế kỷ XVIII và từ sau thế kỷ XVIII đến nay.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1516,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Những đại biểu nào sau đây thuộc trường phái chủ nghĩa trọng nông ở nước Pháp?",
    "dapAn": [
      "William Stafford, Thomas Mun, Antonio Serra",
      "Pierre Boisguilbert, François Quesnay, Jacques Turgot",
      "William Petty, Adam Smith, David Ricardo",
      "Gasparo Scaruffi, Antoine de Montchrétien, Thomas Mun"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục I Chương 1), chủ nghĩa trọng nông hình thành và phát triển ở nước Pháp với các đại biểu tiêu biểu là Pierre Boisguilbert, François Quesnay và Jacques Turgot.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1517,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Hạn chế lịch sử lớn nhất trong lý luận của chủ nghĩa trọng nông là gì?",
    "dapAn": [
      "Cho rằng nguồn gốc của lợi nhuận chỉ đến từ thương nghiệp mua rẻ, bán đắt",
      "Cho rằng chỉ có nông nghiệp mới là sản xuất",
      "Chưa nghiên cứu các phạm trù giá trị, tiền lương, lợi nhuận",
      "Chỉ nghiên cứu lĩnh vực lưu thông mà bỏ qua sản xuất"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Mục I Chương 1), tuy có bước tiến khi hướng vào lĩnh vực sản xuất, chủ nghĩa trọng nông không vượt qua được hạn chế lịch sử khi cho rằng chỉ có nông nghiệp mới là sản xuất.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1518,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Đóng góp khoa học nổi bật của kinh tế chính trị cổ điển Anh so với chủ nghĩa trọng nông là đã rút ra kết luận nào sau đây?",
    "dapAn": [
      "Nguồn gốc của cải chỉ đến từ ngoại thương và tích trữ tiền tệ",
      "Chỉ có lao động trong nông nghiệp mới tạo ra sản phẩm ròng",
      "Giá trị là do hao phí lao động tạo ra và giá trị khác với của cải",
      "Chính sách kinh tế quyết định sự tồn tại của quy luật kinh tế"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục I Chương 1), kinh tế chính trị cổ điển Anh đã rút ra kết luận giá trị là do hao phí lao động tạo ra và giá trị khác với của cải.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1519,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Theo nghĩa hẹp, kinh tế chính trị nghiên cứu đối tượng nào và được C. Mác thể hiện rõ nhất trong tác phẩm nào?",
    "dapAn": [
      "Quan hệ sản xuất và trao đổi trong một phương thức sản xuất nhất định; bộ Tư bản",
      "Những quy luật chung cho mọi xã hội loài người; Hệ tư tưởng Đức",
      "Biểu hiện kỹ thuật của sản xuất và trao đổi; Bản thảo kinh tế",
      "Các chính sách kinh tế của nhà nước tư sản; Tuyên ngôn của Đảng Cộng sản"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1 Chương 1), theo nghĩa hẹp, kinh tế chính trị nghiên cứu quan hệ sản xuất và trao đổi trong một phương thức sản xuất nhất định, được C. Mác thể hiện rõ nhất trong bộ *Tư bản*.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1520,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Cách hiểu trước đây trong điều kiện kinh tế kế hoạch hóa tập trung thường quy hẹp đối tượng nghiên cứu của kinh tế chính trị Mác - Lênin về ba mặt nào của quan hệ sản xuất?",
    "dapAn": [
      "Quan hệ sản xuất, quan hệ lưu thông, quan hệ tiêu dùng",
      "Quan hệ lực lượng sản xuất, quan hệ kiến trúc thượng tầng, quan hệ thị trường",
      "Quan hệ phân công lao động, quan hệ trao đổi hàng hóa, quan hệ tích lũy",
      "Quan hệ sở hữu, quan hệ tổ chức quản lý, quan hệ phân phối thu nhập"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.1 Chương 1), trước đây trong điều kiện kế hoạch hóa tập trung, hầu hết nghiên cứu chỉ quy quan hệ sản xuất về ba mặt: quan hệ sở hữu, quan hệ tổ chức quản lý và quan hệ phân phối thu nhập.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1521,
    "chuong": 1,
    "loai": "LÝ THUYẾT",
    "cauHoi": "Theo Giáo trình Kinh tế chính trị Mác - Lênin, mục đích xuyên suốt của môn học không chỉ hướng đến thúc đẩy sự giàu có mà còn nhằm:",
    "dapAn": [
      "Thay thế hoàn toàn các môn khoa học kinh tế chuyên ngành",
      "Nghiên cứu riêng quy luật vận động của kinh tế hàng hóa tư bản chủ nghĩa",
      "Cung cấp cơ sở khoa học góp phần thúc đẩy trình độ văn minh và phát triển toàn diện của xã hội",
      "Tạo ra các quy luật kinh tế mới phù hợp với từng giai đoạn lịch sử"
    ],
    "dapAnDung": 2,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.2 Chương 1), mục đích xuyên suốt của kinh tế chính trị Mác - Lênin không chỉ hướng đến thúc đẩy sự giàu có mà còn cung cấp cơ sở khoa học góp phần thúc đẩy trình độ văn minh và phát triển toàn diện của xã hội.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1522,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Theo Hộp 1.2 của Giáo trình, khi việc vận dụng quy luật kinh tế không phù hợp với thực tiễn, con người cần xử lý như thế nào?",
    "dapAn": [
      "Thủ tiêu quy luật kinh tế cũ để ban hành quy luật kinh tế mới",
      "Thay đổi hành vi của mình (hoặc ban hành chính sách phù hợp), chứ không thay đổi được quy luật",
      "Giữ nguyên hành vi và chờ quy luật kinh tế tự điều chỉnh theo ý muốn chủ quan",
      "Tách rời chính sách kinh tế khỏi sự tác động của các quy luật kinh tế"
    ],
    "dapAnDung": 1,
    "giaiThich": "Theo Giáo trình 2021 (Hộp 1.2 Chương 1), quy luật kinh tế tồn tại khách quan; khi vận dụng không phù hợp, con người phải thay đổi hành vi của mình (hoặc thay thế chính sách không phù hợp) chứ không thay đổi được quy luật.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1523,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Khi vận dụng phương pháp trừu tượng hóa khoa học để nghiên cứu bản chất quan hệ lợi ích kinh tế giữa người lao động và người sử dụng sức lao động, yếu tố nào có thể gạt bỏ và yếu tố nào không thể gạt bỏ?",
    "dapAn": [
      "Có thể gạt bỏ yếu tố tình cảm cá nhân, nhưng không thể gạt bỏ lợi ích kinh tế của mỗi chủ thể",
      "Có thể gạt bỏ lợi ích kinh tế của mỗi chủ thể, nhưng không thể gạt bỏ yếu tố tình cảm cá nhân",
      "Phải gạt bỏ cả lợi ích kinh tế lẫn điều kiện tổ chức sản xuất",
      "Không được gạt bỏ bất kỳ yếu tố ngẫu nhiên hay tạm thời nào"
    ],
    "dapAnDung": 0,
    "giaiThich": "Theo Giáo trình 2021 (Mục II.3 Chương 1), trong ví dụ về giới hạn trừu tượng hóa, có thể gạt bỏ yếu tố tình cảm cá nhân nhưng không thể gạt bỏ lợi ích kinh tế vì làm vậy sẽ làm thay đổi bản chất quan hệ lợi ích kinh tế.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  },
  {
    "id": 1524,
    "chuong": 1,
    "loai": "THỰC HÀNH & VẬN DỤNG",
    "cauHoi": "Trong chức năng thực tiễn của kinh tế chính trị Mác - Lênin, ý nghĩa trực tiếp của môn học đối với sinh viên là gì?",
    "dapAn": [
      "Cung cấp quy trình kỹ thuật vận hành máy móc trong doanh nghiệp sản xuất",
      "Thay thế hoàn toàn kiến thức chuyên môn của từng ngành, nghề đào tạo",
      "Chỉ phục vụ mục đích nghiên cứu lịch sử tư tưởng cổ đại",
      "Là cơ sở khoa học lý luận để nhận diện, định vị vai trò, trách nhiệm sáng tạo và xây dựng kỹ năng hoạt động phù hợp quy luật khách quan"
    ],
    "dapAnDung": 3,
    "giaiThich": "Theo Giáo trình 2021 (Mục III.2 Chương 1), đối với sinh viên, kinh tế chính trị Mác - Lênin là cơ sở khoa học lý luận để nhận diện, định vị vai trò, trách nhiệm sáng tạo và xây dựng tư duy, tầm nhìn, kỹ năng hoạt động phù hợp quy luật khách quan.",
    "ghiChu": "",
    "nghiLoi": "",
    "canhBao": []
  }
];
