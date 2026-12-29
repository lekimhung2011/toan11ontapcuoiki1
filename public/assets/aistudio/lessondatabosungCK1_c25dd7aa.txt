export const lessonData = {
 "title": "Ôn tập cuối học kì I – Toán 11 (2026–2027)",
 "school": "Trường THPT Trần Hưng Đạo",
 "durationMinutes": 90,
 "chapters": [
  {
   "id": 1,
   "title": "CHỦ ĐỀ I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC"
  },
  {
   "id": 2,
   "title": "CHỦ ĐỀ II. DÃY SỐ, CẤP SỐ CỘNG, CẤP SỐ NHÂN"
  },
  {
   "id": 3,
   "title": "CHỦ ĐỀ III. PHÂN TÍCH VÀ XỬ LÍ DỮ LIỆU"
  },
  {
   "id": 4,
   "title": "CHỦ ĐỀ IV. ĐƯỜNG THẲNG VÀ MẶT PHẲNG TRONG KHÔNG GIAN"
  },
  {
   "id": 5,
   "title": "CHỦ ĐỀ V. QUAN HỆ SONG SONG TRONG KHÔNG GIAN. PHÉP CHIẾU SONG SONG"
  },
  {
   "id": 6,
   "title": "CHỦ ĐỀ VI. GIỚI HẠN VÀ HÀM SỐ LIÊN TỤC"
  }
 ],
 "contents": [
  {
   "id": 1,
   "chapter": 1,
   "title": "Góc lượng giác và các phép biến đổi lượng giác",
   "focus": "Câu 13a (DT2 – B), 13d (DT2 – H).",
   "theory": "> • Góc lượng giác có chiều dương ngược chiều kim đồng hồ. $180^{\\circ} = \\pi\\,\\text{rad}$; số đo cùng tia đầu, tia cuối: $\\alpha + 2k\\pi$ ($k\\in \\mathbb{Z}$). Hệ thức Chasles: $\\text{sđ}(OA,OB) + \\text{sđ}(OB,OC) = \\text{sđ}(OA,OC) + 2k\\pi$ (đơn vị radian).\n>\n> • Điểm biểu diễn góc $x$ trên đường tròn đơn vị có tọa độ $\\left( \\cos x;\\sin x \\right)$. $\\tan x = \\frac{\\sin x}{\\cos x}$ khi $\\cos x \\neq 0$; $\\cot x = \\frac{\\cos x}{\\sin x}$ khi $\\sin x \\neq 0$.\n\n| $$x$$      | $$0$$ | $$\\frac{\\pi}{6}$$      | $$\\frac{\\pi}{4}$$      | $$\\frac{\\pi}{3}$$      | $$\\frac{\\pi}{2}$$ |\n|--------------|--------------|-----------|-----------|-----------|--------------|\n| $$\\sin x$$ | 0     | $$\\frac{1}{2}$$        | $$\\frac{\\sqrt{2}}{2}$$ | $$\\frac{\\sqrt{3}}{2}$$ | 1                 |\n| $$\\cos x$$ | 1     | $$\\frac{\\sqrt{3}}{2}$$ | $$\\frac{\\sqrt{2}}{2}$$ | $$\\frac{1}{2}$$        | 0                 |\n| $$\\tan x$$ | 0     | $$\\frac{\\sqrt{3}}{3}$$ | 1                      | $$\\sqrt{3}$$           | KXĐ               |\n| $$\\cot x$$ | KXĐ   | $$\\sqrt{3}$$           | 1                      | $$\\frac{\\sqrt{3}}{3}$$ | 0                 |\n\n> • Hệ thức cơ bản: $\\sin^{2}x + \\cos^{2}x = 1$; $1 + \\tan^{2}x = \\frac{1}{\\cos^{2}x}$; $1 + \\cot^{2}x = \\frac{1}{\\sin^{2}x}$; $\\tan x\\cot x = 1$ (khi xác định).\n>\n> • Góc đối: $\\sin( - x) = - \\sin x$, $\\cos( - x) = \\cos x$, $\\tan( - x) = - \\tan x$, $\\cot( - x) = - \\cot x$. Góc bù: $\\sin(\\pi - x) = \\sin x$, $\\cos(\\pi - x) = - \\cos x$. Góc phụ: $\\sin\\left( \\frac{\\pi}{2} - x \\right) = \\cos x$, $\\cos\\left( \\frac{\\pi}{2} - x \\right) = \\sin x$. Hơn kém $\\pi$: sin, cos đổi dấu; tan, cot giữ nguyên. Với góc bù tan, cot đổi dấu; với góc phụ tan và cot đổi cho nhau.\n>\n> • Công thức cộng: $\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$; $\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$; $\\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a\\tan b}$ (khi hai vế xác định).\n>\n> • Nhân đôi: $\\sin 2a = 2\\sin a\\cos a$; $\\cos 2a = 2\\cos^{2}a - 1 = 1 - 2\\sin^{2}a = \\cos^{2}a - \\sin^{2}a$; $\\tan 2a = \\frac{2\\tan a}{1 - \\tan^{2}a}$ (khi xác định).\n>\n> • Tích thành tổng: $2\\cos a\\cos b = \\cos (a - b) + \\cos (a + b)$; $2\\sin a\\sin b = \\cos (a - b) - \\cos (a + b)$; $2\\sin a\\cos b = \\sin (a + b) + \\sin (a - b)$.\n>\n> • Tổng thành tích: $\\cos a + \\cos b = 2\\cos\\frac{a + b}{2}\\cos\\frac{a - b}{2}$; $\\cos a - \\cos b = - 2\\sin\\frac{a + b}{2}\\sin\\frac{a - b}{2}$; $\\sin a + \\sin b = 2\\sin\\frac{a + b}{2}\\cos\\frac{a - b}{2}$; với hiệu: $\\sin a - \\sin b = 2\\cos\\frac{a + b}{2}\\sin\\frac{a - b}{2}$.",
   "methods": [
    "**Dạng 1. Đổi đơn vị, xác định giá trị và dấu** (Bổ trợ). Chọn DEG hoặc RAD đúng đơn vị; xác định góc phần tư rồi dùng hệ thức cơ bản.",
    "**Dạng 2. Hệ thức cơ bản và biến đổi lượng giác.** Tìm sin, cos theo dấu; dùng công thức cộng, nhân đôi, tích–tổng và tổng–tích.",
    "**Dạng 3. Vận dụng thực tiễn và máy tính cầm tay.** Xác định góc theo mô hình, thay số và ghi đơn vị, làm tròn theo đề."
   ]
  },
  {
   "id": 2,
   "chapter": 1,
   "title": "Hàm số lượng giác và đồ thị",
   "focus": "Câu 13b (DT2 – B).",
   "theory": "| **Hàm số**   | **Tập xác định**                                 | **Tập giá trị**          | **Chẵn/lẻ** | **Chu kì** |\n|---------------|-------------------|----------------|-------------|------------|\n| $$y = \\sin x$$ | $$\\mathbb{R}$$                                   | $$\\lbrack - 1;1\\rbrack$$ | Lẻ          | $$2\\pi$$   |\n| $$y = \\cos x$$ | $$\\mathbb{R}$$                                   | $$\\lbrack - 1;1\\rbrack$$ | Chẵn        | $$2\\pi$$   |\n| $$y = \\tan x$$ | $$\\mathbb{R}\\backslash\\{\\frac{\\pi}{2} + k\\pi\\}$$ | $$\\mathbb{R}$$           | Lẻ          | $$\\pi$$    |\n| $$y = \\cot x$$ | $$\\mathbb{R}\\backslash\\{k\\pi\\}$$                 | $$\\mathbb{R}$$           | Lẻ          | $$\\pi$$    |\n\nTrong bảng, $k\\in \\mathbb{Z}$. Hàm chẵn có đồ thị đối xứng qua trục tung; hàm lẻ có đồ thị đối xứng qua gốc tọa độ. Hàm tuần hoàn có $f(x + T) = f(x)$ với $T > 0$ và tập xác định bất biến qua phép tịnh tiến $T$.\n\n> • Sin đồng biến trên $\\left\\lbrack - \\frac{\\pi}{2} + 2k\\pi;\\frac{\\pi}{2} + 2k\\pi \\right\\rbrack$, nghịch biến trên $\\left\\lbrack \\frac{\\pi}{2} + 2k\\pi;\\frac{3\\pi}{2} + 2k\\pi \\right\\rbrack$.\n>\n> • Cos nghịch biến trên $\\lbrack 2k\\pi;\\pi + 2k\\pi\\rbrack$, đồng biến trên $\\lbrack - \\pi + 2k\\pi;2k\\pi\\rbrack$.\n>\n> • Tan đồng biến trên mỗi khoảng $\\left( - \\frac{\\pi}{2} + k\\pi;\\frac{\\pi}{2} + k\\pi \\right)$; cot nghịch biến trên mỗi khoảng $\\left( k\\pi;(k + 1)\\pi \\right)$.\n>\n> • Vẽ đồ thị: lấy các điểm đặc biệt trong một chu kì, dùng tính đối xứng và tuần hoàn. Với tan, cot chú ý các đường thẳng đứng tại điểm không xác định.",
   "methods": [
    "**Dạng 1. Tập xác định, tập giá trị, tính chẵn lẻ, chu kì.** Nhớ bảng; khi có đối số biến đổi, giải điều kiện của đối số.",
    "**Dạng 2. Đọc và vẽ đồ thị; khoảng biến thiên** (Bổ trợ)."
   ]
  },
  {
   "id": 3,
   "chapter": 1,
   "title": "Phương trình lượng giác cơ bản",
   "focus": "Câu 13c (DT2 – B).",
   "theory": "Với $k\\in \\mathbb{Z}$:\n\n> • $\\sin x = \\sin \\alpha \\Leftrightarrow x = \\alpha + 2k\\pi$ hoặc $x = \\pi - \\alpha + 2k\\pi$.\n>\n> • $\\cos x = \\cos \\alpha \\Leftrightarrow x = \\pm \\alpha + 2k\\pi$.\n>\n> • $\\tan x = \\tan \\alpha \\Leftrightarrow x = \\alpha + k\\pi$ (tan xác định).\n>\n> • $\\cot x = \\cot \\alpha \\Leftrightarrow x = \\alpha + k\\pi$ (cot xác định).\n>\n> • Phương trình $\\sin x = m$ hoặc $\\cos x = m$ có nghiệm khi và chỉ khi $|m| \\leq 1$. Phương trình tan, cot bằng $m$ có nghiệm với mọi $m\\mathbb{\\in R}$. Dùng máy tính tìm góc đại diện, sau đó viết họ nghiệm đầy đủ.",
   "methods": [
    "**Dạng 1. Nhận biết công thức nghiệm và kiểm tra nghiệm.** Chọn đúng chu kì; sin có hai họ nghiệm (có thể trùng), cos dùng dấu ±.",
    "**Dạng 2. Đưa về phương trình cơ bản, tìm nghiệm trên đoạn** (Bổ trợ)."
   ]
  },
  {
   "id": 4,
   "chapter": 2,
   "title": "Dãy số; dãy số tăng, giảm, bị chặn",
   "focus": "Kiến thức nền cho câu 20; toàn bộ mục này là bổ trợ.",
   "theory": "Dãy số vô hạn là hàm số xác định trên tập các số nguyên dương, kí hiệu $\\left( u_{n} \\right)$. Dãy hữu hạn có hữu hạn số hạng. Có thể cho dãy bằng liệt kê, công thức tổng quát, hệ thức truy hồi hoặc mô tả.\n\n> • Tăng nếu $u_{n + 1} > u_{n}$; giảm nếu $u_{n + 1} < u_{n}$ với mọi $n \\geq 1$. Xét hiệu $u_{n + 1} - u_{n}$; nếu các số hạng dương có thể xét tỉ số $\\frac{u_{n + 1}}{u_{n}}$ so với 1.\n>\n> • Bị chặn trên nếu tồn tại $M$ sao cho $u_{n} \\leq M$; bị chặn dưới nếu tồn tại $m$ sao cho $u_{n} \\geq m$. Bị chặn khi có cả hai.",
   "methods": [
    "**Dạng 1. Xác định số hạng; nhận biết cách cho dãy.** Thay chỉ số hoặc tính lần lượt từ truy hồi.",
    "**Dạng 2. Nhận biết tính tăng, giảm và bị chặn.**"
   ]
  },
  {
   "id": 5,
   "chapter": 2,
   "title": "Cấp số cộng và cấp số nhân",
   "focus": "Câu 20 (TL – V). Ma trận gộp hai nội dung vào một vị trí, vì vậy phải luyện cả hai loại cấp số.",
   "theory": "| **Nội dung**      | **Cấp số cộng (CSC)**                                                                                         | **Cấp số nhân (CSN)**                                                            |\n|--------------|-----------------------------|------------------------------|\n| Truy hồi          | $$u_{n + 1} = u_{n} + d$$                                                                                     | $$u_{n + 1} = qu_{n}$$                                                           |\n| Số hạng tổng quát | $$u_{n} = u_{1} + (n - 1)d$$                                                                                  | $$u_{n} = u_{1}q^{n - 1}$$                                                       |\n| Tổng n số hạng    | $$S_{n} = \\frac{n\\left( u_{1} + u_{n} \\right)}{2} = \\frac{n\\left\\lbrack 2u_{1} + (n - 1)d \\right\\rbrack}{2}$$ | $S_{n} = u_{1}\\frac{1 - q^{n}}{1 - q}$, $q \\neq 1$; $S_{n} = nu_{1}$ nếu $q = 1$ |\n| Tính chất         | $$2u_{k} = u_{k - 1} + u_{k + 1}$$                                                                            | $$u_{k}^{2} = u_{k - 1}u_{k + 1}$$                                               |\n\nCác tính chất ở dòng cuối dùng cho $k \\geq 2$. CSC: tăng/giảm một lượng cố định. CSN: nhân với một hệ số cố định; tăng $r\\%$ mỗi kì tương ứng nhân $1 + \\frac{r}{100}$, giảm $r\\%$ tương ứng nhân $1 - \\frac{r}{100}$.",
   "methods": [
    "**Dạng 1. Xác định công sai/công bội, số hạng tổng quát và tổng.** Lập hệ từ dữ kiện, tìm $u_{1},d$ hoặc $u_{1},q$ rồi áp dụng công thức.",
    "**Dạng 2. Bài toán thực tiễn về tổng hữu hạn.** Đọc kỹ \"mỗi lần\", \"sau n lần\", \"tổng cộng\"; phân biệt số hạng với tổng."
   ]
  },
  {
   "id": 6,
   "chapter": 3,
   "title": "Các số đặc trưng của mẫu số liệu ghép nhóm",
   "focus": "Câu 1 (DT1 – B). Các bài tính toán dưới đây bổ trợ yêu cầu cần đạt của bản đặc tả.",
   "theory": "Với nhóm $\\lbrack a_{i};b_{i})$ có tần số $n_{i}$, giá trị đại diện $x_{i} = \\frac{a_{i} + b_{i}}{2}$; cỡ mẫu $N = \\sum n_{i}$.\n\n> • Số trung bình: $\\overline{x} = \\frac{\\sum n_{i}x_{i}}{N}$, phản ánh giá trị trung tâm.\n>\n> • Trung vị $M_{e}$ chia mẫu đã sắp xếp thành hai nửa; $Q_{1},Q_{2},Q_{3}$ tương ứng các mốc 25%, 50%, 75%; $Q_{2} = M_{e}$.\n>\n> • Công thức nội suy: $Q_{p} = L + \\frac{pN - F}{f}h$ với $p = \\frac{1}{4},\\frac{1}{2},\\frac{3}{4}$; $L$ là cận dưới nhóm chứa vị trí $pN$, $F$ là tần số tích lũy trước nhóm, $f$ là tần số nhóm, $h$ là độ dài nhóm. Chọn nhóm theo tần số tích lũy.\n>\n> • Mốt: $M_{o} = L + \\frac{f - f_{-}}{\\left( f - f_{-} \\right) + \\left( f - f_{+} \\right)}h$ với nhóm có tần số lớn nhất (duy nhất, các nhóm có độ dài bằng nhau); $f_{-},f_{+}$ là tần số nhóm liền trước, liền sau (lấy 0 nếu không có nhóm kề).",
   "methods": [
    "**Dạng 1. Nhận biết giá trị đại diện, cỡ mẫu và ý nghĩa.**",
    "**Dạng 2. Tính các số đặc trưng từ bảng ghép nhóm** (Bổ trợ)."
   ]
  },
  {
   "id": 7,
   "chapter": 4,
   "title": "Quan hệ liên thuộc; hình chóp và hình tứ diện",
   "focus": "Câu 14a (DT2 – B).",
   "theory": "> • Qua ba điểm không thẳng hàng xác định duy nhất một mặt phẳng. Nếu hai điểm phân biệt thuộc mặt phẳng thì đường thẳng qua hai điểm đó nằm trong mặt phẳng.\n>\n> • Ba cách xác định mặt phẳng: ba điểm không thẳng hàng; một đường thẳng và một điểm không thuộc nó; hai đường thẳng cắt nhau. Hai đường thẳng song song phân biệt cũng xác định một mặt phẳng.\n>\n> • Hai mặt phẳng phân biệt có điểm chung thì có giao tuyến là đường thẳng. Hình chóp có một đáy đa giác và các mặt bên tam giác chung đỉnh. Tứ diện có 4 đỉnh, 6 cạnh, 4 mặt tam giác.\n>\n> • Tìm giao tuyến: xác định hai điểm chung phân biệt. Tìm giao điểm của đường thẳng và mặt phẳng: chọn mặt phẳng phụ chứa đường thẳng, tìm giao tuyến của hai mặt phẳng, rồi tìm điểm cắt.",
   "methods": [
    "**Dạng 1. Nhận biết điểm, đường, mặt phẳng; số đỉnh, cạnh, mặt.**",
    "**Dạng 2. Xác định giao tuyến, giao điểm** (Bổ trợ, phục vụ bài hình học song song)."
   ]
  },
  {
   "id": 8,
   "chapter": 5,
   "title": "Hai đường thẳng song song",
   "focus": "Câu 14b (DT2–B), 11 (DT1–H), 15 (DT3–H), 21 (TL–V).",
   "theory": "> • Hai đường thẳng phân biệt: cắt nhau nếu có một điểm chung; song song nếu đồng phẳng và không có điểm chung; chéo nhau nếu không đồng phẳng. Hai đường có từ hai điểm chung trở lên thì trùng nhau.\n>\n> • Qua một điểm không thuộc một đường thẳng có duy nhất một đường thẳng song song với đường đã cho. Hai đường phân biệt cùng song song với một đường thứ ba thì song song với nhau.\n>\n> • Định lí về giao tuyến: nếu ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến đồng quy hoặc đôi một song song. Nếu hai mặt phẳng chứa hai đường thẳng song song và cắt nhau thì giao tuyến song song với hai đường đó hoặc trùng với một trong hai đường.\n>\n> • Công cụ thường dùng: đường trung bình trong tam giác, định lí Thalès đảo, các cạnh đối của hình bình hành.",
   "methods": [
    "**Dạng 1. Nhận biết vị trí tương đối.** Kiểm tra đồng phẳng trước khi kết luận song song.",
    "**Dạng 2. Chứng minh hai đường song song; xác định phương giao tuyến.** Tìm tam giác có đường trung bình hoặc dùng định lí giao tuyến.",
    "**Dạng 3. Trả lời ngắn: đếm đường, tính độ dài, tỉ số.**"
   ]
  },
  {
   "id": 9,
   "chapter": 5,
   "title": "Đường thẳng và mặt phẳng song song",
   "focus": "Câu 2 (DT1–B), 14c (DT2–B), 19 (TL–H).",
   "theory": "> • Ba vị trí của đường thẳng với mặt phẳng: nằm trong, cắt tại một điểm hoặc song song (không có điểm chung).\n>\n> • Điều kiện: nếu $a \\not\\subset  (P)$, $b \\subset (P)$ và $a \\parallel b$ thì $a \\parallel (P)$.\n>\n> • Nếu $a \\parallel (P)$, mặt phẳng $(Q)$ chứa $a$ và $(Q) \\cap (P) = b$ thì $a \\parallel b$.\n>\n> • Quy trình chứng minh: (1) tìm đường thẳng $b$ nằm trong mặt phẳng cần chứng minh; (2) chứng minh $a \\parallel b$; (3) khẳng định $a$ không nằm trong mặt phẳng ấy; (4) kết luận.",
   "methods": [
    "**Dạng 1. Nhận biết điều kiện và tính chất.**",
    "**Dạng 2. Chứng minh đường thẳng song song mặt phẳng.** Ưu tiên đường trung bình, tỉ lệ đoạn thẳng và hình bình hành.",
    "**Dạng 3. Tính chất giao tuyến của mặt phẳng chứa đường song song.**"
   ]
  },
  {
   "id": 10,
   "chapter": 5,
   "title": "Hai mặt phẳng song song; định lí Thalès; hình lăng trụ và hình hộp",
   "focus": "Câu 3, 4, 5 (DT1–B), 12 (DT1–H), 14d (DT2–H), 16 (DT3–H).",
   "theory": "> • Hai mặt phẳng song song nếu không có điểm chung. Nếu $(P)$ chứa hai đường thẳng cắt nhau cùng song song với $(Q)$ thì $(P) \\parallel (Q)$.\n>\n> • Qua một điểm nằm ngoài mặt phẳng có duy nhất một mặt phẳng song song với mặt phẳng đã cho. Nếu một mặt phẳng cắt hai mặt phẳng song song thì hai giao tuyến song song.\n>\n> • Nếu ba mặt phẳng song song cắt hai cát tuyến tại $A,B,C$ và $A',B',C'$ tương ứng thì $\\frac{AB}{BC} = \\frac{A'B'}{B'C'}$, $\\frac{AB}{AC} = \\frac{A'B'}{A'C'}$ (định lí Thalès trong không gian).\n>\n> • Lăng trụ: hai đáy là hai đa giác bằng nhau nằm trên hai mặt phẳng song song; các cạnh bên song song và bằng nhau; mặt bên là hình bình hành. Lăng trụ đáy n cạnh có $2n$ đỉnh, $3n$ cạnh, $n + 2$ mặt. Hình hộp là lăng trụ có đáy hình bình hành; các mặt đối song song và bằng nhau, bốn đường chéo nối các đỉnh đối đồng quy tại trung điểm mỗi đường.",
   "methods": [
    "**Dạng 1. Nhận biết mặt phẳng song song, tính chất lăng trụ/hình hộp.**",
    "**Dạng 2. Điều kiện song song; suy luận giao tuyến.**",
    "**Dạng 3. Định lí Thalès, tỉ số và tính độ dài trong lăng trụ, hình hộp.**"
   ]
  },
  {
   "id": 11,
   "chapter": 5,
   "title": "Phép chiếu song song và hình biểu diễn",
   "focus": "Câu 6, 7 (DT1–B), 22 (TL–V).",
   "theory": "> • Cho mặt phẳng chiếu $(P)$ và phương chiếu là đường thẳng $d$ không song song và không nằm trong $(P)$. Ảnh $M'$ của điểm $M$ là giao điểm của đường qua $M$ song song hoặc trùng với phương $d$ và $(P)$.\n>\n> • Phép chiếu song song bảo toàn tính thẳng hàng và thứ tự của các điểm trên đường không cùng phương chiếu; biến hai đường song song thành hai đường song song hoặc trùng nhau nếu không bị thu thành điểm. Bảo toàn tỉ số độ dài hai đoạn trên cùng một đường hoặc hai đường song song (không cùng phương chiếu), đặc biệt bảo toàn trung điểm.\n>\n> • Đường cùng phương chiếu có ảnh là một điểm. Một đoạn thẳng có ảnh là đoạn thẳng hoặc điểm. Tam giác trong mặt phẳng không chứa phương chiếu có ảnh là tam giác. Đường tròn trong mặt phẳng không chứa phương chiếu có ảnh là elip hoặc đường tròn; nếu mặt phẳng chứa phương chiếu, ảnh suy biến thành đoạn thẳng.\n>\n> • Hình biểu diễn: đường nhìn thấy vẽ nét liền, đường khuất vẽ nét đứt; không mặc nhiên bảo toàn góc, độ dài, vuông góc. Hình vuông/hình chữ nhật thường biểu diễn bằng hình bình hành không suy biến.",
   "methods": [
    "**Dạng 1. Nhận biết tính chất phép chiếu.**",
    "**Dạng 2. Xác định ảnh của điểm, đoạn, tam giác, đường tròn; vẽ hình biểu diễn.**"
   ]
  },
  {
   "id": 12,
   "chapter": 6,
   "title": "Giới hạn dãy số và tổng cấp số nhân lùi vô hạn",
   "focus": "Câu 23, 24 (TL–V).",
   "theory": "> • $\\lim_{n \\rightarrow + \\infty}c = c$; $\\lim_{n \\rightarrow + \\infty}\\frac{1}{n^{k}} = 0$ ($k \\in \\mathbb{N}^{*}$); $\\lim_{n \\rightarrow + \\infty}q^{n} = 0$ nếu $|q| < 1$. Với $k > 0$, $n^{k} \\rightarrow + \\infty$.\n>\n> • Nếu $u_{n} \\rightarrow a$, $v_{n} \\rightarrow b$ hữu hạn, thì giới hạn của tổng, hiệu, tích lần lượt là $a + b,a - b,ab$; của thương là $\\frac{a}{b}$ nếu $b \\neq 0$. Nếu $u_{n} \\geq 0$ thì $\\lim\\sqrt{u_{n}} = \\sqrt{a}$.\n>\n> • Phân thức đa thức: chia tử và mẫu cho lũy thừa bậc cao nhất thích hợp; bậc tử nhỏ hơn bậc mẫu cho giới hạn 0, bằng bậc cho tỉ số hệ số đầu. Dạng căn: đưa $n^{k}$ ra ngoài căn hoặc nhân liên hợp. Với $n > 0$, $\\sqrt{n^{2}} = n$.\n>\n> • CSN lùi vô hạn là CSN có $|q| < 1$. Tổng $S = u_{1} + u_{2} + \\cdots = \\frac{u_{1}}{1 - q}$. Trong mô hình lặp, xác định đúng số hạng đầu và số lần xuất hiện của mỗi đoạn.",
   "methods": [
    "**Dạng 1. Giới hạn phân thức, lũy thừa.** Trình bày phép chia và áp dụng giới hạn cơ bản.",
    "**Dạng 2. Giới hạn chứa căn thức.**",
    "**Dạng 3. Tổng CSN lùi vô hạn; số thập phân tuần hoàn.**",
    "**Dạng 4. Bài toán thực tiễn với tổng vô hạn.**"
   ]
  },
  {
   "id": 13,
   "chapter": 6,
   "title": "Giới hạn của hàm số",
   "focus": "Câu 17 (DT3–H), câu 18 (DT3–V).",
   "theory": "> • Giới hạn tại $a$ tồn tại và bằng $L$ khi hai giới hạn một phía cùng bằng $L$: $\\lim_{x \\rightarrow a^{-}}f(x) = \\lim_{x \\rightarrow a^{+}}f(x) = L$.\n>\n> • $\\lim_{x \\rightarrow \\pm \\infty}\\frac{c}{x^{k}} = 0$ với $k$ nguyên dương; $\\lim_{x \\rightarrow a^{+}}\\frac{1}{x - a} = + \\infty$; $\\lim_{x \\rightarrow a^{-}}\\frac{1}{x - a} = - \\infty$.\n>\n> • Nếu các giới hạn hữu hạn tồn tại thì áp dụng phép toán tổng, hiệu, tích, thương (mẫu có giới hạn khác 0), căn (khi xác định). Dạng $\\frac{0}{0}$: phân tích nhân tử, rút gọn hoặc nhân liên hợp. Tại vô cực: chia theo bậc cao nhất, lưu ý $\\sqrt{x^{2}} = |x|$.\n>\n> • Dạng mẫu tiến về 0, tử tiến về số khác 0: xét dấu từ phía trái/phải. Câu trả lời ngắn yêu cầu số hữu hạn thì không ghi vô cực như số; bài luyện vô cực ở đây dùng để hiểu tính chất.",
   "methods": [
    "**Dạng 1. Giới hạn hữu hạn trực tiếp, tại vô cực và giới hạn một phía.**",
    "**Dạng 2. Khử dạng vô định bằng phân tích nhân tử, nhân liên hợp.**",
    "**Dạng 3. Giới hạn trong mô hình thực tiễn.**"
   ]
  },
  {
   "id": 14,
   "chapter": 6,
   "title": "Hàm số liên tục",
   "focus": "Câu 8, 9, 10 (DT1–B).",
   "theory": "> • Hàm số liên tục tại $x_{0}$ nếu $f\\left( x_{0} \\right)$ xác định, $\\lim_{x \\rightarrow x_{0}}f(x)$ tồn tại và bằng $f\\left( x_{0} \\right)$.\n>\n> • Liên tục trên khoảng nếu liên tục tại mọi điểm của khoảng; liên tục trên đoạn $\\lbrack a;b\\rbrack$ nếu liên tục trên $(a;b)$, liên tục phải tại $a$ và liên tục trái tại $b$.\n>\n> • Tổng, hiệu, tích của các hàm liên tục tại một điểm vẫn liên tục tại điểm đó; thương liên tục nếu mẫu khác 0. Đa thức liên tục trên $\\mathbb{R}$; phân thức, căn thức và hàm lượng giác cơ bản liên tục trên tập xác định (tại đầu mút dùng giới hạn một phía thích hợp).\n>\n> • Với hàm cho bởi nhiều công thức, tại điểm ghép cần so sánh giới hạn trái, phải và giá trị hàm.",
   "methods": [
    "**Dạng 1. Nhận biết điều kiện liên tục tại điểm, trên khoảng và đoạn.**",
    "**Dạng 2. Nhận biết tính liên tục của các phép toán.**",
    "**Dạng 3. Hàm sơ cấp và tập xác định.**"
   ]
  }
 ],
 "examples": [
  {
   "contentId": 1,
   "question": "Cho $\\sin x=\\frac35$, $\\frac{\\pi}{2}<x<\\pi$. Tính $\\cos 2x$ và $\\cos x$.",
   "steps": [
    "$\\cos 2x=1-2\\sin^2x=\\frac{7}{25}$.",
    "Góc ở phần tư II nên $\\cos x<0$.",
    "$\\cos x=-\\sqrt{1-\\frac{9}{25}}=-\\frac45$."
   ]
  },
  {
   "contentId": 2,
   "question": "Tìm tập xác định của $y=\\tan 3x$.",
   "steps": [
    "Điều kiện: $\\cos 3x\\ne 0$.",
    "$3x\\ne\\frac{\\pi}{2}+k\\pi$.",
    "$x\\ne\\frac{\\pi}{6}+\\frac{k\\pi}{3}$, $k\\in\\mathbb{Z}$."
   ]
  },
  {
   "contentId": 3,
   "question": "Giải $\\sin x=\\frac{\\sqrt3}{2}$.",
   "steps": [
    "$\\sin x=\\sin\\frac{\\pi}{3}$.",
    "$x=\\frac{\\pi}{3}+k2\\pi$ hoặc $x=\\frac{2\\pi}{3}+k2\\pi$, $k\\in\\mathbb{Z}$."
   ]
  },
  {
   "contentId": 4,
   "question": "Xét tính tăng, giảm của $u_n=\\frac1{n+3}$.",
   "steps": [
    "$u_{n+1}-u_n=\\frac1{n+4}-\\frac1{n+3}<0$.",
    "Vậy dãy số giảm."
   ]
  },
  {
   "contentId": 5,
   "question": "Cấp số cộng có $u_1=3$, $d=5$. Tính $S_{10}$.",
   "steps": [
    "$u_{10}=u_1+9d=48$.",
    "$S_{10}=\\frac{10(3+48)}{2}=255$."
   ]
  },
  {
   "contentId": 6,
   "question": "Nhóm $[0;10)$ có tần số 6, nhóm $[10;20)$ có tần số 4. Tính số trung bình.",
   "steps": [
    "Giá trị đại diện: $5$ và $15$.",
    "$\\bar x=\\frac{6\\cdot5+4\\cdot15}{10}=9$."
   ]
  },
  {
   "contentId": 7,
   "question": "Cho hình chóp $S.ABCD$, $AC$ cắt $BD$ tại $O$. Tìm giao tuyến của $(SAC)$ và $(SBD)$.",
   "steps": [
    "$S$ là điểm chung.",
    "$O\\in AC$ và $O\\in BD$ nên $O$ là điểm chung thứ hai.",
    "Giao tuyến là $SO$."
   ]
  },
  {
   "contentId": 8,
   "question": "Tứ diện $ABCD$ có $M,N$ là trung điểm $AB,AC$. Chứng minh $MN\\parallel BC$.",
   "steps": [
    "Trong tam giác $ABC$, $MN$ nối trung điểm hai cạnh.",
    "Theo tính chất đường trung bình, $MN\\parallel BC$."
   ]
  },
  {
   "contentId": 9,
   "question": "Với $M,N$ là trung điểm $AB,AC$ của tứ diện $ABCD$, chứng minh $MN\\parallel(BCD)$.",
   "steps": [
    "$MN\\parallel BC$.",
    "$BC\\subset(BCD)$ và $MN\\not\\subset(BCD)$.",
    "Vậy $MN\\parallel(BCD)$."
   ]
  },
  {
   "contentId": 10,
   "question": "Ba mặt phẳng song song cắt hai cát tuyến tại $A,B,C$ và $A',B',C'$; $AB=2$, $BC=3$, $A'B'=4$. Tính $B'C'$.",
   "steps": [
    "Theo Thalès: $\\frac{AB}{BC}=\\frac{A'B'}{B'C'}$.",
    "$B'C'=\\frac{3\\cdot4}{2}=6$."
   ]
  },
  {
   "contentId": 11,
   "question": "$M\\in AB$ với $AM:MB=1:3$, ảnh $A'B'=8$ cm (không suy biến). Tính $A'M'$.",
   "steps": [
    "Phép chiếu song song bảo toàn tỉ số trên một đường thẳng.",
    "$A'M'=\\frac14 A'B'=2$ cm."
   ]
  },
  {
   "contentId": 12,
   "question": "Tính $\\lim(\\sqrt{n^2+2n}-n)$.",
   "steps": [
    "Nhân liên hợp: $\\frac{2n}{\\sqrt{n^2+2n}+n}$.",
    "Chia cho $n$: $\\frac{2}{\\sqrt{1+2/n}+1}\\to1$."
   ]
  },
  {
   "contentId": 13,
   "question": "Tính $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
   "steps": [
    "Dạng $\\frac00$, phân tích $x^2-1=(x-1)(x+1)$.",
    "Giới hạn bằng $\\lim_{x\\to1}(x+1)=2$."
   ]
  },
  {
   "contentId": 14,
   "question": "Hàm số $y=\\frac{x}{x-4}$ liên tục trên các khoảng nào?",
   "steps": [
    "Tập xác định: $x\\ne4$.",
    "Hàm phân thức liên tục trên $(-\\infty;4)$ và $(4;+\\infty)$."
   ]
  }
 ],
 "items": [
  {
   "id": "1.1",
   "type": "DT1",
   "contentId": 1,
   "level": "B",
   "supplementary": true,
   "question": "Góc $150^{\\circ}$ bằng:",
   "options": [
    "$\\frac{5\\pi}{6}$",
    "$\\frac{3\\pi}{4}$",
    "$\\frac{2\\pi}{3}$",
    "$\\frac{\\pi}{6}$"
   ],
   "answer": 0
  },
  {
   "id": "1.2",
   "type": "DT1",
   "contentId": 1,
   "level": "B",
   "supplementary": true,
   "question": "Nếu $\\pi < x < \\frac{3\\pi}{2}$ thì:",
   "options": [
    "$\\sin x > 0$",
    "$\\cos x > 0$",
    "$\\tan x > 0$",
    "$\\cot x < 0$"
   ],
   "answer": 2
  },
  {
   "id": "1.3",
   "type": "DT2",
   "contentId": 1,
   "level": "H",
   "supplementary": false,
   "question": "Cho $\\cos x = - \\frac{3}{5}$, $\\frac{\\pi}{2} < x < \\pi$. Xét đúng/sai:",
   "statements": [
    "$\\sin x = \\frac{4}{5}$.",
    "$\\tan x = \\frac{4}{3}$.",
    "$\\cos 2x = - \\frac{7}{25}$.",
    "$\\sin\\left( x + \\frac{\\pi}{2} \\right) = \\frac{3}{5}$."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ]
  },
  {
   "id": "1.4",
   "type": "DT2",
   "contentId": 1,
   "level": "H",
   "supplementary": false,
   "question": "Xét các đẳng thức (khi xác định):",
   "statements": [
    "$\\cos 75^{\\circ} = \\frac{\\sqrt{6} - \\sqrt{2}}{4}$.",
    "$2\\sin x\\cos 3x = \\sin 4x + \\sin 2x$.",
    "$\\cos 5x + \\cos x = 2\\cos 3x\\cos 2x$.",
    "$\\sin 3x - \\sin x = 2\\cos 2x\\sin x$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ]
  },
  {
   "id": "1.5",
   "type": "TL",
   "contentId": 1,
   "level": "V",
   "supplementary": true,
   "question": "Tính chính xác $\\sin 15^{\\circ}$, $\\cos 105^{\\circ}$; rút gọn $P = \\cos \\left( x + \\frac{\\pi}{3} \\right) + \\cos \\left( x - \\frac{\\pi}{3} \\right)$.",
   "solution": "$\\sin 15^{\\circ} = \\frac{\\sqrt{6} - \\sqrt{2}}{4}$; $\\cos 105^{\\circ} = \\frac{\\sqrt{2} - \\sqrt{6}}{4}$; $P = 2\\cos x\\cos\\frac{\\pi}{3} = \\cos x$."
  },
  {
   "id": "1.6",
   "type": "TL",
   "contentId": 1,
   "level": "V",
   "supplementary": true,
   "question": "Một vòng đu quay bán kính 12 m, tâm cách mặt đất 14 m. Độ cao cabin tại góc $\\alpha$ tính từ phương ngang dương là $h = 14 + 12\\sin\\alpha$ (m). Tính độ cao khi $\\alpha = 75^{\\circ}$ (chính xác và làm tròn đến 0,1 m).",
   "solution": "$h = 14 + 3\\left( \\sqrt{6} + \\sqrt{2} \\right) \\approx 25,6$ m."
  },
  {
   "id": "1.7",
   "type": "TL",
   "contentId": 1,
   "level": "V",
   "supplementary": true,
   "question": "Một thiết bị dao động có hai tín hiệu $s_{1} = 4\\cos\\left( t + \\frac{\\pi}{3} \\right)$, $s_{2} = 4\\cos\\left( t - \\frac{\\pi}{3} \\right)$ (cm). Rút gọn tổng tín hiệu và tính giá trị tại $t = \\frac{\\pi}{6}$.",
   "solution": "$s_{1} + s_{2} = 4\\cos t$; tại $t = \\frac{\\pi}{6}$ bằng $2\\sqrt{3}$ cm."
  },
  {
   "id": "1.8",
   "type": "TL",
   "contentId": 1,
   "level": "V",
   "supplementary": true,
   "question": "Với vận tốc ban đầu $v = 20$ m/s, tầm xa của vật ném trên mặt phẳng ngang là $L = \\frac{v^{2}\\sin 2\\alpha}{g}$ (m), lấy $g = 10$ m/s². Tính $L$ với $\\alpha = 22,5^{\\circ}$ và so sánh với $\\alpha = 45^{\\circ}$.",
   "solution": "$L_{22,5^{\\circ}} = 20\\sqrt{2} \\approx 28,28$ m, $L_{45^{\\circ}} = 40$ m; góc 45° cho tầm xa lớn hơn."
  },
  {
   "id": "1.9",
   "type": "DT2",
   "contentId": 1,
   "level": "B",
   "supplementary": false,
   "question": "Xét:",
   "statements": [
    "$180^{\\circ} = \\pi$ rad.",
    "$90^{\\circ} = \\frac{\\pi}{3}$ rad.",
    "$- \\frac{\\pi}{2}$ và $\\frac{3\\pi}{2}$ có cùng điểm biểu diễn.",
    "Góc dương quay theo chiều kim đồng hồ."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ]
  },
  {
   "id": "1.10",
   "type": "DT2",
   "contentId": 1,
   "level": "B",
   "supplementary": false,
   "question": "Xét:",
   "statements": [
    "$\\sin\\frac{\\pi}{6} = \\frac{1}{2}$.",
    "$\\cos\\pi = 1$.",
    "$\\tan\\frac{\\pi}{4} = 1$.",
    "$\\cot 0$ xác định."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ]
  },
  {
   "id": "1.11",
   "type": "DT2",
   "contentId": 1,
   "level": "B",
   "supplementary": false,
   "question": "Cho $\\sin x = \\frac{5}{13}$, $0 < x < \\frac{\\pi}{2}$. Xét:",
   "statements": [
    "$\\cos x = \\frac{12}{13}$.",
    "$\\tan x = \\frac{12}{5}$.",
    "$\\sin 2x = \\frac{120}{169}$.",
    "$\\cos 2x = \\frac{119}{169}$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ]
  },
  {
   "id": "1.12",
   "type": "DT2",
   "contentId": 1,
   "level": "B",
   "supplementary": false,
   "question": "Xét:",
   "statements": [
    "$\\sin(\\pi - x) = \\sin x$.",
    "$\\cos(\\pi - x) = \\cos x$.",
    "$\\tan(x + \\pi) = \\tan x$ khi xác định.",
    "$\\sin\\left( \\frac{\\pi}{2} - x \\right) = \\cos x$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ]
  },
  {
   "id": "1.13",
   "type": "DT2",
   "contentId": 1,
   "level": "B",
   "supplementary": false,
   "question": "Xét:",
   "statements": [
    "$2\\cos 2x\\cos x = \\cos 3x + \\cos x$.",
    "$2\\sin 2x\\sin x = \\cos 3x - \\cos x$.",
    "$\\sin 5x + \\sin x = 2\\sin 3x\\cos 2x$.",
    "$\\cos 5x - \\cos x = - 2\\sin 3x\\sin 2x$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ]
  },
  {
   "id": "1.14",
   "type": "DT2",
   "contentId": 1,
   "level": "B",
   "supplementary": false,
   "question": "Xét:",
   "statements": [
    "$\\sin 75^{\\circ} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$.",
    "$\\cos 15^{\\circ} = \\frac{\\sqrt{6} - \\sqrt{2}}{4}$.",
    "$\\cos 120^{\\circ} = - \\frac{1}{2}$.",
    "$\\sin\\left( - 30^{\\circ} \\right) = \\frac{1}{2}$."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ]
  },
  {
   "id": "1.15",
   "type": "TL",
   "contentId": 1,
   "level": "V",
   "supplementary": true,
   "question": "Rút gọn $\\sin\\left( x + \\frac{\\pi}{4} \\right) + \\sin \\left( x - \\frac{\\pi}{4} \\right)$.",
   "solution": "$\\sqrt{2}\\sin x$."
  },
  {
   "id": "1.16",
   "type": "TL",
   "contentId": 1,
   "level": "V",
   "supplementary": true,
   "question": "Cho $\\tan x = 2$. Tính $\\cos 2x$ và $\\sin 2x$.",
   "solution": "$\\cos 2x = - \\frac{3}{5},\\ \\sin 2x = \\frac{4}{5}$ (chia cả tử và mẫu cho $\\cos^{2}x$)."
  },
  {
   "id": "2.1",
   "type": "DT2",
   "contentId": 2,
   "level": "B",
   "supplementary": false,
   "question": "Với $f(x) = \\cos x$, xét:",
   "statements": [
    "Tập xác định là $\\mathbb{R}$.",
    "Tập giá trị là $\\lbrack 0;1\\rbrack$.",
    "Hàm số chẵn.",
    "Chu kì cơ bản là $\\pi$."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ]
  },
  {
   "id": "2.2",
   "type": "DT2",
   "contentId": 2,
   "level": "B",
   "supplementary": false,
   "question": "Với $g(x) = \\tan x$, xét:",
   "statements": [
    "$g(0) = 0$.",
    "Hàm số xác định tại $x = \\frac{\\pi}{2}$.",
    "Đồ thị đối xứng qua gốc tọa độ.",
    "Chu kì cơ bản là $\\pi$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ]
  },
  {
   "id": "2.3",
   "type": "DT2",
   "contentId": 2,
   "level": "B",
   "supplementary": true,
   "question": "Với $h(x) = \\cot x$, xét:",
   "statements": [
    "$h\\left( \\frac{\\pi}{4} \\right) = 1$.",
    "Hàm số xác định trên $\\mathbb{R}$.",
    "Tập giá trị là $\\mathbb{R}$.",
    "Hàm số đồng biến trên $(0;\\pi)$."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ]
  },
  {
   "id": "2.4",
   "type": "DT1",
   "contentId": 2,
   "level": "B",
   "supplementary": true,
   "question": "Tập xác định của $y = \\tan 2x$ là:",
   "options": [
    "$\\mathbb{R}$",
    "$\\mathbb{R}\\backslash\\{\\frac{\\pi}{4} + \\frac{k\\pi}{2}\\}$",
    "$\\mathbb{R}\\backslash\\{k\\pi\\}$",
    "$\\mathbb{R}\\backslash\\{\\frac{\\pi}{2} + k\\pi\\}$, $k\\in \\mathbb{Z}$"
   ],
   "answer": 1
  },
  {
   "id": "2.5",
   "type": "DT2",
   "contentId": 2,
   "level": "B",
   "supplementary": true,
   "question": "Với $y = \\sin x$, xét:",
   "statements": [
    "Đồ thị qua gốc tọa độ.",
    "Đồ thị đối xứng qua trục tung.",
    "Hàm đồng biến trên $\\left\\lbrack - \\frac{\\pi}{2};\\frac{\\pi}{2} \\right\\rbrack$.",
    "$y = 1$ tại $x = \\pi$."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ]
  },
  {
   "id": "2.6",
   "type": "TL",
   "contentId": 2,
   "level": "V",
   "supplementary": true,
   "question": "Lập bảng giá trị của sin và cos tại $0,\\frac{\\pi}{2},\\pi,\\frac{3\\pi}{2},2\\pi$; vẽ hai đồ thị trên $\\lbrack 0;2\\pi\\rbrack$; chỉ ra các khoảng tăng, giảm. Vẽ thêm đồ thị tan và cot trên một khoảng xác định dài $\\pi$.",
   "solution": "Sin: $0,1,0, - 1,0$; cos: $1,0, - 1,0,1$. Sin tăng trên $\\left\\lbrack 0;\\frac{\\pi}{2} \\right\\rbrack$, $\\left\\lbrack \\frac{3\\pi}{2};2\\pi \\right\\rbrack$, giảm trên $\\left\\lbrack \\frac{\\pi}{2};\\frac{3\\pi}{2} \\right\\rbrack$. Cos giảm trên $\\lbrack 0;\\pi\\rbrack$, tăng trên $\\lbrack\\pi;2\\pi\\rbrack$. Tan đi qua $\\left( - \\frac{\\pi}{4}; - 1 \\right),(0;0),\\left( \\frac{\\pi}{4};1 \\right)$ và tăng trên $\\left( - \\frac{\\pi}{2};\\frac{\\pi}{2} \\right)$. Cot đi qua $\\left( \\frac{\\pi}{4};1 \\right),\\left( \\frac{\\pi}{2};0 \\right),\\left( \\frac{3\\pi}{4}; - 1 \\right)$ và giảm trên $(0;\\pi)$. Vẽ đường cong theo các điểm và khoảng biến thiên."
  },
  {
   "id": "2.7",
   "type": "TL",
   "contentId": 2,
   "level": "V",
   "supplementary": true,
   "question": "Li độ của vật là $s(t) = 3\\cos(2\\pi t)$ (cm), $t$ tính bằng giây. Tìm li độ lớn nhất, nhỏ nhất và chu kì dao động.",
   "solution": "Max 3 cm, min −3 cm, chu kì 1 s."
  },
  {
   "id": "2.8",
   "type": "DT2",
   "contentId": 2,
   "level": "B",
   "supplementary": false,
   "question": "Với $f(x) = \\sin x$, xét:",
   "statements": [
    "$f( - x) = - f(x)$.",
    "Chu kì cơ bản là $\\pi$.",
    "$f(\\pi) = 0$.",
    "Tập giá trị là $\\lbrack - 1;1\\rbrack$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ]
  },
  {
   "id": "2.9",
   "type": "DT2",
   "contentId": 2,
   "level": "B",
   "supplementary": false,
   "question": "Xét các hàm cơ bản:",
   "statements": [
    "Cos là hàm chẵn.",
    "Tan là hàm lẻ.",
    "Cot có chu kì cơ bản $2\\pi$.",
    "Sin xác định trên $\\mathbb{R}$."
   ],
   "answers": [
    true,
    true,
    false,
    true
   ]
  },
  {
   "id": "2.10",
   "type": "DT2",
   "contentId": 2,
   "level": "B",
   "supplementary": false,
   "question": "Với $f(x) = \\cos x$, xét:",
   "statements": [
    "Đồ thị đối xứng qua trục tung.",
    "$f(0) = 0$.",
    "$f(\\pi) = - 1$.",
    "$f$ là hàm lẻ."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ]
  },
  {
   "id": "2.11",
   "type": "DT2",
   "contentId": 2,
   "level": "B",
   "supplementary": false,
   "question": "Với $f(x) = \\tan x$, xét:",
   "statements": [
    "$f(\\pi) = 0$.",
    "$f\\left( \\frac{\\pi}{2} \\right)$ xác định.",
    "Tập giá trị là $\\mathbb{R}$.",
    "Đồ thị đối xứng qua gốc tọa độ."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ]
  },
  {
   "id": "3.1",
   "type": "DT2",
   "contentId": 3,
   "level": "B",
   "supplementary": false,
   "question": "Xét các khẳng định với $k\\in \\mathbb{Z}$:",
   "statements": [
    "$\\sin x = \\frac{1}{2}$ có nghiệm $x = \\frac{\\pi}{6} + 2k\\pi$ hoặc $x = \\frac{5\\pi}{6} + 2k\\pi$.",
    "$\\cos x = \\frac{1}{2}$ có tất cả nghiệm $x = \\frac{\\pi}{3} + 2k\\pi$.",
    "$\\tan x = 1 \\Leftrightarrow x = \\frac{\\pi}{4} + k\\pi$.",
    "$\\cot x = 1 \\Leftrightarrow x = \\frac{\\pi}{4} + 2k\\pi$."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ]
  },
  {
   "id": "3.2",
   "type": "DT2",
   "contentId": 3,
   "level": "B",
   "supplementary": false,
   "question": "Xét:",
   "statements": [
    "$\\sin x = 2$ vô nghiệm.",
    "$\\cos x = - 1 \\Leftrightarrow x = \\pi + 2k\\pi$.",
    "$\\tan x = 0 \\Leftrightarrow x = k\\pi$.",
    "$\\cot x = 0 \\Leftrightarrow x = k\\pi$."
   ],
   "answers": [
    true,
    true,
    true,
    false
   ]
  },
  {
   "id": "3.3",
   "type": "DT2",
   "contentId": 3,
   "level": "B",
   "supplementary": false,
   "question": "Xét:",
   "statements": [
    "$x = \\frac{\\pi}{2}$ là nghiệm của $\\sin x = 1$.",
    "$x = \\pi$ là nghiệm của $\\cos x = 1$.",
    "$\\tan x = \\sqrt{3} \\Leftrightarrow x = \\frac{\\pi}{3} + k\\pi$.",
    "$\\cot x = - 1 \\Leftrightarrow x = - \\frac{\\pi}{4} + k\\pi$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ]
  },
  {
   "id": "3.4",
   "type": "TL",
   "contentId": 3,
   "level": "V",
   "supplementary": true,
   "question": "Giải: a) $\\sin 2x = \\sin 3x$; b) $\\sin x = \\cos 3x$; c) $\\cos\\left( 2x - \\frac{\\pi}{3} \\right) = \\frac{1}{2}$.",
   "solution": "Với $k\\in \\mathbb{Z}$: a) $x = 2k\\pi$ hoặc $x = \\frac{\\pi + 2k\\pi}{5}$; b) $x = \\frac{\\pi}{8} + \\frac{k\\pi}{2}$ hoặc $x = - \\frac{\\pi}{4} + k\\pi$; c) $x = k\\pi$ hoặc $x = \\frac{\\pi}{3} + k\\pi$."
  },
  {
   "id": "3.5",
   "type": "DT3",
   "contentId": 3,
   "level": "V",
   "supplementary": true,
   "question": "Có bao nhiêu nghiệm của $\\sin x = \\frac{1}{2}$ trên $\\lbrack 0;2\\pi\\rbrack$?",
   "solution": "2.",
   "answer": 2
  },
  {
   "id": "3.6",
   "type": "TL",
   "contentId": 3,
   "level": "V",
   "supplementary": true,
   "question": "Dùng máy tính tìm nghiệm của $\\cos x = 0,3$ trên $\\lbrack 0;2\\pi\\rbrack$, làm tròn đến 0,01 rad.",
   "solution": "$x \\approx 1,27$ hoặc $x \\approx 5,02$ rad."
  },
  {
   "id": "3.7",
   "type": "TL",
   "contentId": 3,
   "level": "V",
   "supplementary": true,
   "question": "Một vật có li độ $s(t) = 4\\cos(\\pi t)$ cm. Tìm thời điểm đầu tiên $t > 0$ mà $s(t) = 2$ cm.",
   "solution": "$\\cos(\\pi t) = \\frac{1}{2}$; thời điểm dương đầu tiên $t = \\frac{1}{3}$ s."
  },
  {
   "id": "3.8",
   "type": "DT2",
   "contentId": 3,
   "level": "B",
   "supplementary": false,
   "question": "Xét các họ nghiệm ($k\\in \\mathbb{Z}$):",
   "statements": [
    "$\\sin x = 0 \\Leftrightarrow x = k\\pi$.",
    "$\\cos x = 0 \\Leftrightarrow x = k\\pi$.",
    "$\\tan x = - 1 \\Leftrightarrow x = - \\frac{\\pi}{4} + k\\pi$.",
    "$\\cot x = \\sqrt{3} \\Leftrightarrow x = \\frac{\\pi}{6} + k\\pi$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ]
  },
  {
   "id": "3.9",
   "type": "DT2",
   "contentId": 3,
   "level": "B",
   "supplementary": false,
   "question": "Xét:",
   "statements": [
    "$\\cos x = 2$ vô nghiệm.",
    "$\\sin x = - 1 \\Leftrightarrow x = - \\frac{\\pi}{2} + 2k\\pi$.",
    "$\\tan x = 3$ vô nghiệm.",
    "$\\cot x = 0 \\Leftrightarrow x = \\frac{\\pi}{2} + k\\pi$ ($k\\in \\mathbb{Z}$)."
   ],
   "answers": [
    true,
    true,
    false,
    true
   ]
  },
  {
   "id": "3.10",
   "type": "DT2",
   "contentId": 3,
   "level": "B",
   "supplementary": false,
   "question": "Xét:",
   "statements": [
    "$\\cos x = 1 \\Leftrightarrow x = 2k\\pi$.",
    "$\\sin x = \\frac{1}{2} \\Leftrightarrow x = \\frac{\\pi}{6} + k\\pi$.",
    "$\\tan x = 0 \\Leftrightarrow x = k\\pi$.",
    "$\\cot x = 1 \\Leftrightarrow x = \\frac{\\pi}{4} + k\\pi$ ($k\\in \\mathbb{Z}$)."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ]
  },
  {
   "id": "3.11",
   "type": "TL",
   "contentId": 3,
   "level": "V",
   "supplementary": true,
   "question": "Giải $\\tan\\left( 2x - \\frac{\\pi}{4} \\right) = 1$ và $\\cot(3x) = \\sqrt{3}$.",
   "solution": "$x = \\frac{\\pi}{4} + \\frac{k\\pi}{2}$; $x = \\frac{\\pi}{18} + \\frac{k\\pi}{3}$ ($k\\in \\mathbb{Z}$)."
  },
  {
   "id": "4.1",
   "type": "DT1",
   "contentId": 4,
   "level": "B",
   "supplementary": true,
   "question": "Cho $u_{n} = 3n - 2$. $u_{4}$ bằng:",
   "options": [
    "7",
    "10",
    "12",
    "14"
   ],
   "answer": 1
  },
  {
   "id": "4.2",
   "type": "DT1",
   "contentId": 4,
   "level": "B",
   "supplementary": true,
   "question": "Cho $u_{1} = 2$, $u_{n + 1} = 2u_{n} + 1$. $u_{3}$ bằng:",
   "options": [
    "5",
    "8",
    "11",
    "13"
   ],
   "answer": 2
  },
  {
   "id": "4.3",
   "type": "DT1",
   "contentId": 4,
   "level": "B",
   "supplementary": true,
   "question": "Dãy nào là hữu hạn?",
   "options": [
    "$1,2,3,\\ldots$",
    "$2,4,6,8$",
    "$u_{n} = \\frac{1}{n}$ với $n \\geq 1$",
    "$u_{n} = ( - 1)^{n}$ với $n \\geq 1$"
   ],
   "answer": 1
  },
  {
   "id": "4.4",
   "type": "DT1",
   "contentId": 4,
   "level": "B",
   "supplementary": true,
   "question": "Dãy nào tăng?",
   "options": [
    "$u_{n} = - n$",
    "$u_{n} = \\frac{1}{n}$",
    "$u_{n} = 2n + 1$",
    "$u_{n} = ( - 1)^{n}$"
   ],
   "answer": 2
  },
  {
   "id": "4.5",
   "type": "DT1",
   "contentId": 4,
   "level": "B",
   "supplementary": true,
   "question": "Dãy nào giảm?",
   "options": [
    "$u_{n} = \\frac{1}{n + 1}$",
    "$u_{n} = n^{2}$",
    "$u_{n} = 3$",
    "$u_{n} = ( - 1)^{n}$"
   ],
   "answer": 0
  },
  {
   "id": "4.6",
   "type": "DT1",
   "contentId": 4,
   "level": "B",
   "supplementary": true,
   "question": "Dãy nào bị chặn cả trên và dưới?",
   "options": [
    "$u_{n} = n$",
    "$u_{n} = - n$",
    "$u_{n} = n^{2}$",
    "$u_{n} = \\frac{n}{n + 1}$"
   ],
   "answer": 3
  },
  {
   "id": "4.7",
   "type": "DT1",
   "contentId": 4,
   "level": "B",
   "supplementary": true,
   "question": "Dãy $u_{n} = ( - 1)^{n}$ là:",
   "options": [
    "Tăng",
    "Giảm",
    "Không tăng, không giảm và bị chặn",
    "Không bị chặn"
   ],
   "answer": 2
  },
  {
   "id": "4.8",
   "type": "TL",
   "contentId": 4,
   "level": "V",
   "supplementary": true,
   "question": "Chứng minh dãy $u_{n} = \\frac{n}{n + 2}$ tăng và bị chặn. Viết bốn số hạng đầu.",
   "solution": "$u_{n + 1} - u_{n} = \\frac{2}{(n + 2)(n + 3)} > 0$ và $0 < u_{n} < 1$; bốn số hạng đầu: $\\frac{1}{3},\\frac{1}{2},\\frac{3}{5},\\frac{2}{3}$."
  },
  {
   "id": "4.9",
   "type": "TL",
   "contentId": 4,
   "level": "V",
   "supplementary": true,
   "question": "Cho $u_{1} = 4$, $u_{n + 1} = u_{n} - 3$. Viết năm số hạng đầu và công thức tổng quát.",
   "solution": "$4,1, - 2, - 5, - 8$; $u_{n} = 7 - 3n$."
  },
  {
   "id": "4.10",
   "type": "TL",
   "contentId": 4,
   "level": "V",
   "supplementary": true,
   "question": "Chứng minh $u_{n} = \\frac{2n + 1}{n + 1}$ tăng và bị chặn.",
   "solution": "$u_{n} = 2 - \\frac{1}{n + 1}$ nên tăng, $\\frac{3}{2} \\leq u_{n} < 2$."
  },
  {
   "id": "5.1",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "CSC có $u_{3} = 7$, $u_{8} = 22$. Tìm $u_{1},d,u_{20},S_{20}$.",
   "solution": "$5d = 15 \\Rightarrow d = 3,u_{1} = 1,u_{20} = 58,S_{20} = 590$."
  },
  {
   "id": "5.2",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "CSC có $u_{1} = 5$, $d = 4$. Tìm số hạng thứ 15, tổng 15 số hạng đầu; tìm $n$ biết $S_{n} = 152$.",
   "solution": "$u_{15} = 61,S_{15} = 495$; $S_{n} = n(2n + 3) = 152 \\Rightarrow n = 8$."
  },
  {
   "id": "5.3",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "CSN có $u_{2} = 6$, $u_{5} = 162$. Tìm $u_{1},q,u_{7},S_{7}$.",
   "solution": "$q^{3} = 27 \\Rightarrow q = 3,u_{1} = 2,u_{7} = 1458,S_{7} = 2186$."
  },
  {
   "id": "5.4",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "CSN có $u_{1} = 64$, $q = \\frac{1}{2}$. Tính $u_{6},S_{6}$.",
   "solution": "$u_{6} = 2,S_{6} = 126$."
  },
  {
   "id": "5.5",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Một hội trường có 18 hàng ghế, hàng đầu 20 ghế, mỗi hàng sau thêm 3 ghế. Tính số ghế ở hàng cuối và tổng số ghế.",
   "solution": "Hàng cuối 71 ghế; tổng $18(20 + 71)/2 = 819$ ghế."
  },
  {
   "id": "5.6",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Một học sinh tiết kiệm tuần đầu 30 nghìn đồng, mỗi tuần tiếp theo nhiều hơn tuần trước 5 nghìn đồng. Sau 12 tuần có bao nhiêu tiền? Tuần thứ mấy lần đầu có tổng tiền ít nhất 500 nghìn đồng?",
   "solution": "$S_{12} = 690$ nghìn đồng; $S_{9} = 450 < 500$, $S_{10} = 525 \\geq 500$ nên tuần 10."
  },
  {
   "id": "5.7",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Một người gửi 50 triệu đồng với lãi suất 6%/năm, lãi nhập gốc hằng năm, không rút thêm. Tính số tiền sau 5 năm, làm tròn đến 0,01 triệu đồng.",
   "solution": "$50 \\cdot 1,06^{5} \\approx 66,91$ triệu đồng."
  },
  {
   "id": "5.8",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Ngày đầu một nhóm làm 4 sản phẩm, mỗi ngày sau gấp đôi ngày trước. Tính số sản phẩm ngày thứ 8 và tổng sản phẩm trong 8 ngày.",
   "solution": "$u_{8} = 512,S_{8} = 1020$."
  },
  {
   "id": "5.9",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Một máy có giá 80 triệu đồng, mỗi năm còn 85% giá trị đầu năm. Tính giá trị sau 4 năm (đến 0,01 triệu đồng).",
   "solution": "$80 \\cdot 0,85^{4} \\approx 41,76$ triệu đồng."
  },
  {
   "id": "5.10",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Một khu trưng bày có 20 hàng sản phẩm, hàng đầu 12 sản phẩm, mỗi hàng sau thêm 4 sản phẩm. Tính tổng số sản phẩm.",
   "solution": "$u_{20} = 12 + 19 \\cdot 4 = 88$; $S_{20} = \\frac{20(12 + 88)}{2} = 1000$."
  },
  {
   "id": "5.11",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Một khu trưng bày có 16 hàng sản phẩm, hàng đầu 25 sản phẩm, mỗi hàng sau thêm 2 sản phẩm. Tính tổng số sản phẩm.",
   "solution": "$u_{16} = 25 + 15 \\cdot 2 = 55$; $S_{16} = \\frac{16(25 + 55)}{2} = 640$."
  },
  {
   "id": "5.12",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Một khu trưng bày có 14 hàng sản phẩm, hàng đầu 8 sản phẩm, mỗi hàng sau thêm 5 sản phẩm. Tính tổng số sản phẩm.",
   "solution": "$u_{14} = 8 + 13 \\cdot 5 = 73$; $S_{14} = \\frac{14(8 + 73)}{2} = 567$."
  },
  {
   "id": "5.13",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Một khu trưng bày có 10 hàng sản phẩm, hàng đầu 40 sản phẩm, mỗi hàng sau thêm 3 sản phẩm. Tính tổng số sản phẩm.",
   "solution": "$u_{10} = 40 + 9 \\cdot 3 = 67$; $S_{10} = \\frac{10(40 + 67)}{2} = 535$."
  },
  {
   "id": "5.14",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Một mô hình có 3 đơn vị ở bước 1; mỗi bước tiếp theo số đơn vị gấp 2 lần bước trước. Tính số đơn vị ở bước 9 và tổng qua 9 bước.",
   "solution": "$u_{9} = 3 \\cdot 2^{8} = 768$; $S_{9} = 3\\frac{2^{9} - 1}{2 - 1} = 1533$."
  },
  {
   "id": "5.15",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Một mô hình có 5 đơn vị ở bước 1; mỗi bước tiếp theo số đơn vị gấp 3 lần bước trước. Tính số đơn vị ở bước 6 và tổng qua 6 bước.",
   "solution": "$u_{6} = 5 \\cdot 3^{5} = 1215$; $S_{6} = 5\\frac{3^{6} - 1}{3 - 1} = 1820$."
  },
  {
   "id": "5.16",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Một mô hình có 64 đơn vị ở bước 1; mỗi bước tiếp theo số đơn vị gấp 2 lần bước trước. Tính số đơn vị ở bước 5 và tổng qua 5 bước.",
   "solution": "$u_{5} = 64 \\cdot 2^{4} = 1024$; $S_{5} = 64\\frac{2^{5} - 1}{2 - 1} = 1984$."
  },
  {
   "id": "5.17",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Một học sinh đọc 12 trang ngày đầu, mỗi ngày sau đọc thêm 4 trang so với ngày trước. Hỏi ít nhất bao nhiêu ngày để đọc được 300 trang?",
   "solution": "$S_{n} = 2n(n + 5)$. $S_{10} = 300$, $S_{9} = 252$ nên 10 ngày."
  },
  {
   "id": "5.18",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "supplementary": false,
   "question": "Gửi 20 triệu đồng, lãi kép 5%/năm. Không gửi thêm, không rút. Tính số tiền sau 4 năm, làm tròn 0,01 triệu.",
   "solution": "$20 \\cdot 1,05^{4} \\approx 24,31$ triệu đồng."
  },
  {
   "id": "6.1",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "supplementary": false,
   "question": "Giá trị đại diện của nhóm $\\lbrack 20;30)$ là:",
   "options": [
    "20",
    "25",
    "30",
    "10"
   ],
   "answer": 1
  },
  {
   "id": "6.2",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "supplementary": false,
   "question": "Số đặc trưng phân chia mẫu đã sắp xếp thành hai nửa là:",
   "options": [
    "Mốt",
    "Trung vị",
    "Số trung bình",
    "Cỡ mẫu"
   ],
   "answer": 1
  },
  {
   "id": "6.3",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "supplementary": false,
   "question": "Trong nghiên cứu thời gian tự học, tứ phân vị thứ ba cho biết mốc xấp xỉ mà:",
   "options": [
    "25% số liệu không vượt quá",
    "50% số liệu không vượt quá",
    "75% số liệu không vượt quá",
    "100% số liệu không vượt quá"
   ],
   "answer": 2
  },
  {
   "id": "6.4",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "supplementary": false,
   "question": "Nhóm có tần số lớn nhất:\n\n| **Thời gian (phút)** | **[0;10)** | **[10;20)** | **[20;30)** | **[30;40)** | **[40;50)** |\n|---------------------|----------|-----------|-----------|-----------|-----------|\n| Số học sinh          | 4           | 8            | 16           | 8            | 4            |",
   "options": [
    "[0;10)",
    "[10;20)",
    "[20;30)",
    "[30;40)"
   ],
   "answer": 2
  },
  {
   "id": "6.5",
   "type": "DT3",
   "contentId": 6,
   "level": "V",
   "supplementary": true,
   "question": "Tính thời gian trung bình (phút).\n\n| **Thời gian (phút)** | **[0;10)** | **[10;20)** | **[20;30)** | **[30;40)** | **[40;50)** |\n|---------------------|----------|-----------|-----------|-----------|-----------|\n| Số học sinh          | 4           | 8            | 16           | 8            | 4            |",
   "solution": "25 phút.",
   "answer": 25
  },
  {
   "id": "6.6",
   "type": "TL",
   "contentId": 6,
   "level": "V",
   "supplementary": true,
   "question": "Tính $M_{e},Q_{1},Q_{3},M_{o}$ và giải thích ý nghĩa của trung vị trong tình huống này.\n\n| **Thời gian (phút)** | **[0;10)** | **[10;20)** | **[20;30)** | **[30;40)** | **[40;50)** |\n|---------------------|----------|-----------|-----------|-----------|-----------|\n| Số học sinh          | 4           | 8            | 16           | 8            | 4            |",
   "solution": "$M_{e} = 20 + \\frac{20 - 12}{16} \\cdot 10 = 25$; $Q_{1} = 10 + \\frac{10 - 4}{8} \\cdot 10 = 17,5$; $Q_{3} = 30 + \\frac{30 - 28}{8} \\cdot 10 = 32,5$; $M_{o} = 25$ (phút). Trung vị là mốc thời gian đọc sách khoảng 25 phút, chia mẫu thành hai nửa."
  },
  {
   "id": "6.7",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "supplementary": false,
   "question": "Giá trị đại diện của nhóm $\\lbrack 10;15)$ là:",
   "options": [
    "$12.5$",
    "$10$",
    "$15$",
    "$5$"
   ],
   "answer": 0
  },
  {
   "id": "6.8",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "supplementary": false,
   "question": "Giá trị đại diện của nhóm $\\lbrack 30;40)$ là:",
   "options": [
    "$30$",
    "$35$",
    "$40$",
    "$10$"
   ],
   "answer": 1
  },
  {
   "id": "6.9",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "supplementary": false,
   "question": "Giá trị đại diện của nhóm $\\lbrack 40;60)$ là:",
   "options": [
    "$50$",
    "$20$",
    "$60$",
    "$40$"
   ],
   "answer": 0
  },
  {
   "id": "6.10",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "supplementary": false,
   "question": "Số đặc trưng phản ánh giá trị xuất hiện nhiều theo nhóm là:",
   "options": [
    "Tứ phân vị thứ nhất",
    "Cỡ mẫu",
    "Mốt",
    "Trung vị"
   ],
   "answer": 2
  },
  {
   "id": "6.11",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "supplementary": false,
   "question": "Để mô tả mức điểm điển hình bằng cách tính bình quân, sử dụng:",
   "options": [
    "Cỡ mẫu",
    "Tần số nhóm đầu",
    "Số trung bình",
    "Cận trên nhóm cuối"
   ],
   "answer": 2
  },
  {
   "id": "6.12",
   "type": "TL",
   "contentId": 6,
   "level": "V",
   "supplementary": true,
   "question": "Điểm kiểm tra ghép nhóm: $\\lbrack 0;2),\\lbrack 2;4),\\lbrack 4;6),\\lbrack 6;8),\\lbrack 8;10\\rbrack$ có tần số lần lượt 2, 4, 10, 8, 6. Tính trung bình, trung vị, mốt.",
   "solution": "$N = 30,\\ \\overline{x} = \\frac{174}{30} = 5,8$; $M_{e} = 4 + \\frac{15 - 6}{10} \\cdot 2 = 5,8$; $M_{o} = 4 + \\frac{6}{6 + 2} \\cdot 2 = 5,5$."
  },
  {
   "id": "7.1",
   "type": "DT2",
   "contentId": 7,
   "level": "B",
   "supplementary": false,
   "question": "Cho hình chóp $S.ABCD$ có đáy là tứ giác, không có ba đỉnh đáy thẳng hàng. Xét:",
   "statements": [
    "$A \\in (SAB)$.",
    "$C \\in (SAB)$.",
    "$AB \\subset (ABCD)$.",
    "Hình chóp có 8 cạnh."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ],
   "figure": "chop"
  },
  {
   "id": "7.2",
   "type": "DT2",
   "contentId": 7,
   "level": "B",
   "supplementary": false,
   "question": "Cho tứ diện $ABCD$. Xét:",
   "statements": [
    "$AB \\subset (ABC)$.",
    "$D \\in (ABC)$.",
    "Tứ diện có 4 mặt.",
    "Hai đường $AB,CD$ cắt nhau."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ],
   "figure": "tudien"
  },
  {
   "id": "7.3",
   "type": "DT2",
   "contentId": 7,
   "level": "B",
   "supplementary": true,
   "question": "Xét:",
   "statements": [
    "Ba điểm không thẳng hàng xác định duy nhất một mặt phẳng.",
    "Hai đường thẳng cắt nhau xác định duy nhất một mặt phẳng.",
    "Ba điểm thẳng hàng xác định duy nhất một mặt phẳng.",
    "Nếu hai mặt phẳng phân biệt có hai điểm chung phân biệt thì đường nối hai điểm đó là giao tuyến."
   ],
   "answers": [
    true,
    true,
    false,
    true
   ]
  },
  {
   "id": "7.4",
   "type": "TL",
   "contentId": 7,
   "level": "V",
   "supplementary": true,
   "question": "Cho hình chóp $S.ABCD$, đáy có $AC \\cap BD = O$. Tìm giao tuyến của $(SAC)$ và $(SBD)$; của $(SAB)$ và $(SBC)$.",
   "solution": "$SO$; $SB$.",
   "figure": "chop"
  },
  {
   "id": "7.5",
   "type": "TL",
   "contentId": 7,
   "level": "V",
   "supplementary": true,
   "question": "Cho tứ diện $ABCD$; $M,N$ lần lượt là trung điểm $AB,AC$. Tìm giao tuyến của $(DMN)$ và $(ABC)$; giao điểm của $CD$ với $(DMN)$.",
   "solution": "$MN$; $D$.",
   "figure": "tudien"
  },
  {
   "id": "7.6",
   "type": "TL",
   "contentId": 7,
   "level": "V",
   "supplementary": true,
   "question": "Cho hình chóp $S.ABCD$ có đáy là hình thang $AB \\parallel CD$, hai đường $AD,BC$ cắt nhau tại $I$. Tìm giao tuyến $(SAD) \\cap (SBC)$.",
   "solution": "$SI$. Lập luận: mỗi giao tuyến đi qua hai điểm chung phân biệt.",
   "figure": "chop"
  },
  {
   "id": "7.7",
   "type": "DT2",
   "contentId": 7,
   "level": "B",
   "supplementary": false,
   "question": "Cho hình chóp $S.ABCD$. Xét:",
   "statements": [
    "$S \\in (SCD)$.",
    "$AB \\subset (SAB)$.",
    "$S \\in (ABCD)$.",
    "Có 5 mặt."
   ],
   "answers": [
    true,
    true,
    false,
    true
   ],
   "figure": "chop"
  },
  {
   "id": "7.8",
   "type": "DT2",
   "contentId": 7,
   "level": "B",
   "supplementary": false,
   "question": "Cho tứ diện $ABCD$. Xét:",
   "statements": [
    "$C \\in (ABC)$.",
    "$AD \\subset (BCD)$.",
    "$(ABC)$ và $(ABD)$ có cạnh chung $AB$.",
    "Có 5 đỉnh."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ],
   "figure": "tudien"
  },
  {
   "id": "7.9",
   "type": "DT2",
   "contentId": 7,
   "level": "B",
   "supplementary": false,
   "question": "Cho hình chóp đáy ngũ giác. Xét:",
   "statements": [
    "Có 6 đỉnh.",
    "Có 5 mặt bên.",
    "Có 8 cạnh.",
    "Mỗi mặt bên là tam giác."
   ],
   "answers": [
    true,
    true,
    false,
    true
   ],
   "figure": "chop"
  },
  {
   "id": "7.10",
   "type": "TL",
   "contentId": 7,
   "level": "V",
   "supplementary": true,
   "question": "Cho tứ diện $ABCD$, $M$ thuộc cạnh $AB$, $N$ thuộc cạnh $CD$ (không là đầu mút). Tìm $(AMN) \\cap (BCD)$.",
   "solution": "$(AMN) = (ABN)$; hai điểm chung là $B,N$, giao tuyến $BN$.",
   "figure": "tudien"
  },
  {
   "id": "8.1",
   "type": "DT1",
   "contentId": 8,
   "level": "B",
   "supplementary": true,
   "question": "Trong tứ diện $ABCD$, hai đường $AB,CD$:",
   "options": [
    "Cắt nhau",
    "Song song",
    "Chéo nhau",
    "Trùng nhau"
   ],
   "answer": 2,
   "figure": "tudien"
  },
  {
   "id": "8.2",
   "type": "DT1",
   "contentId": 8,
   "level": "B",
   "supplementary": true,
   "question": "Trong hình chóp $S.ABCD$ đáy là hình bình hành, đường song song với $AB$ là:",
   "options": [
    "$SA$",
    "$CD$",
    "$BC$",
    "$SD$"
   ],
   "answer": 1,
   "figure": "chop"
  },
  {
   "id": "8.3",
   "type": "DT2",
   "contentId": 8,
   "level": "B",
   "supplementary": true,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành. Xét:",
   "statements": [
    "$AD \\parallel BC$.",
    "$SA$ và $CD$ chéo nhau.",
    "$AB$ và $SC$ song song.",
    "$AC$ và $BD$ cắt nhau."
   ],
   "answers": [
    true,
    true,
    false,
    true
   ],
   "figure": "chop"
  },
  {
   "id": "8.4",
   "type": "DT1",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Cho tứ diện $ABCD$, $M,N$ là trung điểm $AB,AC$. Khi đó $MN$ song song:",
   "options": [
    "$BC$",
    "$AD$",
    "$CD$",
    "$BD$"
   ],
   "answer": 0,
   "figure": "tudien"
  },
  {
   "id": "8.5",
   "type": "DT1",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Hình chóp $S.ABCD$ có $AB \\parallel CD$. Giao tuyến của $(SAB)$ và $(SCD)$ là đường qua $S$ song song:",
   "options": [
    "$AC$",
    "$AB$",
    "$AD$",
    "$BD$"
   ],
   "answer": 1,
   "figure": "chop"
  },
  {
   "id": "8.6",
   "type": "DT1",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Trong tứ diện $ABCD$, $M \\in AB,N \\in AC$ và $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{2}{3}$. Đường $MN$ song song:",
   "options": [
    "$CD$",
    "$BD$",
    "$BC$",
    "$AD$"
   ],
   "answer": 2,
   "figure": "tudien"
  },
  {
   "id": "8.7",
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Trong tứ diện $ABCD$, có bao nhiêu cạnh chéo với cạnh $AB$?",
   "solution": "1 (cạnh $CD$).",
   "figure": "tudien",
   "answer": 1
  },
  {
   "id": "8.8",
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Trong tứ diện $ABCD$, $M,N$ là trung điểm $AB,AC$; $BC = 14$ cm. Tính $MN$ (cm).",
   "solution": "7 cm.",
   "figure": "tudien",
   "answer": 7
  },
  {
   "id": "8.9",
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Hình chóp $S.ABCD$ có $ABCD$ là hình bình hành, $M \\in SA,N \\in SB$, $\\frac{SM}{SA} = \\frac{SN}{SB} = \\frac{3}{4}$, $AB = 20$ cm. Tính $MN$.",
   "solution": "15 cm.",
   "figure": "chop",
   "answer": 15
  },
  {
   "id": "8.10",
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Trong tứ diện $ABCD$, $M,N,P$ là trung điểm $AB,AC,AD$. Có bao nhiêu cạnh của tam giác $MNP$ song song với một cạnh của tam giác $BCD$?",
   "solution": "3.",
   "figure": "tudien",
   "answer": 3
  },
  {
   "id": "8.11",
   "type": "TL",
   "contentId": 8,
   "level": "V",
   "supplementary": false,
   "question": "Trong tứ diện $ABCD$, $M,N,P,Q$ lần lượt là trung điểm $AB,BC,CD,DA$. Chứng minh $MNPQ$ là hình bình hành.",
   "solution": "$MN \\parallel AC \\parallel PQ$ và $NP \\parallel BD \\parallel MQ$ do các đường trung bình trong bốn tam giác tương ứng; suy ra tứ giác là hình bình hành.",
   "figure": "tudien"
  },
  {
   "id": "8.12",
   "type": "DT2",
   "contentId": 8,
   "level": "B",
   "supplementary": false,
   "question": "Cho hình hộp $ABCD.A'B'C'D'$. Xét:",
   "statements": [
    "$AB \\parallel CD$.",
    "$AA'$ và $BC$ cắt nhau.",
    "$AB$ và $BC$ cắt nhau.",
    "$AB \\parallel A'B'$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ],
   "figure": "hop"
  },
  {
   "id": "8.13",
   "type": "DT2",
   "contentId": 8,
   "level": "B",
   "supplementary": false,
   "question": "Cho tứ diện $ABCD$. Xét:",
   "statements": [
    "$AB$ và $AC$ cắt nhau.",
    "$AB \\parallel CD$.",
    "$AD$ và $BC$ chéo nhau.",
    "$CD$ và $BD$ cắt nhau."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ],
   "figure": "tudien"
  },
  {
   "id": "8.14",
   "type": "DT1",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành. Giao tuyến $(SAB)$ và $(SCD)$ đi qua $S$ và song song với:",
   "options": [
    "$BD$",
    "$AC$",
    "$BC$",
    "$CD$"
   ],
   "answer": 3,
   "figure": "chop"
  },
  {
   "id": "8.15",
   "type": "DT1",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Tứ diện $ABCD$ có $M,N$ là trọng tâm tam giác $ABC,ABD$. Đường $MN$ song song với:",
   "options": [
    "$AB$",
    "$CD$",
    "$AC$",
    "$BD$"
   ],
   "answer": 1,
   "figure": "tudien"
  },
  {
   "id": "8.16",
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Cho tứ diện $ABCD$, $M \\in AB,N \\in AC$ với $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{2}{3}$. Biết $BC = 18$ cm. Tính $MN$ (cm).",
   "solution": "$MN = \\frac{2}{3} \\cdot 18 = 12$ cm.",
   "figure": "tudien",
   "answer": 12
  },
  {
   "id": "8.17",
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Cho tứ diện $ABCD$, $M \\in AB,N \\in AC$ với $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{3}{4}$. Biết $BC = 24$ cm. Tính $MN$ (cm).",
   "solution": "$MN = \\frac{3}{4} \\cdot 24 = 18$ cm.",
   "figure": "tudien",
   "answer": 18
  },
  {
   "id": "8.18",
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Cho tứ diện $ABCD$, $M \\in AB,N \\in AC$ với $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{2}{5}$. Biết $BC = 35$ cm. Tính $MN$ (cm).",
   "solution": "$MN = \\frac{2}{5} \\cdot 35 = 14$ cm.",
   "figure": "tudien",
   "answer": 14
  },
  {
   "id": "8.19",
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "supplementary": false,
   "question": "Cho tứ diện $ABCD$, $M \\in AB,N \\in AC$ với $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{3}{7}$. Biết $BC = 28$ cm. Tính $MN$ (cm).",
   "solution": "$MN = \\frac{3}{7} \\cdot 28 = 12$ cm.",
   "figure": "tudien",
   "answer": 12
  },
  {
   "id": "8.20",
   "type": "TL",
   "contentId": 8,
   "level": "V",
   "supplementary": false,
   "question": "Cho hình chóp $S.ABCD$ đáy là hình thang $AB \\parallel CD$, $M,N$ là trung điểm $SA,SB$. Chứng minh $MN \\parallel CD$ và tìm giao tuyến $(SAB)$ với $(SCD)$.",
   "solution": "$MN \\parallel AB \\parallel CD$; giao tuyến qua $S$ song song $AB$ (định lí giao tuyến).",
   "figure": "chop"
  },
  {
   "id": "8.21",
   "type": "TL",
   "contentId": 8,
   "level": "V",
   "supplementary": false,
   "question": "Cho tứ diện $ABCD$, $G,H$ là trọng tâm các tam giác $ABC,ABD$. Chứng minh $GH \\parallel CD$ và tính $GH$ nếu $CD = 18$ cm.",
   "solution": "Gọi $I$ là trung điểm $AB$. $IG/IC = IH/ID = 1/3$ nên $GH \\parallel CD$, $GH = 6$ cm.",
   "figure": "tudien"
  },
  {
   "id": "8.22",
   "type": "TL",
   "contentId": 8,
   "level": "V",
   "supplementary": false,
   "question": "Trong một khung hình tứ diện $ABCD$, người ta nối các trung điểm $M,N,P,Q$ của $AB,BC,CD,DA$ bằng dây. Biết $AC = 12$ m, $BD = 10$ m. Chứng minh hai cặp dây đối song song và tính tổng chiều dài dây.",
   "solution": "Đường trung bình cho $MN = PQ = 6$, $NP = QM = 5$; các cặp đối song song; tổng 22 m.",
   "figure": "tudien"
  },
  {
   "id": "8.23",
   "type": "TL",
   "contentId": 8,
   "level": "V",
   "supplementary": false,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành. $M,N$ là trung điểm $SA,SC$, $O = AC \\cap BD$. Chứng minh $MO \\parallel SC$ và $NO \\parallel SA$.",
   "solution": "Trong tam giác $SAC$, $O,M,N$ là trung điểm các cạnh; dùng định lí đường trung bình.",
   "figure": "chop"
  },
  {
   "id": "9.1",
   "type": "DT2",
   "contentId": 9,
   "level": "H",
   "supplementary": true,
   "question": "Cho tứ diện $ABCD$, $M,N$ lần lượt là trung điểm $AB,AC$. Xét:",
   "statements": [
    "$MN \\parallel BC$.",
    "$MN \\parallel (BCD)$.",
    "$MN \\parallel (ABC)$.",
    "$AM \\parallel (BCD)$."
   ],
   "answers": [
    true,
    true,
    false,
    false
   ],
   "figure": "tudien"
  },
  {
   "id": "9.2",
   "type": "DT2",
   "contentId": 9,
   "level": "H",
   "supplementary": true,
   "question": "Cho hình chóp $S.ABCD$ đáy là hình bình hành. Xét:",
   "statements": [
    "$AB \\parallel (SCD)$.",
    "$AC \\parallel (SBD)$.",
    "$AD \\parallel (SBC)$.",
    "$BC \\parallel (ABCD)$."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ],
   "figure": "chop"
  },
  {
   "id": "9.3",
   "type": "DT2",
   "contentId": 9,
   "level": "H",
   "supplementary": true,
   "question": "Cho $a \\parallel (P)$, $(Q)$ chứa $a$ và cắt $(P)$ theo giao tuyến $b$. Xét:",
   "statements": [
    "$a \\cap (P) = \\varnothing$.",
    "$a \\parallel b$.",
    "$a$ và $b$ chéo nhau.",
    "$a \\subset (Q)$."
   ],
   "answers": [
    true,
    true,
    false,
    true
   ]
  },
  {
   "id": "9.4",
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "supplementary": false,
   "question": "Cho tứ diện $ABCD$, $M,N$ là trung điểm $AB,AD$. Chứng minh $MN \\parallel (BCD)$.",
   "solution": "$MN \\parallel BD$ (đường trung bình tam giác $ABD$); $BD \\subset (BCD)$, $MN \\not\\subset  (BCD)$.",
   "figure": "tudien"
  },
  {
   "id": "9.5",
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "supplementary": false,
   "question": "Cho hình chóp $S.ABCD$ đáy là hình bình hành, $M,N$ lần lượt là trung điểm $SA,SB$. Chứng minh $MN \\parallel (SCD)$ và $AB \\parallel (SCD)$.",
   "solution": "$MN \\parallel AB \\parallel CD$; $CD \\subset (SCD)$, cả $MN$ và $AB$ không nằm trong $(SCD)$.",
   "figure": "chop"
  },
  {
   "id": "9.6",
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "supplementary": false,
   "question": "Cho hình chóp $S.ABCD$ có đáy là hình bình hành, $O$ là giao điểm hai đường chéo, $M$ là trung điểm $SA$. Chứng minh $OM \\parallel (SCD)$.",
   "solution": "$OM \\parallel SC$ (đường trung bình tam giác $SAC$) và $OM \\not\\subset  (SCD)$.",
   "figure": "chop"
  },
  {
   "id": "9.7",
   "type": "TL",
   "contentId": 9,
   "level": "V",
   "supplementary": true,
   "question": "Cho tứ diện $ABCD$, $G$ là trọng tâm tam giác $ABC$, $H$ là trọng tâm tam giác $ABD$. Chứng minh $GH \\parallel (BCD)$.",
   "solution": "Gọi $I$ là trung điểm $AB$. $G \\in CI,H \\in DI$, $\\frac{IG}{IC} = \\frac{IH}{ID} = \\frac{1}{3}$ nên $GH \\parallel CD$; $GH \\not\\subset  (BCD)$.",
   "figure": "tudien"
  },
  {
   "id": "9.8",
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "supplementary": true,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành, $M$ là trung điểm $SA$. Xác định giao tuyến của $(MAB)$ và $(SCD)$, biết $AB \\parallel (SCD)$.",
   "solution": "$(MAB) = (SAB)$; giao tuyến là đường qua $S$ song song $AB$ và $CD$.",
   "figure": "chop"
  },
  {
   "id": "9.9",
   "type": "DT1",
   "contentId": 9,
   "level": "B",
   "supplementary": false,
   "question": "Đường thẳng song song với mặt phẳng khi chúng:",
   "options": [
    "Có đúng một điểm chung",
    "Trùng nhau",
    "Có vô số điểm chung",
    "Không có điểm chung"
   ],
   "answer": 3
  },
  {
   "id": "9.10",
   "type": "DT1",
   "contentId": 9,
   "level": "B",
   "supplementary": false,
   "question": "Cho hình hộp $ABCD.A'B'C'D'$. Đường thẳng $AB$ song song với mặt phẳng nào?",
   "options": [
    "$(ABC)$",
    "$(ABB')$",
    "$(ADD')$",
    "$(A'B'C')$"
   ],
   "answer": 3,
   "figure": "hop"
  },
  {
   "id": "9.11",
   "type": "DT1",
   "contentId": 9,
   "level": "B",
   "supplementary": false,
   "question": "Cho hình chóp $S.ABCD$. Đường $SA$ có vị trí nào với $(ABCD)$?",
   "options": [
    "Không xác định được",
    "Cắt tại A",
    "Nằm trong",
    "Song song"
   ],
   "answer": 1,
   "figure": "chop"
  },
  {
   "id": "9.12",
   "type": "DT2",
   "contentId": 9,
   "level": "B",
   "supplementary": false,
   "question": "Cho hình hộp $ABCD.A'B'C'D'$. Xét:",
   "statements": [
    "$AB \\parallel (A'B'C')$.",
    "$AB \\parallel (ABC)$.",
    "$AA'$ cắt $(ABC)$.",
    "$CD \\subset (ABC)$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ],
   "figure": "hop"
  },
  {
   "id": "9.13",
   "type": "DT2",
   "contentId": 9,
   "level": "B",
   "supplementary": false,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành. Xét:",
   "statements": [
    "$AB \\parallel (SCD)$.",
    "$SA \\parallel (ABCD)$.",
    "$BC \\subset (ABCD)$.",
    "$CD \\parallel (SAB)$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ],
   "figure": "chop"
  },
  {
   "id": "9.14",
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "supplementary": false,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành, $M,N$ là trung điểm $SB,SC$. Chứng minh $MN \\parallel (SAD)$.",
   "solution": "$MN \\parallel BC \\parallel AD$; $AD \\subset (SAD)$ và $M \\notin (SAD)$.",
   "figure": "chop"
  },
  {
   "id": "9.15",
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "supplementary": false,
   "question": "Tứ diện $ABCD$, $M,N$ là trung điểm $CA,CD$. Chứng minh $MN \\parallel (ABD)$.",
   "solution": "$MN \\parallel AD \\subset (ABD)$ và $M \\notin (ABD)$.",
   "figure": "tudien"
  },
  {
   "id": "9.16",
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "supplementary": false,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành, $O$ là tâm đáy, $K$ là trung điểm $SC$. Chứng minh $OK \\parallel (SAB)$.",
   "solution": "Trong tam giác $SAC$, $OK \\parallel SA \\subset (SAB)$, $O \\notin (SAB)$.",
   "figure": "chop"
  },
  {
   "id": "9.17",
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "supplementary": false,
   "question": "Tứ diện $ABCD$, $M \\in AB,N \\in AC$ với $AM:MB = AN:NC = 2:1$. Chứng minh $MN \\parallel (BCD)$.",
   "solution": "$AM/AB = AN/AC = 2/3$ nên $MN \\parallel BC$; $M \\notin (BCD)$.",
   "figure": "tudien"
  },
  {
   "id": "10.1",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "supplementary": false,
   "question": "Trong lăng trụ $ABC.A'B'C'$, mặt phẳng song song với $(ABC)$ là:",
   "options": [
    "$(ABB')$",
    "$(A'B'C')$",
    "$(ACC')$",
    "$(BCC')$"
   ],
   "answer": 1,
   "figure": "langtru"
  },
  {
   "id": "10.2",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "supplementary": false,
   "question": "Các mặt bên của lăng trụ bất kì là:",
   "options": [
    "Tam giác",
    "Hình thang không phải hình bình hành",
    "Hình bình hành",
    "Luôn là hình vuông"
   ],
   "answer": 2,
   "figure": "langtru"
  },
  {
   "id": "10.3",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "supplementary": false,
   "question": "Hình hộp $ABCD.A'B'C'D'$ có bao nhiêu mặt?",
   "options": [
    "4",
    "6",
    "8",
    "12"
   ],
   "answer": 1,
   "figure": "hop"
  },
  {
   "id": "10.4",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "supplementary": false,
   "question": "Nếu hai mặt phẳng phân biệt song song thì:",
   "options": [
    "Có một điểm chung",
    "Có một đường chung",
    "Không có điểm chung",
    "Trùng nhau"
   ],
   "answer": 2
  },
  {
   "id": "10.5",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "supplementary": false,
   "question": "Trong hình hộp $ABCD.A'B'C'D'$, cạnh bên song song và bằng $AA'$ là:",
   "options": [
    "$AB$",
    "$AC$",
    "$BD$",
    "$CC'$"
   ],
   "answer": 3,
   "figure": "hop"
  },
  {
   "id": "10.6",
   "type": "DT1",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Tứ diện $ABCD$ có $M,N,P$ là trung điểm $AB,AC,AD$. Mặt phẳng $(MNP)$ song song với:",
   "options": [
    "$(ABC)$",
    "$(ABD)$",
    "$(ACD)$",
    "$(BCD)$"
   ],
   "answer": 3,
   "figure": "tudien"
  },
  {
   "id": "10.7",
   "type": "DT1",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Hai mặt phẳng $(P) \\parallel (Q)$ bị $(R)$ cắt theo hai đường $a,b$. Khi đó:",
   "options": [
    "$a,b$ chéo nhau",
    "$a \\parallel b$",
    "$a,b$ cắt nhau",
    "$a = b$"
   ],
   "answer": 1
  },
  {
   "id": "10.8",
   "type": "DT2",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Cho hình hộp $ABCD.A'B'C'D'$. Xét:",
   "statements": [
    "$(ABCD) \\parallel (A'B'C'D')$.",
    "$(ABB'A') \\parallel (DCC'D')$.",
    "$(ABB'A') \\parallel (BCC'B')$.",
    "$AC \\parallel A'C'$."
   ],
   "answers": [
    true,
    true,
    false,
    true
   ],
   "figure": "hop"
  },
  {
   "id": "10.9",
   "type": "DT2",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Tứ diện $ABCD$ có $M,N,P$ là trung điểm $AB,AC,AD$. Xét:",
   "statements": [
    "$MN \\parallel (BCD)$.",
    "$MP \\parallel (BCD)$.",
    "$(MNP) \\parallel (BCD)$.",
    "$NP \\parallel BD$."
   ],
   "answers": [
    true,
    true,
    true,
    false
   ],
   "figure": "tudien"
  },
  {
   "id": "10.10",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Ba mặt phẳng song song cắt hai cát tuyến tại $A,B,C$ và $A',B',C'$ theo thứ tự. Biết $AB = 4$, $BC = 6$, $A'B' = 10$. Tính $B'C'$.",
   "solution": "$\\frac{4}{6} = \\frac{10}{B'C'} \\Rightarrow B'C' = 15$.",
   "answer": 15
  },
  {
   "id": "10.11",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Trong tứ diện $ABCD$, mặt phẳng song song $(BCD)$ cắt $AB,AC,AD$ tại $M,N,P$. Biết $AM = 3$, $AB = 9$, $AC = 12$. Tính $AN$.",
   "solution": "$\\frac{AN}{AC} = \\frac{AM}{AB} = \\frac{1}{3} \\Rightarrow AN = 4$.",
   "figure": "tudien",
   "answer": 4
  },
  {
   "id": "10.12",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Lăng trụ có đáy ngũ giác có bao nhiêu cạnh?",
   "solution": "15.",
   "figure": "langtru",
   "answer": 15
  },
  {
   "id": "10.13",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Hình hộp có đường chéo $AC' = 18$ cm. Gọi $O$ là giao điểm các đường chéo của hình hộp. Tính $AO$.",
   "solution": "9 cm.",
   "figure": "hop",
   "answer": 9
  },
  {
   "id": "10.14",
   "type": "TL",
   "contentId": 10,
   "level": "V",
   "supplementary": true,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành, $M,N,P$ là trung điểm $SA,SB,SC$. Chứng minh $(MNP) \\parallel (ABCD)$; xác định giao điểm $Q$ của $(MNP)$ với $SD$ và nêu dạng tứ giác $MNPQ$.",
   "solution": "$MN \\parallel AB$, $NP \\parallel BC$; hai đường $MN,NP$ cắt nhau và cùng song song với $(ABCD)$, nên $(MNP) \\parallel (ABCD)$. Gọi $Q$ là trung điểm $SD$. Do $PQ \\parallel CD$, đường qua $P$ song song $CD$ nằm trong $(MNP)$; vậy $Q \\in (MNP)$. Tứ giác $MNPQ$ là hình bình hành vì các cạnh tương ứng song song với cạnh đáy.",
   "figure": "chop"
  },
  {
   "id": "10.15",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "supplementary": false,
   "question": "Cho hình hộp $ABCD.A'B'C'D'$. Mặt phẳng đối với $(ADD')$ là:",
   "options": [
    "$(BCC')$",
    "$(ABB')$",
    "$(ABC)$",
    "$(CDD')$"
   ],
   "answer": 0,
   "figure": "hop"
  },
  {
   "id": "10.16",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "supplementary": false,
   "question": "Qua một điểm nằm ngoài mặt phẳng $(P)$ có bao nhiêu mặt phẳng song song với $(P)$?",
   "options": [
    "Vô số",
    "Một",
    "Ba",
    "Hai"
   ],
   "answer": 1
  },
  {
   "id": "10.17",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "supplementary": false,
   "question": "Hai đáy của một lăng trụ nằm trong hai mặt phẳng:",
   "options": [
    "Vuông góc",
    "Song song",
    "Cắt nhau",
    "Trùng nhau"
   ],
   "answer": 1,
   "figure": "langtru"
  },
  {
   "id": "10.18",
   "type": "DT1",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Cho tứ diện $ABCD$. $M,N,P$ lần lượt thuộc $AB,AC,AD$ và $AM/AB = AN/AC = AP/AD = 2/3$. Mặt phẳng $(MNP)$:",
   "options": [
    "Song song $(ACD)$",
    "Trùng $(ABD)$",
    "Song song $(ABC)$",
    "Song song $(BCD)$"
   ],
   "answer": 3,
   "figure": "tudien"
  },
  {
   "id": "10.19",
   "type": "DT2",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Cho hai mặt phẳng $(P) \\parallel (Q)$ và mặt phẳng $(R)$ cắt cả hai. Xét:",
   "statements": [
    "Hai giao tuyến song song.",
    "Hai giao tuyến chéo nhau.",
    "Mọi đường nằm trong $(P)$ đều song song $(Q)$.",
    "$(P)$ và $(Q)$ có một điểm chung."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ]
  },
  {
   "id": "10.20",
   "type": "DT2",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Cho lăng trụ $ABC.A'B'C'$. Xét:",
   "statements": [
    "$(ABC) \\parallel (A'B'C')$.",
    "$AA' \\parallel BB'$.",
    "$AB = A'B'$.",
    "$(ABB') \\parallel (BCC')$."
   ],
   "answers": [
    true,
    true,
    true,
    false
   ],
   "figure": "langtru"
  },
  {
   "id": "10.21",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Ba mặt phẳng đôi một song song cắt hai cát tuyến lần lượt tại $A,B,C$ và $M,N,P$. Biết $AB = 3$, $BC = 5$, $MN = 6$. Tính $NP$.",
   "solution": "$NP = \\frac{5 \\cdot 6}{3} = 10$.",
   "answer": 10
  },
  {
   "id": "10.22",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Ba mặt phẳng đôi một song song cắt hai cát tuyến lần lượt tại $A,B,C$ và $M,N,P$. Biết $AB = 8$, $BC = 12$, $MN = 10$. Tính $NP$.",
   "solution": "$NP = \\frac{12 \\cdot 10}{8} = 15$.",
   "answer": 15
  },
  {
   "id": "10.23",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Ba mặt phẳng đôi một song song cắt hai cát tuyến lần lượt tại $A,B,C$ và $M,N,P$. Biết $AB = 5$, $BC = 15$, $MN = 7$. Tính $NP$.",
   "solution": "$NP = \\frac{15 \\cdot 7}{5} = 21$.",
   "answer": 21
  },
  {
   "id": "10.24",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Ba mặt phẳng đôi một song song cắt hai cát tuyến lần lượt tại $A,B,C$ và $M,N,P$. Biết $AB = 9$, $BC = 6$, $MN = 12$. Tính $NP$.",
   "solution": "$NP = \\frac{6 \\cdot 12}{9} = 8$.",
   "answer": 8
  },
  {
   "id": "10.25",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Mặt phẳng song song $(BCD)$ cắt các cạnh $AB,AC,AD$ của tứ diện tại $M,N,P$. Biết $AB = 12$, $AC = 18$, $AM = 4$. Tính $AN$.",
   "solution": "$AN = \\frac{4 \\cdot 18}{12} = 6$.",
   "figure": "tudien",
   "answer": 6
  },
  {
   "id": "10.26",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Mặt phẳng song song $(BCD)$ cắt các cạnh $AB,AC,AD$ của tứ diện tại $M,N,P$. Biết $AB = 15$, $AC = 20$, $AM = 6$. Tính $AN$.",
   "solution": "$AN = \\frac{6 \\cdot 20}{15} = 8$.",
   "figure": "tudien",
   "answer": 8
  },
  {
   "id": "10.27",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "supplementary": false,
   "question": "Mặt phẳng song song $(BCD)$ cắt các cạnh $AB,AC,AD$ của tứ diện tại $M,N,P$. Biết $AB = 16$, $AC = 24$, $AM = 10$. Tính $AN$.",
   "solution": "$AN = \\frac{10 \\cdot 24}{16} = 15$.",
   "figure": "tudien",
   "answer": 15
  },
  {
   "id": "10.28",
   "type": "TL",
   "contentId": 10,
   "level": "V",
   "supplementary": true,
   "question": "Cho lăng trụ $ABC.A'B'C'$. Gọi $M,N,P$ lần lượt là trung điểm $AA',BB',CC'$. Chứng minh $(MNP) \\parallel (ABC)$.",
   "solution": "Trong các hình bình hành mặt bên, $MN \\parallel AB$, $NP \\parallel BC$. Hai đường cắt nhau $MN,NP$ cùng song song $(ABC)$ nên kết luận.",
   "figure": "langtru"
  },
  {
   "id": "11.1",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "supplementary": false,
   "question": "Phép chiếu song song nói chung bảo toàn:",
   "options": [
    "Mọi góc",
    "Mọi độ dài",
    "Tính thẳng hàng",
    "Mọi tính vuông góc"
   ],
   "answer": 2
  },
  {
   "id": "11.2",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "supplementary": false,
   "question": "Ảnh của đường thẳng cùng phương chiếu là:",
   "options": [
    "Một điểm",
    "Một đường tròn",
    "Một tam giác",
    "Một mặt phẳng"
   ],
   "answer": 0
  },
  {
   "id": "11.3",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "supplementary": false,
   "question": "Nếu hình chiếu của đoạn $AB$ là đoạn $A'B'$ không suy biến thì ảnh trung điểm $M$ của $AB$ là:",
   "options": [
    "$A'$",
    "$B'$",
    "Trung điểm $A'B'$",
    "Điểm ngoài $A'B'$"
   ],
   "answer": 2
  },
  {
   "id": "11.4",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "supplementary": false,
   "question": "Cho lăng trụ $ABC.A'B'C'$. Chiếu song song theo phương $AA'$ lên $(ABC)$. Xác định ảnh của $A',B',C'$, đoạn $A'B'$, cạnh $BB'$ và tam giác $A'B'C'$. Nếu $M'$ là trung điểm $A'B'$ thì ảnh của $M'$ là gì?",
   "solution": "Ảnh lần lượt là $A,B,C,AB,B, \\bigtriangleup ABC$; ảnh trung điểm là trung điểm $AB$.",
   "figure": "langtru"
  },
  {
   "id": "11.5",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "supplementary": false,
   "question": "Cho hình hộp $ABCD.A'B'C'D'$. Chiếu theo phương $AA'$ lên $(ABCD)$. Gọi $I$ là trung điểm $A'C'$, $J$ là trung điểm $B'D'$. Xác định ảnh của $I,J$ và giải thích vì sao ảnh của chúng trùng nhau. Vẽ hình biểu diễn hình hộp.",
   "solution": "Ảnh $I,J$ lần lượt là trung điểm $AC,BD$; hai trung điểm trùng nhau vì đáy là hình bình hành. Vẽ hai hình bình hành biểu diễn hai đáy, nối các đỉnh tương ứng, dùng nét đứt cho cạnh khuất.",
   "figure": "hop"
  },
  {
   "id": "11.6",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "supplementary": false,
   "question": "Một tam giác $ABC$ có $M \\in AB$ và $AM:MB = 2:3$. Qua phép chiếu song song không suy biến trên mặt phẳng tam giác, ảnh là $A',B',C',M'$. Biết $A'B' = 15$ cm. Tính $A'M',M'B'$.",
   "solution": "$A'M' = 6$ cm, $M'B' = 9$ cm."
  },
  {
   "id": "11.7",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "supplementary": false,
   "question": "Vẽ hình biểu diễn hình chóp đáy hình vuông và hình lăng trụ tam giác. Vẽ hình biểu diễn đường tròn nằm trong mặt phẳng không chứa phương chiếu. Nêu các tính chất cần giữ khi vẽ.",
   "solution": "Hình chóp: vẽ đáy hình bình hành, chọn vị trí biểu diễn đỉnh chóp ngoài đường biên hình đáy rồi nối các đỉnh; lăng trụ tam giác: vẽ hai tam giác là ảnh tịnh tiến, nối các đỉnh tương ứng; đường tròn có thể biểu diễn bằng elip. Bảo toàn thẳng hàng, song song (không suy biến), trung điểm, tỉ số trên các đường song song.",
   "figure": "chop"
  },
  {
   "id": "11.8",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "supplementary": false,
   "question": "Một tấm biển tròn nằm trong mặt phẳng không chứa phương chiếu của tia nắng, bóng chiếu lên mặt đất theo các tia song song. Nêu dạng hình bóng có thể có; nếu trên tấm biển có hai đoạn thẳng song song, tỉ số độ dài 2:5, hãy xác định tỉ số độ dài hai ảnh không suy biến.",
   "solution": "Elip hoặc đường tròn; tỉ số 2:5."
  },
  {
   "id": "11.9",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "supplementary": false,
   "question": "Phép chiếu song song không suy biến của hình bình hành luôn là:",
   "options": [
    "Hình vuông",
    "Hình bình hành",
    "Hình chữ nhật",
    "Hình thoi"
   ],
   "answer": 1
  },
  {
   "id": "11.10",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "supplementary": false,
   "question": "Đại lượng nói chung không được bảo toàn qua phép chiếu song song là:",
   "options": [
    "Trung điểm của đoạn không suy biến",
    "Số đo góc",
    "Tỉ số độ dài hai đoạn cùng đường không suy biến",
    "Tính thẳng hàng"
   ],
   "answer": 1
  },
  {
   "id": "11.11",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "supplementary": false,
   "question": "Hình chiếu song song của đường tròn trong mặt phẳng không chứa phương chiếu có thể là:",
   "options": [
    "Tam giác",
    "Một điểm",
    "Elip",
    "Hình bình hành"
   ],
   "answer": 2
  },
  {
   "id": "11.12",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "supplementary": false,
   "question": "Cho hình hộp $ABCD.A'B'C'D'$. Chiếu theo phương $AA'$ lên đáy $(ABC)$. Xác định ảnh của $A'C'$, $B'D'$ và giao điểm của chúng.",
   "solution": "Ảnh là $AC,BD$ và giao điểm hai đường chéo đáy (tâm hình bình hành).",
   "figure": "hop"
  },
  {
   "id": "11.13",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "supplementary": false,
   "question": "Tam giác $ABC$ có $M$ trên $AB$ với $AM:MB = 3:2$. Phép chiếu không suy biến cho ảnh $A'B' = 20$ cm. Tính $A'M'$ và $M'B'$.",
   "solution": "Tỉ số bảo toàn, $A'M' = 12$ cm, $M'B' = 8$ cm."
  },
  {
   "id": "11.14",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "supplementary": false,
   "question": "Một cột thẳng đứng cao 2 m có bóng dài 1,5 m trên nền ngang. Cột khác song song có bóng dài 6 m cùng thời điểm. Tính chiều cao cột thứ hai.",
   "solution": "Các tia nắng song song, tỉ số độ dài các đoạn song song được bảo toàn: $h/2 = 6/1,5$, suy ra $h = 8$ m."
  },
  {
   "id": "11.15",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "supplementary": false,
   "question": "Vẽ hình biểu diễn tứ diện $ABCD$. Đánh dấu trung điểm $M,N$ của $AB,AC$ và vẽ $MN$. Giải thích tính chất cần giữ.",
   "solution": "Vẽ tam giác $ABC$, đặt $D$ ngoài tam giác và nối $DA,DB,DC$; cạnh khuất dùng nét đứt. $M,N$ là trung điểm ảnh các cạnh, $MN \\parallel BC$.",
   "figure": "tudien"
  },
  {
   "id": "11.16",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "supplementary": false,
   "question": "Một khung chữ nhật $ABCD$ có hai đường chéo cắt nhau tại $O$. Qua phép chiếu song song không suy biến, ảnh bốn đỉnh là $A',B',C',D'$. Xác định ảnh của $O$ và dạng tứ giác ảnh.",
   "solution": "Ảnh là giao điểm $A'C'$ và $B'D'$, đồng thời là trung điểm mỗi đường; tứ giác ảnh là hình bình hành."
  },
  {
   "id": "12.1",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính: a) $\\lim\\frac{3n - 2}{2n + 5}$; b) $\\lim\\frac{5n^{2} + n - 1}{2n^{2} + 3}$; c) $\\lim\\frac{2n + 3}{n^{2} + 1}$.",
   "solution": "a) $\\frac{3}{2}$; b) $\\frac{5}{2}$; c) 0."
  },
  {
   "id": "12.2",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính: a) $\\lim\\frac{2 \\cdot 3^{n} + 1}{5 \\cdot 3^{n} - 2}$; b) $\\lim\\frac{4^{n} + 2^{n}}{3 \\cdot 4^{n} - 1}$.",
   "solution": "a) $\\frac{2}{5}$; b) $\\frac{1}{3}$. Chia cả tử và mẫu cho lũy thừa lớn nhất."
  },
  {
   "id": "12.3",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính: a) $\\lim\\frac{\\sqrt{4n^{2} + 1}}{n}$; b) $\\lim\\frac{\\sqrt{9n^{2} + 2n}}{2n + 1}$.",
   "solution": "a) 2; b) $\\frac{3}{2}$."
  },
  {
   "id": "12.4",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính: a) $\\lim\\left( \\sqrt{n^{2} + 4n} - n \\right)$; b) $\\lim\\left( \\sqrt{4n^{2} + 6n} - 2n \\right)$.",
   "solution": "a) $\\lim\\frac{4n}{\\sqrt{n^{2} + 4n} + n} = 2$; b) $\\lim\\frac{6n}{\\sqrt{4n^{2} + 6n} + 2n} = \\frac{3}{2}$."
  },
  {
   "id": "12.5",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính: a) $\\lim\\frac{3n^{2} - 1}{\\sqrt{n^{4} + 2n^{2}}}$; b) $\\lim\\frac{2 + \\left( - \\frac{1}{3} \\right)^{n}}{1 + \\left( \\frac{1}{2} \\right)^{n}}$.",
   "solution": "a) 3; b) 2."
  },
  {
   "id": "12.6",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính: a) $3 + 1 + \\frac{1}{3} + \\frac{1}{9} + \\cdots$; b) $8 - 4 + 2 - 1 + \\cdots$.",
   "solution": "a) $\\frac{3}{1 - 1/3} = \\frac{9}{2}$; b) $\\frac{8}{1 + 1/2} = \\frac{16}{3}$."
  },
  {
   "id": "12.7",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Biểu diễn $0,\\overline{27}$ và $0,1\\overline{6}$ dưới dạng phân số bằng tổng CSN lùi vô hạn.",
   "solution": "$0,\\overline{27} = \\frac{27/100}{1 - 1/100} = \\frac{3}{11}$; $0,1\\overline{6} = \\frac{1}{10} + \\frac{6/100}{1 - 1/10} = \\frac{1}{6}$."
  },
  {
   "id": "12.8",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Một hình vuông cạnh 8 cm. Nối trung điểm các cạnh tạo hình vuông tiếp theo, lặp vô hạn. Tính tổng diện tích tất cả các hình vuông, kể cả hình đầu.",
   "solution": "Cạnh hình sau bằng $\\frac{1}{\\sqrt{2}}$ cạnh hình trước nên tỉ số diện tích bằng $\\frac{1}{2}$; tổng $\\frac{64}{1 - 1/2} = 128$ cm²."
  },
  {
   "id": "12.9",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Thả quả bóng từ độ cao 10 m. Sau mỗi lần chạm đất, bóng nảy lên bằng $\\frac{3}{5}$ độ cao ngay trước đó. Tính tổng quãng đường bóng đi cho đến khi dừng (theo mô hình vô hạn).",
   "solution": "$10 + 2 \\cdot \\frac{6}{1 - 3/5} = 40$ m."
  },
  {
   "id": "12.10",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Một máy bơm tuần đầu bơm 120 lít, mỗi tuần sau bằng 80% tuần trước. Nếu mô hình kéo dài vô hạn, tổng lượng nước bơm là bao nhiêu lít?",
   "solution": "$\\frac{120}{1 - 0,8} = 600$ lít."
  },
  {
   "id": "12.11",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{n \\rightarrow + \\infty}\\frac{7n^{2} + 3n - 1}{4n^{2} + 2}$.",
   "solution": "Chia tử và mẫu cho $n^{2}$; kết quả $\\frac{7}{4}$."
  },
  {
   "id": "12.12",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{n \\rightarrow + \\infty}\\frac{5n^{2} + 2n - 1}{9n^{2} + 2}$.",
   "solution": "Chia tử và mẫu cho $n^{2}$; kết quả $\\frac{5}{9}$."
  },
  {
   "id": "12.13",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{n \\rightarrow + \\infty}\\frac{9n^{2} + 4n - 1}{1n^{2} + 2}$.",
   "solution": "Chia tử và mẫu cho $n^{2}$; kết quả $\\frac{9}{1}$."
  },
  {
   "id": "12.14",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{n \\rightarrow + \\infty}\\frac{4n^{2} + 5n - 1}{7n^{2} + 2}$.",
   "solution": "Chia tử và mẫu cho $n^{2}$; kết quả $\\frac{4}{7}$."
  },
  {
   "id": "12.15",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{n \\rightarrow + \\infty}\\left( \\sqrt{1n^{2} + 10n} - 1n \\right)$.",
   "solution": "Nhân liên hợp: $\\lim\\frac{10}{\\sqrt{1 + \\frac{10}{n}} + 1} = \\frac{10}{2} = 5$."
  },
  {
   "id": "12.16",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{n \\rightarrow + \\infty}\\left( \\sqrt{4n^{2} + 12n} - 2n \\right)$.",
   "solution": "Nhân liên hợp: $\\lim\\frac{12}{\\sqrt{4 + \\frac{12}{n}} + 2} = \\frac{12}{4} = 3$."
  },
  {
   "id": "12.17",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{n \\rightarrow + \\infty}\\left( \\sqrt{9n^{2} + 18n} - 3n \\right)$.",
   "solution": "Nhân liên hợp: $\\lim\\frac{18}{\\sqrt{9 + \\frac{18}{n}} + 3} = \\frac{18}{6} = 3$."
  },
  {
   "id": "12.18",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{n \\rightarrow + \\infty}\\left( \\sqrt{16n^{2} + 16n} - 4n \\right)$.",
   "solution": "Nhân liên hợp: $\\lim\\frac{16}{\\sqrt{16 + \\frac{16}{n}} + 4} = \\frac{16}{8} = 2$."
  },
  {
   "id": "12.19",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Thả bóng từ độ cao 8 m; mỗi lần nảy đạt $\\frac{1}{2}$ độ cao ngay trước. Tính tổng quãng đường theo mô hình vô hạn.",
   "solution": "$S = 8 + 2 \\cdot \\frac{8 \\cdot \\frac{1}{2}}{1 - \\frac{1}{2}} = 24$ m."
  },
  {
   "id": "12.20",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Thả bóng từ độ cao 12 m; mỗi lần nảy đạt $\\frac{2}{3}$ độ cao ngay trước. Tính tổng quãng đường theo mô hình vô hạn.",
   "solution": "$S = 12 + 2 \\cdot \\frac{12 \\cdot \\frac{2}{3}}{1 - \\frac{2}{3}} = 60$ m."
  },
  {
   "id": "12.21",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Thả bóng từ độ cao 15 m; mỗi lần nảy đạt $\\frac{1}{3}$ độ cao ngay trước. Tính tổng quãng đường theo mô hình vô hạn.",
   "solution": "$S = 15 + 2 \\cdot \\frac{15 \\cdot \\frac{1}{3}}{1 - \\frac{1}{3}} = 30$ m."
  },
  {
   "id": "12.22",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Thả bóng từ độ cao 20 m; mỗi lần nảy đạt $\\frac{3}{4}$ độ cao ngay trước. Tính tổng quãng đường theo mô hình vô hạn.",
   "solution": "$S = 20 + 2 \\cdot \\frac{20 \\cdot \\frac{3}{4}}{1 - \\frac{3}{4}} = 140$ m."
  },
  {
   "id": "12.23",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Một hình vuông cạnh 10 cm; nối trung điểm liên tiếp để tạo các hình vuông lồng nhau vô hạn. Tính tổng diện tích.",
   "solution": "$S = 100/(1 - 1/2) = 200$ cm²."
  },
  {
   "id": "12.24",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "supplementary": false,
   "question": "Biểu diễn $0,\\overline{36}$ và $0,\\overline{7}$ dưới dạng phân số.",
   "solution": "$36/99 = 4/11$; $7/9$ (CSN công bội $1/100$ và $1/10$)."
  },
  {
   "id": "13.1",
   "type": "DT3",
   "contentId": 13,
   "level": "H",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow 2}\\left( 3x^{2} - x + 1 \\right)$.",
   "solution": "11.",
   "answer": 11
  },
  {
   "id": "13.2",
   "type": "TL",
   "contentId": 13,
   "level": "H",
   "supplementary": false,
   "question": "Tính: a) $\\lim_{x \\rightarrow + \\infty}\\frac{7}{x^{2}}$; b) $\\lim_{x \\rightarrow - \\infty}\\left( 2 + \\frac{3}{x} \\right)$.",
   "solution": "a) 0; b) 2."
  },
  {
   "id": "13.3",
   "type": "DT3",
   "contentId": 13,
   "level": "H",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow + \\infty}\\frac{4x^{2} + 1}{2x^{2} - 3}$.",
   "solution": "2.",
   "answer": 2
  },
  {
   "id": "13.4",
   "type": "TL",
   "contentId": 13,
   "level": "V",
   "supplementary": true,
   "question": "Tính: a) $\\lim_{x \\rightarrow 3^{+}}\\frac{2}{x - 3}$; b) $\\lim_{x \\rightarrow 3^{-}}\\frac{2}{x - 3}$; c) $\\lim_{x \\rightarrow 1^{-}}\\frac{- 3}{x - 1}$; d) $\\lim_{x \\rightarrow 1}\\frac{1}{(x - 1)^{2}}$.",
   "solution": "a) $+ \\infty$; b) $- \\infty$; c) $+ \\infty$; d) $+ \\infty$."
  },
  {
   "id": "13.5",
   "type": "TL",
   "contentId": 13,
   "level": "V",
   "supplementary": true,
   "question": "Cho $f(x) = \\left\\{ \\begin{matrix}\n2x + 1, & x < 1 \\\\\nx^{2} + 4, & x \\geq 1\n\\end{matrix} \\right.\\ $. Tính $\\lim_{x \\rightarrow 1^{-}}f(x)$, $\\lim_{x \\rightarrow 1^{+}}f(x)$ và nhận xét giới hạn hai phía.",
   "solution": "Trái 3, phải 5 nên không có giới hạn hai phía tại 1."
  },
  {
   "id": "13.6",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow 3}\\frac{x^{2} - 9}{x - 3}$.",
   "solution": "6.",
   "answer": 6
  },
  {
   "id": "13.7",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow 2}\\frac{x^{3} - 8}{x^{2} - 4}$.",
   "solution": "$\\lim_{x \\rightarrow 2}\\frac{x^{2} + 2x + 4}{x + 2} = 3$.",
   "answer": 3
  },
  {
   "id": "13.8",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow 4}\\frac{\\sqrt{x} - 2}{x - 4}$.",
   "solution": "$\\lim_{x \\rightarrow 4}\\frac{1}{\\sqrt{x} + 2} = \\frac{1}{4}$.",
   "answer": 0.25
  },
  {
   "id": "13.9",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow - \\infty}\\frac{\\sqrt{9x^{2} + 1}}{x}$.",
   "solution": "$- 3$ (do $|x| = - x$ khi $x < 0$).",
   "answer": -3
  },
  {
   "id": "13.10",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow + \\infty}\\left( \\sqrt{x^{2} + 6x} - x \\right)$.",
   "solution": "$\\lim_{x \\rightarrow + \\infty}\\frac{6x}{\\sqrt{x^{2} + 6x} + x} = 3$.",
   "answer": 3
  },
  {
   "id": "13.11",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Nồng độ chất trong bể sau $t$ phút được mô hình bởi $C(t) = \\frac{20t}{t + 5}$ (mg/L). Tính giới hạn nồng độ khi thời gian tăng vô hạn.",
   "solution": "20 mg/L.",
   "answer": 20
  },
  {
   "id": "13.12",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Chi phí trung bình sản xuất $x$ sản phẩm là $A(x) = 50 + \\frac{1200}{x}$ (nghìn đồng/sản phẩm). Tính giới hạn khi $x \\rightarrow + \\infty$.",
   "solution": "50 nghìn đồng/sản phẩm.",
   "answer": 50
  },
  {
   "id": "13.13",
   "type": "DT3",
   "contentId": 13,
   "level": "H",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow - \\infty}\\frac{6x^{2} + x}{2x^{2} - 1}$.",
   "solution": "$\\frac{6}{2} = 3$.",
   "answer": 3
  },
  {
   "id": "13.14",
   "type": "DT3",
   "contentId": 13,
   "level": "H",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow - \\infty}\\frac{12x^{2} + x}{3x^{2} - 1}$.",
   "solution": "$\\frac{12}{3} = 4$.",
   "answer": 4
  },
  {
   "id": "13.15",
   "type": "DT3",
   "contentId": 13,
   "level": "H",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow - \\infty}\\frac{15x^{2} + x}{5x^{2} - 1}$.",
   "solution": "$\\frac{15}{5} = 3$.",
   "answer": 3
  },
  {
   "id": "13.16",
   "type": "DT3",
   "contentId": 13,
   "level": "H",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow - \\infty}\\frac{7x^{2} + x}{2x^{2} - 1}$.",
   "solution": "$\\frac{7}{2} = 3.5$.",
   "answer": 3.5
  },
  {
   "id": "13.17",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow 4}\\frac{x^{2} - 16}{x - 4}$.",
   "solution": "Rút gọn thành $x + 4$; kết quả 8.",
   "answer": 8
  },
  {
   "id": "13.18",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow 5}\\frac{x^{2} - 25}{x - 5}$.",
   "solution": "Rút gọn thành $x + 5$; kết quả 10.",
   "answer": 10
  },
  {
   "id": "13.19",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow 7}\\frac{x^{2} - 49}{x - 7}$.",
   "solution": "Rút gọn thành $x + 7$; kết quả 14.",
   "answer": 14
  },
  {
   "id": "13.20",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow 9}\\frac{x^{2} - 81}{x - 9}$.",
   "solution": "Rút gọn thành $x + 9$; kết quả 18.",
   "answer": 18
  },
  {
   "id": "13.21",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow 9}\\frac{\\sqrt{x} - 3}{x - 9}$ (làm tròn đến hàng phần trăm).",
   "solution": "Nhân liên hợp được $\\frac{1}{\\sqrt{x} + 3}$; kết quả 0,17.",
   "answer": 0.17
  },
  {
   "id": "13.22",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow 25}\\frac{\\sqrt{x} - 5}{x - 25}$ (làm tròn đến hàng phần trăm).",
   "solution": "Nhân liên hợp được $\\frac{1}{\\sqrt{x} + 5}$; kết quả 0,10.",
   "answer": 0.1
  },
  {
   "id": "13.23",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Tính $\\lim_{x \\rightarrow 100}\\frac{\\sqrt{x} - 10}{x - 100}$ (làm tròn đến hàng phần trăm).",
   "solution": "Nhân liên hợp được $\\frac{1}{\\sqrt{x} + 10}$; kết quả 0,05.",
   "answer": 0.05
  },
  {
   "id": "13.24",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "supplementary": false,
   "question": "Một thiết bị có hiệu suất $H(t) = \\frac{85t + 20}{t + 4}$ (%). Tìm giới hạn hiệu suất khi $t \\rightarrow + \\infty$.",
   "solution": "85%.",
   "answer": 85
  },
  {
   "id": "13.25",
   "type": "TL",
   "contentId": 13,
   "level": "V",
   "supplementary": true,
   "question": "Tính $\\lim_{x \\rightarrow 2^{-}}\\frac{x + 1}{x - 2}$ và $\\lim_{x \\rightarrow 2^{+}}\\frac{x + 1}{x - 2}$.",
   "solution": "Lần lượt $- \\infty, + \\infty$ do tử tiến tới 3."
  },
  {
   "id": "14.1",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Điều kiện để $f$ liên tục tại $a$ là:",
   "options": [
    "$f(a) = 0$",
    "$\\lim_{x \\rightarrow a}f(x) = f(a)$",
    "$\\lim_{x \\rightarrow a}f(x) = 0$",
    "Chỉ cần $f(a)$ xác định"
   ],
   "answer": 1
  },
  {
   "id": "14.2",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Hàm liên tục trên $\\lbrack a;b\\rbrack$ cần liên tục trên $(a;b)$ và:",
   "options": [
    "Liên tục trái tại $a$, phải tại $b$",
    "Liên tục phải tại $a$, trái tại $b$",
    "Chỉ liên tục tại $a$",
    "Không cần xét hai đầu mút"
   ],
   "answer": 1
  },
  {
   "id": "14.3",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Nếu $\\lim_{x \\rightarrow 1}f(x) = 3$ và $f(1) = 2$ thì:",
   "options": [
    "$f$ liên tục tại 1",
    "$f$ không liên tục tại 1",
    "$f$ không xác định tại 1",
    "Giới hạn không tồn tại"
   ],
   "answer": 1
  },
  {
   "id": "14.4",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Cho $f,g$ liên tục tại $a$. Hàm nào có thể không xác định tại $a$?",
   "options": [
    "$f + g$",
    "$f - g$",
    "$fg$",
    "$\\frac{f}{g}$"
   ],
   "answer": 3
  },
  {
   "id": "14.5",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Nếu $f,g$ liên tục tại $a$ và $g(a) \\neq 0$ thì hàm nào chắc chắn liên tục tại $a$?",
   "options": [
    "$\\frac{f}{g}$",
    "$\\frac{1}{g - g(a)}$",
    "$\\frac{1}{f - f(a)}$",
    "$\\frac{1}{x - a}$"
   ],
   "answer": 0
  },
  {
   "id": "14.6",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Hàm nào liên tục trên $\\mathbb{R}$?",
   "options": [
    "$\\frac{1}{x - 1}$",
    "$\\tan x$",
    "$x^{3} - 2x + 1$",
    "$\\sqrt{x - 2}$"
   ],
   "answer": 2
  },
  {
   "id": "14.7",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Hàm $y = \\frac{x + 1}{x - 2}$ không liên tục tại:",
   "options": [
    "0",
    "1",
    "2",
    "3"
   ],
   "answer": 2
  },
  {
   "id": "14.8",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Hàm $y = \\sqrt{x + 3}$ liên tục trên tập xác định nào?",
   "options": [
    "$\\mathbb{R}$",
    "$\\lbrack - 3; + \\infty)$",
    "$\\lbrack 3; + \\infty)$",
    "$( - \\infty; - 3\\rbrack$"
   ],
   "answer": 1
  },
  {
   "id": "14.9",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Hàm $y = \\cot x$ liên tục trên khoảng nào?",
   "options": [
    "$( - 1;1)$",
    "$(0;\\pi)$",
    "$( - \\pi;\\pi)$",
    "$\\mathbb{R}$"
   ],
   "answer": 1
  },
  {
   "id": "14.10",
   "type": "TL",
   "contentId": 14,
   "level": "V",
   "supplementary": true,
   "question": "Tìm $m$ để hàm $f(x) = \\left\\{ \\begin{matrix}\n\\frac{x^{2} - 4}{x - 2}, & x \\neq 2 \\\\\nm, & x = 2\n\\end{matrix} \\right.\\ $ liên tục tại $x = 2$.",
   "solution": "Với $x \\neq 2$, $f(x) = x + 2$, nên $\\lim_{x \\rightarrow 2}f(x) = 4$. Do đó $m = 4$."
  },
  {
   "id": "14.11",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Hàm $y = \\frac{x^{2} + 1}{x - 3}$ không xác định và không liên tục tại:",
   "options": [
    "$x = 2$",
    "$x = 5$",
    "$x = 4$",
    "$x = 3$"
   ],
   "answer": 3
  },
  {
   "id": "14.12",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Hàm $y = \\frac{x^{2} + 1}{x + 2}$ không xác định và không liên tục tại:",
   "options": [
    "$x = 0$",
    "$x = - 2$",
    "$x = - 1$",
    "$x = - 3$"
   ],
   "answer": 1
  },
  {
   "id": "14.13",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Hàm $y = \\frac{x^{2} + 1}{x - 5}$ không xác định và không liên tục tại:",
   "options": [
    "$x = 6$",
    "$x = 7$",
    "$x = 4$",
    "$x = 5$"
   ],
   "answer": 3
  },
  {
   "id": "14.14",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Hàm $y = \\frac{x^{2} + 1}{x + 4}$ không xác định và không liên tục tại:",
   "options": [
    "$x = - 2$",
    "$x = - 5$",
    "$x = - 4$",
    "$x = - 3$"
   ],
   "answer": 2
  },
  {
   "id": "14.15",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Hàm $y = \\sqrt{4 - x}$ liên tục trên tập xác định:",
   "options": [
    "$( - \\infty;4\\rbrack$",
    "$\\mathbb{R}$",
    "$\\lbrack 4; + \\infty)$",
    "$( - \\infty;0\\rbrack$"
   ],
   "answer": 0
  },
  {
   "id": "14.16",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Hàm nào liên tục trên $\\mathbb{R}$?",
   "options": [
    "$\\tan x$",
    "$\\frac{1}{x}$",
    "$2\\cos x + x^{2}$",
    "$\\sqrt{x - 1}$"
   ],
   "answer": 2
  },
  {
   "id": "14.17",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Nếu $f,g$ liên tục tại $x_{0}$ và $g\\left( x_{0} \\right) = 0$ thì biểu thức nào chắc chắn không xác định tại $x_{0}$?",
   "options": [
    "$f - g$",
    "$\\frac{1}{g}$",
    "$f + g$",
    "$fg$"
   ],
   "answer": 1
  },
  {
   "id": "14.18",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "supplementary": false,
   "question": "Hàm $y = \\tan x$ liên tục trên khoảng nào?",
   "options": [
    "$\\mathbb{R}$",
    "$\\left( - \\frac{\\pi}{2};\\frac{\\pi}{2} \\right)$",
    "$(0;\\pi)$",
    "$( - \\pi;\\pi)$"
   ],
   "answer": 1
  },
  {
   "id": "DE01-1",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "question_number": 1,
   "question": "Giá trị đại diện của nhóm $\\lbrack 15;25)$ là:",
   "options": [
    "10",
    "15",
    "20",
    "25"
   ],
   "answer": 2
  },
  {
   "id": "DE01-2",
   "type": "DT1",
   "contentId": 9,
   "level": "B",
   "question_number": 2,
   "question": "Đường thẳng song song với mặt phẳng khi chúng:",
   "options": [
    "Có một điểm chung",
    "Không có điểm chung",
    "Có vô số điểm chung",
    "Trùng nhau"
   ],
   "answer": 1
  },
  {
   "id": "DE01-3",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "question_number": 3,
   "question": "Trong hình hộp $ABCD.A'B'C'D'$, mặt phẳng song song với $(ABB'A')$ là:",
   "options": [
    "$(ABCD)$",
    "$(BCC'B')$",
    "$(ADD'A')$",
    "$(DCC'D')$"
   ],
   "answer": 3,
   "figure": "hop"
  },
  {
   "id": "DE01-4",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "question_number": 4,
   "question": "Hai mặt phẳng song song là hai mặt phẳng:",
   "options": [
    "Không có điểm chung",
    "Có đúng một điểm chung",
    "Có một giao tuyến",
    "Trùng nhau"
   ],
   "answer": 0
  },
  {
   "id": "DE01-5",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "question_number": 5,
   "question": "Hình lăng trụ có đáy tứ giác có số mặt bên là:",
   "options": [
    "2",
    "4",
    "6",
    "8"
   ],
   "answer": 1,
   "figure": "langtru"
  },
  {
   "id": "DE01-6",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "question_number": 6,
   "question": "Phép chiếu song song nói chung bảo toàn:",
   "options": [
    "Mọi góc",
    "Mọi độ dài",
    "Tính thẳng hàng",
    "Tính vuông góc"
   ],
   "answer": 2
  },
  {
   "id": "DE01-7",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "question_number": 7,
   "question": "Phép chiếu song song của đường thẳng không cùng phương chiếu là:",
   "options": [
    "Một điểm",
    "Một đường thẳng",
    "Một mặt phẳng",
    "Một đường tròn"
   ],
   "answer": 1
  },
  {
   "id": "DE01-8",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "question_number": 8,
   "question": "Nếu $f$ liên tục tại $x = 2$ và $f(2) = 5$ thì $\\lim_{x \\rightarrow 2}{f(x)}$ bằng:",
   "options": [
    "0",
    "2",
    "5",
    "7"
   ],
   "answer": 2
  },
  {
   "id": "DE01-9",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "question_number": 9,
   "question": "Nếu $f,g$ liên tục tại $a$ thì hàm nào luôn liên tục tại $a$?",
   "options": [
    "$f + g$",
    "$\\frac{f}{g}$",
    "$\\frac{1}{g}$",
    "$\\frac{1}{f - f(a)}$"
   ],
   "answer": 0
  },
  {
   "id": "DE01-10",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "question_number": 10,
   "question": "Hàm số nào liên tục trên $\\mathbb{R}$?",
   "options": [
    "$\\cot x$",
    "$\\frac{1}{x + 2}$",
    "$\\sqrt{x}$",
    "$\\sin x$"
   ],
   "answer": 3
  },
  {
   "id": "DE01-11",
   "type": "DT1",
   "contentId": 8,
   "level": "H",
   "question_number": 11,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành. Giao tuyến của $(SAD)$ và $(SBC)$ là đường thẳng qua $S$ song song với:",
   "options": [
    "$AC$",
    "$AD$",
    "$AB$",
    "$BD$"
   ],
   "answer": 1,
   "figure": "chop"
  },
  {
   "id": "DE01-12",
   "type": "DT1",
   "contentId": 10,
   "level": "H",
   "question_number": 12,
   "question": "Tứ diện $ABCD$ có $M,N,P$ thuộc $AB,AC,AD$ sao cho $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{AP}{AD} = \\frac{1}{3}$. Mặt phẳng $(MNP)$ song song với:",
   "options": [
    "$(ABC)$",
    "$(ACD)$",
    "$(BCD)$",
    "$(ABD)$"
   ],
   "answer": 2,
   "figure": "tudien"
  },
  {
   "id": "DE01-13",
   "type": "DT2",
   "contentId": null,
   "level": null,
   "question_number": 13,
   "question": "Cho hàm số $f(x) = \\sin x$ và góc $\\alpha$ thỏa mãn $\\cos\\alpha = \\frac{3}{5}$, $0 < \\alpha < \\frac{\\pi}{2}$.",
   "statements": [
    "$180^{\\circ} = \\pi$ rad.",
    "Đồ thị hàm số $f$ đối xứng qua trục tung.",
    "Phương trình $\\sin x = 1$ có nghiệm $x = \\frac{\\pi}{2} + 2k\\pi$, $k\\in \\mathbb{Z}$.",
    "$\\cos 2\\alpha = \\frac{7}{25}$."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ],
   "statementMeta": [
    {
     "contentId": 1,
     "level": "B"
    },
    {
     "contentId": 2,
     "level": "B"
    },
    {
     "contentId": 3,
     "level": "B"
    },
    {
     "contentId": 1,
     "level": "H"
    }
   ]
  },
  {
   "id": "DE01-14",
   "type": "DT2",
   "contentId": null,
   "level": null,
   "question_number": 14,
   "question": "Cho hình chóp $S.ABCD$ có đáy là hình bình hành. Gọi $M,N,P$ lần lượt là trung điểm $SA,SB,SC$.",
   "statements": [
    "$S \\in (SAB)$.",
    "Hai đường $AB$ và $CD$ chéo nhau.",
    "$SA \\parallel (ABCD)$.",
    "$(MNP) \\parallel (ABCD)$."
   ],
   "answers": [
    true,
    false,
    false,
    true
   ],
   "figure": "chop",
   "statementMeta": [
    {
     "contentId": 7,
     "level": "B"
    },
    {
     "contentId": 8,
     "level": "B"
    },
    {
     "contentId": 9,
     "level": "B"
    },
    {
     "contentId": 10,
     "level": "H"
    }
   ]
  },
  {
   "id": "DE01-15",
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "question_number": 15,
   "question": "Tứ diện $ABCD$ có $M,N$ là trung điểm $AB,AC$. Biết $BC = 16$ cm. Tính $MN$ (cm).",
   "solution": "Đáp số: 8",
   "figure": "tudien",
   "answer": 8
  },
  {
   "id": "DE01-16",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "question_number": 16,
   "question": "Ba mặt phẳng song song cắt hai đường thẳng tại $A,B,C$ và $A',B',C'$ theo thứ tự. Biết $AB = 6$, $BC = 9$, $A'B' = 8$. Tính $B'C'$.",
   "solution": "Đáp số: 12",
   "answer": 12
  },
  {
   "id": "DE01-17",
   "type": "DT3",
   "contentId": 13,
   "level": "H",
   "question_number": 17,
   "question": "Tính $\\lim_{x \\rightarrow + \\infty}\\frac{5x - 1}{x + 2}$.",
   "solution": "Đáp số: 5",
   "answer": 5
  },
  {
   "id": "DE01-18",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "question_number": 18,
   "question": "Tính $\\lim_{x \\rightarrow 9}\\frac{\\sqrt{x} - 3}{x - 9}$. Làm tròn kết quả đến hàng phần trăm.",
   "solution": "Đáp số: 0.17",
   "answer": 0.17
  },
  {
   "id": "DE01-19",
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "question_number": 19,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành, $O$ là giao điểm hai đường chéo, $I$ là trung điểm $SB$. Chứng minh $OI \\parallel (SCD)$.",
   "solution": "$OI \\parallel SD$ (đường trung bình tam giác $SBD$), $SD \\subset (SCD)$, $OI \\not\\subset (SCD)$ nên $OI \\parallel (SCD)$.",
   "figure": "chop"
  },
  {
   "id": "DE01-20",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "question_number": 20,
   "question": "Một khán đài có 15 hàng ghế. Hàng đầu 18 ghế, mỗi hàng sau nhiều hơn hàng trước 2 ghế. Tính tổng số ghế của khán đài.",
   "solution": "$u_1=18, d=2, n=15$; $u_{15}=46$; $S_{15}=480$ ghế."
  },
  {
   "id": "DE01-21",
   "type": "TL",
   "contentId": 8,
   "level": "V",
   "question_number": 21,
   "question": "Một khung hình tứ diện $ABCD$ có $M,N,P,Q$ lần lượt là trung điểm $AB,BC,CD,DA$. Chứng minh hai cặp cạnh đối của tứ giác $MNPQ$ song song. Biết $AC = 14$ m, $BD = 12$ m, tính chu vi tứ giác dây nối các trung điểm.",
   "solution": "$MN \\parallel AC \\parallel PQ$, $NP \\parallel BD \\parallel MQ$ nên $MNPQ$ là hình bình hành; $MN=PQ=7$ m, $NP=MQ=6$ m; chu vi 26 m.",
   "figure": "tudien"
  },
  {
   "id": "DE01-22",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "question_number": 22,
   "question": "Cho lăng trụ $ABC.A'B'C'$. Chiếu song song theo phương $AA'$ lên $(ABC)$. Gọi $M'$ là trung điểm của $B'C'$. Xác định ảnh của $M'$ và của đoạn $B'C'$; biết $BC = 10$ cm, tính khoảng cách từ ảnh của $M'$ đến $B$.",
   "solution": "Ảnh của $B'C'$ là $BC$, ảnh của $M'$ là trung điểm $M$ của $BC$; $BM=5$ cm.",
   "figure": "langtru"
  },
  {
   "id": "DE01-23",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "question_number": 23,
   "question": "Tính $\\lim_{n \\rightarrow + \\infty}\\left( \\sqrt{n^{2} + 8n} - n \\right)$.",
   "solution": "$\\lim \\dfrac{8n}{\\sqrt{n^2+8n}+n} = 4$."
  },
  {
   "id": "DE01-24",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "question_number": 24,
   "question": "Một quả bóng thả từ độ cao 6 m, sau mỗi lần chạm đất nảy lên đến $\\frac{1}{2}$ độ cao ngay trước đó. Tính tổng quãng đường đi được của bóng theo mô hình vô hạn.",
   "solution": "Tổng độ cao các lần nảy: $\\dfrac{3}{1-1/2}=6$ m. Quãng đường: $6+2\\cdot 6=18$ m."
  },
  {
   "id": "DE02-1",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "question_number": 1,
   "question": "Giá trị đại diện của nhóm $\\lbrack 12;18)$ là:",
   "options": [
    "12",
    "18",
    "6",
    "15"
   ],
   "answer": 3
  },
  {
   "id": "DE02-2",
   "type": "DT1",
   "contentId": 9,
   "level": "B",
   "question_number": 2,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành. Đường thẳng $AB$ song song với mặt phẳng nào?",
   "options": [
    "$(SAB)$",
    "$(SBC)$",
    "$(SCD)$",
    "$(ABCD)$"
   ],
   "answer": 2,
   "figure": "chop"
  },
  {
   "id": "DE02-3",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "question_number": 3,
   "question": "Hai mặt phẳng song song phân biệt có số điểm chung là:",
   "options": [
    "0",
    "1",
    "2",
    "Vô số"
   ],
   "answer": 0
  },
  {
   "id": "DE02-4",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "question_number": 4,
   "question": "Trong lăng trụ $ABC.A'B'C'$, mặt phẳng song song với $(ABC)$ là:",
   "options": [
    "$(ABB')$",
    "$(A'B'C')$",
    "$(BCC')$",
    "$(ACC')$"
   ],
   "answer": 1,
   "figure": "langtru"
  },
  {
   "id": "DE02-5",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "question_number": 5,
   "question": "Các mặt bên của hình lăng trụ bất kì là:",
   "options": [
    "Hình tam giác",
    "Hình vuông",
    "Hình tròn",
    "Hình bình hành"
   ],
   "answer": 3,
   "figure": "langtru"
  },
  {
   "id": "DE02-6",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "question_number": 6,
   "question": "Hình chiếu song song của một đường thẳng cùng phương chiếu là:",
   "options": [
    "Một điểm",
    "Một đường thẳng",
    "Một mặt phẳng",
    "Một đường tròn"
   ],
   "answer": 0
  },
  {
   "id": "DE02-7",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "question_number": 7,
   "question": "Hình chiếu song song không suy biến của một hình chữ nhật luôn là:",
   "options": [
    "Hình vuông",
    "Hình thoi",
    "Hình bình hành",
    "Hình chữ nhật"
   ],
   "answer": 2
  },
  {
   "id": "DE02-8",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "question_number": 8,
   "question": "Hàm $f$ liên tục tại 3 và $f(3) = - 2$. Giá trị $\\lim_{x \\rightarrow 3}f(x)$ là:",
   "options": [
    "3",
    "$- 2$",
    "0",
    "2"
   ],
   "answer": 1
  },
  {
   "id": "DE02-9",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "question_number": 9,
   "question": "Cho $f,g$ liên tục tại $a$. Nếu $g(a) \\neq 0$ thì hàm nào chắc chắn liên tục tại $a$?",
   "options": [
    "$\\frac{1}{x - a}$",
    "$\\frac{1}{f - f(a)}$",
    "$\\frac{f}{g}$",
    "$\\frac{1}{g - g(a)}$"
   ],
   "answer": 2
  },
  {
   "id": "DE02-10",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "question_number": 10,
   "question": "Hàm số $y = \\frac{x^{2} + 1}{x + 3}$ không xác định tại điểm nào?",
   "options": [
    "$x = - 3$",
    "$x = 0$",
    "$x = 3$",
    "$x = 1$"
   ],
   "answer": 0
  },
  {
   "id": "DE02-11",
   "type": "DT1",
   "contentId": 8,
   "level": "H",
   "question_number": 11,
   "question": "Tứ diện $ABCD$ có $M,N$ là trọng tâm hai tam giác $ABC,ABD$. Khi đó $MN$ song song với:",
   "options": [
    "$AB$",
    "$BD$",
    "$AC$",
    "$CD$"
   ],
   "answer": 3,
   "figure": "tudien"
  },
  {
   "id": "DE02-12",
   "type": "DT1",
   "contentId": 10,
   "level": "H",
   "question_number": 12,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành. Gọi $M,N,P$ là trung điểm $SA,SB,SC$. Mặt phẳng $(MNP)$ song song với:",
   "options": [
    "$(SAB)$",
    "$(ABCD)$",
    "$(SAC)$",
    "$(SBC)$"
   ],
   "answer": 1,
   "figure": "chop"
  },
  {
   "id": "DE02-13",
   "type": "DT2",
   "contentId": null,
   "level": null,
   "question_number": 13,
   "question": "Cho $f(x) = \\cos x$ và góc $\\alpha$ thỏa mãn $\\sin\\alpha = \\frac{5}{13}$, $0 < \\alpha < \\frac{\\pi}{2}$. Xét từng khẳng định sau:",
   "statements": [
    "Hai góc $\\frac{\\pi}{3}$ và $\\frac{7\\pi}{3}$ có cùng điểm biểu diễn trên đường tròn lượng giác.",
    "Hàm số $f$ là hàm lẻ.",
    "Phương trình $\\cos x = 0$ có tập nghiệm $x = \\frac{\\pi}{2} + k\\pi$ ($k\\in \\mathbb{Z}$).",
    "$\\cos 2\\alpha = \\frac{119}{169}$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ],
   "statementMeta": [
    {
     "contentId": 1,
     "level": "B"
    },
    {
     "contentId": 2,
     "level": "B"
    },
    {
     "contentId": 3,
     "level": "B"
    },
    {
     "contentId": 1,
     "level": "H"
    }
   ]
  },
  {
   "id": "DE02-14",
   "type": "DT2",
   "contentId": null,
   "level": null,
   "question_number": 14,
   "question": "Cho hình hộp $ABCD.A'B'C'D'$. Xét từng khẳng định sau:",
   "statements": [
    "$A' \\in (ABB')$.",
    "$AB$ và $CC'$ song song.",
    "$CD \\parallel (A'B'C')$.",
    "Gọi $M,N,P$ lần lượt là trung điểm $AA',BB',CC'$. Khi đó $(MNP) \\parallel (ABCD)$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ],
   "figure": "hop",
   "statementMeta": [
    {
     "contentId": 7,
     "level": "B"
    },
    {
     "contentId": 8,
     "level": "B"
    },
    {
     "contentId": 9,
     "level": "B"
    },
    {
     "contentId": 10,
     "level": "H"
    }
   ]
  },
  {
   "id": "DE02-15",
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "question_number": 15,
   "question": "Trong tứ diện $ABCD$, $M,N$ lần lượt thuộc $AB,AC$ và $AM:MB = AN:NC = 3:2$. Biết $BC = 25$ cm, tính $MN$ (cm).",
   "solution": "Đáp số: 15",
   "figure": "tudien",
   "answer": 15
  },
  {
   "id": "DE02-16",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "question_number": 16,
   "question": "Ba mặt phẳng song song cắt hai cát tuyến tại $A,B,C$ và $A',B',C'$ tương ứng. Biết $AB = 5$, $BC = 8$, $A'B' = 15$. Tính $B'C'$.",
   "solution": "Đáp số: 24",
   "answer": 24
  },
  {
   "id": "DE02-17",
   "type": "DT3",
   "contentId": 13,
   "level": "H",
   "question_number": 17,
   "question": "Tính $\\lim_{x \\rightarrow - \\infty}\\left( 7 + \\frac{2}{x^{2}} \\right)$.",
   "solution": "Đáp số: 7",
   "answer": 7
  },
  {
   "id": "DE02-18",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "question_number": 18,
   "question": "Tính $\\lim_{x \\rightarrow 4}\\frac{x^{2} - 16}{\\sqrt{x} - 2}$.",
   "solution": "Nhân tử và mẫu với $\\sqrt{x} + 2$, rút gọn được $(x + 4)\\left( \\sqrt{x} + 2 \\right)$, giới hạn bằng 32.",
   "answer": 32
  },
  {
   "id": "DE02-19",
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "question_number": 19,
   "question": "Cho tứ diện $ABCD$, $M,N$ là trung điểm $AB,AC$. Chứng minh $MN \\parallel (BCD)$.",
   "solution": "$MN \\parallel BC$, $BC \\subset (BCD)$, $M \\notin (BCD)$ nên $MN \\parallel (BCD)$.",
   "figure": "tudien"
  },
  {
   "id": "DE02-20",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "question_number": 20,
   "question": "Một mô hình nuôi cấy có 200 vi khuẩn ban đầu, số lượng tăng gấp đôi sau mỗi giờ trong 6 giờ đầu. Tính số vi khuẩn sau 6 giờ theo mô hình này.",
   "solution": "$200 \\cdot 2^6 = 12800$ vi khuẩn."
  },
  {
   "id": "DE02-21",
   "type": "TL",
   "contentId": 8,
   "level": "V",
   "question_number": 21,
   "question": "Trong khung tứ diện $ABCD$, đoạn dây $GH$ nối trọng tâm $G,H$ của hai mặt tam giác $ABC,ABD$. Chứng minh $GH \\parallel CD$ và tính chiều dài $GH$ nếu $CD = 24$ cm.",
   "solution": "Gọi $I$ là trung điểm $AB$; $\\dfrac{IG}{IC}=\\dfrac{IH}{ID}=\\dfrac13$ nên $GH \\parallel CD$, $GH=8$ cm.",
   "figure": "tudien"
  },
  {
   "id": "DE02-22",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "question_number": 22,
   "question": "Một cột cao 1,5 m có bóng dài 2 m trên mặt đất bằng phẳng. Một cột khác thẳng đứng có bóng dài 8 m cùng thời điểm. Coi các tia nắng song song, giải thích và tính chiều cao cột thứ hai.",
   "solution": "Tia nắng song song nên $\\dfrac{h}{1{,}5}=\\dfrac{8}{2}$, $h=6$ m."
  },
  {
   "id": "DE02-23",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "question_number": 23,
   "question": "Tính $\\lim_{n \\rightarrow + \\infty}\\frac{\\sqrt{16n^{2} + 3n}}{2n + 1}$.",
   "solution": "$\\lim \\dfrac{\\sqrt{16+3/n}}{2+1/n}=2$."
  },
  {
   "id": "DE02-24",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "question_number": 24,
   "question": "Một hình vuông có diện tích 81 cm². Nối các trung điểm của bốn cạnh để được hình vuông mới và lặp lại vô hạn. Tính tổng diện tích các hình vuông, kể cả hình vuông ban đầu.",
   "solution": "Tỉ số diện tích liên tiếp là $1/2$; $S=\\dfrac{81}{1-1/2}=162$ cm²."
  },
  {
   "id": "DE03-1",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "question_number": 1,
   "question": "Giá trị đại diện của nhóm $[25;35)$ là:",
   "solution": "$\\frac{25+35}{2}=30$.",
   "options": [
    "25",
    "30",
    "35",
    "10"
   ],
   "answer": 1
  },
  {
   "id": "DE03-2",
   "type": "DT1",
   "contentId": 9,
   "level": "B",
   "question_number": 2,
   "question": "Cho hình chóp $S.ABCD$ có đáy là hình bình hành. Đường thẳng $AD$ song song với mặt phẳng nào?",
   "solution": "$AD\\parallel BC\\subset(SBC)$ và $AD\\not\\subset(SBC)$.",
   "options": [
    "$(SAD)$",
    "$(SAB)$",
    "$(SBC)$",
    "$(ABCD)$"
   ],
   "answer": 2,
   "figure": "chop"
  },
  {
   "id": "DE03-3",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "question_number": 3,
   "question": "Cho hình hộp $ABCD.A'B'C'D'$. Mặt phẳng song song với $(ADD'A')$ là:",
   "solution": "Hai mặt đối diện của hình hộp song song.",
   "options": [
    "$(BCC'B')$",
    "$(ABB'A')$",
    "$(CDD'C')$",
    "$(ABCD)$"
   ],
   "answer": 0,
   "figure": "hop"
  },
  {
   "id": "DE03-4",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "question_number": 4,
   "question": "Cho $(P)\\parallel(Q)$ và đường thẳng $a\\subset(P)$. Khẳng định đúng là:",
   "solution": "$(P)$ và $(Q)$ không có điểm chung nên $a$ và $(Q)$ cũng vậy.",
   "options": [
    "$a$ cắt $(Q)$",
    "$a\\parallel(Q)$",
    "$a\\subset(Q)$",
    "$a$ chéo mọi đường thẳng trong $(Q)$"
   ],
   "answer": 1
  },
  {
   "id": "DE03-5",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "question_number": 5,
   "question": "Điều kiện nào đủ để hai mặt phẳng phân biệt $(P)$ và $(Q)$ song song?",
   "solution": "Định lí: hai đường thẳng phải cắt nhau.",
   "options": [
    "$(P)$ chứa hai đường thẳng song song, cùng song song với $(Q)$",
    "$(P)$ chứa một đường thẳng song song với $(Q)$",
    "$(P)$ chứa hai đường thẳng cắt nhau, cùng song song với $(Q)$",
    "$(P)$ và $(Q)$ cùng song song với một đường thẳng"
   ],
   "answer": 2
  },
  {
   "id": "DE03-6",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "question_number": 6,
   "question": "Phép chiếu song song nói chung KHÔNG bảo toàn:",
   "solution": "Phép chiếu song song chỉ bảo toàn tỉ số trên các đoạn song song hoặc cùng đường.",
   "options": [
    "Tính thẳng hàng",
    "Thứ tự ba điểm thẳng hàng",
    "Tính song song (ảnh song song hoặc trùng)",
    "Độ dài đoạn thẳng"
   ],
   "answer": 3
  },
  {
   "id": "DE03-7",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "question_number": 7,
   "question": "Hình biểu diễn (không suy biến) của một hình vuông là:",
   "solution": "Cạnh đối song song được giữ song song.",
   "options": [
    "Luôn là hình vuông",
    "Một hình bình hành",
    "Hình thang không phải hình bình hành",
    "Một tam giác"
   ],
   "answer": 1
  },
  {
   "id": "DE03-8",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "question_number": 8,
   "question": "Hàm $f$ liên tục tại $x=-1$ và $\\lim_{x\\to-1}f(x)=4$. Khi đó $f(-1)$ bằng:",
   "solution": "Liên tục nên $f(-1)=\\lim_{x\\to-1}f(x)=4$.",
   "options": [
    "4",
    "$-1$",
    "0",
    "1"
   ],
   "answer": 0
  },
  {
   "id": "DE03-9",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "question_number": 9,
   "question": "Hàm số nào liên tục trên $\\mathbb{R}$?",
   "solution": "Mẫu $x^2+4>0$ với mọi $x$.",
   "options": [
    "$y=\\tan x$",
    "$y=\\frac{1}{x^2-1}$",
    "$y=\\frac{x}{x^2+4}$",
    "$y=\\sqrt{x}$"
   ],
   "answer": 2
  },
  {
   "id": "DE03-10",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "question_number": 10,
   "question": "Hàm số $y=\\frac{2x}{x^2-9}$ liên tục trên khoảng nào?",
   "solution": "Hàm số gián đoạn tại $x=\\pm3$.",
   "options": [
    "$(-4;0)$",
    "$(0;4)$",
    "$(-\\infty;+\\infty)$",
    "$(-3;3)$"
   ],
   "answer": 3
  },
  {
   "id": "DE03-11",
   "type": "DT1",
   "contentId": 8,
   "level": "H",
   "question_number": 11,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành; $M,N$ là trung điểm $SA,SB$. Đường thẳng $MN$ song song với:",
   "solution": "$MN\\parallel AB\\parallel CD$.",
   "options": [
    "$AD$",
    "$CD$",
    "$SC$",
    "$BD$"
   ],
   "answer": 1,
   "figure": "chop"
  },
  {
   "id": "DE03-12",
   "type": "DT1",
   "contentId": 10,
   "level": "H",
   "question_number": 12,
   "question": "Cho hình hộp $ABCD.A'B'C'D'$. Mặt phẳng $(AB'D')$ song song với mặt phẳng nào?",
   "solution": "$B'D'\\parallel BD$, $AB'\\parallel DC'$.",
   "options": [
    "$(BCC')$",
    "$(BC'D)$",
    "$(A'C'D')$",
    "$(ABCD)$"
   ],
   "answer": 1,
   "figure": "hop"
  },
  {
   "id": "DE03-13",
   "type": "DT2",
   "contentId": null,
   "level": null,
   "question_number": 13,
   "question": "Cho góc $\\alpha$ thỏa mãn $\\cos\\alpha=-\\frac45$, $\\frac{\\pi}{2}<\\alpha<\\pi$. Xét đúng/sai:",
   "solution": "c) sai: $x=\\pi+k2\\pi$. d) $\\sin\\alpha=\\frac35$ nên $\\sin2\\alpha=2\\cdot\\frac35\\cdot(-\\frac45)$.",
   "statements": [
    "$60^\\circ=\\frac{\\pi}{3}$ rad.",
    "Hàm số $y=\\sin x$ là hàm số lẻ.",
    "$\\cos x=-1\\Leftrightarrow x=k2\\pi$, $k\\in\\mathbb{Z}$.",
    "$\\sin 2\\alpha=-\\frac{24}{25}$."
   ],
   "answers": [
    true,
    true,
    false,
    true
   ],
   "statementMeta": [
    {
     "contentId": 1,
     "level": "B"
    },
    {
     "contentId": 2,
     "level": "B"
    },
    {
     "contentId": 3,
     "level": "B"
    },
    {
     "contentId": 1,
     "level": "H"
    }
   ]
  },
  {
   "id": "DE03-14",
   "type": "DT2",
   "contentId": null,
   "level": null,
   "question_number": 14,
   "question": "Cho tứ diện $ABCD$; $M,N,P$ lần lượt là trung điểm $AB,AC,AD$. Xét đúng/sai:",
   "solution": "$BC$ và $AD$ chéo nhau. $MN\\parallel BC$, $NP\\parallel CD$.",
   "statements": [
    "$M\\in(ABC)$.",
    "Hai đường thẳng $BC$ và $AD$ cắt nhau.",
    "$MN\\parallel(BCD)$.",
    "$(MNP)\\parallel(BCD)$."
   ],
   "answers": [
    true,
    false,
    true,
    true
   ],
   "statementMeta": [
    {
     "contentId": 7,
     "level": "B"
    },
    {
     "contentId": 8,
     "level": "B"
    },
    {
     "contentId": 9,
     "level": "B"
    },
    {
     "contentId": 10,
     "level": "H"
    }
   ],
   "figure": "tudien"
  },
  {
   "id": "DE03-15",
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "question_number": 15,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành, $AB=18$ cm; $M,N$ là trung điểm $SC,SD$. Tính $MN$ (cm).",
   "solution": "$MN=\\frac12CD=\\frac12AB=9$.",
   "answer": 9,
   "figure": "chop"
  },
  {
   "id": "DE03-16",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "question_number": 16,
   "question": "Cho tứ diện $ABCD$. Mặt phẳng song song với $(BCD)$ cắt $AB,AC$ tại $M,N$. Biết $AM=5$, $MB=10$, $AC=12$. Tính $AN$.",
   "solution": "$\\frac{AN}{AC}=\\frac{AM}{AB}=\\frac13$ nên $AN=4$.",
   "answer": 4,
   "figure": "tudien"
  },
  {
   "id": "DE03-17",
   "type": "DT3",
   "contentId": 13,
   "level": "H",
   "question_number": 17,
   "question": "Tính $\\lim_{x\\to3}(x^2+2x-3)$.",
   "solution": "Thay $x=3$: $9+6-3=12$.",
   "answer": 12
  },
  {
   "id": "DE03-18",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "question_number": 18,
   "question": "Tính $\\lim_{x\\to2}\\frac{x^2+x-6}{x-2}$.",
   "solution": "$x^2+x-6=(x-2)(x+3)$ nên giới hạn bằng $5$.",
   "answer": 5
  },
  {
   "id": "DE03-19",
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "question_number": 19,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành; $M,N$ là trung điểm $SA,SD$. Chứng minh $MN\\parallel(SBC)$.",
   "solution": "$MN$ là đường trung bình tam giác $SAD$ nên $MN\\parallel AD\\parallel BC$ (0,25). $BC\\subset(SBC)$, $MN\\not\\subset(SBC)$ nên $MN\\parallel(SBC)$ (0,25).",
   "figure": "chop"
  },
  {
   "id": "DE03-20",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "question_number": 20,
   "question": "Một người tập chạy: ngày đầu chạy 5 vòng nhỏ, mỗi ngày sau chạy gấp đôi ngày trước, trong 8 ngày. Tính tổng số vòng đã chạy.",
   "solution": "Cấp số nhân $u_1=5$, $q=2$ (0,25). $S_8=5\\cdot\\frac{2^8-1}{2-1}=1275$ vòng (0,25)."
  },
  {
   "id": "DE03-21",
   "type": "TL",
   "contentId": 8,
   "level": "V",
   "question_number": 21,
   "question": "Cho tứ diện $ABCD$; $G,H$ là trọng tâm các tam giác $ACD,BCD$. Chứng minh $GH\\parallel AB$ và tính $GH$ khi $AB=15$ cm.",
   "solution": "Gọi $I$ là trung điểm $CD$: $\\frac{IG}{IA}=\\frac{IH}{IB}=\\frac13$ nên $GH\\parallel AB$ (0,25); $GH=\\frac13AB=5$ cm (0,25).",
   "figure": "tudien"
  },
  {
   "id": "DE03-22",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "question_number": 22,
   "question": "Tam giác $ABC$ có $M$ là trung điểm $BC$, trọng tâm $G$. Phép chiếu song song không suy biến biến $A,B,C$ thành $A',B',C'$. Biết $A'M'=12$ cm, $M'$ là ảnh của $M$. Xác định ảnh $G'$ của $G$ và tính $A'G'$.",
   "solution": "$M'$ là trung điểm $B'C'$ và tỉ số $AG:AM=\\frac23$ được bảo toàn nên $G'$ là trọng tâm $A'B'C'$ (0,25). $A'G'=\\frac23\\cdot12=8$ cm (0,25)."
  },
  {
   "id": "DE03-23",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "question_number": 23,
   "question": "Tính $\\lim\\left(\\sqrt{n^2+6n+1}-n\\right)$.",
   "solution": "$=\\lim\\frac{6n+1}{\\sqrt{n^2+6n+1}+n}$ (0,25) $=\\frac{6}{2}=3$ (0,25)."
  },
  {
   "id": "DE03-24",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "question_number": 24,
   "question": "Cho tam giác đều cạnh 8 cm. Nối trung điểm ba cạnh được tam giác mới, lặp lại vô hạn. Tính tổng chu vi tất cả các tam giác, kể cả tam giác đầu.",
   "solution": "Chu vi lập thành cấp số nhân $u_1=24$, $q=\\frac12$ (0,25). $S=\\frac{24}{1-\\frac12}=48$ cm (0,25)."
  },
  {
   "id": "DE04-1",
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "question_number": 1,
   "question": "Giá trị đại diện của nhóm $[40;50)$ là:",
   "solution": "$\\frac{40+50}{2}=45$.",
   "options": [
    "45",
    "40",
    "50",
    "10"
   ],
   "answer": 0
  },
  {
   "id": "DE04-2",
   "type": "DT1",
   "contentId": 9,
   "level": "B",
   "question_number": 2,
   "question": "Đường thẳng $a$ không nằm trong $(P)$ và song song với đường thẳng $b$ nằm trong $(P)$. Khi đó:",
   "solution": "Dấu hiệu đường thẳng song song mặt phẳng.",
   "options": [
    "$a$ cắt $(P)$",
    "$a\\subset(P)$",
    "$a\\parallel(P)$",
    "$a$ vuông góc với $(P)$"
   ],
   "answer": 2
  },
  {
   "id": "DE04-3",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "question_number": 3,
   "question": "Qua một điểm nằm ngoài mặt phẳng $(P)$ có bao nhiêu mặt phẳng song song với $(P)$?",
   "solution": "Có duy nhất một mặt phẳng.",
   "options": [
    "0",
    "2",
    "Vô số",
    "1"
   ],
   "answer": 3
  },
  {
   "id": "DE04-4",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "question_number": 4,
   "question": "Cho $(P)\\parallel(Q)$; mặt phẳng $(R)$ cắt $(P)$ theo $a$ và cắt $(Q)$ theo $b$. Khi đó:",
   "solution": "Hai giao tuyến song song.",
   "options": [
    "$a$ cắt $b$",
    "$a\\parallel b$",
    "$a$ chéo $b$",
    "$a$ trùng $b$"
   ],
   "answer": 1
  },
  {
   "id": "DE04-5",
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "question_number": 5,
   "question": "Các mặt của hình hộp đều là:",
   "solution": "Theo định nghĩa hình hộp.",
   "options": [
    "Hình chữ nhật",
    "Hình thoi",
    "Tam giác",
    "Hình bình hành"
   ],
   "answer": 3,
   "figure": "hop"
  },
  {
   "id": "DE04-6",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "question_number": 6,
   "question": "Qua phép chiếu song song (phương chiếu không song song với chúng), ảnh của hai đường thẳng song song:",
   "solution": "Tính chất của phép chiếu song song.",
   "options": [
    "Luôn cắt nhau",
    "Song song hoặc trùng nhau",
    "Chéo nhau",
    "Vuông góc"
   ],
   "answer": 1
  },
  {
   "id": "DE04-7",
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "question_number": 7,
   "question": "Qua phép chiếu song song không suy biến, trọng tâm của một tam giác biến thành:",
   "solution": "Trung điểm và tỉ số trên trung tuyến được bảo toàn.",
   "options": [
    "Trọng tâm tam giác ảnh",
    "Trực tâm tam giác ảnh",
    "Tâm đường tròn ngoại tiếp tam giác ảnh",
    "Một đỉnh của tam giác ảnh"
   ],
   "answer": 0
  },
  {
   "id": "DE04-8",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "question_number": 8,
   "question": "Cho $\\lim_{x\\to5}f(x)=7$ và $f(5)=7$. Kết luận đúng là:",
   "solution": "$\\lim_{x\\to5}f(x)=f(5)$.",
   "options": [
    "$f$ gián đoạn tại $5$",
    "$f$ liên tục tại $5$",
    "$f$ liên tục tại $7$",
    "$f$ không xác định tại $5$"
   ],
   "answer": 1
  },
  {
   "id": "DE04-9",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "question_number": 9,
   "question": "Cho $f,g$ liên tục trên $\\mathbb{R}$. Khẳng định nào SAI?",
   "solution": "Thương gián đoạn tại điểm $g(x)=0$.",
   "options": [
    "$f+g$ liên tục trên $\\mathbb{R}$",
    "$f-g$ liên tục trên $\\mathbb{R}$",
    "$f\\cdot g$ liên tục trên $\\mathbb{R}$",
    "$\\frac{f}{g}$ luôn liên tục trên $\\mathbb{R}$"
   ],
   "answer": 3
  },
  {
   "id": "DE04-10",
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "question_number": 10,
   "question": "Hàm số nào gián đoạn tại $x=1$?",
   "solution": "Không xác định tại $x=1$.",
   "options": [
    "$y=x^2-1$",
    "$y=\\sin x$",
    "$y=\\frac{1}{x-1}$",
    "$y=x+1$"
   ],
   "answer": 2
  },
  {
   "id": "DE04-11",
   "type": "DT1",
   "contentId": 8,
   "level": "H",
   "question_number": 11,
   "question": "Cho hình chóp $S.ABCD$ đáy là hình thang, $AB\\parallel CD$. Giao tuyến của $(SAB)$ và $(SCD)$ đi qua $S$ và song song với:",
   "solution": "Định lí về giao tuyến.",
   "options": [
    "$AD$",
    "$BC$",
    "$AC$",
    "$AB$"
   ],
   "answer": 3,
   "figure": "chop"
  },
  {
   "id": "DE04-12",
   "type": "DT1",
   "contentId": 10,
   "level": "H",
   "question_number": 12,
   "question": "Cho lăng trụ $ABC.A'B'C'$; $M,N,P$ là trung điểm $AA',BB',CC'$. Mặt phẳng $(MNP)$ song song với:",
   "solution": "$MN\\parallel A'B'$, $NP\\parallel B'C'$.",
   "options": [
    "$(ABB')$",
    "$(BCC')$",
    "$(A'B'C')$",
    "$(ACC')$"
   ],
   "answer": 2,
   "figure": "langtru"
  },
  {
   "id": "DE04-13",
   "type": "DT2",
   "contentId": null,
   "level": null,
   "question_number": 13,
   "question": "Cho góc $\\alpha$ thỏa mãn $\\sin\\alpha=\\frac35$, $\\frac{\\pi}{2}<\\alpha<\\pi$. Xét đúng/sai:",
   "solution": "b) chu kì là $2\\pi$. d) $\\cos2\\alpha=1-2\\sin^2\\alpha=\\frac{7}{25}$.",
   "statements": [
    "$270^\\circ=\\frac{3\\pi}{2}$ rad.",
    "Hàm số $y=\\cos x$ tuần hoàn với chu kì cơ bản $\\pi$.",
    "$\\sin x=0\\Leftrightarrow x=k\\pi$, $k\\in\\mathbb{Z}$.",
    "$\\cos2\\alpha=-\\frac{7}{25}$."
   ],
   "answers": [
    true,
    false,
    true,
    false
   ],
   "statementMeta": [
    {
     "contentId": 1,
     "level": "B"
    },
    {
     "contentId": 2,
     "level": "B"
    },
    {
     "contentId": 3,
     "level": "B"
    },
    {
     "contentId": 1,
     "level": "H"
    }
   ]
  },
  {
   "id": "DE04-14",
   "type": "DT2",
   "contentId": null,
   "level": null,
   "question_number": 14,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành tâm $O$; $M,N$ là trung điểm $SC,SD$. Xét đúng/sai:",
   "solution": "$OM\\parallel SA$, $MN\\parallel CD\\parallel AB$ nên $(OMN)\\parallel(SAB)$, không song song $(SBC)$.",
   "statements": [
    "$O\\in(SBD)$.",
    "$AD\\parallel BC$.",
    "$OM\\parallel(SAB)$.",
    "$(OMN)\\parallel(SBC)$."
   ],
   "answers": [
    true,
    true,
    true,
    false
   ],
   "statementMeta": [
    {
     "contentId": 7,
     "level": "B"
    },
    {
     "contentId": 8,
     "level": "B"
    },
    {
     "contentId": 9,
     "level": "B"
    },
    {
     "contentId": 10,
     "level": "H"
    }
   ],
   "figure": "chop"
  },
  {
   "id": "DE04-15",
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "question_number": 15,
   "question": "Cho tứ diện $ABCD$; $M,N$ là trọng tâm các tam giác $ABC,ABD$; $CD=21$ cm. Tính $MN$ (cm).",
   "solution": "$MN=\\frac13CD=7$.",
   "answer": 7,
   "figure": "tudien"
  },
  {
   "id": "DE04-16",
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "question_number": 16,
   "question": "Ba mặt phẳng song song cắt hai cát tuyến tại $A,B,C$ và $A',B',C'$. Biết $AB=4$, $BC=10$, $B'C'=15$. Tính $A'B'$.",
   "solution": "$\\frac{A'B'}{15}=\\frac{4}{10}$ nên $A'B'=6$.",
   "answer": 6
  },
  {
   "id": "DE04-17",
   "type": "DT3",
   "contentId": 13,
   "level": "H",
   "question_number": 17,
   "question": "Tính $\\lim_{x\\to+\\infty}\\frac{8x+3}{2x-1}$.",
   "solution": "Chia tử và mẫu cho $x$: $\\frac82=4$.",
   "answer": 4
  },
  {
   "id": "DE04-18",
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "question_number": 18,
   "question": "Tính $\\lim_{x\\to3}\\frac{\\sqrt{x+1}-2}{x-3}$.",
   "solution": "Nhân liên hợp: $\\frac{1}{\\sqrt{x+1}+2}\\to\\frac14$.",
   "answer": 0.25
  },
  {
   "id": "DE04-19",
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "question_number": 19,
   "question": "Cho tứ diện $ABCD$; $M\\in AB$, $N\\in AC$ với $AM=\\frac13AB$, $AN=\\frac13AC$. Chứng minh $MN\\parallel(BCD)$.",
   "solution": "$\\frac{AM}{AB}=\\frac{AN}{AC}$ nên $MN\\parallel BC$ (0,25). $BC\\subset(BCD)$, $MN\\not\\subset(BCD)$ nên $MN\\parallel(BCD)$ (0,25).",
   "figure": "tudien"
  },
  {
   "id": "DE04-20",
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "question_number": 20,
   "question": "Một rạp hát có 20 hàng ghế, hàng đầu 16 ghế, mỗi hàng sau nhiều hơn hàng trước 3 ghế. Tính tổng số ghế.",
   "solution": "Cấp số cộng $u_1=16$, $d=3$ (0,25). $S_{20}=\\frac{20(2\\cdot16+19\\cdot3)}{2}=890$ ghế (0,25)."
  },
  {
   "id": "DE04-21",
   "type": "TL",
   "contentId": 8,
   "level": "V",
   "question_number": 21,
   "question": "Cho hình chóp $S.ABCD$ đáy hình bình hành với $AB=10$ cm, $AD=6$ cm; $M,N,P,Q$ là trung điểm $SA,SB,SC,SD$. Chứng minh $MNPQ$ là hình bình hành và tính chu vi của nó.",
   "solution": "$MN\\parallel AB$, $MN=5$; $QP\\parallel CD$, $QP=5$, nên $MNPQ$ là hình bình hành (0,25). $NP=\\frac12BC=3$; chu vi $16$ cm (0,25).",
   "figure": "chop"
  },
  {
   "id": "DE04-22",
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "question_number": 22,
   "question": "Cho hình hộp $ABCD.A'B'C'D'$. Chiếu song song theo phương $AA'$ lên $(ABCD)$. Xác định ảnh của tam giác $A'BC'$ và ảnh trọng tâm của nó.",
   "solution": "Ảnh của $A',B,C'$ là $A,B,C$ nên ảnh là tam giác $ABC$ (0,25). Ảnh của trọng tâm là trọng tâm tam giác $ABC$ (0,25).",
   "figure": "hop"
  },
  {
   "id": "DE04-23",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "question_number": 23,
   "question": "Tính $\\lim\\frac{3\\cdot5^n+2^n}{5^n-4}$.",
   "solution": "Chia cho $5^n$: $\\lim\\frac{3+(2/5)^n}{1-4/5^n}$ (0,25) $=3$ (0,25)."
  },
  {
   "id": "DE04-24",
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "question_number": 24,
   "question": "Thả quả bóng từ độ cao 5 m, mỗi lần chạm đất bóng nảy lên bằng $\\frac45$ độ cao ngay trước. Tính tổng quãng đường theo mô hình vô hạn.",
   "solution": "Các độ cao nảy: $u_1=4$, $q=\\frac45$, tổng $\\frac{4}{1-4/5}=20$ m (0,25). Quãng đường $5+2\\cdot20=45$ m (0,25)."
  }
 ],
 "exams": [
  {
   "id": "DE01",
   "title": "Đề luyện số 01",
   "items": [
    "DE01-1",
    "DE01-2",
    "DE01-3",
    "DE01-4",
    "DE01-5",
    "DE01-6",
    "DE01-7",
    "DE01-8",
    "DE01-9",
    "DE01-10",
    "DE01-11",
    "DE01-12",
    "DE01-13",
    "DE01-14",
    "DE01-15",
    "DE01-16",
    "DE01-17",
    "DE01-18",
    "DE01-19",
    "DE01-20",
    "DE01-21",
    "DE01-22",
    "DE01-23",
    "DE01-24"
   ]
  },
  {
   "id": "DE02",
   "title": "Đề luyện số 02",
   "items": [
    "DE02-1",
    "DE02-2",
    "DE02-3",
    "DE02-4",
    "DE02-5",
    "DE02-6",
    "DE02-7",
    "DE02-8",
    "DE02-9",
    "DE02-10",
    "DE02-11",
    "DE02-12",
    "DE02-13",
    "DE02-14",
    "DE02-15",
    "DE02-16",
    "DE02-17",
    "DE02-18",
    "DE02-19",
    "DE02-20",
    "DE02-21",
    "DE02-22",
    "DE02-23",
    "DE02-24"
   ]
  },
  {
   "id": "DE03",
   "title": "Đề minh họa số 03",
   "items": [
    "DE03-1",
    "DE03-2",
    "DE03-3",
    "DE03-4",
    "DE03-5",
    "DE03-6",
    "DE03-7",
    "DE03-8",
    "DE03-9",
    "DE03-10",
    "DE03-11",
    "DE03-12",
    "DE03-13",
    "DE03-14",
    "DE03-15",
    "DE03-16",
    "DE03-17",
    "DE03-18",
    "DE03-19",
    "DE03-20",
    "DE03-21",
    "DE03-22",
    "DE03-23",
    "DE03-24"
   ]
  },
  {
   "id": "DE04",
   "title": "Đề minh họa số 04",
   "items": [
    "DE04-1",
    "DE04-2",
    "DE04-3",
    "DE04-4",
    "DE04-5",
    "DE04-6",
    "DE04-7",
    "DE04-8",
    "DE04-9",
    "DE04-10",
    "DE04-11",
    "DE04-12",
    "DE04-13",
    "DE04-14",
    "DE04-15",
    "DE04-16",
    "DE04-17",
    "DE04-18",
    "DE04-19",
    "DE04-20",
    "DE04-21",
    "DE04-22",
    "DE04-23",
    "DE04-24"
   ]
  }
 ],
 "blueprint": [
  {
   "number": 1,
   "type": "DT1",
   "contentId": 6,
   "level": "B",
   "points": 0.25,
   "pool": [
    "6.1",
    "6.2",
    "6.3",
    "6.4",
    "6.7",
    "6.8",
    "6.9",
    "6.10",
    "6.11",
    "DE01-1",
    "DE02-1",
    "DE03-1",
    "DE04-1"
   ]
  },
  {
   "number": 2,
   "type": "DT1",
   "contentId": 9,
   "level": "B",
   "points": 0.25,
   "pool": [
    "9.9",
    "9.10",
    "9.11",
    "DE01-2",
    "DE02-2",
    "DE03-2",
    "DE04-2"
   ]
  },
  {
   "number": 3,
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "points": 0.25,
   "pool": [
    "10.1",
    "10.2",
    "10.3",
    "10.4",
    "10.5",
    "10.15",
    "10.16",
    "10.17",
    "DE01-3",
    "DE02-3",
    "DE03-3",
    "DE04-3"
   ]
  },
  {
   "number": 4,
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "points": 0.25,
   "pool": [
    "10.1",
    "10.2",
    "10.3",
    "10.4",
    "10.5",
    "10.15",
    "10.16",
    "10.17",
    "DE01-4",
    "DE02-4",
    "DE03-4",
    "DE04-4"
   ]
  },
  {
   "number": 5,
   "type": "DT1",
   "contentId": 10,
   "level": "B",
   "points": 0.25,
   "pool": [
    "10.1",
    "10.2",
    "10.3",
    "10.4",
    "10.5",
    "10.15",
    "10.16",
    "10.17",
    "DE01-5",
    "DE02-5",
    "DE03-5",
    "DE04-5"
   ]
  },
  {
   "number": 6,
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "points": 0.25,
   "pool": [
    "11.1",
    "11.2",
    "11.3",
    "11.9",
    "11.10",
    "11.11",
    "DE01-6",
    "DE02-6",
    "DE03-6",
    "DE04-6"
   ]
  },
  {
   "number": 7,
   "type": "DT1",
   "contentId": 11,
   "level": "B",
   "points": 0.25,
   "pool": [
    "11.1",
    "11.2",
    "11.3",
    "11.9",
    "11.10",
    "11.11",
    "DE01-7",
    "DE02-7",
    "DE03-7",
    "DE04-7"
   ]
  },
  {
   "number": 8,
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "points": 0.25,
   "pool": [
    "14.1",
    "14.2",
    "14.3",
    "14.4",
    "14.5",
    "14.6",
    "14.7",
    "14.8",
    "14.9",
    "14.11",
    "14.12",
    "14.13",
    "14.14",
    "14.15",
    "14.16",
    "14.17",
    "14.18",
    "DE01-8",
    "DE02-8",
    "DE03-8",
    "DE04-8"
   ]
  },
  {
   "number": 9,
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "points": 0.25,
   "pool": [
    "14.1",
    "14.2",
    "14.3",
    "14.4",
    "14.5",
    "14.6",
    "14.7",
    "14.8",
    "14.9",
    "14.11",
    "14.12",
    "14.13",
    "14.14",
    "14.15",
    "14.16",
    "14.17",
    "14.18",
    "DE01-9",
    "DE02-9",
    "DE03-9",
    "DE04-9"
   ]
  },
  {
   "number": 10,
   "type": "DT1",
   "contentId": 14,
   "level": "B",
   "points": 0.25,
   "pool": [
    "14.1",
    "14.2",
    "14.3",
    "14.4",
    "14.5",
    "14.6",
    "14.7",
    "14.8",
    "14.9",
    "14.11",
    "14.12",
    "14.13",
    "14.14",
    "14.15",
    "14.16",
    "14.17",
    "14.18",
    "DE01-10",
    "DE02-10",
    "DE03-10",
    "DE04-10"
   ]
  },
  {
   "number": 11,
   "type": "DT1",
   "contentId": 8,
   "level": "H",
   "points": 0.25,
   "pool": [
    "8.4",
    "8.5",
    "8.6",
    "8.14",
    "8.15",
    "DE01-11",
    "DE02-11",
    "DE03-11",
    "DE04-11"
   ]
  },
  {
   "number": 12,
   "type": "DT1",
   "contentId": 10,
   "level": "H",
   "points": 0.25,
   "pool": [
    "10.6",
    "10.7",
    "10.18",
    "DE01-12",
    "DE02-12",
    "DE03-12",
    "DE04-12"
   ]
  },
  {
   "number": 13,
   "type": "DT2",
   "contentId": null,
   "level": null,
   "points": 1,
   "pool": [
    "DE01-13",
    "DE02-13",
    "DE03-13",
    "DE04-13"
   ]
  },
  {
   "number": 14,
   "type": "DT2",
   "contentId": null,
   "level": null,
   "points": 1,
   "pool": [
    "DE01-14",
    "DE02-14",
    "DE03-14",
    "DE04-14"
   ]
  },
  {
   "number": 15,
   "type": "DT3",
   "contentId": 8,
   "level": "H",
   "points": 0.5,
   "pool": [
    "8.7",
    "8.8",
    "8.9",
    "8.10",
    "8.16",
    "8.17",
    "8.18",
    "8.19",
    "DE01-15",
    "DE02-15",
    "DE03-15",
    "DE04-15"
   ]
  },
  {
   "number": 16,
   "type": "DT3",
   "contentId": 10,
   "level": "H",
   "points": 0.5,
   "pool": [
    "10.10",
    "10.11",
    "10.21",
    "10.22",
    "10.23",
    "10.24",
    "10.25",
    "10.26",
    "10.27",
    "DE01-16",
    "DE02-16",
    "DE03-16",
    "DE04-16"
   ]
  },
  {
   "number": 17,
   "type": "DT3",
   "contentId": 13,
   "level": "H",
   "points": 0.5,
   "pool": [
    "13.1",
    "13.3",
    "13.13",
    "13.14",
    "13.15",
    "13.16",
    "DE01-17",
    "DE02-17",
    "DE03-17",
    "DE04-17"
   ]
  },
  {
   "number": 18,
   "type": "DT3",
   "contentId": 13,
   "level": "V",
   "points": 0.5,
   "pool": [
    "13.6",
    "13.7",
    "13.8",
    "13.9",
    "13.10",
    "13.11",
    "13.12",
    "13.17",
    "13.18",
    "13.19",
    "13.20",
    "13.21",
    "13.22",
    "13.23",
    "13.24",
    "DE01-18",
    "DE02-18",
    "DE03-18",
    "DE04-18"
   ]
  },
  {
   "number": 19,
   "type": "TL",
   "contentId": 9,
   "level": "H",
   "points": 0.5,
   "pool": [
    "9.4",
    "9.5",
    "9.6",
    "9.14",
    "9.15",
    "9.16",
    "9.17",
    "DE01-19",
    "DE02-19",
    "DE03-19",
    "DE04-19"
   ]
  },
  {
   "number": 20,
   "type": "TL",
   "contentId": 5,
   "level": "V",
   "points": 0.5,
   "pool": [
    "5.1",
    "5.2",
    "5.3",
    "5.4",
    "5.5",
    "5.6",
    "5.7",
    "5.8",
    "5.9",
    "5.10",
    "5.11",
    "5.12",
    "5.13",
    "5.14",
    "5.15",
    "5.16",
    "5.17",
    "5.18",
    "DE01-20",
    "DE02-20",
    "DE03-20",
    "DE04-20"
   ]
  },
  {
   "number": 21,
   "type": "TL",
   "contentId": 8,
   "level": "V",
   "points": 0.5,
   "pool": [
    "8.11",
    "8.20",
    "8.21",
    "8.22",
    "8.23",
    "DE01-21",
    "DE02-21",
    "DE03-21",
    "DE04-21"
   ]
  },
  {
   "number": 22,
   "type": "TL",
   "contentId": 11,
   "level": "V",
   "points": 0.5,
   "pool": [
    "11.4",
    "11.5",
    "11.6",
    "11.12",
    "11.13",
    "11.14",
    "11.16",
    "DE01-22",
    "DE02-22",
    "DE03-22",
    "DE04-22"
   ]
  },
  {
   "number": 23,
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "points": 0.5,
   "pool": [
    "12.4",
    "12.11",
    "12.12",
    "12.13",
    "12.14",
    "12.15",
    "12.16",
    "12.17",
    "12.18",
    "DE01-23",
    "DE02-23",
    "DE03-23",
    "DE04-23"
   ]
  },
  {
   "number": 24,
   "type": "TL",
   "contentId": 12,
   "level": "V",
   "points": 0.5,
   "pool": [
    "12.9",
    "12.19",
    "12.20",
    "12.21",
    "12.22",
    "DE01-24",
    "DE02-24",
    "DE03-24",
    "DE04-24"
   ]
  }
 ]
};
