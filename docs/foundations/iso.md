---
title: ISO & nhiễu
description: Hiểu ISO là gì, tại sao tăng ISO gây nhiễu, khi nào nên tăng, và cách giảm nhiễu trong hậu kỳ mà không mất chi tiết.
---

# ISO & nhiễu

> Cuối bài này bạn sẽ hiểu ISO thực sự làm gì (và không làm gì), vì sao kéo ISO lên là ảnh sạn hơn, lúc nào thì cứ mạnh dạn tăng, và tại sao cái nỗi sợ "ISO cao" mà ai cũng nghe kể thật ra đã lỗi thời với máy bây giờ.

**Cần biết trước:** [Tam giác phơi sáng](/foundations/exposure-triangle)

![Ảnh ở ISO 100 sạch mịn, ISO 1600 bắt đầu có hạt, ISO 12800 nhiều nhiễu](/images/diagrams/iso-noise.svg)

## Cứ nghĩ tới cái micro karaoke

Bạn để ý cái micro karaoke chưa? Giọng thật của bạn là tín hiệu gốc. Bạn vặn volume to lên — giọng nghe to hơn thật đấy, nhưng cái tiếng rè, tiếng ồn lục bục trong phòng cũng to lên theo. Vặn càng to, cái đám tạp âm đó càng lộ.

ISO trong máy ảnh y chang vậy. Cảm biến nhận được tín hiệu ánh sáng — mạnh hay yếu là tùy lúc đó sáng nhiều hay sáng ít. **ISO** chính là cái núm "vặn to" tín hiệu đó lên:

- ISO 100: vặn nhẹ nhất — đủ sáng thì ảnh đẹp, sạn ít nhất.
- ISO 1600: vặn mạnh hơn — chụp được chỗ thiếu sáng, nhưng sạn bắt đầu lộ.
- ISO 12800: vặn hết cỡ — chui được vào chỗ tối thui vẫn ra ảnh, đổi lại sạn rõ hẳn.

> [!IMPORTANT]
> Có một chuyện hay bị hiểu nhầm: **tăng ISO làm ảnh sáng hơn**, nhưng nó không tự "đẻ" ra ánh sáng. Nó chỉ khuếch đại cái tín hiệu đã có thôi — và khuếch đại luôn cả **nhiễu điện tử** vốn lúc nào cũng lẩn quẩn trong cảm biến. Đó cũng là lý do bạn chụp thiếu sáng rồi về nhà kéo sáng lên trong hậu kỳ thì ảnh vẫn sạn — bản chất cũng là vặn to một tín hiệu yếu mà thôi.

## ISO cũng đi theo thang stop

Giống hai cái vòi kia, ISO cũng nhảy theo stop — cứ nhân đôi là sáng thêm 1 stop:

| ISO | Đặc điểm |
|---|---|
| 100 | Base ISO — sạch nhất, đẹp nhất |
| 200 | — |
| 400 | Máy cảm biến nhỏ bắt đầu thấy sạn nhẹ |
| 800 | — |
| 1600 | Sạn rõ hơn, nhưng máy ngon vẫn ổn |
| 3200 | — |
| 6400 | Sạn kha khá, mà mirrorless full-frame vẫn xài tốt |
| 12800+ | Sạn nhiều, để dành lúc hết đường mới đụng tới |

Máy bây giờ còn có thêm **ISO mở rộng** (kiểu 51200, 102400). Mấy mức này thường là máy xử lý bằng phần mềm cho ra chứ không phải khuếch đại phần cứng thuần túy, nên đừng quá tin con số.

## Nhiễu rốt cuộc là cái gì?

**Nhiễu** (noise) trong ảnh số là mấy biến động lung tung về độ sáng và màu ở từng điểm ảnh — zoom vào là thấy lấm tấm như sạn, hoặc mấy chấm màu nhảy múa lộn xộn. Nó có hai kiểu, mà phân biệt được thì bạn sẽ thấy chuyện khử nhiễu dễ hiểu hơn nhiều.

Kiểu thứ nhất là **nhiễu độ sáng** (luminance noise) — mấy hạt sáng tối li ti, nhìn na ná hạt phim ngày xưa. Cái này nhiều khi chấp nhận được, thậm chí có người còn thích vì nó cho cái cảm giác "phim cổ", hoài niệm.

Kiểu thứ hai khó ưa hơn: **nhiễu màu** (chroma noise) — mấy chấm xanh đỏ tím nhảy ra ngẫu nhiên, rõ nhất ở vùng tối. Cái này trông giả, nên ai cũng muốn dẹp. Đó là lý do máy và phần mềm thường tay nặng với nhiễu màu hơn nhiều so với nhiễu sáng.

## Base ISO — chỗ đẹp nhất để xuất phát

Mỗi cảm biến đều có một **base ISO** (ISO nền) — thường là 100 hoặc 200. Đây là mức cảm biến chạy ở chất lượng gốc, chưa bị vặn to thêm gì cả. Và ở đúng chỗ này bạn được hưởng những thứ ngon nhất:

