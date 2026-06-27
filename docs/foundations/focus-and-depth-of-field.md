---
title: Lấy nét & độ sâu trường ảnh
description: Vì sao một thứ sắc nét còn mọi thứ khác mờ, độ sâu trường ảnh phụ thuộc vào gì, và tại sao điện thoại khó xóa phông như máy ảnh thật.
---

# Lấy nét & độ sâu trường ảnh

> Cuối bài này bạn sẽ hiểu vì sao một chỗ thì nét căng còn xung quanh thì mờ ảo, bốn thứ điều khiển cái vùng nét đó, và lý do vật lý vì sao điện thoại không tài nào xóa phông giống máy DSLR hay mirrorless được.

**Cần biết trước:** [Khẩu độ](/foundations/aperture), [Ống kính & tiêu cự](/foundations/lenses-and-focal-length).

![So sánh độ sâu trường ảnh: f/1.8 cho vùng nét mỏng tách chủ thể khỏi hậu cảnh, f/16 cho vùng nét sâu từ gần tới xa](/images/diagrams/depth-of-field.svg)

## Trước hết, có một cái "mặt phẳng nét"

Khi ống kính lấy nét vào một vật, thật ra nó đang căn sao cho ánh sáng từ vật đó hội tụ thật chuẩn lên mặt cảm biến. Mà chuyện này chỉ xảy ra hoàn hảo ở đúng **một khoảng cách** thôi — chỗ đó gọi là **mặt phẳng lấy nét** (plane of focus).

Cái gì nằm đúng trên mặt phẳng đó: nét. Cái gì ở trước hay sau: mờ dần — cả phía trước lẫn phía sau chủ thể nhé, không chỉ hậu cảnh. Còn cái *chất* của vùng mờ đó, kiểu nó mờ mượt hay mờ rối, đẹp hay không đẹp (cả tiền cảnh lẫn hậu cảnh) — người ta gọi là **bokeh**. Để ý chỗ này: bokeh là *thẩm mỹ* của độ mờ, chứ không phải bản thân cái chỗ mờ. Hai chuyện khác nhau.

> [!NOTE]
> Nói cho chính xác thì cái vùng "nét" không phải một mặt phẳng toán học mỏng dính đâu — mắt người dễ tính, nó chấp nhận một khoảng nho nhỏ hai bên mà vẫn thấy "nét", không phân biệt được. Cái khoảng đó tên là **độ sâu trường ảnh** (depth of field, DoF).

## Bốn thứ điều khiển độ sâu trường ảnh

Đây là chỗ nhiều người mới ngạc nhiên: DoF không chỉ do mỗi khẩu độ quyết định đâu. Có tới **bốn yếu tố** cùng nhúng tay vào.

### 1. Khẩu độ (f-number)

Quy tắc: **khẩu càng rộng (f-number càng nhỏ) → DoF càng mỏng → hậu cảnh càng mờ**.

- f/1.8: hậu cảnh mờ tan, vùng nét mỏng dính (chụp chân dung gần đôi khi nét được mắt thì tai đã mờ rồi).
- f/8: vùng nét dày hơn, nhiều thứ cùng rõ.
- f/16: gần như cả cảnh đều rõ từ gần tới xa (dân phong cảnh khoái).

### 2. Tiêu cự ống kính

**Tiêu cự càng dài → hậu cảnh trông càng mờ** (kể cả khi cùng khẩu, cùng khoảng cách).

Ống 85 mm f/1.8 xóa phông đẹp hơn ống 35 mm f/1.8 trong điều kiện giống nhau. Lý do kỹ thuật thì dính tới đường kính thật của lỗ mở với hiệu ứng nén cảnh — nhưng cái bạn cần nhớ gọn lại là: **tele xóa phông dễ hơn góc rộng**.

### 3. Khoảng cách từ máy đến chủ thể

**Càng tới gần chủ thể → DoF càng mỏng → xóa phông càng dễ**.

Chụp chân dung mà đứng sát mặt người ở 0.8 m thì bokeh đẹp hơn hẳn đứng xa 3 m, dù cùng một khẩu. Đây cũng là lý do chụp macro (cận cảnh siêu gần) lúc nào cũng có bokeh tự nhiên dù khẩu chẳng rộng gì cho cam.

### 4. Kích thước cảm biến

**Cảm biến càng to → DoF càng mỏng** (ở cùng góc nhìn).

Cái này ít ai để ý nhất. Full-frame cho DoF mỏng hơn APS-C, APS-C mỏng hơn Micro Four Thirds, và tất cả đều mỏng hơn cái cảm biến tí hon trong điện thoại rất nhiều.

## Vì sao điện thoại khó xóa phông quang học thật

Câu này hỏi hoài, mà câu trả lời nằm gọn trong đúng bốn yếu tố trên thôi.

Điện thoại có cảm biến **bé tí** (thường nhỏ hơn full-frame cỡ 10–30 lần về diện tích). Hệ quả vật lý kéo theo: dù cho ống kính điện thoại có khẩu rộng (f/1.8) đi nữa, vùng nét vẫn cứ sâu hoắm — vì cảm biến quá nhỏ.

| | Cảm biến full-frame | APS-C | Điện thoại |
|---|---|---|---|
| Kích thước tiêu biểu | 36 × 24 mm | 24 × 16 mm | ~6 × 5 mm |
| DoF ở f/1.8, 50 mm, cách 1 m | Rất nông | Nông vừa | Sâu |

