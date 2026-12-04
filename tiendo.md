# Tiến độ — 04/12/2026

Chủ dự án đã xác nhận khởi tạo nền mới theo SMEE. Mã ứng dụng ở src/app, giao diện ở src/components và ảnh được phục vụ từ public/assets. index.html ở root là bản mẫu đối chiếu.

## Đã triển khai
- Next.js App Router với hai nhóm route cho website tiếng Việt và Payload Admin. Trang chủ dùng Server Component và next/image.
- Cấu hình Payload, collection tài khoản quản trị, REST API, PostgreSQL adapter và TypeScript strict.
- compose.yaml cấp PostgreSQL 16 riêng tại 127.0.0.1:55432. Bí mật sinh riêng cho local trong .env, được gitignore. Dữ liệu lưu trong volume của dự án.

## Chạy local
Từ Web_VWorld, chạy docker compose up -d postgres và npm ci sau khi có lockfile. Chạy npm run dev -- --hostname 127.0.0.1 để mở website và /admin. Người quản lý tự tạo tài khoản đầu tiên ở giao diện local.

## Phạm vi tiếp theo
Sau khi kiểm tra nền, triển khai quản trị nội dung, phân quyền chi tiết, draft/publish và kiểm thử giao diện theo kehoach.md. Trang chủ giai đoạn khởi tạo đọc nội dung từ component.
Runtime local đã tìm thấy: Node 24.22.3 trong bộ runtime Codex; dùng phiên bản này cho Next/Payload. PostgreSQL đã trả về accepting connections.

## Giao diện và kiểm tra nền
- Đã dựng bố cục xanh navy, ảnh thật làm trọng tâm, lộ trình ba năm, thư viện ảnh và FAQ mở rộng bằng bàn phím.
- Đã cài dependency, tạo package-lock.json, sinh import map và kiểu Payload, kiểm tra TypeScript thành công. Next.js 15.4.11, Payload 3.94.2.
- Adapter đã kết nối PostgreSQL và tạo schema local. Truy vấn danh sách tài khoản khi chưa đăng nhập nhận 403 đúng theo quyền cấu hình.
Build Next.js thành công. Bản xem thử chạy tại http://127.0.0.1:3100. Edge đã kiểm tra 390px và 1440px: trang chủ HTTP 200, ảnh chính tải được, không tràn ngang, điều hướng đến chương trình và thao tác mở FAQ thành công. Ảnh chụp lưu trong smee-release. /admin chuyển đến /admin/create-first-user và hiển thị biểu mẫu tạo quản trị viên đầu tiên.

## Website nhiều trang
- Đã tách sáu route Next.js, thêm tiêu đề và mô tả theo từng trang, dùng chung điều hướng và thông tin liên hệ.
- Đã cập nhật màu xanh nước biển theo logo. Trang hoạt động hiển thị ảnh theo ba nhóm tư liệu.
- Trang liên hệ cung cấp nút gọi và mở email soạn sẵn theo mục đích. Nội dung vẫn nằm trong mã giao diện. TypeScript đã kiểm tra thành công.
Edge đã xác nhận sáu route HTTP 200 ở 390 px và 1440 px, không tràn ngang. Đã kiểm tra ảnh chính, nút sang trang chương trình, phần hỏi đáp, liên kết gọi và đầu mục hợp tác. Bản xem thử Next.js chạy tại http://127.0.0.1:3100.

## Ảnh và bố cục trực quan
- Đã bổ sung 33 ảnh WebP vào năm album. Trang chủ có slide năm ảnh và dải nền ngang bảy ảnh, với nút tạm dừng và hỗ trợ chế độ giảm chuyển động.
- Các trang dùng ảnh kèm nội dung, khung ảnh và thẻ biểu tượng theo mục đích từng trang. Nguồn ảnh gốc, tên tệp, ảnh chuyển đổi và nơi sử dụng được ghi trong kehoach.md.
- Edge đã kiểm tra slide ảnh, nút tạm dừng, chế độ giảm chuyển động và năm album ở 390 px và 1440 px.
