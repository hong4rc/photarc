---
title: Nguyên tắc chỉnh sửa
description: Thứ tự chỉnh sửa hợp lý, triết lý chỉnh có chủ đích, và nguyên tắc non-destructive để không bao giờ mất ảnh gốc.
---

# Nguyên tắc chỉnh sửa

> **Bạn sẽ học được gì:** vì sao thứ tự chỉnh lại quan trọng, đi từ cân bằng trắng cho tới lúc xuất file, và cách chỉnh sao cho ảnh gốc không bao giờ bị đụng tới.

**Cần biết trước:** [Đọc biểu đồ histogram](/foundations/histograms), [Hậu kỳ — Tổng quan](/post-processing/).

## Chỉnh vì có lý do, đừng chỉnh vì quen tay

Nhiều người mở ảnh ra cái là kéo ngay slider Saturation (độ bão hòa) lên, vì "ảnh trông nhạt quá". Hoặc đẩy Clarity lên cao vì "nhìn cho nó crisp". Đó là chỉnh theo quán tính, chứ không phải chỉnh theo ý đồ.

Trước khi đụng vào bất kỳ slider nào, bạn cứ tự hỏi mấy câu này đã:

- Tấm này đang thiếu gì? Thừa gì?
- Mình *muốn* nó trông như thế nào?
- Mấy thay đổi mình sắp làm có phục vụ cái mong muốn đó không?

> [!IMPORTANT]
> Chỉnh giỏi là chỉnh **ít slider thôi, mà cái nào cũng có lý do**. Không phải càng nhiều công đoạn thì ảnh càng ngon đâu.

## Chỉnh mà không phá ảnh gốc (non-destructive editing)

Mấy phần mềm hậu kỳ thời nay — Lightroom, Darktable, Capture One, Snapseed — đều chạy theo kiểu **non-destructive** (không phá hủy). Nghĩa là thế này:

- File ảnh gốc (RAW hay JPEG) **không bao giờ bị ghi đè**.
- Mọi thay đổi được lưu riêng ra, kiểu như một "công thức chỉnh sửa".
- Tới lúc xuất file, phần mềm mới thật sự "nướng" cái công thức đó vào ảnh.

Cái hay là bạn hoàn tác được mọi thứ, kể cả mấy tháng sau. Nên cứ thử thoải mái đi — ảnh gốc luôn nằm yên đó, an toàn.

> [!TIP]
> Trong Lightroom: nút **Reset** dưới cùng panel chỉnh sửa kéo ảnh về lại trạng thái chưa đụng gì. Trong Darktable: cái **History** bên trái là danh sách mọi thay đổi, cuộn ngược lại lúc nào cũng được.

## Chỉnh theo thứ tự nào cho hợp lý

Thứ tự dưới đây không phải luật cứng, nhưng nó có cái lý của nó: bước trước ảnh hưởng tới bước sau. Chỉnh màu trong khi phơi sáng còn chưa đúng thì khác gì xây nhà trên cát.

### 1. Cân bằng trắng (White Balance)

Bắt đầu từ đây, vì cân bằng trắng nó động tới *mọi thứ* trong ảnh — màu da, màu trời, màu cỏ. Chụp RAW thì bước này gần như miễn phí: chỉnh thoải mái sau cũng được. Còn JPEG thì khoảng chỉnh hẹp hơn nhiều.

Câu hỏi đơn giản: ảnh có vẻ vàng quá, xanh quá, hay đỏ quá không? Kéo về chỗ mà màu trắng trông tự nhiên là được.

### 2. Phơi sáng tổng (Exposure)

Màu trắng đúng rồi thì lùi ra nhìn tổng thể: sáng hơn hay tối hơn so với ý mình? Slider Exposure chỉnh phơi sáng cho cả ảnh. Liếc qua [biểu đồ histogram](/foundations/histograms) để chắc là không có vùng nào cháy hay bẹp hoàn toàn.

### 3. Phục hồi vùng sáng và vùng tối (Highlights & Shadows)

Phơi sáng tổng ổn rồi thì tinh chỉnh hai đầu histogram:

- **Highlights** (vùng sáng): kéo xuống để lấy lại chi tiết ở chỗ sắp cháy.
- **Shadows** (vùng tối): kéo lên để moi lại chi tiết trong bóng tối.

Đây chính là lý do RAW dẻo hơn JPEG — dữ liệu ở hai đầu histogram được giữ lại nhiều hơn hẳn.

### 4. Whites & Blacks — tinh chỉnh điểm trắng và điểm đen

**Whites** đặt điểm trắng tuyệt đối (pixel sáng nhất). **Blacks** đặt điểm đen tuyệt đối (pixel tối nhất). Hai cái này quyết định "dải tương phản" của ảnh — kéo Whites lên một chút và Blacks xuống một chút thường làm ảnh có chiều sâu hơn.

### 5. Tương phản và tông màu (Contrast & Tone Curve)

**Contrast** tổng thì nhanh, nhưng thô. Muốn tinh hơn thì xài **đường cong tông màu (tone curve)** — nó cho bạn nắm riêng từng vùng (bóng, trung gian, sáng) một cách độc lập.

Đường cong S nhẹ (kéo điểm trên lên tí, điểm dưới xuống tí) là chiêu cổ điển để thêm chiều sâu mà không mất chi tiết.

### 6. Màu sắc (HSL — Hue/Saturation/Luminance)

Tới đây phơi sáng với tông đã ổn rồi. Giờ mới tới lượt tinh chỉnh màu:

