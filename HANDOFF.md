# HANDOFF — bàn giao cho phiên/tài khoản Claude mới (cập nhật 09/12/2026)

Đọc theo thứ tự: tệp này → `CLAUDE.md` (stack, quy tắc bắt buộc) → `kinhnghiem.md` (quy ước giao diện) → `tiendo.md` (nhật ký chi tiết từng đợt) → `DEPLOY.md` (VPS).
Tệp này **không chứa bí mật**: không ghi link Apps Script, mật khẩu, khóa. Đừng thêm vào.

## 1. Tình trạng hiện tại
- Website thật: **https://vworldgroup.vn** (cả `www`), VPS 103.180.134.181, Nginx + HTTPS Let's Encrypt (certbot đã cài).
- **Đã mở index (09/12/2026)**: `SITE_URL=https://vworldgroup.vn`, `SITE_INDEXING=on`. Tin tức vẫn noindex (dữ liệu mẫu), xem DEPLOY.md.
- GitHub: https://github.com/hoangtruongkien1710-ux/VWorld, nhánh `main`. Bản đang chạy trên VPS = `main` mới nhất (commit `be25c28` lúc viết, cộng commit tài liệu này).
- Form đăng ký (`/lien-he`) đã ghi vào Google Sheet trên cả máy dev và VPS.

## 2. Đã làm (tóm tắt, chi tiết trong `tiendo.md`)
- Đợt 1–5 (05–07/12): dựng lại 6 trang phong cách A, màu `#0B45A8`, header điện thoại 6 nút (không ☰), slide ảnh, thư viện ảnh lightbox, nội dung chương trình theo tài liệu công ty.
- Đợt 6 (08/12, theo docx): hero, từ ghép không ngắt dòng (`KeepPhrases.tsx`), bỏ nút pause slide, thẻ Hoạt động có slide, mục **Tin tức & sự kiện** (11 bài MẪU trong `src/data/news.ts`) nằm trong trang Hoạt động, không ở menu/footer.
- Form: `POST /dang-ky/gui` → Google Apps Script → Google Sheet (không email). Mã Apps Script ở `docs/google-sheet/`.
- Facebook, YouTube (chân trang + trang Liên hệ + màn hình gửi thành công), link "Giấy chứng nhận đăng ký doanh nghiệp" (Google Drive) ở chân trang.
- Màn hình gửi thành công đứng yên tại chỗ, giữ chiều cao khung.
- Không tách dòng: "V World Group"/"V-World Group", "TP. Bắc Ninh", "Phường Tiên Du", "Duệ Bao"…
- Trang Hoạt động: thẻ khung ngang (3:2 máy tính, 4:3 điện thoại), bỏ ảnh mờ c7.
- Header: dải trên chỉ ghi "Chương trình Sinh viên và Doanh nghiệp" (bỏ "Bắc Ninh").
- Giới thiệu: câu mở "kết nối sinh viên với doanh nghiệp…"; mục "Chúng tôi là ai" tiêu đề "Công ty Cổ phần V-World Group", đoạn dẫn do chủ dự án gửi nguyên văn, ảnh bên phải khung thẳng có slide 5 ảnh.

- 09/12/2026 (chiều): Ban lãnh đạo ở Giới thiệu; hồ sơ đính kèm trong form đăng ký, bỏ Hợp tác (xem `tiendo.md` cuối tệp).

- 09/12/2026 (tối): chống tệp độc hại cho hồ sơ tải lên (`src/lib/fileScan.ts`), chưa deploy; ClamAV chờ nâng RAM VPS (xem `tiendo.md`).

- 10/12/2026: Payload CMS chỉ để đăng Tin tức (collection `news`, `media`), 11 bài mẫu chuyển vào Payload bằng `scripts/seed-news.ts`; nút liên hệ nhanh điện thoại; SEO, CI. **Chưa push/deploy** (xem cuối `tiendo.md`).

