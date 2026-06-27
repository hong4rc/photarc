---
title: Máy ảnh hoạt động thế nào
description: Từ lỗ kim trên hộp giấy đến cảm biến kỹ thuật số — hiểu đường đi của ánh sáng giúp bạn kiểm soát kết quả thay vì đoán mò.
---

# Máy ảnh hoạt động thế nào

> Cuối bài này bạn sẽ nắm cái nguyên lý chung mà mọi máy ảnh — kể cả điện thoại — đều xài, biết ánh sáng đi từ ngoài cảnh vào tới file ảnh ra sao, và mỗi bộ phận đóng vai gì trong hành trình đó.

**Cần biết trước:** [Ánh sáng: nguyên liệu thô](/foundations/light)

![Đường đi của ánh sáng trong máy ảnh: từ chủ thể qua ống kính, khẩu độ, màn trập đến cảm biến và thành tệp ảnh](/images/diagrams/light-path.svg)

## Nói cho cùng, nó chỉ là cái hộp tối có một lỗ nhỏ

Cái này ai cũng làm tại nhà được: lấy một hộp carton, bịt kín mọi khe hở, chọc một lỗ kim ở một mặt, rồi ngó vào mặt đối diện bên trong. Bạn sẽ thấy cảnh bên ngoài hiện lên — lộn ngược, nhưng đúng là cảnh thật đấy.

Cái này gọi là **camera obscura** (phòng tối), nguyên lý nhiếp ảnh cổ nhất, người Ả Rập đã tả lại từ thế kỷ X lận. Ánh sáng từ mỗi điểm trong cảnh chui qua lỗ kim theo đường thẳng rồi đập lên mặt sau cái hộp, gộp lại thành hình.

Máy ảnh hiện đại, dù rối rắm tới đâu, vẫn chỉ là bản nâng cấp của cái hộp đó. Khác mỗi mấy chỗ này:
- **Lỗ kim → ống kính** (hội tụ ánh sáng, nét hơn, sáng hơn)
- **Mặt sau hộp → cảm biến** (ghi ánh sáng thành dữ liệu)
- Thêm **màn trập** để chỉnh thời gian
- Thêm **khẩu độ** để chỉnh lượng sáng vào
- Thêm **bộ xử lý** để biến dữ liệu thành file

## Ánh sáng đi qua những trạm nào

Mỗi lần bạn bấm nút chụp, ánh sáng chạy một quãng đường ngắn mà nhiều chặng:

```
Cảnh thực → Ống kính → Khẩu độ → Màn trập → Cảm biến → Bộ xử lý → File
```

Mình đi qua từng trạm một nhé.

### Trạm 1: Ống kính

**Ống kính** (lens) là một xâu thấu kính thủy tinh (hoặc nhựa chuyên dụng). Việc của nó là **hội tụ ánh sáng** từ cảnh lại thành một điểm sắc nét trên cảm biến.

Không có ống kính thì ánh sáng từ đủ mọi hướng chồng chéo lên nhau — y như lỗ kim: lỗ nhỏ thì hình mờ vì quá ít sáng, lỗ to thì hình mờ vì sáng chồng lên nhau. Ống kính gỡ được cả hai cùng lúc: vừa nhiều sáng *vừa* nét.

Ống kính có hai thông số chính:
- **Tiêu cự** (focal length, mm): quyết định góc nhìn — rộng (góc rộng, ôm được nhiều cảnh) hay hẹp (tele, kéo chủ thể lại gần)
- **Khẩu độ tối đa**: lượng sáng nhiều nhất mà ống kính cho lọt vào

> [!NOTE]
> Điện thoại cũng có ống kính — nhiều máy giờ gắn 2–4 ống cho các tiêu cự khác nhau. Nguyên lý hệt nhau, chỉ thu nhỏ lại rất nhiều thôi.

### Trạm 2: Khẩu độ

**Khẩu độ** (aperture) là một bộ cánh gạt nằm trong ống kính, chụm lại thành một lỗ tròn chỉnh được kích thước. Nó quản cái **lượng ánh sáng lọt qua mỗi khoảnh khắc**.

Mở khẩu rộng → nhiều sáng hơn, nhưng kéo theo **độ sâu trường ảnh** nông (vùng nét hẹp lại). Khép hẹp → ít sáng hơn, nhưng độ sâu trường ảnh sâu ra (nhiều thứ nét cùng lúc hơn).

