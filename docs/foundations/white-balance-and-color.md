---
title: Cân bằng trắng & màu sắc
description: Vì sao ảnh bị vàng hay xanh, nhiệt độ màu là gì, và cách đặt cân bằng trắng để màu sắc trung thực — hoặc sáng tạo theo ý muốn.
---

# Cân bằng trắng & màu sắc

> Cuối bài này bạn sẽ hiểu một chuyện hơi bất ngờ: ánh sáng vốn có màu của riêng nó, mắt người tự chỉnh nên không nhận ra, còn máy ảnh thì không — và bạn nắm cái dây cương đó kiểu gì.

**Cần biết trước:** [Ánh sáng: nguyên liệu thô](/foundations/light).

![Thang nhiệt độ màu Kelvin: từ 2000K ấm vàng như nến và hoàng hôn, qua 5500K nắng trưa trung tính, tới 10000K lạnh xanh như bóng râm](/images/diagrams/kelvin-scale.svg)

## Cùng một tờ giấy trắng, soi dưới ba thứ ánh sáng

Bạn cầm một tờ giấy trắng rồi nhìn nó ở ba chỗ:

1. Ngoài trời nắng trưa.
2. Dưới ngọn đèn dây tóc vàng vàng trong phòng ngủ.
3. Trong bóng râm buổi chiều.

Cái não bạn tự động "chỉnh" và vẫn nhận ra tờ giấy là **trắng** ở cả ba chỗ. Đây là khả năng thích nghi cực hay của mắt người, có cái tên hơi học thuật là *chromatic adaptation* (thích nghi màu sắc).

Máy ảnh thì chịu, nó không có món này. Nếu không ai chỉ cho nó, nó ghi lại y xì cái màu của nguồn sáng. Thế là tờ giấy dưới đèn dây tóc ra vàng cam, còn trong bóng râm thì ra xanh lạnh.

**Cân bằng trắng** (white balance, WB) chính là cái lời nhắc bạn nói với máy: "ánh sáng đang có màu này, bù lại giùm để cái trắng nó ra trắng thật."

## Nhiệt độ màu — đo cái màu của ánh sáng

Ánh sáng được mô tả bằng **nhiệt độ màu** (color temperature), đo bằng **Kelvin (K)**. Nghe vật lý khô khan vậy thôi chứ nhớ dễ ợt:

- **Kelvin thấp (2000–4000 K)** → ánh sáng **ấm** (vàng, cam đỏ). Như nến, đèn dây tóc, giờ vàng (golden hour).
- **Kelvin cao (6000–10000 K)** → ánh sáng **lạnh** (xanh, lam). Như bầu trời xanh, bóng râm, ngày trời âm u.

> [!NOTE]
> Nghe hơi ngược ha — nhiệt độ cao mà lại "lạnh"? Đây là quy ước vật lý thôi: đun nóng cục kim loại lên, nó phát ánh đỏ cam trước (nhiệt độ thấp), rồi trắng, rồi xanh khi nóng kinh khủng. Nhưng đi chụp thì bạn chỉ cần nhớ gọn: **Kelvin thấp = vàng ấm, Kelvin cao = xanh lạnh**.

| Nguồn sáng | Nhiệt độ màu (K) | Cảm giác |
|---|---|---|
| Nến, lửa | 1800–2000 K | Rất ấm, cam đỏ |
| Đèn dây tóc | 2700–3200 K | Ấm, vàng |
| Đèn huỳnh quang trắng ấm | 3000–4000 K | Ấm nhẹ |
| Đèn LED trắng trung tính | 4000–5000 K | Trung tính |
| Ánh sáng ban ngày trưa | 5500–6500 K | Trung tính đến lạnh nhẹ |
| Trời nhiều mây, ngày âm u | 6500–7500 K | Lạnh, xanh nhẹ |
| Bóng râm | 7500–10000 K | Rất lạnh, xanh mạnh |