- Dải tương phản động (dynamic range) rộng nhất.
- Sạn ít nhất.
- Màu chuẩn nhất.

Nên cứ nhớ đơn giản: hễ đủ sáng thì **bắt đầu từ base ISO**, chỉ kéo lên khi thật sự cần.

> [!NOTE]
> Có một số máy (thường là dòng thiên về quay phim) chơi kiểu **dual native ISO** — tức là có tới hai mức ISO nền chứ không phải một. Mức nền thứ hai nằm đâu đó giữa dải ISO; tới đúng mức đó thì cảm biến cho ảnh sạch hơn so với việc bạn đẩy ISO bằng khuếch đại thường lên tới cùng con số. Nếu máy bạn có món này, đáng để tìm hiểu hai mức đó nằm ở đâu để xài cho đúng.

## Trong tam giác phơi sáng, ISO là vòi chữa cháy

Nhớ cái thứ tự suy nghĩ lúc chụp không? ISO nên là cái vòi bạn đụng tới **sau cùng**, sau khi đã chỉnh hai vòi kia:

1. **Khẩu độ** trước — theo ý đồ, muốn hậu cảnh mờ hay rõ.
2. **Tốc độ màn trập** kế — đủ để đóng băng (hoặc làm nhòe) chuyển động theo ý, và đủ nhanh để khỏi rung tay.
3. **Vẫn còn thiếu sáng?** Lúc này mới tăng ISO.

Vì sao để nó sau cùng? Vì hai vòi kia có "tác dụng phụ" mà bạn *muốn* — mờ hậu cảnh, đóng băng hay nhòe chuyển động, toàn thứ làm ảnh đẹp hơn. Còn ISO thì tác dụng phụ chỉ có mỗi nhiễu, mà nhiễu thì chẳng ai chủ động muốn thêm vào ảnh cả.

Nói vậy thôi, đây là **kinh nghiệm thực tế chứ không phải luật**. Nhiều lúc đời nó dồn bạn vào thế phải chọn: hoặc ảnh nhòe (vì tốc quá chậm), hoặc ảnh nhiễu (vì ISO cao). Mà nói thật, một tấm hơi sạn nhưng nét thì còn cứu được, chứ một tấm phơi sáng đẹp mà nhòe nhoẹt thì coi như bỏ.

> [!TIP]
> Lúc phân vân thì tự hỏi nhanh: *"Tăng ISO thêm 1 stop thì sạn thêm bao nhiêu? Hạ tốc thêm 1 stop thì rủi ro nhòe/rung bao nhiêu?"* — rồi chọn cái nào ít phá ảnh hơn. Đơn giản vậy thôi.

## Nỗi sợ "ISO cao" — chuyện của ngày xưa rồi

Mấy cái máy trước 2010 thì đúng là ISO 1600 đã sạn tới mức khó xài. Cũng từ đó mà đẻ ra hàng loạt "quy tắc" kiểu "đừng bao giờ quá ISO 800", và đám quy tắc đó cứ truyền miệng tới tận giờ.

Mà thực tế bây giờ khác hẳn:

- Mirrorless full-frame đời mới (Sony A7 IV, Nikon Z6 III, Canon R6 Mark II…) cho ISO 6400 ngon lành, ISO 12800 vẫn thừa đẹp để đăng mạng.
- Máy APS-C như Fujifilm X-T5, Sony A6700 thì ISO 3200–6400 vẫn dùng tốt.
- Điện thoại xịn đời 2024–2025 còn dùng AI khử nhiễu siêu tốt, nhiều khi chụp thiếu sáng còn ăn đứt mấy máy crop đời cũ.

Tóm lại, **quy tắc cũ không còn đúng với máy mới**. Cách hay nhất là tự thử máy của chính bạn: chụp một loạt ở ISO 3200, 6400, 12800 rồi zoom 100% vào mà soi. Cái ngưỡng bạn thấy "ổn" mới là con số thật — của riêng cái máy đó với con mắt của bạn, chứ không phải con số ai đó phán trên mạng.

## Lỡ chụp ISO cao thì hậu kỳ cứu được khá nhiều

Lỡ tay chụp ISO quá cao cũng đừng buồn, về nhà còn gỡ được kha khá.

Phần mềm thường (Lightroom, Capture One, Darktable) có thanh "Noise Reduction", hoặc tách riêng "Luminance" và "Color". Kéo lên thì sạn bớt, nhưng kéo mạnh quá thì chi tiết nhỏ cũng mờ theo — nên cứ vừa phải.

Còn phần mềm AI (Lightroom Denoise AI, DxO DeepPRIME, Topaz DeNoise AI) thì là một câu chuyện khác hẳn. Nó dùng mô hình học sâu để phân biệt đâu là sạn đâu là chi tiết thật, nên giữ được lông, tóc, kết cấu vải tốt hơn nhiều so với cách cũ. Nếu bạn hay chụp thiếu sáng, đây là khoản đáng bỏ tiền.

