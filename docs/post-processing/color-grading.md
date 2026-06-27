---
title: "Color grading (chỉnh tông màu)"
description: "Từ màu đúng đến màu đẹp — HSL, cân bằng trắng sáng tạo, bánh xe color grading, tông da tự nhiên, và giữ phong cách màu nhất quán."
---

# Color grading (chỉnh tông màu)

> **Bạn sẽ học được gì:** khác nhau giữa chỉnh màu cho *đúng* và chỉnh màu cho *đẹp*, cách xài HSL để nắm từng màu, dùng bánh xe color grading tạo tông, và giữ phong cách nhất quán qua một loạt ảnh.

**Cần biết trước:** [Nguyên tắc chỉnh sửa](/post-processing/editing-fundamentals), [Cân bằng trắng & màu sắc](/foundations/white-balance-and-color).

## Màu đúng và màu đẹp là hai chuyện khác nhau

Chỉnh màu thật ra có hai giai đoạn, mục đích khác hẳn nhau:

1. **Color correction (chỉnh màu đúng):** kéo màu về trung thực — trắng ra trắng, da người nhìn tự nhiên, trời xanh đúng tông. Đây là việc thuộc về kỹ thuật.

2. **Color grading (chỉnh tông màu):** từ cái màu đúng đó, đẩy nó về *phong cách* bạn thích — ấm áp kiểu phim cổ, lạnh lùng hiện đại, hay trung tính nhưng có chiều sâu. Đây mới là phần sáng tạo.

Thứ tự thì luôn là: correction trước, grading sau. Grading trên nền màu còn sai thì kết quả ra cái gì cũng chẳng đoán nổi.

## HSL — nắm từng màu riêng một

**HSL** là viết tắt của:

- **H — Hue (sắc):** xoay màu (xanh lá ngả vàng hơn hay ngả cyan hơn?)
- **S — Saturation (độ bão hòa):** màu đậm hay nhạt?
- **L — Luminance (độ sáng của màu):** màu sáng hay tối?

Thay vì đụng cả ảnh, HSL cho bạn chỉnh riêng từng dải màu: Đỏ, Cam, Vàng, Xanh lá, Cyan, Xanh dương, Tím, Hồng.

**Vài tình huống đời thường:**

- Bầu trời nhìn xanh nhợt quá: kéo Saturation của Blue lên, Luminance của Blue xuống một chút.
- Cỏ vàng héo quá: kéo Hue của Yellow/Green về phía xanh hơn.
- Ảnh ngoài trời mùa thu: kéo Saturation của Orange với Yellow lên cho lá cây rực hơn.

> [!TIP]
> Công cụ **Target Adjustment** (Lightroom) hay **Picker** (Darktable) cho bạn click thẳng vào màu muốn chỉnh ngay trong ảnh, rồi kéo lên/xuống — phần mềm tự biết đó là dải màu nào trong HSL. Nhanh và đỡ phải đoán mò bằng mắt.

## Cân bằng trắng kiểu sáng tạo

Cân bằng trắng thường được dùng để sửa màu sai. Nhưng nó cũng là một món đồ chơi sáng tạo phết:

- **Kéo về hướng ấm (vàng):** gợi chiều tà, hoài cổ, ấm áp.
- **Kéo về hướng lạnh (xanh):** gợi sáng sớm, tuyết, cô đơn, hiện đại.
- **Kéo Tint về hướng xanh lá hoặc tím:** tạo cảm giác phim cổ hay fantasy.

Sáng tạo thì không có giới hạn, nhưng có một chỗ phải dè chừng: **màu da người cực nhạy với cân bằng trắng.** Ấm quá là da đỏ tươi; lạnh quá là da xanh xao. Chuyện tông da nói kỹ ở dưới.

## Bánh xe color grading (Color Grading wheels)

Món này có trong Lightroom (từ bản 2020 trở đi), Capture One, Darktable, và hầu hết phần mềm chuyên nghiệp.

Có ba bánh xe ứng với ba vùng tông:

- **Shadows (bóng tối):** màu bạn nhuốm vào vùng tối nhất.
- **Midtones (trung gian):** màu ăn vào vùng trung gian — chiếm phần lớn ảnh.
- **Highlights (vùng sáng):** màu nhuốm vào vùng sáng nhất.

Bằng cách nhuốm màu khác nhau cho bóng và sáng, bạn tạo ra **split toning** — chiêu quen thuộc trong nhiếp ảnh phim và điện ảnh.

**Vài công thức hay gặp:**

| Phong cách | Bóng tối | Vùng sáng |
|---|---|---|
| Phim analog ấm | Xanh lục nhạt | Cam/Vàng |
| Điện ảnh lạnh | Xanh tím | Cam đất |
| Tự nhiên, trung tính | Không nhuốm màu | Không nhuốm màu |
| Phim đen trắng tông nâu (sepia) | Nâu ấm | Nâu nhạt |

> [!NOTE]
> Bánh xe color grading thay cho công cụ Split Toning cũ của Lightroom. Nếu bạn xài Lightroom bản cũ, Split Toning nằm ở một panel riêng và làm việc cũng na ná vậy.

## Tông da sao cho tự nhiên

Da người là thử thách khó nhằn nhất trong chỉnh màu. Mắt người nhạy với màu da kinh khủng — lệch một tí xíu là nhìn ra ngay.

**Da nằm ở đâu trong HSL:**