Khẩu độ đo bằng **trị số f** (f/1.8, f/2.8, f/8…). Cái này đủ quan trọng để có hẳn trang riêng: [Khẩu độ](/foundations/aperture).

### Trạm 3: Màn trập

**Màn trập** (shutter) là tấm chắn nằm ngay trước cảm biến. Lúc bình thường nó đóng, che cảm biến khỏi ánh sáng. Bạn bấm nút chụp, màn trập mở ra một khoảng, rồi đóng lại. Cái khoảng đó chính là **tốc độ màn trập**.

Mở lâu → nhiều sáng hơn, nhưng vật gì đang chuyển động trong cảnh sẽ bị nhòe. Mở nhanh → ít sáng hơn, nhưng khóa được chuyển động. Nói kỹ ở [Tốc độ màn trập](/foundations/shutter-speed).

### Trạm 4: Cảm biến

**Cảm biến** (sensor) là trái tim của máy số. Nó là một bề mặt phủ hàng triệu phần tử nhạy sáng gọi là **photosite** (điểm ảnh vật lý). Mỗi photosite hứng được bao nhiêu sáng thì biến chừng đó thành tín hiệu điện.

Cảm biến có nhiều cỡ (full-frame, APS-C, Micro Four Thirds…). Cảm biến to thì hứng được nhiều sáng hơn, nên thường ít nhiễu hơn lúc thiếu sáng. Xem [Kích thước cảm biến](/gear/sensor-sizes).

Mà cảm biến không "thấy màu" trực tiếp đâu — phần lớn cảm biến phủ một lớp lọc màu (Bayer filter) xen kẽ đỏ-xanh lá-xanh lam. Rồi bộ xử lý mới tính ngược lại ra màu đúng cho từng điểm ảnh.

> [!NOTE]
> Phim ngày xưa đóng đúng vai cảm biến: một lớp hóa chất nhạy sáng tráng trên nhựa. Cách ghi sáng thì khác, nhưng vị trí trong hành trình ánh sáng thì y chang.

### Trạm 5: Bộ xử lý hình ảnh

Cảm biến ghi xong dữ liệu thô thì **bộ xử lý hình ảnh** (image processor) nhảy vào làm một loạt việc:

- Giải mã mẫu lọc màu thành màu thật
- Áp cân bằng trắng
- Khử nhiễu
- Tăng độ nét
- Nén dữ liệu

Nếu bạn chụp **JPEG**, mọi bước trên xảy ra ngay trong máy, bạn nhận về file hoàn chỉnh. Nếu bạn chụp **RAW**, bạn nhận dữ liệu "còn nguyên" và tự quyết hết mấy bước đó trong phần mềm hậu kỳ. Xem [RAW và JPEG](/gear/raw-vs-jpeg).

### Trạm 6: Thẻ nhớ và file

Qua bộ xử lý xong, file ảnh được ghi xuống **thẻ nhớ** (SD card, CFexpress…). Điện thoại thì dùng bộ nhớ trong thay cho thẻ rời.

## Mấy loại máy khác nhau ở đâu

Mọi máy đều chạy theo nguyên lý trên, nhưng cách xếp đặt các bộ phận khác nhau sinh ra các loại máy khác nhau:

| Loại | Đặc điểm nổi bật |
|---|---|
| **DSLR** | Có gương lật hắt ánh sáng lên ống ngắm quang học; gương bật lên lúc chụp. Nặng, pin trâu. |
| **Mirrorless** | Không gương, ống ngắm điện tử hoặc không có ống ngắm. Nhỏ hơn, lấy nét hiện đại hơn. |
| **Compact / Point-and-shoot** | Cảm biến nhỏ, ống kính liền không tháo được, tự động hóa cao. Tiện nhưng ít chỗ để chỉnh tay. |
| **Điện thoại** | Cảm biến rất nhỏ, bù lại bằng phần mềm xử lý mạnh (computational photography). Được cái lúc nào cũng trong túi. |

> [!TIP]
> Nếu bạn mới bắt đầu và còn phân vân chọn máy, ghé [Chọn máy ảnh đầu tiên](/gear/choosing-your-first-camera). Nhưng nhớ giùm: cái nguyên lý ở trang này dùng được cho mọi loại máy.

## Vậy sao phải bận tâm chuyện này?

