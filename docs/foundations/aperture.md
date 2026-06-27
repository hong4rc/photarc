---
title: Khẩu độ
description: Hiểu trị số f, vì sao số nhỏ nghĩa là mở to, và cách khẩu độ vừa kiểm soát phơi sáng vừa quyết định bokeh.
---

# Khẩu độ

> Cuối bài này bạn sẽ hiểu khẩu độ là gì, vì sao trị số f nhỏ lại là mở to (nghe ngược mà có lý đấy), khẩu độ nắn độ sâu trường ảnh và bokeh ra sao, và cái "điểm ngọt" nơi ống kính cho ảnh nét nhất nằm ở đâu.

**Cần biết trước:** [Tam giác phơi sáng](/foundations/exposure-triangle)

![Dãy trị số f từ f/2 đến f/16 với kích thước lỗ khẩu tương ứng: số f nhỏ thì lỗ mở to, nhiều sáng và xóa phông; số f lớn thì lỗ nhỏ, ít sáng và nét sâu](/images/diagrams/aperture-scale.svg)

## Cứ coi nó là con ngươi của máy ảnh

Mắt người có con ngươi — cái lỗ tròn ở giữa, co giãn được để chỉnh lượng sáng vào. Bước vào phòng tối, con ngươi giãn to ra hứng thêm sáng. Nhìn ra trời nắng chói, nó co lại để khỏi chói.

**Khẩu độ** (aperture) chính là con ngươi của máy ảnh — một bộ nhiều cánh gạt trong ống kính, chụm thành lỗ tròn đổi được kích thước. Mở to thì nhiều sáng vào, khép lại thì ít sáng.

Khác con ngươi một chỗ: khẩu độ thì bạn cầm trịch hoàn toàn — và nó không chỉ lo độ sáng đâu. Nó còn quyết định một trong những thứ thẩm mỹ quan trọng nhất: **vùng nào trong ảnh nét, vùng nào mờ**.

## Trị số f — sao số nhỏ lại là mở to?

Khẩu độ đo bằng **trị số f** (f-number, viết kiểu f/2.8, f/8, f/16…). Và đây là chỗ làm khối người rối lúc đầu:

> **Trị số f nhỏ = lỗ MỞ TO. Trị số f lớn = lỗ KHÉP NHỎ.**

f/1.8 mở to hơn f/16. Nghe ngược đời, nhưng có lý do toán học hẳn hoi.

**Sao lại vậy?** Tại trị số f là một *tỉ số*:

$$f\text{-number} = \frac{\text{tiêu cự}}{\text{đường kính lỗ khẩu độ}}$$

Ví dụ cho dễ: ống 50mm để khẩu có đường kính 25mm → f/2 (vì 50 ÷ 25 = 2). Cũng ống đó, khép lỗ còn 6.25mm → f/8 (vì 50 ÷ 6.25 = 8). Lỗ *nhỏ hơn* mà cho *số lớn hơn*, đó.

> [!TIP]
> Mẹo nhớ cho nhanh: cứ coi trị số f là **mẫu số** của phân số. f/2 là 1/2 — to. f/16 là 1/16 — nhỏ xíu. Mẫu số càng lớn thì phần càng nhỏ.

## Dãy stop của khẩu độ

Dãy trị số f đầy đủ theo stop (mỗi bước = gấp đôi hoặc giảm nửa lượng sáng):

| Trị số f | Kích thước tương đối | Lượng sáng |
|---|---|---|
| f/1.4 | Rất to | Nhiều nhất |
| f/2 | To | — |
| f/2.8 | Khá to | — |
| f/4 | Vừa | — |
| f/5.6 | Khép lại | — |
| f/8 | Nhỏ | — |
| f/11 | Nhỏ hơn | — |
| f/16 | Rất nhỏ | Ít nhất |

Mỗi bước sang phải: diện tích lỗ còn một nửa → sáng còn 1/2 (tối đi 1 stop). Mỗi bước sang trái: diện tích gấp đôi → sáng gấp đôi (1 stop sáng hơn).

> [!NOTE]
> Trên máy, bạn hay gặp mấy giá trị lưng chừng như f/3.2, f/4.5, f/6.3 — đó là bước 1/3 stop để tinh chỉnh cho khít hơn. Nguyên lý thì vẫn vậy.