Thế nên cái "chế độ xóa phông" trên điện thoại (Portrait Mode) thực chất là **phần mềm làm**: thuật toán dò viền chủ thể rồi bôi mờ cái nền phía sau một cách nhân tạo. Nhiều khi kết quả ngon ra phết, nhưng cứ gặp tóc bay, gọng kính, hay vật gì lằng nhằng là cái viền mờ lộ ra giả ngay. Còn xóa phông quang học thật (cảm biến to + khẩu rộng) thì mượt và tự nhiên hơn, đó là vật lý nó vậy.

> [!IMPORTANT]
> Nói thế không có nghĩa điện thoại dở nha — Portrait Mode bây giờ ngon cho khối mục đích. Chỉ là hiểu được cái khác biệt này thì bạn biết trước khi nào nó sẽ "trật" và vì sao.

## Xóa phông hay nét sâu — chọn theo ý đồ

Không phải tấm nào cũng phải xóa phông đâu. Có hai thái cực:

**DoF mỏng (xóa phông):** tách chủ thể khỏi nền, cho cái cảm giác mượt như kem, kéo mắt người xem vào đúng chỗ. Hợp với: chân dung, hoa lá cận cảnh, sản phẩm.

**DoF sâu (nét toàn cảnh):** mọi thứ rõ ràng từ gần tới xa. Hợp với: phong cảnh, kiến trúc, ảnh đường phố muốn thấy đủ bối cảnh.

Người chụp cứng tay chọn DoF theo **câu chuyện họ muốn kể**, chứ không để mặc định.

## Hyperfocal — chiêu cho nét từ gần tới vô cực

Khi bạn lấy nét vào một điểm gọi là **khoảng cách hyperfocal** (hyperfocal distance), thì vùng nét sẽ kéo dài từ *một nửa cái khoảng cách đó* cho tới *vô cực*. Đây chính là cách chụp phong cảnh mà mọi thứ đều nét, từ tiền cảnh ngay chân tới tận đường chân trời.

Ví dụ cho dễ: ống 24 mm ở f/8 trên full-frame thì khoảng hyperfocal cỡ 4 m. Lấy nét vào 4 m → từ 2 m trở đi nét hết, kể cả xa tít tắp.

> [!TIP]
> Bạn khỏi cần ngồi tính tay đâu — có mấy app như "PhotoPills" hay "Simple DoF Calculator" tính hyperfocal cho bất kỳ tổ hợp ống/khẩu/cảm biến nào. Hoặc đơn giản hơn theo kinh nghiệm: chụp phong cảnh ở f/8–f/11, lấy nét vào điểm khoảng 1/3 tính từ đáy khung lên — thường là đủ nét.

## Thử tay một chút 📷

1. **Cảm cái khẩu với DoF:** để máy ở chế độ A (Av). Chụp một món đồ gần máy (~50 cm), rồi chụp một hàng chữ viết tay trải dài trên bàn. Chụp ở f/1.8 rồi f/11. So xem vùng nét co lại giãn ra thế nào.

2. **Khoảng cách đổi DoF:** giữ nguyên khẩu f/2.8, chụp cùng một chủ thể từ 50 cm rồi lùi ra 2 m. Hậu cảnh sẽ nét hơn hẳn khi bạn đứng xa.

3. **Tiêu cự với bokeh:** nếu có ống zoom, chụp cùng một người ở 35 mm (đứng gần) rồi 85 mm (lùi ra cho cái đầu chiếm khung bằng nhau), cùng f/2.8. Hậu cảnh ở 85 mm mờ hơn nhiều.

## Vài chỗ hay vấp

- **Mở hết khẩu cho mọi tấm chân dung.** Ở f/1.4 chụp gần, nhiều khi nét được một mắt thì mắt kia đã mờ. DoF mỏng quá nhìn khó chịu lắm.
- **Nghĩ phong cảnh là phải khép khẩu nhỏ nhất.** Khép quá nhỏ (f/22) hóa ra ảnh lại kém nét vì hiện tượng nhiễu xạ (diffraction). f/8–f/11 mới là điểm ngọt cho phong cảnh.
- **Lấy nét vào khoảng trống giữa hai người.** Máy nét vào không khí mất rồi, thế là một (hoặc cả hai) người bị mờ.
- **Mong điện thoại xóa phông y như máy chuyên.** Gặp tóc bay với gọng kính là Portrait Mode đuối ngay — đó là giới hạn của phần mềm, không trách được.

## Tóm lại

- Ống kính chỉ nét hoàn hảo tại một **mặt phẳng lấy nét**; hai bên mờ dần — đó là **độ sâu trường ảnh (DoF)**.
- DoF phụ thuộc **bốn yếu tố**: khẩu độ (f-number), tiêu cự, khoảng cách chủ thể, kích thước cảm biến.
- **Mở khẩu + tiêu cự dài + tới gần + cảm biến lớn** = DoF mỏng, xóa phông mạnh.
- Điện thoại khó xóa phông thật vì **cảm biến quá nhỏ** — Portrait Mode là phần mềm bù vào.
- **Hyperfocal distance** giúp phong cảnh nét từ tiền cảnh tới vô cực.

## Đọc tiếp

- [Khẩu độ](/foundations/aperture)
- [Ống kính & tiêu cự](/foundations/lenses-and-focal-length)
- [Kích thước cảm biến](/gear/sensor-sizes)
- [Lấy nét tự động trong thực hành](/shooting/autofocus)
