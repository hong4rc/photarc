---
title: Xử lý file RAW
description: Vì sao RAW linh hoạt hơn JPEG, các thanh trượt cơ bản, đường cong tông màu, phục hồi vùng cháy/bẹp, và sửa quang sai ống kính.
---

# Xử lý file RAW

> **Bạn sẽ học được gì:** vì sao file RAW cho bạn nhiều quyền hơn JPEG, cách dùng mấy slider cơ bản sao cho ra hồn, và làm thế nào moi lại chi tiết từ những vùng tưởng đã đi đứt.

**Cần biết trước:** [RAW và JPEG](/gear/raw-vs-jpeg), [Nguyên tắc chỉnh sửa](/post-processing/editing-fundamentals), [Đọc biểu đồ histogram](/foundations/histograms).

## Vì sao RAW dẻo hơn

Khi bạn chụp JPEG, máy ảnh đã âm thầm làm hộ bạn cả đống việc:

1. Áp cân bằng trắng.
2. Đẩy tương phản và bão hòa lên theo "picture style" của hãng.
3. Khử nhiễu.
4. **Nén và cắt bỏ dữ liệu** — lưu thành file 8-bit, phần còn lại vứt hết.

File RAW thì chẳng làm cái nào trong số đó. Nó lưu **dữ liệu thô thẳng từ cảm biến** — thường 12 hay 14 bit per channel, nhiều hơn 16–64 lần số cấp độ tông màu so với JPEG 8-bit.

Vậy ngoài đời chuyện đó nghĩa là gì?

- Lỡ chụp sai cân bằng trắng → chỉnh lại trong RAW chẳng mất tí chất lượng nào.
- Vùng sáng hơi "cháy" → kéo lại được 1–2 stop chi tiết.
- Vùng tối → kéo sáng lên kha khá mà ít nhiễu hơn JPEG.
- Tông màu chưa ưng → chỉnh lại từ đầu thoải mái.

> [!NOTE]
> RAW không phải phép màu đâu nha. Vùng sáng mà cháy hẳn rồi (toàn bộ pixel = 255/255/255) thì chịu — không phần mềm nào cứu nổi, vì dữ liệu thật sự không còn ở đó nữa. RAW chỉ giúp bạn kéo lại mấy vùng *gần cháy* tốt hơn JPEG thôi.

## Mấy slider cơ bản

Đây là ý nghĩa thật của từng slider — chẳng cần biết bạn xài phần mềm nào:

### Exposure (Phơi sáng)

Dời cả histogram qua trái (tối) hoặc qua phải (sáng). Đây là bù phơi sáng trong hậu kỳ. Nó ăn nhất ở vùng trung gian — chứ vùng đã cháy hay bẹp hoàn toàn thì nó "cứu" không nổi.

Đơn vị thường là stop: +1.0 = sáng gấp đôi, −1.0 = tối đi một nửa.

### Contrast (Tương phản)

Làm vùng sáng sáng thêm và vùng tối tối thêm cùng lúc — kéo giãn histogram từ hai phía. Ảnh nhìn "sâu" và "rõ" hơn, nhưng đẩy quá tay thì dễ mất chi tiết ở hai đầu.

### Highlights (Vùng sáng)

Chỉ động tới phần sáng nhất của ảnh. Kéo về âm để lấy lại chi tiết chỗ sắp cháy. Đây là một trong mấy slider hữu dụng nhất khi bạn chụp ngược sáng hay cảnh nắng gắt.

### Shadows (Vùng tối)

Chỉ động tới phần tối của ảnh. Kéo lên dương để làm sáng bóng tối, moi lại chi tiết. Cái giá phải trả là vùng được kéo sáng thường nổi thêm nhiễu — nên chụp đúng phơi sáng ngay từ đầu vẫn ăn đứt việc "cứu" trong hậu kỳ.

### Whites (Điểm trắng) và Blacks (Điểm đen)

**Whites** đặt cái ngưỡng mà tới đó pixel được coi là trắng tuyệt đối. Kéo lên để mở rộng vùng sáng; kéo xuống để chặn cháy.

**Blacks** làm y vậy nhưng ở đầu tối. Kéo về âm để thêm chiều sâu — có pixel đen tuyệt đối thì ảnh cảm giác đầy đặn hơn.

> [!TIP]
> **Mẹo nhanh:** Giữ **Alt/Option** trong Lightroom lúc kéo Whites hoặc Blacks — màn hình chuyển sang nền đen/trắng, chỉ hiện ra mấy điểm bắt đầu cháy/bẹp. Tiện cực kỳ để dò đúng ngưỡng.

### Texture, Clarity, Dehaze

Ba slider này đều làm ảnh "nét" và "rõ" hơn, nhưng ở mức độ khác nhau:

- **Texture**: tăng chi tiết nhỏ mịn — hợp với da, vải, bề mặt.
- **Clarity**: tăng tương phản cục bộ ở vùng trung gian — hợp với đá, kiến trúc, mây.
- **Dehaze**: dẹp sương mù/khói — mạnh nhất trong ba thằng.

Cả ba đều dễ bị lạm dụng. Nhất là tránh kéo Clarity cao trên ảnh chân dung — nó lôi nếp nhăn với lỗ chân lông nổi hết lên, chẳng để làm gì.

## Đường cong tông màu (Tone Curve)

Tone curve là cách vẽ ra trực quan của chuyện "ánh xạ tông màu" — pixel đang ở mức sáng X sẽ được xuất ra ở mức Y.

Đường thẳng 45° = không đổi gì. Bẻ cong đường đi = đổi tông màu.

**Đường cong S (S-curve):** một chiêu cổ điển:

- Kéo điểm giữa phần trên của đường lên → sáng vùng trên.
- Kéo điểm giữa phần dưới xuống → tối vùng dưới.
- Kết quả: tương phản tăng mà lại mượt hơn so với slider Contrast.

