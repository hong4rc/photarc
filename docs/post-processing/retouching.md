---
title: Retouch cơ bản
description: Xóa bụi cảm biến và vật thể thừa, làm mịn da tiết chế giữ kết cấu, dodge & burn, công cụ chọn vùng và mặt nạ — nguyên tắc ít mà tự nhiên.
---

# Retouch cơ bản

> **Bạn sẽ học được gì:** cách dọn ảnh cho sạch bụi và vật thể thừa, làm mịn da nhẹ tay mà vẫn giữ kết cấu thật, và dùng dodge & burn để điêu khắc ánh sáng từng vùng.

**Cần biết trước:** [Nguyên tắc chỉnh sửa](/post-processing/editing-fundamentals), [Color grading (chỉnh tông màu)](/post-processing/color-grading).

## Cứ ít mà tự nhiên là được

Retouch (chỉnh sửa chi tiết) là phần dễ bị làm quá nhất trong cả quá trình hậu kỳ. Mấy dấu hiệu của retouch quá tay:

- Da nhìn như nhựa — mịn đều một màu, không lỗ chân lông, không có bóng sáng tự nhiên.
- Mắt sáng tới mức như phát quang.
- Vóc dáng bị kéo dãn theo kiểu không thật.
- Cái nền nhìn "sạch một cách bất thường".

Retouch ngon là loại **không ai nhận ra**. Người xem thấy "tấm này đẹp ghê" chứ không nghĩ "tấm này chỉnh dữ quá".

> [!IMPORTANT]
> Có một câu mình hay nhắc: **giữ lại cái làm người đó trông là chính họ.** Xóa cái mụn tạm thời thì ổn. Còn xóa nếp nhăn đặc trưng hay nốt ruồi đã gắn với gương mặt người ta — cái này phải nghĩ kỹ.

## Dọn bụi cảm biến

Bụi cảm biến (sensor dust) là mấy đốm tối nhỏ xuất hiện ở cùng một vị trí trên nhiều tấm liền. Rõ nhất là khi chụp khẩu nhỏ (f/11–f/16) trên nền sáng đều như bầu trời.

**Công cụ:**

- **Spot Removal / Heal** (Lightroom): click vào đốm bụi, phần mềm tự nhặt vùng kế bên để lấp.
- **Clone stamp**: chép từ vùng khác đè vào chỗ cần xóa — cho bạn nắm chính xác hơn.

**Mẹo soi bụi:** trong Lightroom, bật **Visualize Spots** (trong thanh công cụ Spot Removal) để chuyển sang chế độ xem tương phản cao, bụi hiện ra dễ thấy hơn nhiều.

> [!TIP]
> Cách đỡ phải ngồi xóa bụi nhất là **vệ sinh cảm biến định kỳ**. Xem [Bảo quản thiết bị](/gear/caring-for-gear).

## Xóa vật thể thừa

Có lúc trong ảnh lọt vào thứ chẳng mời mà tới: một người lạ ở góc khung, sợi dây điện cắt ngang trời, cái biển quảng cáo phá hết không khí.

**Mấy công cụ chính:**

- **Healing Brush (cọ phục hồi):** nhặt mẫu từ vùng kế bên rồi trộn mượt vào. Hợp với vật thể nhỏ trên nền đều (trời, tường trơn, cỏ).
- **Clone Stamp (nhân bản):** chép y chang từ điểm lấy mẫu. Hợp khi nền có cấu trúc lặp lại (gạch, vân gỗ).
- **Content-Aware Fill** (Photoshop) hay **Retouch** (Capture One) hay **Inpaint/Heal** (Darktable): dùng AI/thuật toán để "điền" vào chỗ vừa xóa bằng nội dung cho hợp cảnh.

**Đừng kỳ vọng quá nha:**

- Vật thể nhỏ trên nền đều: thường xong trong 30 giây.
- Người đứng giữa một cảnh rối rắm: tốn thời gian, mà chưa chắc đẹp hoàn hảo.
- Dây điện cắt ngang trời: tương đối dễ.
- Vật thể to có bóng đổ phức tạp: Lightroom thường đuối — phải lôi Photoshop ra.

## Làm mịn da — nhẹ tay, giữ kết cấu

Làm mịn da là cái bị lạm dụng nhiều nhất luôn. Mục tiêu đúng là: **dọn mấy chỗ không đều tạm thời** (mụn, vết đỏ, bóng dầu) mà vẫn **giữ kết cấu da** (lỗ chân lông, nếp nhăn nhẹ, nốt ruồi đặc trưng).

### Trong Lightroom/Darktable thì làm sao:

**Cách 1 — Frequency Separation (tách tần số)** *(cần Photoshop)*: tách ảnh ra làm hai lớp — màu/tông (low frequency) và kết cấu (high frequency). Làm mịn chỉ trên lớp màu thôi → kết cấu da đứng yên hoàn toàn. Đây là chiêu chuyên nghiệp nhất.

**Cách 2 — Brush + Masking đơn giản** *(Lightroom)*:
1. Tạo brush hoặc Subject Mask (mặt nạ chủ thể) để chọn vùng da.
2. Kéo **Texture** xuống nhẹ (−15 tới −25) — giảm kết cấu nhỏ mà không làm mịn hẳn.
3. Kéo **Clarity** xuống nhẹ (−10 tới −20) nếu thấy cần thêm.
4. ĐỪNG kéo Smoothness trong Detail panel lên cao — da sẽ mất sạch kết cấu.