## Vì sao đèn dây tóc ám vàng, bóng râm ám xanh

Cái **đèn dây tóc** phát ánh sáng cỡ 2700–3200 K — ấm lắm. Nếu máy không biết điều đó, nó cứ ghi lại cái màu vàng cam thật của nguồn sáng lên tờ giấy trắng, lên da người, lên tất tần tật.

Còn **bóng râm** thì tuy không có nắng chiếu thẳng, nhưng nó lại được rọi bằng bầu trời xanh — mà bầu trời là nguồn sáng nhiệt độ rất cao (~8000–10000 K). Thế nên ảnh ra ám xanh lam, lạnh lẽo.

Muốn máy "bù lại" thì bạn đặt cân bằng trắng cho hợp: báo cho máy biết ánh sáng đang màu gì, nó sẽ trừ đi cái màu đó để ảnh trung thực hơn.

## Mấy preset cân bằng trắng

Máy có sẵn một mớ preset thông dụng:

| Preset | Kelvin tương đương | Khi nào dùng |
|---|---|---|
| Daylight / Sunny (☀️) | ~5500 K | Ngoài trời nắng |
| Cloudy (☁️) | ~6500 K | Trời nhiều mây, âm u |
| Shade (🏠) | ~7500 K | Trong bóng râm |
| Tungsten / Incandescent (💡) | ~3200 K | Đèn dây tóc |
| Fluorescent (🔆) | ~4000 K | Đèn huỳnh quang |
| Flash (⚡) | ~5500 K | Dùng đèn flash |
| AWB | Tự động | Xem mục dưới |
| Custom / K | Nhập số Kelvin | Điều chỉnh chính xác |

Ví dụ bạn vào phòng đèn dây tóc rồi đặt preset **Tungsten** (3200 K), máy sẽ "biết" ánh sáng đang ấm nên nó bù thêm xanh vào ảnh để trung hòa — tờ giấy trắng về lại trắng.

## AWB — cân bằng trắng tự động

**AWB** (Auto White Balance) là để máy tự ngó cảnh rồi đoán nhiệt độ màu. Phần lớn thời gian nó làm khá ngon, và là lựa chọn an toàn cho người mới — đỡ phải nghĩ.

Nó làm tốt khi: ánh sáng đơn nguồn, đủ sáng, không bị một màu nào lấn át.

Còn nó hay đuối ở mấy chỗ:

- Ánh sáng hỗn hợp (đèn dây tóc với cửa sổ tự nhiên cùng lúc).
- Cảnh bị một màu lấn quá mạnh (toàn xanh lá, hoặc toàn đỏ) — máy dễ bị lừa.
- Chụp một loạt ảnh liền trong cùng ánh sáng: AWB có thể nhảy nhẹ giữa các tấm, lúc về ghép hay xử lý hàng loạt là thấy phiền.
- Chụp hoàng hôn / giờ vàng: AWB hay "sửa" mất cái màu vàng cam đẹp mà bạn đang muốn giữ.

> [!TIP]
> Muốn giữ cái sắc ấm của golden hour? Chuyển WB sang **Daylight** (đừng để AWB). Máy thôi không cố sửa cái màu vàng nữa — ánh sáng vàng cam được giữ nguyên trong ảnh.

## Đặt WB tay — khi nào cần tới

Đặt WB tay (chọn preset hoặc gõ thẳng số Kelvin) đáng làm khi:

- Bạn muốn ảnh **đồng nhất** suốt cả buổi chụp (studio, sự kiện, tiệc cưới).
- Ánh sáng rối quá mà AWB cứ chập chờn không ổn định.
- Bạn muốn **chơi sáng tạo** — đặt WB lạnh hơn thực tế cho cái cảm giác buổi sáng se se, hay ấm hơn cho cái không khí huyền ảo.

Cách gõ WB theo Kelvin: vào menu chọn "K" hoặc "Custom", nhập con số hợp với bảng trên. Bạn sẽ thấy màu ảnh đổi ngay trên màn hình trước khi bấm chụp luôn.