Vì khi bạn biết ánh sáng đi đường nào, mỗi thông số tự nhiên thành ra có nghĩa, và lúc ảnh hỏng bạn truy ra nguyên nhân được ngay:

- Ảnh **tối quá?** Sáng bị thiếu đâu đó trên đường đi — khẩu quá hẹp, hoặc màn trập quá nhanh, hoặc ISO quá thấp.
- Ảnh **nhòe?** Màn trập mở quá lâu, chuyển động bị ghi lại hết.
- Hậu cảnh **không chịu mờ dù bạn muốn?** Khẩu chưa đủ rộng.
- Ảnh **sạn, nhiễu?** ISO quá cao — cảm biến khuếch đại tín hiệu yếu, mà khuếch đại luôn cả nhiễu điện.

Khỏi cần học thuộc lý thuyết — hiểu nguyên nhân với kết quả là đủ. Bước kế tiếp là [Tam giác phơi sáng](/foundations/exposure-triangle): nơi ba thông số khẩu độ, tốc độ màn trập, và ISO chụm lại để bạn cầm chúng như một.

## Thử tay một chút 📷

1. **Dựng lại camera obscura:** Kiếm một hộp carton cứng (hộp giày hoặc to hơn). Bịt kín mọi khe bằng băng dính tối. Chọc một lỗ kim đường kính chừng 1 mm ở một mặt. Vào phòng tối hoặc buổi đêm, chĩa mặt có lỗ ra cửa sổ hay bóng đèn sáng, ngó vào mặt trong đối diện — bạn sẽ thấy hình chiếu lên (lộn ngược). Đó là bản chất của mọi máy ảnh.

2. **Soi bộ phận trên máy thật:** Nếu có máy, tháo ống kính ra (nếu tháo được) rồi ngó vào buồng máy. Bạn sẽ thấy cảm biến (mảng vuông hoặc chữ nhật sáng bóng ở giữa). Ngó về phía ống kính thì thấy mấy cánh khẩu độ. Bấm nút chụp ở tốc độ chậm mà coi màn trập mở/đóng (làm ở nơi đủ sáng thôi, kẻo bụi lọt vào cảm biến).

3. **So cùng cảnh, khác máy:** Chụp cùng một vật (cuốn sách, cái cốc) bằng điện thoại, rồi bằng máy ảnh (nếu có), cùng điều kiện sáng. Zoom 100% rồi so xem nhiễu, độ nét viền, và cách ghi màu khác nhau cỡ nào.

## Vài chỗ hay vấp

- **Tưởng điện thoại với máy ảnh chạy nguyên lý khác nhau.** Chúng đi cùng một đường ánh sáng cả; điện thoại chỉ bù cái yếu của cảm biến nhỏ bằng phần mềm thôi.
- **Đặt nặng số megapixel.** Megapixel quyết định bạn in được khổ to tới đâu, chứ không phải chất lượng ảnh. Cảm biến to cho ảnh đẹp hơn ở ISO cao — cái đó còn quan trọng hơn nhiều trong vô số tình huống.
- **Không biết máy mình đang ở chế độ nào.** Máy có cả mớ chế độ (Auto, P, A, S, M…). Biết mình đang để chế độ gì và tại sao — đó là bước đầu để chụp có chủ đích.

## Tóm lại

- Mọi máy ảnh đều là một cái hộp tối có lỗ cho sáng vào và một bề mặt ghi sáng — đúng nguyên lý camera obscura từ thế kỷ X.
- Đường ánh sáng: **ống kính** (hội tụ) → **khẩu độ** (chỉnh lượng sáng) → **màn trập** (chỉnh thời gian) → **cảm biến** (ghi lại) → **bộ xử lý** (xử lý) → **file**.
- Điện thoại, compact, DSLR, mirrorless — tất cả cùng một nguyên lý, chỉ khác cỡ và cách xếp đặt.
- Hiểu đường đi này thì bạn chẩn được bệnh của ảnh: tối, nhòe, nhiễu, hậu cảnh không mờ — cái nào cũng có nguyên nhân cụ thể trên đường đó.

## Đọc tiếp

- [Tam giác phơi sáng](/foundations/exposure-triangle)
- [Khẩu độ](/foundations/aperture)
- [Tốc độ màn trập](/foundations/shutter-speed)
- [ISO & nhiễu](/foundations/iso)
- [Kích thước cảm biến](/gear/sensor-sizes)
- [RAW và JPEG](/gear/raw-vs-jpeg)