> [!WARNING]
> Zoom 100% lên mà không còn thấy lỗ chân lông đâu nữa — là bạn làm mịn quá tay rồi đó. In khổ lớn ra nó nhìn như nhựa dẻo. Cứ kiểm tra ở zoom 100% và so trước/sau cho chắc.

**Snapseed (điện thoại):** công cụ **Portrait** có tùy chọn Skin Smooth. Để mức 30–50% thôi, đừng 100%.

## Dodge & Burn cơ bản

**Dodge** (làm sáng cục bộ) và **Burn** (làm tối cục bộ) là chiêu từ thời phòng tối phim. Qua hậu kỳ số, chúng giúp bạn:

- Làm sáng mắt, răng, mấy vùng highlight trên da.
- Làm tối mép ảnh (vignette tự nhiên) để dắt mắt vào chủ thể.
- Tạo chiều sâu bằng cách dìm bóng tối xuống và nâng vùng sáng lên.
- "Điêu khắc" khuôn mặt — sáng gò má, tối hố mắt — cho cảm giác ba chiều.

**Trong Lightroom:**
- Dùng **Adjustment Brush** hoặc tính năng **Masking**.
- Chỉnh Exposure +/− cho vùng vừa chọn.
- Cứ giữ mức nhỏ thôi: ±0.2 tới ±0.5 stop cho mỗi lớp.

> [!TIP]
> **Dodge & Burn nhiều lớp nhỏ** lúc nào cũng ăn đứt một lớp to. Thay vì một brush làm sáng +1.0, làm bốn lớp mỗi lớp +0.25 — kết quả mượt và thật hơn hẳn.

**Trong Photoshop:** tạo một lớp (layer) màu xám trung tính (50% gray) ở chế độ Soft Light, rồi vẽ màu trắng (dodge) hoặc đen (burn) lên đó — kiểu này non-destructive hoàn toàn.

## Công cụ chọn vùng và mặt nạ

Retouch thời nay phần lớn không còn ngồi vẽ tay từng điểm nữa — thay vào đó dùng **công cụ chọn vùng thông minh (masking)** để phần mềm tự nhận diện hộ:

| Công cụ | Lightroom | Darktable | Để làm gì |
|---|---|---|---|
| Chủ thể | Select Subject | Segmentation mask | Chọn người/vật chính |
| Bầu trời | Select Sky | — | Chọn riêng bầu trời |
| Mặt người | Select Face | — | Tách da/mắt/môi/tóc |
| Vùng màu | Color Range | Parametric mask | Chọn theo màu |
| Vùng sáng/tối | Luminance Range | Tone equalizer | Chọn theo độ sáng |

Với AI ngày càng khá (Lightroom từ 2022 trở đi, Capture One 23+), **Select Subject** và **Select Sky** thường trúng 90%+, chỉ cần dặm thêm chút bằng brush thêm/bớt.

> [!NOTE]
> Mặt nạ (mask) trong Lightroom chạy theo kiểu **giao/hợp/trừ** — bạn ghép được mặt nạ phức tạp từ nhiều lớp đơn giản. Ví dụ: "chọn người nhưng trừ tóc ra" = Subject mask trừ đi Hair mask.

## Thực hành 📷

1. **Dọn bụi cảm biến:** chụp một tờ giấy trắng hoặc bầu trời ở f/16. Bật Visualize Spots trong Lightroom. Đánh dấu rồi xóa hết mấy đốm bạn thấy.
2. **Làm mịn da nhẹ tay:** lấy một tấm chân dung. Áp Texture −20 và Clarity −15 lên vùng da bằng Subject Mask. Zoom 100% rồi kiểm tra: lỗ chân lông còn thấy không?
3. **Dodge & Burn đơn giản:** tạo hai brush — một làm sáng +0.3 cho mắt và mấy vùng highlight trên mặt; một làm tối −0.3 cho bóng dưới gò má. So trước/sau.

## Sai lầm thường gặp

- **Làm mịn da Smoothness 100%.** Da mất sạch kết cấu — nhìn giả trân.
- **Xóa nốt ruồi/vết sẹo đặc trưng** mà không hỏi người được chụp. Cái này cần có sự đồng ý.
- **Dodge mắt trắng quá.** Tròng mắt không bao giờ trắng tinh — hơi xám hay vàng nhạt mới là tự nhiên.
- **Clone stamp lấy từ vùng quá xa.** Kết cấu khác nhau → chỗ retouch nhìn lệch hẳn.
- **Lười nên kệ bụi cảm biến.** In khổ lớn với màn hình retina thấy rõ mồn một — bỏ ra 5 phút mà dọn.

## Tóm lại

- Retouch ngon là loại **không ai nhận ra** — người xem thấy kết quả, không thấy công đoạn.
- Dọn bụi cảm biến bằng Heal/Spot Removal — kiểm tra thường xuyên, nhất là sau khi thay ống kính.
- Làm mịn da: **giảm Texture nhẹ thôi, giữ lỗ chân lông**, đừng làm mịn hẳn.
- Dodge & Burn nhiều lớp nhỏ thì mượt hơn một lớp to.
- Mặt nạ thông minh (AI chọn subject/sky) đỡ tốn thời gian mà ra kết quả tự nhiên.

## Trang liên quan

- [Nguyên tắc chỉnh sửa](/post-processing/editing-fundamentals)
- [Color grading (chỉnh tông màu)](/post-processing/color-grading)
- [Xuất file & chia sẻ](/post-processing/exporting-and-sharing)
- [Bảo quản thiết bị](/gear/caring-for-gear)
- [Ảnh chân dung](/genres/portrait)
