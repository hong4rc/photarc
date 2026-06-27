---
title: Đọc biểu đồ histogram
description: Histogram là công cụ khách quan nhất để đánh giá phơi sáng — không bị lừa bởi ánh sáng môi trường, không cần đoán mò nhìn màn hình LCD.
---

# Đọc biểu đồ histogram

> Cuối bài này bạn sẽ đọc được cái histogram chỉ trong một cái liếc — biết ngay ảnh dư hay thiếu sáng, nhận ra chỗ cháy sáng với bẹp tối, và hiểu vì sao nên tin nó hơn cái màn hình LCD sau lưng máy.

**Cần biết trước:** [Phơi sáng & đo sáng](/foundations/exposure-and-metering).

![Giải phẫu biểu đồ histogram: trục ngang từ vùng tối bên trái tới vùng sáng bên phải; dồn sát mép trái là bẹp tối, dồn sát mép phải là cháy sáng](/images/diagrams/histogram.svg)

## Nói cho cùng, nó chỉ là đếm pixel tối với sáng

Tưởng tượng bạn gom hết pixel trong một tấm ảnh rồi xếp hàng chúng theo độ sáng — đen thui bên trái, trắng tinh bên phải. Cột nào cao hơn nghĩa là có nhiều pixel ở độ sáng đó. Vẽ ra là thành cái **biểu đồ histogram**.

```
Số
pixel
  │     ████
  │   ████████
  │ ██████████████
  │████████████████████
  └─────────────────────
  Tối               Sáng
  (0)               (255)
```

Trục ngang: độ sáng (0 = đen hoàn toàn, 255 = trắng hoàn toàn).
Trục dọc: có bao nhiêu pixel ở mức sáng đó.

Vậy thôi đó. Nghe đồn ghê gớm vậy chứ chẳng có gì phức tạp hơn đâu.

## Đọc histogram theo ba bước

### Bước 1: ngó hai cái mép trước

**Mép trái (tối):** nếu cái cột nó "đổ ụp xuống vách" ở mép trái — tức là bị cắt cụt đột ngột chứ không giảm dần về không — thì đó là dấu hiệu **bẹp tối** (shadow clipping). Vùng tối trong ảnh mất sạch chi tiết, chỉ còn đen thuần.

**Mép phải (sáng):** nếu cái cột "đổ ụp xuống vách" ở mép phải — đó là **cháy sáng** (highlight clipping). Vùng sáng mất chi tiết, trắng bệch ra.

> [!WARNING]
> Cháy sáng thường nguy hơn bẹp tối nhiều. Vùng tối đôi khi còn "kéo lên" cứu được trong hậu kỳ RAW, chứ vùng cháy sáng là mất hẳn thông tin — hết cứu.

### Bước 2: nhìn cái dáng tổng thể

Soi hai mép xong rồi thì lùi ra nhìn cái hình dáng chung:

- **Lệch trái** (pixel dồn về phía tối): ảnh tối, có thể thiếu sáng — hoặc cố tình (ảnh đêm, ảnh low-key).
- **Lệch phải** (pixel dồn về phía sáng): ảnh sáng, có thể dư sáng — hoặc cố tình (ảnh high-key, tuyết, studio nền trắng).
- **Trải đều giữa**: thường là phơi sáng "bình thường", nhưng đừng tưởng bình thường là lúc nào cũng đẹp nhất nhé.

### Bước 3: làm gì có histogram "đúng" tuyệt đối

Đây mới là chỗ quan trọng nhất: **histogram phản ánh ảnh chứ không phán xét ảnh**.

Một tấm chân dung low-key tối tăm nghệ thuật thì histogram lệch trái — đúng ý đồ, có sai đâu. Một cánh đồng tuyết trắng thì histogram lệch hẳn sang phải — cũng đúng ý đồ luôn. Cái bạn cần né là **clipping không chủ đích** — tức là mất chi tiết ở chỗ mà bạn không hề muốn mất.

> [!TIP]
> Có một mẹo dân chụp hay truyền nhau: "**Expose to the right**" (ETTR) — cố đẩy histogram sang phải càng xa càng tốt *mà chưa cháy sáng*. Lý do là cảm biến ghi được nhiều thông tin hơn ở vùng sáng, còn vùng tối trong RAW thì nhiều sạn hơn. Nhưng đây là chiêu nâng cao rồi — người mới cứ lo né clipping ở cả hai đầu trước cái đã.

## Dải tương phản động — cái giới hạn của cảm biến

Mắt người nhìn được cùng lúc cả vùng rất tối lẫn vùng rất sáng trong một cảnh — bước từ phòng tối ra nắng, mắt nó tự chỉnh liên tục. Cảm biến máy thì chịu, nó chỉ ghi được một **khoảng sáng tối nhất định** thôi, gọi là **dải tương phản động** (dynamic range).

Hễ cảnh có vùng tối với vùng sáng cách nhau xa quá (kiểu chụp cái cửa sổ từ trong phòng tối) thì một trong hai sẽ bị cắt:

- Phơi cho phòng đủ sáng: cửa sổ cháy trắng.
- Phơi cho cửa sổ đẹp: phòng đen kịt, mất chi tiết.