> [!NOTE]
> Ảnh **RAW** khử nhiễu tốt hơn **JPEG** nhiều — vì JPEG đã bị máy nén và xử lý sẵn, mất bớt thông tin cần để tách sạn ra khỏi chi tiết. Đây là một trong những lý do nên chụp RAW khi vào chỗ tối. Nói kỹ hơn ở [RAW và JPEG](/gear/raw-vs-jpeg).

## Auto ISO — người bạn đồng hành rất đời

Trong phần lớn tình huống thực tế, **Auto ISO** là lựa chọn vừa khôn vừa tiện — nhất là khi ánh sáng thay đổi liên tục (đám tiệc trong nhà, hay chụp ngoài trời lúc giờ vàng đang tắt dần). Bạn lo nghĩ ý đồ, máy lo chuyện ISO.

Mà để nó làm việc tử tế thì set ba thứ này:

- **ISO tối thiểu:** 100 hoặc 200 (base ISO).
- **ISO tối đa:** đặt đúng cái ngưỡng bạn chấp nhận được trên máy mình (nhớ thử trước nhé).
- **Tốc độ tối thiểu:** theo quy tắc 1/tiêu cự, hoặc tốc đủ để khóa chủ thể đang chuyển động.

Set xong ba cái đó là máy sẽ giữ ISO thấp nhất có thể, chỉ kéo lên khi thiếu sáng tới mức chạm ngưỡng tốc tối thiểu, và không bao giờ vượt cái trần bạn cho phép. Bạn nắm khẩu độ với "ngưỡng chất lượng", phần còn lại máy lo.

## Thử tay một chút 📷

1. **Vẽ bản đồ nhiễu của máy bạn:** chụp cùng một cảnh (chọn cảnh có vùng tối — mặt bàn sẫm, tường xám) ở ISO 100, 400, 800, 1600, 3200, 6400, 12800. Giữ độ sáng tổng không đổi (chỉnh tốc/khẩu để bù lại). Rồi zoom 100% vào vùng tối, nhìn sạn tăng dần. Tới mức nào bạn thấy "thôi tới đây là quá rồi" — đó là ngưỡng của máy bạn.

2. **ISO chọi với tốc độ trong chỗ tối:** vào phòng tối tối (đèn ngủ, ánh nến). Chụp bàn tay mình hai kiểu: (a) ISO 800, 1/15 giây — sẽ nhòe vì rung tay; (b) ISO 6400, 1/125 giây — sạn nhưng nét. Tấm nào "xài được" hơn? Tùy mức sạn của máy bạn và bạn định làm gì với ảnh.

3. **Thử AI khử nhiễu:** nếu xài Lightroom, lấy một tấm ISO cao import vào, chọn rồi bấm "Denoise" (hoặc trong Develop, bấm "Enhance"). So trước với sau, nhớ zoom vào mấy chỗ chi tiết nhỏ như sợi lông, thớ vải.

## Vài chỗ hay vấp

- **Khư khư ISO 100 mọi lúc vì nghĩ "ISO thấp là ngon".** Nếu vì vậy mà tốc tụt xuống 1/15 giây trong khi bạn cầm tay hoặc chủ thể đang động đậy, ảnh nhòe còn tệ hơn cả sạn ISO cao.
- **Để Auto ISO không đặt trần.** Máy sẽ vô tư đẩy lên ISO 51200 lúc chẳng cần. Luôn đặt cái trần hợp với máy bạn.
- **Tin rằng ISO 1600 là "quá cao" với mọi máy.** Quy tắc cũ không áp cho máy mới — cứ tự thử máy mình rồi tính.
- **Chụp thiếu sáng rồi tính kéo lên hậu kỳ thay vì tăng ISO ngay lúc chụp.** Kéo sáng ảnh RAW lên mấy stop thì sạn cũng y như ISO cao, mà lại mất dải tương phản động. Thà chỉnh ISO cho đúng ngay từ đầu.

## Tóm lại

- **ISO** là mức khuếch đại tín hiệu cảm biến. Cao hơn = sáng hơn trong chỗ tối, đổi lại **nhiễu** nhiều hơn.
- Dãy theo stop: 100 → 200 → 400 → 800 → 1600 → 3200 → 6400…
- **Base ISO** (thường 100) cho chất lượng ngon nhất — cứ xuất phát từ đây.
- ISO là vòi **chữa cháy** — đụng tới sau khẩu độ và tốc độ màn trập.
- Máy đời mới xử lý ISO cao tốt hơn máy cũ nhiều — tự thử để biết giới hạn của máy bạn.
- **Auto ISO** có đặt trần và tốc tối thiểu là lựa chọn rất đời cho nhiều tình huống.
- Ảnh **RAW** cho phép khử nhiễu hậu kỳ tốt hơn JPEG; phần mềm AI khử nhiễu thì hiệu quả khỏi bàn.

## Đọc tiếp

- [Tam giác phơi sáng](/foundations/exposure-triangle)
- [Khẩu độ](/foundations/aperture)
- [Tốc độ màn trập](/foundations/shutter-speed)
- [RAW và JPEG](/gear/raw-vs-jpeg)
- [Các chế độ máy](/shooting/camera-modes)
- [Hậu kỳ cơ bản](/post-processing/editing-fundamentals)
