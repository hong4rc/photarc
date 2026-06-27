---
title: Quy trình & quản lý tệp
description: Nhập ảnh an toàn, sao lưu 3-2-1, đặt tên thư mục hợp lý, chọn lọc và gắn nhãn — nền tảng để hậu kỳ không hỗn loạn.
---

# Quy trình & quản lý tệp

> **Bạn sẽ học được gì:** cách lôi ảnh từ thẻ nhớ vào máy mà không lo mất, sắp xếp thư mục sao cho vài năm sau vẫn tìm ra, và cái thói quen sao lưu giúp bạn không bao giờ khóc vì mất ảnh.

## Vì sao chuyện quản lý tệp lại đáng quan tâm

Hầu hết người mới học hậu kỳ là lao thẳng vô chỉnh màu cho đã. Rồi vài tháng sau, có cả nghìn tấm ảnh nằm vương vãi trong mấy thư mục tên kiểu "Ảnh 1", "Ảnh mới", "Ảnh chỉnh xong(2)" — và muốn tìm lại một tấm thì coi như bó tay.

Quản lý tệp nghe chán phèo, mình biết, nhưng nó là cái **nền móng**. Cứ thử tưởng tượng: chụp cả buổi xong, thẻ nhớ lăn ra hỏng trước khi kịp sao lưu — lúc đó không có phần mềm nào trên đời cứu bạn được đâu.

## Nhập ảnh (import)

### Đừng có chỉnh thẳng trên thẻ nhớ

Thẻ nhớ không phải chỗ để cất ảnh lâu dài. Cứ chép ảnh vào ổ cứng máy tính *trước đã*, rồi mới mở ra xem hay chỉnh.

### Nhập ảnh thì làm theo nếp này

1. **Cắm thẻ nhớ** vào (hoặc nối máy ảnh qua cáp USB).
2. **Mở phần mềm nhập** — Lightroom, Darktable, hay đơn giản là cửa sổ Finder/Explorer cũng xong.
3. **Chép hết file RAW/JPEG** vào thư mục đích. Khoan, đừng xóa gì trên thẻ ở bước này.
4. **Mở thử** vài chục file ngẫu nhiên trên máy coi có lành lặn không.
5. Chỉ khi chắc chắn file ngon lành — và đã sao lưu (xíu nữa nói) — thì mới xóa thẻ để xài tiếp.

> [!WARNING]
> Đừng bao giờ xóa thẻ nhớ ngay sau khi vừa chép xong. Chuyện chép lỗi giữa chừng nó xảy ra chẳng báo trước đâu. Kiểm tra trước, xóa sau — luôn luôn vậy.

## Sao lưu — quy tắc 3-2-1

**Quy tắc 3-2-1** là cái chuẩn mà cả ngành dùng:

- **3** bản sao của dữ liệu.
- Trên **2** loại phương tiện khác nhau.
- **1** bản để ở chỗ khác về địa lý (ngoài nhà, hoặc trên cloud).

Cho dễ hình dung:
- Bản 1: Ổ cứng trong máy tính.
- Bản 2: Ổ cứng ngoài (external HDD/SSD).
- Bản 3: Cloud — Google Drive, Backblaze, hay dịch vụ tương tự.

> [!TIP]
> Bạn không cần một hệ thống hoàn hảo ngay từ ngày đầu đâu. Cứ bắt đầu với 2 bản (máy tính + ổ cứng ngoài) — đã hơn đứt 1 bản rồi. Cloud thì thêm sau cũng được.

Sao lưu thì phải **đều và tự động**. Cái ổ cứng ngoài mà cắm vào nhưng chẳng bao giờ chép thêm ảnh — thì nó chỉ là cục chặn giấy thôi.

## Đặt tên & sắp xếp thư mục

Không có cách nào là duy nhất đúng, nhưng có vài nguyên tắc đáng theo:

**Nguyên tắc 1: Dùng ngày theo chuẩn ISO (YYYY-MM-DD)**

Kiểu này hay ở chỗ máy tính tự sắp thư mục theo đúng thứ tự thời gian khi bạn sắp theo tên.

**Ví dụ một cấu trúc:**

```
Ảnh/
├── 2025/
│   ├── 2025-03-15_Tết-gia-đình/
│   ├── 2025-06-20_Đà-Lạt-tuần-trăng-mật/
│   └── 2025-09-01_chân-dung-bạn-Minh/
└── 2026/
    ├── 2026-01-10_phố-cổ-Hội-An/
    └── 2026-06-27_buổi-sáng-công-viên/
```

**Nguyên tắc 2: Tên thư mục phải nói được nó chứa gì**

`2025-06-20_Đà-Lạt` thì dễ tìm hơn `Ảnh 47` nhiều. Ba năm sau bạn sẽ thầm cảm ơn chính mình của hôm nay.

**Nguyên tắc 3: Đừng đổi tên file RAW gốc lung tung (hoặc đổi thì đổi có hệ thống)**

File RAW từ máy ra thường có tên kiểu `DSC_0421.NEF` hay `IMG_3892.CR3`. Bạn giữ nguyên cũng được (chỉ cần bỏ vào thư mục đặt tên rõ ràng là ổn), hoặc đổi theo quy tắc kiểu `YYYYMMDD_0001.NEF`. Chỉ đừng đổi tùy hứng — về sau muốn truy ngược lại sẽ rối.