Histogram cho bạn thấy cái giới hạn này ngay lập tức. Khi cả hai mép cùng bị cắt — đó là cảnh đã vượt quá dynamic range của cảm biến rồi, đành chọn cứu bên nào thôi.

| Thiết bị | Dynamic range tiêu biểu |
|---|---|
| Điện thoại tầm trung | ~10–12 stops |
| Máy ảnh APS-C / mirrorless | ~12–14 stops |
| Máy ảnh full-frame hiện đại | ~14–15 stops |
| Mắt người | ~20+ stops (ước tính) |

> [!NOTE]
> "Stop" ở đây là đơn vị ánh sáng từ [tam giác phơi sáng](/foundations/exposure-triangle) — 1 stop = gấp đôi hoặc giảm nửa lượng sáng.

## Vì sao nên tin histogram hơn màn hình LCD

Đây là bài học thực chiến đáng giá: cái màn LCD sau lưng máy **không đáng tin** trong khối tình huống.

Ra ngoài nắng, mặt trời chiếu thẳng vào màn làm nó trông tối hơn thực tế. Ảnh nhìn "đủ sáng" trên LCD mà thật ra thiếu sáng. Vào phòng tối thì ngược lại, màn trông sáng hơn thực tế. Rồi nếu lỡ ai đó vặn brightness màn lên cao hay xuống thấp so với mặc định, thế là cả cái cảm nhận sáng tối của bạn lệch theo hết.

Histogram thì miễn nhiễm với mấy chuyện đó — nó đọc thẳng từ dữ liệu pixel, chẳng quan tâm ánh sáng xung quanh hay màn sáng tối ra sao. **Đây là nguồn thông tin khách quan duy nhất bạn có ngay tại hiện trường.**

> [!IMPORTANT]
> Gần như máy nào cũng hiện được histogram ngay sau khi chụp (bấm info/display), hoặc live histogram trên màn lúc ngắm. Tìm rồi bật cái này lên — nó nâng chất lượng ảnh của bạn lên thấy rõ ngay.

## Histogram theo kênh màu

Ngoài histogram tổng (luminance), nhiều máy còn hiện **histogram theo kênh màu RGB** — ba cái riêng cho đỏ (R), xanh lá (G), xanh dương (B).

Hữu ích chỗ nào? Đôi khi histogram tổng nhìn ổn áp, mà một kênh màu lại cháy lén. Ví dụ chụp bông hoa đỏ: kênh đỏ (R) cháy sáng trong khi G với B vẫn bình thường — dù cái histogram tổng nhìn chẳng có vẻ gì đáng lo.

Còn với người mới thì histogram tổng là đủ xài rồi. Histogram màu để dành lúc bạn muốn đào sâu hơn.

## Thử tay một chút 📷

1. **Bật histogram lên:** tìm cách bật histogram trong cài đặt máy — thường nằm trong menu xem ảnh hoặc live view. Bật rồi thì đừng tắt nữa.

2. **Chụp mấy cảnh cực đoan:** chụp tờ giấy trắng (histogram lệch phải). Chụp cái màn hình tối (lệch trái). Chụp cảnh có cả bóng tối lẫn ánh sáng gắt (xem clipping). Quan sát cái dáng histogram nó đổi ra sao.

3. **Ra ngoài nắng thử:** chụp một cảnh, nhìn màn LCD đoán độ sáng, rồi nhìn histogram. Hai cái có "đồng ý" với nhau không? Thử lấy tay che màn lại rồi nhìn lần nữa — thường là sẽ thấy khác đấy.

## Vài chỗ hay vấp

- **Chỉ nhìn LCD, không thèm ngó histogram.** Đây là thủ phạm phổ biến của mấy tấm thiếu sáng hoặc dư sáng.
- **Nghĩ histogram đẹp = ảnh đẹp.** Histogram chỉ đo phơi sáng thôi, nó không biết bố cục hay cảm xúc là gì.
- **Sợ histogram lệch trái hay lệch phải.** Lệch có khi là đúng ý đồ — cái cần né là clipping không chủ đích kìa.
- **Lơ cảnh báo highlight (chỗ nhấp nháy đỏ/trắng trên LCD).** Nhiều máy có "highlight alert" — vùng cháy sáng sẽ nhấp nháy báo cho bạn. Tiện lắm, đừng tắt.

## Tóm lại

- **Histogram** là đồ thị phân bố pixel theo độ sáng: trái = tối, phải = sáng.
- **Clipping trái** (bẹp tối): mất chi tiết vùng tối. **Clipping phải** (cháy sáng): mất chi tiết vùng sáng — thường khó cứu hơn.
- Chẳng có histogram "đúng" tuyệt đối — cái dáng tùy vào ý đồ của bạn.
- **Dynamic range** là giới hạn cảm biến; cảnh vượt qua giới hạn đó là một đầu bị cắt.
- Tin **histogram hơn màn hình LCD** lúc ngoài nắng hay khi ánh sáng cứ thay đổi.

## Đọc tiếp

- [Phơi sáng & đo sáng](/foundations/exposure-and-metering)
- [Tam giác phơi sáng](/foundations/exposure-triangle)
- [Quyết định phơi sáng](/shooting/exposure-decisions)
- [Chỉnh sửa cơ bản](/post-processing/editing-fundamentals)