## Khẩu độ làm hai việc cùng lúc

### Việc 1: Lo độ sáng

Khẩu rộng (số f nhỏ) → nhiều sáng vào cảm biến hơn → ảnh sáng hơn (nếu giữ nguyên tốc độ với ISO).

Cái này quý lúc thiếu sáng: mở khẩu to là cách đầu tiên để vớt thêm sáng mà khỏi phải đụng tới ISO (thêm nhiễu) hay hạ tốc độ (dễ nhòe).

### Việc 2: Nắn độ sâu trường ảnh

Đây mới là chỗ khẩu độ trở nên thú vị về mặt thẩm mỹ.

**Độ sâu trường ảnh** (depth of field, DoF) là khoảng không gian (theo chiều sâu) trông sắc nét trong ảnh:

- **Khẩu rộng (f nhỏ, ví dụ f/1.8):** độ sâu trường ảnh **nông** — vùng nét mỏng dính, hậu cảnh/tiền cảnh mờ đẹp. Dân chân dung, ảnh đồ ăn hay xài, vì muốn tách chủ thể khỏi nền.
- **Khẩu hẹp (f lớn, ví dụ f/11):** độ sâu trường ảnh **sâu** — nhiều thứ cùng nét từ gần ra xa. Hợp phong cảnh, kiến trúc, khi muốn cả tiền cảnh lẫn hậu cảnh đều rõ.

Hai ảnh dưới đây cùng chủ thể, cùng ánh sáng, chỉ khác mỗi khẩu độ:

- f/1.8: chỉ bông hoa phía trước nét, phần còn lại tan ra mờ ảo
- f/11: từ hàng rào phía trước tới dãy cây phía sau đều rõ

> [!IMPORTANT]
> Khẩu độ không phải *yếu tố duy nhất* định ra độ sâu trường ảnh đâu. Khoảng cách từ máy tới chủ thể và tiêu cự ống kính cũng góp phần lớn. Chủ thể càng gần → trường ảnh càng nông. Tiêu cự càng dài → trường ảnh càng nông. Nói kỹ ở [Lấy nét & độ sâu trường ảnh](/foundations/focus-and-depth-of-field).

## Bokeh là cái gì?

**Bokeh** là từ tiếng Nhật chỉ chất lượng và vẻ đẹp của vùng mờ nằm ngoài vùng nét. Không phải cứ mờ là bokeh đẹp — bokeh đẹp là khi mấy điểm sáng (đèn đường, kẽ lá, nắng lọt qua tán cây) tan ra thành những vòng tròn hoặc lục giác mềm mại.

Muốn có bokeh thì:
1. Dùng khẩu rộng (f/1.8, f/2.0, f/2.8)
2. Chủ thể đứng gần máy
3. Hậu cảnh ở xa chủ thể
4. Hậu cảnh có điểm sáng hoặc tương phản

Số cánh trong cơ cấu khẩu độ cũng ảnh hưởng tới hình dạng bokeh: 9 cánh cho hình gần tròn, mượt hơn so với 5 cánh cho hình ngũ giác.

## Điểm ngọt — chỗ ống kính nét nhất

Không phải trị số f nào cũng cho ảnh nét như nhau đâu. Mỗi ống kính có một **điểm ngọt** (sweet spot) — thường rơi vào khoảng f/5.6 đến f/8 — nơi nó cho ảnh nét nhất.

**Sao mở quá to (f/1.4, f/1.8) lại không nét nhất?**
Ở khẩu rộng nhất, tia sáng đi qua rìa các thấu kính bị lệch nhẹ so với phần trung tâm — gọi là **quang sai** (aberration). Rìa ảnh nét kém hơn trung tâm, đôi khi còn dính viền màu.

**Sao khép quá nhỏ (f/16, f/22) cũng không nét nhất?**
Khi lỗ khẩu nhỏ quá, sóng ánh sáng bị bẻ cong quanh mép lỗ thay vì đi thẳng. Hiện tượng này gọi là **nhiễu xạ** (diffraction), nó làm ảnh mờ đều khắp, dù trực giác cứ bảo "khép nhỏ chắc phải nét hơn".

