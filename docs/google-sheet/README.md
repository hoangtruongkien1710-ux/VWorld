# Lưu form đăng ký vào Google Sheet

> **Trạng thái 08/12/2026:** đã bật trên máy dev (link trong `.env.local`, không commit). Trên VPS chưa đặt `GOOGLE_SCRIPT_URL`; sẽ đặt khi cập nhật VPS.

form "Đăng ký tham gia" trên trang `/lien-he` lưu vào Google Sheet của công ty, không gửi email.

Luồng: trình duyệt → `POST /dang-ky/gui` (máy chủ website) → Google Apps Script (ứng dụng web, mã ở `Code.gs` cùng thư mục) → trang tính "Đăng ký".

- URL ứng dụng web chỉ nằm trên máy chủ (biến `GOOGLE_SCRIPT_URL`), không đưa ra trình duyệt, không commit vào Git.
- Chưa đặt URL thì form vẫn kiểm tra dữ liệu, nhưng khi gửi sẽ báo thật: "Chức năng gửi đăng ký đang được kích hoạt, vui lòng gọi 0972 669 883 để được tư vấn". Form không giả vờ gửi thành công.
- Mục "Hợp tác" của form đã bỏ (09/12/2026), thay bằng "Gửi hồ sơ online" (xem mục 5).

## 1. Tạo Sheet và Apps Script (chủ dự án tự làm, một lần)
1. Đăng nhập tài khoản Google của công ty, tạo Google Sheet mới, ví dụ "Đăng ký tư vấn V World".
2. Trong Sheet, mở **Tiện ích mở rộng (Extensions) > Apps Script**. Xóa mã mẫu, dán toàn bộ nội dung file `Code.gs`, rồi bấm **Lưu**.
3. Chọn hàm `setup` ở thanh trên, bấm **Chạy (Run)** và cho phép quyền khi Google hỏi. Hàm này tạo trang tính "Đăng ký" cùng dòng tiêu đề.
4. Đặt khóa bí mật (tùy chọn, nên làm):
   - Vào **Cài đặt dự án** (biểu tượng bánh răng) > **Thuộc tính tập lệnh (Script properties)**.
   - Thêm thuộc tính tên `SECRET`, giá trị là một chuỗi ngẫu nhiên dài do bạn tự đặt.
   - Website sẽ gửi chuỗi này kèm dữ liệu. Sai chuỗi thì Apps Script không ghi.
5. Triển khai ứng dụng web:
   - Mở **Triển khai (Deploy) > Triển khai mới (New deployment)**, chọn loại **Ứng dụng web (Web app)**.
   - Thực thi dưới tên: **Tôi (Me)**.
   - Ai có quyền truy cập: **Bất kỳ ai (Anyone)**.
   - Bấm Triển khai rồi copy **URL ứng dụng web**. URL này kết thúc bằng `/exec`.
6. Thử Apps Script:
   - Chọn hàm `testSubmit`, bấm Chạy. Sheet phải có thêm một dòng thử; xóa dòng đó sau khi kiểm tra.
   - Mở URL `/exec` trên trình duyệt sẽ thấy `{"ok":true,"service":"vworld-register"}`.

## 2. Gắn URL vào website trên VPS
File môi trường thật của website là `/home/vworld/config/app.env` (quyền 600, dịch vụ `vworld.service` đọc qua `EnvironmentFile`). Đăng nhập VPS bằng root, mở file đó và thêm:

```bash
nano /home/vworld/config/app.env
# thêm 2 dòng (dòng SECRET chỉ khi đã đặt ở bước 4):
GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/.../exec
GOOGLE_SCRIPT_SECRET=chuoi-bi-mat-giong-buoc-4
```

Sau đó khởi động lại dịch vụ (không cần build lại vì biến được đọc lúc chạy):

```bash
systemctl restart vworld
```

Nếu đồng thời có code mới thì chạy `vworld-deploy`, lệnh này cũng khởi động lại dịch vụ.

Không dán URL hoặc SECRET vào chat, Git hay nơi công khai. Ai có URL (và SECRET, nếu có) đều ghi được dữ liệu vào Sheet.

## 3. Kiểm tra trên website
1. Mở `/lien-he`, điền đủ các ô bắt buộc, tích ô đồng ý, rồi bấm **Gửi đăng ký**.
2. Website phải hiện "Đã gửi đăng ký, Công ty sẽ liên hệ với bạn sớm", và Sheet có thêm một dòng. Xóa dòng thử sau khi kiểm tra.
3. Nếu website báo lỗi, xem log mã lỗi bằng `journalctl -u vworld -n 50`. Log chỉ ghi mã lỗi, không ghi dữ liệu người đăng ký. Các nguyên nhân thường gặp:
   - URL sai hoặc chưa triển khai với quyền "Bất kỳ ai".
   - SECRET hai bên không khớp (Apps Script trả `unauthorized`).

