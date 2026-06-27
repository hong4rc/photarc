---
title: RAW và JPEG
description: Sự khác biệt thực sự giữa RAW và JPEG, khi nào nên dùng cái nào, và lợi thế linh hoạt của RAW trong hậu kỳ.
---

# RAW và JPEG

> Trang này kể cho bạn RAW với JPEG khác nhau ở bản chất chỗ nào, RAW linh hoạt hơn JPEG khi hậu kỳ ra sao, khi nào JPEG là đủ, và cách dùng chế độ RAW+JPEG.

**Cần biết trước:** [Máy ảnh hoạt động thế nào](/foundations/how-cameras-work).

## Cứ hình dung như âm bản phim với tấm ảnh in sẵn

Nhớ lại thời chụp phim cái nhé:

- **Âm bản (negative)** giữ toàn bộ thông tin ánh sáng thu được. Bạn có thể in lại từ nó nhiều lần, chỉnh đậm nhạt, cắt cúp — mà cái âm bản vẫn nguyên vẹn.
- **Tấm ảnh in** là kết quả đã xử lý từ âm bản: đã chốt độ sáng, màu sắc, cắt cúp. Thông tin đã mất thì không "lấy lại" được nữa.

**RAW** chính là cái âm bản kỹ thuật số. **JPEG** là tấm ảnh in sẵn. Nắm được cái ví von này là bạn hiểu gần hết câu chuyện rồi.

## Bản chất hai cái khác nhau ra sao

### RAW — dữ liệu thô từ cảm biến

Khi bạn chụp RAW, máy lưu lại **toàn bộ dữ liệu mà cảm biến thu được** — chưa xử lý gì hết. Không mất gì, không nén gì.

**Nghĩa là:**
- File to hơn JPEG kha khá (thường 20–50 MB so với 5–15 MB)
- Phần lớn phần mềm thông thường không xem ngay được — cần phần mềm hậu kỳ (Lightroom, Capture One, DarkTable...)
- Phải xử lý (develop) đã rồi mới chia sẻ
- Mỗi hãng một định dạng RAW riêng: `.CR3` (Canon), `.NEF` (Nikon), `.ARW` (Sony), `.RAF` (Fujifilm)...

### JPEG — ảnh đã xử lý xong

Khi bạn chụp JPEG, máy tự động làm một loạt:
1. Thu dữ liệu cảm biến
2. Áp cân bằng trắng, độ nét, tương phản, màu theo cài đặt của bạn
3. Nén ảnh và lưu
4. **Vứt bỏ** phần dữ liệu không giữ lại

Kết quả: file nhỏ, xem được ngay, chia sẻ khỏe — nhưng thông tin đã bị cắt bớt rồi.

---

## Hậu kỳ: chỗ này RAW thắng đậm

### Kéo lại vùng sáng và vùng tối

Đây là khác biệt lớn nhất luôn.

Khi tấm ảnh bị **cháy sáng** (highlight) nhẹ hoặc **mất chi tiết vùng tối** (shadow) nhẹ:

- **RAW:** vùng tối thường kéo lại được cỡ 3–4 stop; vùng sáng (highlight) thì khó hơn, thường chỉ ~1–2 stop. Máy đã thu được thông tin đó rồi — bạn chỉ là chưa đụng tới thôi.
- **JPEG:** thông tin đã bị cắt lúc nén mất rồi. Kéo sáng vùng tối lên = nhiễu với màu lạ. Kéo lại cháy sáng = một mảng trắng phẳng lì.

> [!TIP]
> Thử cho biết: chụp cùng một cảnh đủ sáng ở cả RAW lẫn JPEG. Rồi vô phần mềm hậu kỳ kéo highlight giảm hết cỡ. RAW giữ được chi tiết; JPEG thì không. Tự tay làm một lần là nhớ đời.

### Cân bằng trắng — đổi thoải mái không mất chất

**Cân bằng trắng** ảnh hưởng tới toàn bộ màu của tấm ảnh. Chụp trong nhà mà không chỉnh cân bằng trắng → ảnh vàng ấm, nhìn nhiều khi không ưng.

- **RAW:** cân bằng trắng chỉ là metadata thôi. Đổi sao tùy ý khi hậu kỳ mà không mất chất — y như bạn đã chỉnh đúng ngay từ đầu vậy.
- **JPEG:** màu đã được "nướng vào" ảnh rồi. Chỉnh chút đỉnh thì được, nhưng đổi nhiều là màu nhìn giả ngay.

### Khử nhiễu và làm nét

RAW cho bạn tự tay điều khiển mức khử nhiễu và làm nét — chỉnh theo từng tấm. JPEG thì đã tự áp xử lý sẵn rồi, bạn chỉ làm thêm trên cái nền đó được thôi.

