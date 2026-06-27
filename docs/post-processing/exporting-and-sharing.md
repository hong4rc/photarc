---
title: Xuất file & chia sẻ
description: Không gian màu cho web và in, resize và độ phân giải, nén JPEG, làm nét khi xuất, watermark & metadata, và lưu ý khi đăng mạng xã hội.
---

# Xuất file & chia sẻ

> **Bạn sẽ học được gì:** vì sao xuất file đúng cách lại quan trọng, nên đặt thông số gì cho web và cho in, và lý do tấm ảnh bạn đăng lên Facebook/Instagram có lúc nhìn khác hẳn so với trên màn hình máy tính.

**Cần biết trước:** [Nguyên tắc chỉnh sửa](/post-processing/editing-fundamentals), [Xử lý file RAW](/post-processing/raw-development).

## Vì sao xuất file lại là một bước riêng

Trong phần mềm hậu kỳ, bạn đang làm việc với file gốc (RAW hay JPEG đã nhập). Tới lúc xuất (export), phần mềm đẻ ra một **file mới hoàn toàn riêng** — gom hết cài đặt chỉnh sửa áp vào, rồi nén thành đúng định dạng/kích thước bạn yêu cầu.

File này chính là sản phẩm cuối. Đặt thông số xuất sai là ra ngay tấm ảnh khác hẳn ý mình — nhạt màu, vỡ ảnh, sai kích thước, hay rớt mất mấy thông tin quan trọng.

## Không gian màu (Color space)

Không gian màu quyết định *tập hợp màu* mà file có thể chứa. Ba cái hay gặp nhất:

| Không gian màu | Dùng cho | Vài lời |
|---|---|---|
| **sRGB** | Web, màn hình, mạng xã hội | Chuẩn của internet; trình duyệt và màn hình nào cũng hiểu |
| **Adobe RGB** | In ấn chuyên nghiệp | Dải màu rộng hơn, nhất là xanh lá và cyan |
| **ProPhoto RGB** | Lưu trữ nội bộ, workflow chuyên nghiệp | Rất rộng, đừng dùng cho web |

> [!IMPORTANT]
> **Web với mạng xã hội thì cứ sRGB.** Lỡ xuất Adobe RGB mà người xem dùng trình duyệt không quản lý màu (giờ ít hơn rồi nhưng vẫn còn), màu sẽ nhìn nhạt và thiếu bão hòa. Đây là lý do phổ biến nhất khiến ảnh trông khác đi khi đăng lên web.

## Resize và độ phân giải

### Cho web và màn hình

- **Kích thước pixel mới là cái quan trọng.** Màn hình chẳng quan tâm DPI/PPI gì hết — nó chỉ quan tâm pixel.
- Ảnh đăng web thường để **cạnh dài 2048–3000 pixel** — đủ rõ trên màn Retina/4K mà không nặng quá.
- Instagram Feed: ngon nhất ở **1080×1080** (vuông), **1080×1350** (dọc 4:5), **1080×566** (ngang ~1.91:1 — tỉ lệ rộng nhất Instagram cho).
- Facebook: ảnh cạnh dài **2048 pixel** thường là đủ trước khi nó nén.

### Cho in ấn

- **DPI (dots per inch)** mới quan trọng khi in.
- **300 DPI** là chuẩn cho ảnh in chất lượng cao.
- Tính kích thước in: ảnh 3000×2000 pixel ÷ 300 DPI = **10×6.7 inch** (khoảng 25×17 cm).
- In to hơn hoặc xem từ xa hơn → 200–240 DPI cũng được.

> [!NOTE]
> PPI (pixels per inch) với DPI (dots per inch) trong nhiếp ảnh hay bị dùng lẫn lộn. Nói cho chuẩn: PPI là mật độ pixel trên màn hình/file, còn DPI là mật độ mực in. Nhưng trong thực hành thì con số 300 dùng được cho cả hai.

## Nén và chất lượng JPEG

JPEG dùng thuật toán nén có mất mát (lossy) — nén càng mạnh thì file càng nhỏ, mà chất lượng cũng càng tụt.

Thang chất lượng thường từ 0–100 (hoặc 0–12 trong Photoshop):

