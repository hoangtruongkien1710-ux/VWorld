# Bộ kinh nghiệm làm website

Rút ra từ dự án website doanh nghiệp V World Group (12/2026), viết lại để dùng cho website khác.

| Tệp | Nội dung | Đọc khi |
|---|---|---|
| [01-UI.md](01-UI.md) | Màu, chữ, khoảng cách, nút, ảnh, hiệu ứng | Bắt đầu thiết kế hoặc sửa giao diện |
| [02-UX.md](02-UX.md) | Điều hướng, điện thoại, form, nội dung, cách làm việc với khách | Lên cấu trúc trang, viết nội dung |
| [04-UI-MAU-KHOI.md](04-UI-MAU-KHOI.md) | Mẫu kèm mã: hero, slide ảnh, ảnh xếp chồng, khối giới thiệu, hiện dần | Muốn web đẹp giống V World |
| [03-KY-THUAT-VA-VPS.md](03-KY-THUAT-VA-VPS.md) | Công nghệ, cấu trúc mã, bảo mật, SEO, đưa lên VPS, lỗi hay gặp | Code và triển khai |
| [SEO.md](SEO.md) | SEO kỹ thuật, từ khóa, tiêu đề/mô tả, Search Console, Analytics, lộ trình A→Z | Trước khi mở web cho Google và khi theo dõi sau đó |

## Cách dùng cho website mới
1. Chép cả thư mục `kinh-nghiem-web` vào dự án mới.
2. Nhắn Claude: "Đọc các tệp trong thư mục kinh-nghiem-web rồi làm website cho tôi theo đó." Kèm theo: tên công ty, logo, màu mong muốn, ảnh thật, tài liệu nội dung, tên miền, thông tin liên hệ.
3. Màu, tên, số liệu trong các tệp này là ví dụ của V World Group. Dự án mới phải thay bằng của khách mới.

## Thứ tự làm một website
1. Thu thập nội dung và ảnh thật từ khách. Chốt danh sách trang.
2. Chốt phong cách (màu chủ đạo, màu nút, font) trên trang chủ trước, rồi mới làm trang con.
3. Làm trang con bằng khối dùng chung.
4. Làm form, tin tức, quản trị.
5. Kiểm tra trên điện thoại và máy tính.
6. Đưa lên VPS ở chế độ chặn Google, gửi khách xem.
7. Gắn tên miền, HTTPS, rồi mới mở cho Google.

## Danh sách cần hỏi khách ngay từ đầu
- Tên công ty viết chính xác, logo (tệp gốc), địa chỉ, điện thoại, email, Facebook, YouTube, Zalo, mã số thuế.
- Tài liệu nội dung. Những từ **không được** viết (ví dụ cam kết, "học bổng", "chính quy"…).
- Ảnh thật, kèm tên sự kiện, địa điểm. Ảnh có quyền sử dụng không (watermark báo chí, logo công ty khác).
- Form đăng ký gửi về đâu: Google Sheet, email hay trang quản trị.
- Ai đăng bài sau này, có cần trang quản trị không.
- Tên miền và VPS: đã có chưa, ai giữ tài khoản.