- **Hue** (sắc): xoay màu (xanh lá ngả vàng hơn, xanh trời ngả tím hơn).
- **Saturation** (độ bão hòa): màu đậm hay nhạt.
- **Luminance** (độ sáng của màu): màu xanh trời nhìn sáng hay tối.

HSL cho bạn chỉnh từng màu riêng — cực mạnh khi đụng tới màu da hoặc màu trời.

### 7. Chỉnh cục bộ (Local adjustments)

Tới đây nhìn cả ảnh đã ổn. Nhưng có khi một góc bị sáng quá, hay mặt người cần sáng thêm chút. Lúc này lôi mấy thứ này ra:

- **Brush / Graduated filter / Radial filter** (Lightroom).
- **Mask** hoặc **parametric mask** (Darktable, Capture One).
- **Selective** tool (Snapseed).

Chỗ này là nơi bạn "điêu khắc" ánh sáng — y như mấy ông chụp phim ngồi trong phòng tối ngày xưa.

### 8. Khử nhiễu (Noise reduction) và làm nét (Sharpening)

Hai thằng này kéo ngược nhau nên để cuối:

- **Khử nhiễu** làm ảnh mịn ra → mất bớt chi tiết nhỏ.
- **Làm nét** nhấn mạnh đường viền → có thể làm nhiễu nổi rõ hơn.

Thứ tự: khử nhiễu trước, làm nét sau. Đừng đẩy mạnh quá — cốt là ảnh nhìn tự nhiên ở kích thước xem bình thường thôi.

### 9. Cắt cúp và chỉnh đường chân trời (Crop & Straighten)

Nhiều người cắt cúp đầu tiên, nhưng thật ra để cuối lại hay hơn — khi bạn đã thấy rõ ảnh trông ra sao sau khi chỉnh. Có khi việc phục hồi vùng sáng/tối làm bạn nhìn bố cục theo cách khác hẳn.

> [!NOTE]
> **Trong Lightroom và Darktable, mọi bước ở trên đều non-destructive.** Bạn đổi thứ tự lúc nào cũng được mà chẳng mất dữ liệu. Cái thứ tự gợi ý trên là để *tư duy* cho gọn — không phải ràng buộc kỹ thuật gì.

## Bảng tóm tắt thứ tự

| Bước | Điều chỉnh | Câu cần trả lời |
|------|-----------|---------------------|
| 1 | Cân bằng trắng | Màu trung tính nhìn đúng chưa? |
| 2 | Phơi sáng tổng | Ảnh sáng/tối đúng mức chưa? |
| 3 | Highlights/Shadows | Chi tiết hai đầu ổn chưa? |
| 4 | Whites/Blacks | Điểm trắng và đen đặt đúng chưa? |
| 5 | Tương phản / Tone curve | Tông màu có chiều sâu chưa? |
| 6 | HSL | Màu vừa đúng vừa đẹp chưa? |
| 7 | Chỉnh cục bộ | Vùng nào cần tinh chỉnh riêng? |
| 8 | Noise / Sharpening | Ảnh mịn và nét hợp lý chưa? |
| 9 | Cắt cúp | Bố cục cuối cùng ổn chưa? |

## Thực hành 📷

1. Lấy một tấm chụp trong nhà (ánh đèn nhân tạo hay sai cân bằng trắng nhất). Chỉnh cân bằng trắng trước tiên — chỉ mỗi bước đó thôi. Coi ảnh đổi thế nào.
2. Chụp một cảnh ngược sáng. Kéo Highlights xuống, Shadows lên — coi moi lại được bao nhiêu chi tiết. So histogram trước với sau.
3. Chỉnh một tấm mà chỉ cho phép mình dùng tối đa 4 slider. Cái giới hạn này ép bạn nghĩ xem *cái gì mới thật sự quan trọng* để mà chỉnh.

## Sai lầm thường gặp

- **Vừa mở ảnh là kéo Saturation lên liền.** Chỉnh phơi sáng cho đúng trước đã — màu thường tự nhiên hơn khi phơi sáng đúng.
- **Chỉnh theo con số trên slider thay vì nhìn ảnh.** Slider ở 50 chẳng có nghĩa là ngon — nhìn vào ảnh, đừng nhìn vào số.
- **Bỏ qua cân bằng trắng.** Màu sai là nền sai — mọi thứ chỉnh sau đó đều xây trên nền lung lay.
- **Làm nét quá tay.** Cái viền trắng (halo) quanh các cạnh là dấu hiệu bạn đã làm nét quá mức.
- **Không xài non-destructive.** Nếu bạn đang "Save" đè lên file gốc — dừng lại liền và tìm hiểu cách làm cho đúng trong phần mềm của mình.

## Tóm lại

- Chỉnh có **chủ đích**: biết mình muốn gì rồi mới đụng slider.
- Thứ tự hợp lý: cân bằng trắng → phơi sáng → phục hồi sáng/tối → tương phản → màu → cục bộ → nhiễu/nét → cắt cúp.
- **Non-destructive**: file gốc không bao giờ bị ghi đè; thứ gì cũng hoàn tác được.
- Ít slider hơn, mỗi cái có lý do — đó là dấu hiệu của người chỉnh ngon.

## Trang liên quan

- [Đọc biểu đồ histogram](/foundations/histograms)
- [Xử lý file RAW](/post-processing/raw-development)
- [Color grading (chỉnh tông màu)](/post-processing/color-grading)
- [Retouch cơ bản](/post-processing/retouching)
- [Xuất file & chia sẻ](/post-processing/exporting-and-sharing)