---

## Khi nào JPEG là đủ rồi

RAW không phải lúc nào cũng cần đâu. JPEG hợp lý hoàn toàn khi:

- **Bạn chụp lúc ánh sáng đẹp** và phơi sáng đúng — ít phải chỉnh
- **Bạn cần chia sẻ liền** khỏi qua hậu kỳ
- **Bộ nhớ với tốc độ là ưu tiên** — phóng viên thể thao, báo chí cần chụp burst nhanh và gửi ngay
- **Bạn chưa có quy trình hậu kỳ** và cũng không có thời gian ngồi xử lý từng tấm
- **Máy bạn ra JPEG đẹp sẵn** (vài hãng như Fujifilm nổi tiếng "film simulation" cho JPEG đẹp ngay từ máy)

> [!NOTE]
> Chụp JPEG không có nghĩa là "lười" hay "không chuyên" gì đâu nha. Đó là lựa chọn hợp hoàn cảnh thôi. Nhiều dân chuyên vẫn chụp JPEG khi ánh sáng tốt và công việc cần tốc độ.

---

## Chế độ RAW + JPEG: lấy luôn cả hai

Phần lớn máy cho chụp đồng thời RAW + JPEG — máy lưu cả hai file một lượt.

**Khi nào tiện:**
- Khi bạn muốn chia sẻ nhanh từ JPEG mà vẫn giữ RAW để chỉnh sau nếu cần
- Khi đang học chuyển từ JPEG qua RAW — so hai file để hiểu hậu kỳ RAW thêm được gì
- Khi làm với khách cần xem preview nhanh

**Cái dở:** ăn gấp đôi dung lượng thẻ và ổ cứng.

---

## Làm việc với RAW thì quy trình ra sao

RAW thêm một bước nữa trong quy trình:

```
Chụp → Import file → Xử lý (develop) trong phần mềm → Export JPEG/TIFF → Chia sẻ
```

Phần mềm phổ biến:
- **Adobe Lightroom Classic / Lightroom** — phổ biến nhất, có luôn quản lý ảnh
- **Capture One** — màu sắc được khen, workflow chuyên nghiệp
- **DarkTable** — miễn phí và mã nguồn mở
- **On1 Photo RAW** — thay Lightroom, trả tiền một lần

Xem thêm: [Phát triển file RAW](/post-processing/raw-development).

---

## Dung lượng và chuyện quản lý file

RAW ăn dung lượng nhiều hơn:
- RAW: 20–50 MB mỗi file (tùy máy và cảnh)
- JPEG: 5–15 MB mỗi file

**Nghĩa là trong thực tế:**
- Thẻ 64GB chứa cỡ 1.500–3.000 RAW, so với 5.000–12.000 JPEG
- Cần ổ cứng to hơn để lưu dài hạn
- Backup quan trọng hơn — RAW gốc là "âm bản", không có gì thay thế được

---

## Vài chỗ hay vấp

- **Tưởng RAW = ảnh đẹp hơn liền.** RAW chỉ là dữ liệu thôi — phải xử lý mới ra kết quả ngon. RAW chưa xử lý thường nhìn "phẳng" hơn JPEG ra máy.
- **Chụp RAW mà chẳng bao giờ ngồi xử lý.** Vậy là phí dung lượng. Không có thời gian xử lý thì JPEG phục vụ bạn tốt hơn.
- **Không backup RAW.** RAW gốc không tái tạo lại được. Mất file RAW là mất luôn "âm bản".
- **Xài thẻ chậm với RAW.** Ghi RAW liên tiếp đòi thẻ nhanh; thẻ chậm là buffer đầy và bạn ngồi chờ.

## Tóm lại

- **RAW** = dữ liệu thô từ cảm biến, linh hoạt tối đa khi hậu kỳ, phải xử lý, file lớn.
- **JPEG** = ảnh đã xử lý và nén, tiện chia sẻ ngay, kém linh hoạt hơn khi chỉnh.
- RAW thắng khi: ánh sáng khó, cần kéo lại highlight/shadow, cân bằng trắng sai.
- JPEG là đủ khi: ánh sáng tốt, cần tốc độ, không có thời gian xử lý.
- RAW+JPEG: lấy được cái hay của cả hai khi bộ nhớ dư dả.

## Trang liên quan

- [Phát triển file RAW](/post-processing/raw-development)
- [Cân bằng trắng & màu sắc](/foundations/white-balance-and-color)
- [Quy trình làm việc & quản lý file](/post-processing/workflow-and-file-management)
- [Phụ kiện đáng mua](/gear/accessories)