> [!TIP]
> Quy tắc thực dụng: muốn ảnh nét tối đa (phong cảnh, kiến trúc) thì cứ thử f/8 trước. Cần sâu trường ảnh hơn nữa mới đẩy lên f/11 hoặc f/16 — nhưng biết trước là độ nét tổng thể có thể tụt nhẹ.

## Chế độ ưu tiên khẩu độ (A / Av)

Phần lớn người chơi ảnh sống ở **chế độ Ưu tiên khẩu độ** (A trên Nikon/Sony, Av trên Canon):

- Bạn chọn trị số f theo ý đồ
- Máy tự tính tốc độ màn trập cho hợp
- Còn ISO thì bạn đặt tay hoặc để Auto ISO

Đây là điểm cân bằng đẹp: bạn cầm cái quan trọng nhất về thẩm mỹ (độ sâu trường ảnh), máy lo phần kỹ thuật còn lại. Nói thêm ở [các chế độ máy](/shooting/camera-modes).

## Thử tay một chút 📷

1. **Cảm cái độ sâu trường ảnh:** Đặt ba vật trên cùng một đường thẳng, cách nhau chừng 30–40cm (ví dụ ba cây bút dựng đứng). Lấy nét vào cây giữa. Chụp ở f/1.8 (hoặc khẩu rộng nhất bạn có), rồi f/5.6, rồi f/11. So ba ảnh: cây trước và sau nét tới đâu ở từng trị số f.

2. **Nghịch bokeh:** Buổi tối, đứng gần một bóng đèn sợi tóc hay LED (chừng 30cm), để hậu cảnh là một mớ đèn ở xa. Chụp ở khẩu rộng nhất. Mấy điểm đèn xa sẽ tan thành vòng tròn mờ — đó là bokeh.

3. **Tìm điểm ngọt của ống kính bạn:** Dán một tờ báo lên tường (cho thật phẳng) rồi chụp ở các trị số f: f/2.8, f/4, f/5.6, f/8, f/11, f/16. Zoom 100% trên màn hình máy tính. Trị số f nào cho chữ nét nhất và đều nhất từ giữa ra góc? Đó là điểm ngọt của ống kính bạn.

## Vài chỗ hay vấp

- **Lúc nào cũng mở khẩu rộng nhất vì "phải có bokeh".** Đâu phải ảnh nào cũng cần bokeh. Phong cảnh cần f/8–f/11 để rừng cây phía xa cũng nét. Chụp nhóm người cần đủ sâu để mọi gương mặt đều rõ.
- **Nhầm trị số f — nghĩ f/16 "mở to hơn" f/2.8.** Nhớ: số lớn = khép nhỏ.
- **Khép tới f/22 vì tưởng sẽ nét nhất.** Nhiễu xạ làm mờ ảnh từ f/16 trở lên trên hầu hết cảm biến. Dừng ở f/11 hoặc f/13 cho nét hơn.
- **Đổi khẩu mà quên chỉnh thông số khác.** Mở khẩu to hơn (thêm sáng) thì phải bù lại bằng cách tăng tốc độ màn trập hoặc giảm ISO, kẻo phơi sáng lệch.

## Tóm lại

- **Khẩu độ** là lỗ mở trong ống kính, đo bằng **trị số f**. Số nhỏ = mở to; số lớn = khép nhỏ.
- Trị số f là tỉ số tiêu cự ÷ đường kính lỗ — nên lỗ nhỏ cho số lớn.
- Khẩu độ làm hai việc: lo **lượng sáng** và nắn **độ sâu trường ảnh**.
- Khẩu rộng (f nhỏ) → trường ảnh **nông**, hậu cảnh mờ, bokeh. Khẩu hẹp (f lớn) → trường ảnh **sâu**, nhiều thứ nét.
- **Điểm ngọt** thường nằm ở f/5.6–f/8, nơi ống kính nét đều nhất.
- Khép nhỏ quá (f/16 trở lên) gây **nhiễu xạ**, làm tụt độ nét tổng thể.

## Đọc tiếp

- [Lấy nét & độ sâu trường ảnh](/foundations/focus-and-depth-of-field)
- [Tốc độ màn trập](/foundations/shutter-speed)
- [ISO & nhiễu](/foundations/iso)
- [Tam giác phơi sáng](/foundations/exposure-triangle)
- [Các chế độ máy](/shooting/camera-modes)