| Mức chất lượng | Khi nào dùng |
|---|---|
| 90–100 | Lưu trữ, in ấn chất lượng cao |
| 75–85 | Web thường ngày — cân bằng tốt giữa dung lượng và chất lượng |
| 60–70 | Thumbnail, preview, lúc bí dung lượng |
| Dưới 60 | Thường đừng dùng — artifact JPEG nổi rõ |

> [!TIP]
> **Mức 80–85 thường là điểm ngọt.** File nhẹ hẳn so với 100 (cỡ nhỏ hơn 4–5 lần) mà chất lượng vẫn ngon. Ở kích thước xem bình thường thì artifact JPEG gần như không thấy.

Một chuyện cần nhớ: **đừng lưu JPEG đi lưu lại nhiều lần.** Mỗi lần save JPEG là một lần nén thêm — chất lượng cứ tụt dần. Cứ xuất từ file RAW/gốc, đừng xuất từ JPEG đã nén.

## Làm nét khi xuất (Output Sharpening)

Bạn đã làm nét trong lúc chỉnh rồi — đó là **capture sharpening** (bù cho cái mờ tự nhiên của cảm biến và ống kính). Nhưng khi resize ảnh nhỏ lại cho web, chuyện nén lại pixel tự nó làm ảnh mờ đi một chút.

**Output sharpening** (làm nét đầu ra) là để bù lại cái mờ đó:

- **Lightroom Export:** tick **Sharpen For: Screen** (cho web) hoặc **Print** (cho in), chọn mức **Standard** hoặc **High**.
- Ảnh in giấy bóng với giấy mờ cần mức làm nét khác nhau — Lightroom có tùy chọn cho cả hai.

> [!NOTE]
> Output sharpening chỉ áp vào **file xuất** — không đụng gì tới file gốc hay cài đặt trong catalog. Luôn là bước cuối cùng trước khi lưu.

## Watermark và metadata

### Watermark (dấu bản quyền)

Watermark giữ cho ảnh khỏi bị xài chùa, nhưng có cái giá của nó:

- **Watermark góc nhỏ, trong suốt:** ít phô, vẫn nhận ra được, nhưng dễ bị cắt phéng đi.
- **Watermark to giữa ảnh:** bảo vệ ngon hơn nhưng phá trải nghiệm xem.

Dùng watermark hay không là chuyện tùy gu mỗi người. Nhiều người chụp chuyên nghiệp không xài, vì cho rằng nó làm xấu ảnh, mà ảnh đăng web chất lượng thấp thì cũng chẳng bõ để ai đi ăn cắp.

Lightroom, Capture One đều có tính năng tạo watermark dạng chữ hoặc hình, tự nhúng vào lúc xuất.

### Metadata (siêu dữ liệu)

File ảnh chứa nhiều thông tin hơn bạn tưởng — nằm trong **EXIF metadata**:

- Ngày/giờ chụp.
- Máy nào, ống kính nào.
- Thông số phơi sáng (ISO, tốc độ, khẩu độ).
- **Tọa độ GPS** (nếu máy có GPS hoặc bạn chụp bằng điện thoại).
- Tên tác giả, copyright (nếu bạn đã điền sẵn trong phần mềm).

**Khi đăng lên mạng xã hội:** hầu hết nền tảng (Facebook, Instagram, Twitter/X) tự động **xóa gần hết EXIF** lúc bạn tải ảnh lên. Tọa độ GPS bị xóa thật ra lại tốt cho quyền riêng tư.

**Khi gửi file cho khách:** EXIF còn nguyên — thông tin về máy với ngày chụp lại hữu ích. Riêng tọa độ GPS thì cân nhắc coi có muốn chia sẻ không.

Lightroom cho phép **bỏ thông tin GPS** lúc xuất: tick tùy chọn "Remove GPS info" trong hộp thoại Export.

## Vài lưu ý khi đăng mạng xã hội

Đây là nguồn gốc của vô số nỗi thất vọng: ảnh nhìn tuyệt trên máy tính, đăng lên Facebook/Instagram cái thành nhạt, tối, hay nát.

**Vì sao vậy:**