## RAW cứu chuyện WB gần như miễn phí

Đây là một trong những lý do nặng ký nhất để chụp **RAW** thay vì JPEG.

Chụp JPEG thì máy "nướng" luôn cân bằng trắng vào ảnh ngay lúc chụp — sau đó muốn đổi lại mà không hại chất lượng thì khó lắm.

Còn chụp RAW thì cân bằng trắng chỉ là **metadata** (ghi chú đính kèm) thôi — dữ liệu cảm biến thô vẫn chưa bị động tới. Lúc mở file RAW trong phần mềm hậu kỳ (Lightroom, Capture One, Darktable…), bạn đổi WB sang giá trị nào cũng được **mà chẳng mất tí chất lượng nào**. Cứ như được quay ngược thời gian rồi chụp lại với WB khác vậy.

> [!IMPORTANT]
> Chụp RAW + AWB là combo an toàn cho người mới: lúc chụp khỏi cần lo WB, vì về nhà hậu kỳ chỉnh cho chuẩn trong vài giây là xong. Xem thêm [RAW và JPEG](/gear/raw-vs-jpeg).

## Thử tay một chút 📷

1. **So mấy preset:** chụp một tờ giấy trắng dưới đèn dây tóc với lần lượt WB: Auto, Tungsten, Daylight, Cloudy. So bốn tấm — bạn sẽ thấy rõ mỗi preset làm cái gì.

2. **Giữ màu golden hour:** ra ngoài lúc giờ vàng (cỡ 30 phút trước hoàng hôn). Chụp cùng một cảnh với AWB rồi với Daylight. So đi — Daylight giữ được cái màu ấm hơn nhiều.

3. **WB sáng tạo:** chụp trong phòng đèn dây tóc nhưng để WB Daylight (thay vì Tungsten) — ảnh sẽ vàng cam đậm, huyền huyền. Hoặc ra nắng mà để WB Tungsten — ảnh ra xanh lạnh như phim noir. Đâu phải lúc nào "trung thực" cũng là cái đích.

## Vài chỗ hay vấp

- **Tin AWB trong mọi tình huống.** AWB ngon thật, nhưng không hoàn hảo — nhất là khi bạn cần màu đồng nhất cho cả loạt ảnh.
- **Quên mất WB còn để chơi sáng tạo.** "Đúng" chưa chắc đã đẹp — nhiều khi ảnh hơi ấm hay hơi lạnh một chút lại hay hơn.
- **Chụp JPEG với WB sai rồi cố cứu ở hậu kỳ.** Kéo WB của JPEG mạnh tay là màu ra kỳ cục, giả tạo ngay. Đây là lúc bạn thấm nhất cái lợi của RAW.
- **Gõ K cao hoặc thấp quá đà.** Nếu ảnh ra cam đỏ không tự nhiên, hoặc xanh lạnh như cục đá — là bạn đi quá xa cái nhiệt độ thật của ánh sáng rồi.

## Tóm lại

- Ánh sáng có màu của riêng nó, đo bằng **Kelvin (K)**: thấp = ấm/vàng, cao = lạnh/xanh.
- **Cân bằng trắng** giúp máy bù lại màu ánh sáng để cái trắng ra đúng trắng.
- **AWB** tiện cho hầu hết tình huống; preset tay cho kết quả đồng nhất và sáng tạo.
- **Chụp RAW** cho phép chỉnh WB hoàn hảo sau khi chụp, không mất chất lượng.
- WB không chỉ để "đúng" — bạn có thể xài nó như công cụ chơi màu.

## Đọc tiếp

- [Ánh sáng: nguyên liệu thô](/foundations/light)
- [RAW và JPEG](/gear/raw-vs-jpeg)
- [Chỉnh tông màu](/post-processing/color-grading)
- [Chỉnh sửa cơ bản](/post-processing/editing-fundamentals)