## 3. Quy ước làm việc với chủ dự án
- Trả lời, báo cáo bằng **tiếng Việt**, ngắn gọn, nêu commit và URL xem thử.
- **Không chụp ảnh kiểm tra**: chỉ build/typecheck + đo DOM (tràn ngang ở 360/390/1280px), chủ dự án tự xem bằng mắt.
- **Chỉ push GitHub / deploy VPS khi chủ dự án yêu cầu** ("push", "đẩy lên VPS"…). Trước khi push: quét để chắc link Apps Script không nằm trong Git (`git grep script.google.com/macros`).
- Không đọc/in/commit giá trị trong `.env`, `.env.local`.
- Nội dung: không "học bổng", không "chính quy", không hỗ trợ học phí 70/30, không "Đông Anh", không bịa số liệu/thành tích/trích dẫn; tỉ lệ 30/70 chỉ là lý thuyết/thực hành. Câu chủ dự án gửi thì giữ nguyên văn.
- Từ ghép, tên công ty, địa danh không ngắt dòng: thêm cụm vào `PHRASES` trong `src/components/KeepPhrases.tsx`.
- Slide 3 giây/ảnh, không nút tạm dừng. Nút `.btn` 44px, dưới 740px 42px.
- Thư mục do tài khoản Codex tạo: `sed -i` hay lỗi quyền, sửa bằng Edit/Python; git chạy với `-c safe.directory=F:/Web_Kien/Web_VWorld`.

## 4. Lệnh thường dùng (PowerShell, trong `Web_VWorld`)
Bản xem thử cổng 3200 (build riêng `.next-preview`):
```powershell
$env:NEXT_DIST_DIR='.next-preview'; npx next build *> ..\build-preview.log
Start-Process -WindowStyle Hidden cmd.exe -ArgumentList '/c','set NEXT_DIST_DIR=.next-preview&& npx next start --hostname 127.0.0.1 --port 3200 > .next-preview\preview.log 2>&1'
```
Trước khi chạy lại thì tắt tiến trình đang nghe cổng 3200.

Deploy (sau khi push `main`):
```bash
ssh -i ~/.ssh/vworld_deploy_ed25519 -o IdentitiesOnly=yes root@103.180.134.181 'vworld-deploy'
```
- `vworld-deploy` kéo `main`, build, restart dịch vụ `vworld`, tự kiểm tra HTTP 200.
- Khóa SSH: `C:\Users\Admin\.ssh\vworld_deploy_ed25519` (chỉ có trên máy này; không in nội dung khóa, không dùng/hỏi mật khẩu root).
- Cấu hình môi trường VPS: `/home/vworld/config/app.env` (quyền 600). Biến form: `GOOGLE_SCRIPT_URL` (đã đặt), `GOOGLE_SCRIPT_SECRET` (chưa dùng). Trên máy dev: `.env.local`.
- Nginx chặn `/admin` và `/api` từ ngoài.

## 5. Việc còn mở (chờ chủ dự án quyết)
- Thêm website vào Google Search Console, gửi sitemap (chủ dự án làm, cần tài khoản Google).
- Nhúng video YouTube lên trang nào (đã đề xuất, chưa làm).
- **Hồ sơ đính kèm trong form đăng ký** đã code (chưa push/deploy): chủ dự án phải dán Code.gs mới, đặt Script property `HOSO_FOLDER_ID`, chạy `setupHoso`, cấp quyền Drive, triển khai phiên bản mới (README mục 5). Sau đó thử gửi thật rồi mới `push` + `vworld-deploy`. Deploy trước khi cập nhật Apps Script thì đăng ký có tệp sẽ không lưu được tệp.
- Mục "Hợp tác" đã bỏ khỏi form (09/12/2026).
- 11 bài tin là dữ liệu MẪU, cần thay bằng bài thật.
- Chủ dự án cần: xóa dòng thử "Dòng thử website - xin xóa" trong Sheet; kiểm tra file Drive giấy phép để chế độ xem công khai và che thông tin cá nhân nếu có.
- Kiểm tra repo GitHub đang public hay private; quyền dùng ảnh nhà máy (`assets/anh-nha-may.jpg`, chưa commit).
- Chưa tạo tài khoản admin Payload trên VPS; nội dung chưa đưa vào Payload; chưa có CI, đo hiệu năng.
- `tsconfig.json` bị công cụ tự sửa, để nguyên không commit.