## 4. Cập nhật mã Apps Script
Sau mỗi lần sửa `Code.gs`:
1. Dán lại mã vào Apps Script.
2. Mở **Triển khai > Quản lý triển khai**, bấm **Sửa** (bút chì), chọn **Phiên bản: Phiên bản mới**, rồi bấm Triển khai.

Làm như vậy thì URL `/exec` giữ nguyên, không phải sửa `app.env`. Nếu chọn "Triển khai mới" thì sẽ có URL mới, phải cập nhật `GOOGLE_SCRIPT_URL` rồi restart dịch vụ.

## 5. Bảo vệ dữ liệu
- Sheet chứa thông tin cá nhân của học sinh và phụ huynh: họ tên, ngày sinh, địa chỉ, số điện thoại.
- Chỉ chia sẻ Sheet cho nhân sự công ty cần dùng. Không bật "Bất kỳ ai có đường liên kết".
- Cột "Trạng thái xử lý" mặc định là "Mới". Nhân sự cập nhật cột này khi đã liên hệ.

## Chống spam phía website
- Ô bẫy ẩn `website`: nếu có giá trị, website trả "thành công" giả và không gửi đi.
- Mỗi IP gửi tối đa 5 lần mỗi giờ. Giới hạn lưu trong bộ nhớ tiến trình, nên đặt lại khi restart.
- Có giới hạn độ dài từng ô và làm sạch ký tự điều khiển.
- Kiểm tra số điện thoại Việt Nam và ngày sinh hợp lý.
- Chặn gửi từ trang web khác: Origin phải trùng với tên miền website.
- Khi gọi Apps Script: chờ tối đa 15 giây, thử lại một lần nếu lỗi mạng.

## 5. Hồ sơ đính kèm trong form đăng ký (thêm 09/12/2026)
Form đăng ký ở `/lien-he` có ô **Hồ sơ đính kèm** (không bắt buộc): ảnh JPG/PNG/WebP, PDF hoặc Word, cả bộ tối đa 60 tệp, mỗi tệp 12MB, tổng 100MB (website tự chia thành nhiều đợt ≤ 14MB vì Nginx giới hạn 20MB mỗi yêu cầu; các đợt gom vào một thư mục theo `uploadId`, tạm nhớ 6 giờ trong CacheService). Có thể chọn tệp lẻ hoặc **cả thư mục** (nút "Chọn cả thư mục", máy tính; giữ nguyên thư mục con trên Drive, tối đa 4 cấp, tự bỏ tệp không phải ảnh/PDF/Word). Nút "Gửi hồ sơ online" ở trang Hồ sơ và hỗ trợ dẫn về form này.
Luồng: trình duyệt → `POST /dang-ky/gui` (multipart; máy chủ kiểm tra đuôi, dung lượng, chữ ký byte đầu tệp) → cùng `GOOGLE_SCRIPT_URL` → Apps Script ghi dòng vào Sheet **và** lưu tệp vào Google Drive, rồi ghi link thư mục vào cột cuối **"Link hồ sơ"** của dòng đó (bấm là mở xem).

Lưu ở Drive mà không lưu trên VPS: cán bộ mở thẳng trên Drive, có sao lưu của Google, VPS không giữ giấy tờ cá nhân.

Việc chủ dự án làm một lần (cùng Apps Script đang dùng, **URL `/exec` giữ nguyên**):
1. Dán lại toàn bộ `Code.gs` mới vào Apps Script, bấm Lưu.
2. **Cài đặt dự án > Thuộc tính tập lệnh > Thêm thuộc tính**: tên `HOSO_FOLDER_ID`, giá trị là đoạn mã nằm sau `/folders/` trong link thư mục lưu hồ sơ trên Drive (bỏ phần `?usp=sharing`). Không đặt thì script tự tạo thư mục "Hồ sơ đăng ký online" ở Drive của tài khoản chạy script. Không commit mã này vào Git.
3. Chọn hàm `setupHoso`, bấm **Chạy**, cấp thêm quyền **Google Drive** khi Google hỏi. Hàm cũng thêm tiêu đề cột "Link hồ sơ" vào trang tính "Đăng ký" đã có.
4. **Triển khai > Quản lý triển khai > Sửa > Phiên bản mới**.
5. Thư mục hồ sơ chỉ chia sẻ cho nhân sự công ty, **không** để chế độ công khai.

Mỗi học viên có một thư mục con `yyyyMMdd-HHmmss_Họ tên_SĐT` chứa các tệp đánh số `01_`, `02_`… Đăng ký không kèm tệp thì cột "Link hồ sơ" để trống. Chưa cập nhật Apps Script thì đăng ký có tệp sẽ lỗi hoặc không lưu tệp, nên cập nhật trước khi deploy.
Nginx trên VPS vẫn để 20MB mỗi yêu cầu, không cần đổi. Dung lượng Drive của tài khoản công ty có hạn (đã dùng khoảng 23,5/30 GB lúc 09/12/2026): hồ sơ 100MB mỗi học viên sẽ đầy nhanh, nên nâng gói Google One hoặc dọn Drive.