1. **Nén ảnh:** nền tảng nào cũng nén ảnh khi lưu — Facebook nén ảnh lớn với video đặc biệt hăng.
2. **Đổi không gian màu:** nền tảng quy về sRGB — file của bạn đã sRGB thì ổn; còn nếu là Adobe RGB mà profile màu bị bỏ qua, màu nhìn lạ.
3. **Màn hình mỗi người mỗi khác:** ảnh bạn xem trên màn hình đã calibrate có thể khác hẳn trên cái điện thoại Android chưa calibrate của người ta.

**Để Facebook nén đỡ hại hơn:**

- Xuất JPEG chất lượng 80–85, sRGB, cạnh dài ≤2048 pixel trước khi đăng.
- Facebook nén nhẹ tay hơn khi nhận file vốn đã nhỏ, so với khi nó vớ được file to rồi tự nén.

**Instagram:**

- Đăng ảnh từ điện thoại thường cho chất lượng tốt hơn từ máy tính.
- Dùng ứng dụng chính thức, đừng đăng qua web browser trên điện thoại.
- Tỷ lệ 4:5 (dọc) chiếm nhiều màn hình nhất trong Feed.

> [!WARNING]
> Mấy nền tảng này đổi thuật toán nén xoành xoạch. Thiết lập tốt nhất của năm 2024 chưa chắc còn tốt nhất năm 2025. Cứ làm quen với việc thử lại khi thấy chất lượng tự dưng tệ đi.

## Định dạng file xuất

| Định dạng | Khi nào dùng |
|---|---|
| **JPEG** | Web, chia sẻ, in thường — phổ quát nhất |
| **PNG** | Ảnh có nền trong suốt; ảnh có chữ/đồ họa (nén không mất mát) |
| **TIFF** | In ấn chuyên nghiệp, lưu trữ chất lượng tối đa |
| **WebP** | Web hiện đại — nhẹ hơn JPEG, hỗ trợ trong suốt, nhưng không phải đâu cũng mở được |
| **HEIC/HEIF** | Mặc định của iPhone — nhẹ hơn JPEG, nhưng nhiều thiết bị/phần mềm tương thích kém |

## Thực hành 📷

1. **So chất lượng JPEG:** xuất cùng một tấm ở 3 mức: 60, 80, 100. Mở song song rồi zoom 100%. Tới mức nào thì bạn bắt đầu thấy artifact?
2. **Kiểm tra không gian màu:** mở tấm vừa xuất trong trình duyệt. So với tấm trong Lightroom — màu khác nhau thì có khi không gian màu sai rồi.
3. **Đăng thử lên Instagram:** xuất đúng kích thước 1080×1350, sRGB, JPEG 85. So tấm trên Instagram với tấm gốc trong Lightroom. Ghi lại chỗ khác nhau.

## Sai lầm thường gặp

- **Xuất Adobe RGB cho web.** Màu có thể nhìn nhạt trên máy không quản lý màu.
- **Xuất kích thước to đùng lên Facebook.** Facebook sẽ nén nặng tay hơn — xuất file nhỏ sẵn thường ra kết quả ngon hơn.
- **Lưu JPEG nhiều lần.** Mỗi lần save là một lần mất chất lượng — luôn xuất từ file gốc.
- **Bỏ quên Output Sharpening.** Ảnh web sau khi resize hay hơi mờ nếu không làm nét đầu ra.
- **Đăng xong không thèm coi lại.** Nhìn ảnh thẳng trên nền tảng — đừng chỉ ngắm trong thư mục xuất.

## Tóm lại

- Web với mạng xã hội thì cứ **sRGB** — không ngoại lệ.
- Kích thước web: cạnh dài **2048–3000 pixel**; JPEG chất lượng **80–85**.
- In ấn: **300 DPI** cho in chất lượng cao; tính ngược ra số pixel cần từ kích thước in.
- **Output Sharpening** bù lại cái mờ do resize — nhớ bật khi xuất.
- Mạng xã hội nén ảnh — xuất file vừa nhỏ trước, đừng để nền tảng vớ file to rồi tự nén.

## Trang liên quan

- [Nguyên tắc chỉnh sửa](/post-processing/editing-fundamentals)
- [Xử lý file RAW](/post-processing/raw-development)
- [Quy trình & quản lý tệp](/post-processing/workflow-and-file-management)
- [RAW và JPEG](/gear/raw-vs-jpeg)
- [Hậu kỳ — Tổng quan](/post-processing/)