**Đường cong RGB:** trong Lightroom và Darktable, bạn có thể chỉnh riêng từng kênh Đỏ/Xanh lá/Xanh dương. Đây là đồ chơi mạnh cho color grading — nhưng thuộc về trang [Color grading](/post-processing/color-grading), nói sau.

> [!NOTE]
> Tone curve trong Lightroom có hai chế độ: **Parametric** (kéo slider theo khu vực) và **Point curve** (bắt từng điểm chỉnh trực tiếp). Point curve cho bạn nắm chi tiết hơn, nhưng cần tập tay chút để khỏi tạo ra mấy đường cong xấu hoắc.

## Kéo lại vùng cháy và vùng bẹp

### Vùng cháy (blown highlights)

Vùng sáng bị "cháy" là chỗ cả ba kênh R, G, B đều đụng mức tối đa (255 trong 8-bit). Chỗ đó coi như hết, chẳng còn dữ liệu nào để moi.

Nhưng RAW thường giữ lại được chi tiết ở vùng *gần cháy*. Cứ làm thế này:

1. Kéo **Highlights** xuống −50 tới −100.
2. Kéo **Whites** xuống cho tới khi histogram không còn dồn cục vào cạnh phải nữa.
3. Còn cháy nữa thì Tone curve cũng đỡ thêm được — kéo cái đầu trên của đường cong xuống.

### Vùng bẹp (crushed shadows)

Y chang vậy nhưng ngược lại — vùng tối hoàn toàn không còn chi tiết (pixel = 0). Kéo **Shadows** và **Blacks** lên. Nhớ nha: vùng được kéo sáng sẽ lộ nhiễu — tính chuyện khử nhiễu sau đó.

> [!WARNING]
> Kéo lại vùng cháy/bẹp trong hậu kỳ lúc nào cũng thua chụp đúng từ đầu. RAW cho bạn nhiều khoảng xoay xở hơn, nhưng không phải vô hạn. Cứ coi hậu kỳ là bước tinh chỉnh, đừng coi nó là cái phao cứu ảnh hỏng.

## Profile ống kính và sửa quang sai

Ống kính nào cũng có tật quang học cả:

- **Distortion (méo hình):** đường thẳng nhìn cong cong — rõ nhất ở ống góc rộng.
- **Vignette (tối góc):** mấy góc ảnh tối hơn phần giữa.
- **Chromatic aberration (quang sai màu):** viền tím hoặc xanh lá quanh mấy cạnh tương phản cao.

Hầu hết phần mềm có sẵn database **Lens Profile (profile ống kính)** — kiểu một danh sách các tật đã biết của từng ống, bật lên là tự sửa.

**Trong Lightroom:** `Lens Corrections → Enable Profile Corrections`. Chọn hãng với model ống kính — hoặc để Lightroom tự đọc từ metadata.

**Chromatic aberration:** tick vào `Remove Chromatic Aberration` ngay trong panel đó. Với mấy ảnh nhiều cạnh tương phản cao (kiến trúc, cành cây trên nền trời), bước này thường làm ảnh sạch hẳn ra.

> [!TIP]
> Sửa quang sai thì cứ bật mặc định luôn cho khỏe — tốn xíu xử lý, mà lợi rõ ràng, còn mặt trái thì gần như không có.

## Thực hành 📷

1. **So RAW với JPEG cùng cảnh:** máy hỗ trợ thì chụp cùng một cảnh ngược sáng ở cả hai định dạng. Kéo Highlights xuống −100 ở cả hai — coi RAW moi lại được nhiều hơn JPEG bao nhiêu.
2. **Tập Tone curve:** tạo một S-curve nhẹ (kéo điểm 3/4 trên lên +10, điểm 1/4 dưới xuống −10). So với slider Contrast ở cùng mức. Để ý chỗ khác nhau.
3. **Bật profile ống kính:** lấy một tấm chụp bằng ống góc rộng hoặc ống kit 18-55mm, bật Lens Profile Correction. Nhìn góc ảnh với đường thẳng trước/sau.

## Sai lầm thường gặp

- **Đẩy Shadows lên cao quá** để cứu vùng tối — ảnh thành "phẳng" và nhiễu nổi đầy.
- **Tưởng cháy sáng là lỗi máy.** Không — đó là lỗi phơi sáng lúc chụp. RAW đỡ được một phần, không phải tất cả.
- **Bỏ qua profile ống kính.** Méo hình với tối góc là thứ sửa được miễn phí — bỏ qua chi cho phí.
- **Kéo Clarity cao quá trên ảnh người.** Da nhìn như sỏi đá.
- **Lẫn Highlights slider với Exposure.** Highlights chỉ động phần trên của histogram; Exposure dời cả cái histogram.

## Tóm lại

- RAW lưu nhiều dữ liệu hơn JPEG — chỉnh được rộng tay hơn, nhất là ở hai đầu histogram.
- Thứ tự: Exposure tổng → Highlights/Shadows → Whites/Blacks → Tone curve.
- Tone curve S nhẹ cho tương phản tự nhiên hơn slider Contrast.
- Profile ống kính sửa méo hình và quang sai — cứ bật mặc định.
- Kéo lại cháy/bẹp có giới hạn: RAW cho khoảng xoay xở, không phải vô hạn.

## Trang liên quan

- [RAW và JPEG](/gear/raw-vs-jpeg)
- [Nguyên tắc chỉnh sửa](/post-processing/editing-fundamentals)
- [Color grading (chỉnh tông màu)](/post-processing/color-grading)
- [Đọc biểu đồ histogram](/foundations/histograms)
- [Xuất file & chia sẻ](/post-processing/exporting-and-sharing)