## Chọn lọc — gắn sao, dán nhãn, loại bớt

Chụp xong một buổi là bạn có 200–500 tấm. Đâu phải tấm nào cũng đáng để ngồi chỉnh. Chọn lọc (culling) là một kỹ năng riêng, và nó tiết kiệm cho bạn khối thời gian.

**Cứ chọn lọc theo cách đơn giản này:**

1. **Vòng 1 — loại nhanh:** lướt qua từng tấm, tấm nào hỏng rõ thì gắn nhãn X (loại), còn lưỡng lự thì bỏ qua. Mục tiêu vòng này là dọn mấy tấm chắc chắn bỏ — nhòe, mắt nhắm, bố cục thất bại hoàn toàn.
2. **Vòng 2 — chọn ra mấy tấm ngon nhất:** trong số còn lại, gắn sao (★ hoặc ★★★) cho mấy tấm bạn thật sự muốn chỉnh.
3. **Chỉ chỉnh mấy tấm có sao.** Đừng tham chỉnh hết cả mớ.

Phần mềm nào cũng có hệ thống đánh dấu na ná nhau:

| Lightroom | Darktable | Nghĩa là |
|---|---|---|
| Cờ Pick (P) | Màu xanh | Sẽ chỉnh |
| Không cờ | Không màu | Còn lưỡng lự |
| Cờ Reject (X) | Màu đỏ | Loại |
| 1–5 sao | 1–5 sao | Mức độ ưu tiên |

> [!NOTE]
> Đừng ngại "loại" ảnh nha — tấm bị gắn nhãn Reject không bị xóa ngay đâu. Hầu hết phần mềm chỉ giấu nó đi thôi; cần thì lôi lại được. Còn xóa hẳn khỏi ổ cứng là một bước riêng, và cũng hoàn tác được.

## Catalog và thư viện

**Catalog** (Lightroom) hay **Library** (Capture One) thực chất là một cái database lưu thông tin về ảnh của bạn: file nằm ở đâu, đã chỉnh những gì, metadata, nhãn, sao. Điểm cần nhớ: *catalog không chứa file ảnh* — nó chỉ giữ con trỏ và lịch sử chỉnh sửa.

Nghĩa là sao?

- Nếu bạn tự tay dời file ảnh đi mà không báo cho phần mềm — phần mềm mất dấu luôn (broken link).
- Catalog cũng cần được sao lưu, chứ không phải mỗi file ảnh.

**Darktable** thì chơi kiểu khác: mỗi tấm có một file `.xmp` đi kèm, lưu thông tin chỉnh sửa ngay bên cạnh file RAW. Cách này tiện hơn khi bạn đổi máy hay đổi phần mềm.

## Sao lưu xong rồi mới xóa thẻ

Thẻ nhớ là chỗ dễ mất dữ liệu nhất:

- Thẻ hỏng vật lý (rớt, va đập, dính nước).
- File bị ghi đè khi bạn cứ chụp tiếp trên cái thẻ chưa nhập.
- Thẻ rơi mất hoặc thất lạc.

**Nguyên tắc đơn giản:** thẻ chỉ được format lại khi ảnh đã có ít nhất 2 bản sao trên 2 thiết bị khác nhau.

## Thực hành 📷

1. Dựng sẵn một cấu trúc thư mục cho 3 tháng tới (dù chưa có buổi chụp nào — cứ tập đặt tên trước cho quen tay).
2. Lục lại máy tính hiện tại: có tấm nào đang chỉ tồn tại đúng 1 bản duy nhất không? Có thì sao lưu liền.
3. Thử chọn lọc: lấy đại 50 tấm, gắn sao/nhãn trong 10 phút. Coi cuối cùng bạn giữ lại được bao nhiêu phần trăm.

## Sai lầm thường gặp

- **Chỉnh ảnh thẳng trên thẻ nhớ.** Liều lắm — thẻ có thể rớt kết nối bất cứ lúc nào.
- **Sao lưu "trong đầu"** — kiểu "để rồi tính sau". Sao lưu phải tự động hóa hoặc thành phản xạ, chứ "để sau" là toi.
- **Thư mục cứ tên "Ảnh mới" suốt đời.** Sáu tháng sau "mới" còn nghĩa lý gì nữa?
- **Quên sao lưu catalog.** File ảnh lành mà mất catalog = mất sạch lịch sử chỉnh sửa.
- **Xóa thẻ ngay sau khi chép, chưa kiểm tra gì.** Đừng dại.

## Tóm lại

- Chép ảnh vào máy trước, kiểm tra file lành, rồi mới xóa thẻ.
- Quy tắc **3-2-1**: 3 bản sao, 2 loại phương tiện, 1 bản để ngoài nhà/cloud.
- Đặt tên thư mục theo **YYYY-MM-DD + mô tả** để nó tự sắp theo thời gian.
- Chọn lọc (culling) trước khi chỉnh — chỉ chỉnh mấy tấm đáng công.
- Catalog/thư viện cũng phải được sao lưu.

## Trang liên quan

- [Hậu kỳ — Tổng quan](/post-processing/)
- [Nguyên tắc chỉnh sửa](/post-processing/editing-fundamentals)
- [RAW và JPEG](/gear/raw-vs-jpeg)
- [Quy trình thực địa](/shooting/field-workflow)