Da người chủ yếu rơi vào dải **Đỏ, Cam, và Vàng** của HSL. Đụng mấy dải này là động thẳng tới da.

- Kéo **Hue của Orange** sang trái (về Đỏ): da hồng hào hơn.
- Kéo **Hue của Orange** sang phải (về Vàng): da ngả vàng/nâu hơn (tông da Đông Nam Á, Châu Á thường hợp hơn).
- Kéo **Saturation của Orange** xuống: da mịn và tự nhiên hơn, đỡ "đỏ au".
- Kéo **Luminance của Orange** lên: làm sáng vùng da.

**Dấu hiệu tông da đang trật:**

- Da ngả xanh/tím: cân bằng trắng lạnh quá.
- Da đỏ tươi như cháy nắng: Saturation của Red/Orange cao quá.
- Da vàng bủng beo: Hue của Orange kéo quá về phía Vàng.
- Da nhìn như nhựa dẻo: Clarity cao quá đụng với Saturation cao quá.

> [!IMPORTANT]
> Chỉnh màu ảnh có người thì cứ sau mỗi thay đổi lớn là liếc xuống màu da một cái. Màu trời với cỏ lệch vài phần trăm chẳng ai để ý, chứ màu da lệch 2% là người xem thấy liền.

## Giữ phong cách màu cho nhất quán

Màu nhất quán là dấu hiệu của người chụp có gu. Ảnh trong cùng một album, portfolio, hay một câu chuyện thì cần nhìn như "cùng một thế giới".

**Làm sao cho nhất quán:**

1. **Chỉnh một tấm mẫu** tới khi ưng hẳn.
2. **Copy cài đặt** (Lightroom: Ctrl/Cmd+C → chọn thiết lập muốn chép).
3. **Paste** lên mấy tấm còn lại trong cùng buổi chụp (cùng điều kiện ánh sáng).
4. **Tinh chỉnh nhẹ** cho từng tấm nếu cần — phơi sáng, cân bằng trắng riêng.

**Preset và LUT:**

- **Preset** (Lightroom) hay **Style** (Capture One) là một bộ cài đặt đã lưu sẵn. Bạn có thể tạo preset từ ảnh mình đã chỉnh để xài lại cho buổi khác.
- **LUT (Look-Up Table)** là một dạng file màu quen thuộc bên video, giờ lấn dần qua nhiếp ảnh. Darktable với Lightroom đều xài LUT được.

Preset và LUT là điểm khởi đầu — chứ không phải điểm dừng. Áp preset xong để nguyên không đụng gì thêm là cách xài dở nhất.

> [!TIP]
> Preset miễn phí thì đầy trên mạng, nhưng phần lớn được làm cho một kiểu ảnh cụ thể (ảnh cưới ngoài trời, phong cảnh hoàng hôn…). Preset xịn nhất rốt cuộc vẫn là cái bạn tự làm ra từ gu của chính mình.

## Thực hành 📷

1. **Vọc HSL trên ảnh cảnh quan:** lấy tấm có cả trời lẫn cây. Thử ba tổ hợp HSL khác nhau (ví dụ: tăng Saturation xanh dương + giảm Luminance xanh dương; hoặc xoay Hue xanh lá về phía cyan). Coi "cảm xúc" của ảnh đổi ra sao.
2. **Tạo một split toning đơn giản:** thêm Shadows hướng xanh tím nhẹ (+10 Blue), Highlights hướng vàng nhẹ (+10 Yellow). Đây là công thức "phim điện ảnh" cơ bản.
3. **Đồng bộ 5 tấm:** lấy 5 tấm từ cùng một buổi, chỉnh một tấm tới ưng, rồi copy-paste qua 4 tấm còn lại. Tinh chỉnh mỗi tấm 1–2 phút. So với khi chỉnh từng tấm độc lập xem khác nhau thế nào.

## Sai lầm thường gặp

- **Grading trước khi correction xong.** Kết quả không đoán được, lại tốn thời gian.
- **Đẩy Saturation cả ảnh lên cao.** Màu da với màu trời lãnh đủ — xài HSL để chọn riêng màu nào cần bão hòa hơn.
- **Áp preset rồi để nguyên.** Preset được làm cho một điều kiện ánh sáng cụ thể — chẳng có preset nào hợp 100% cho mọi tấm.
- **Xoay Hue da nhiều quá.** Có khi 5° thôi là da đã nhìn lạ — đổi từng tí, kiểm tra liên tục.
- **Quên giữ tông nhất quán giữa các ảnh.** Một album mà mỗi tấm một màu thì nhìn nghiệp dư lắm.

## Tóm lại

- **Correction trước, grading sau** — thứ tự này không đảo được.
- **HSL** cho bạn nắm riêng từng dải màu — mạnh hơn hẳn Saturation tổng.
- **Bánh xe color grading** nhuốm màu riêng cho bóng và sáng — tạo split toning có chiều sâu.
- **Tông da cực nhạy** — sau mỗi thay đổi lớn về màu là kiểm tra liền.
- **Preset chỉ là điểm bắt đầu**, không phải điểm kết thúc.

## Trang liên quan

- [Cân bằng trắng & màu sắc](/foundations/white-balance-and-color)
- [Nguyên tắc chỉnh sửa](/post-processing/editing-fundamentals)
- [Xử lý file RAW](/post-processing/raw-development)
- [Retouch cơ bản](/post-processing/retouching)
- [Xuất file & chia sẻ](/post-processing/exporting-and-sharing)
