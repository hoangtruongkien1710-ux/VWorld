# CLAUDE.md — Web_VWorld

Website nhiều trang tiếng Việt cho Công ty CP V-World Group (chương trình học nghề cho sinh viên 18–27 tuổi, kết nối trường và doanh nghiệp).

## Đọc khi cần (đừng đọc hết mỗi lần)
- `kinhnghiem.md`: quy ước thiết kế và nội dung, đọc trước khi sửa giao diện hoặc nội dung.
- `kehoach.md`: kế hoạch, route, bảng nguồn ảnh, đọc khi thêm hoặc thay ảnh, nội dung.
- `tiendo.md`: việc đã làm. **Ghi thêm kết quả vào đây sau mỗi đợt việc.**
- `../SMEE-Upgrade-V0.9/START-HERE.md`, `ENGINEERING-RULES.md`: chuẩn kỹ thuật và nghiệm thu, chỉ đọc khi làm kiến trúc, CI hoặc nghiệm thu.
- Nguồn nội dung: `../V World Group/V_World_Group_Noi_dung_website.docx`. Ảnh gốc nằm trong `../V World Group/`.

## Stack
Next.js 15.4 App Router · TypeScript strict · Payload CMS 3.94.2 · PostgreSQL 16 (Docker) · Node 24.22.3 · React 19.

## Cấu trúc
- `src/app/(site)/`: website. `page.tsx` là trang chủ, các route `gioi-thieu`, `chuong-trinh`, `hoat-dong`, `huong-dan`, `lien-he`, `layout.tsx` dùng chung.
- `src/app/(payload)/`: Payload admin (`/admin`) và API (`/api`). Không sửa tay `importMap.js`.
- `src/components/`:
  - `VWorldHome.tsx`: trang chủ, chứa danh sách ảnh slide và dải ảnh.
  - `site.tsx`: nav, footer, thông tin liên hệ.
  - `PhotoSlides.tsx`, `MovingPhotoBand.tsx`, `SiteIcon.tsx`.
  - `album.json`: ảnh, kích thước và chú thích theo album.
  - `vworld.css`: toàn bộ style.
- `src/payload.config.ts`. `src/payload-types.ts` được sinh tự động bằng `npm run generate:types`.
- `public/assets/`: logo.png, ảnh minh họa, `album/*.webp` (33 ảnh).
- Bỏ qua: `index.html`, `style.css`, `assets/` (bản mẫu cũ), `.next/`, `node_modules/`, `tsconfig.tsbuildinfo`, `package-lock.json`.
- `smee-release/`: ảnh chụp kiểm tra giao diện.

## Lệnh (PowerShell, chạy trong Web_VWorld)
```powershell
docker compose up -d postgres      # Postgres tại 127.0.0.1:55432
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3100
npm run typecheck
npm run build
```
`.env` chứa bí mật local và đã được gitignore. Không đọc, in hoặc commit giá trị trong đó.

## Quy tắc bắt buộc
- Nội dung, tên trường và ngành lấy theo bản Word. **Không** đưa vào khoản tiền gia đình phải nộp. Không tự thêm thành tích, số liệu hay cam kết tuyển dụng.
- Trường liên kết lấy theo đề án Word. Tên trường ghi trên thư mục ảnh chỉ dùng để chú thích ảnh.
- Liên hệ tạm thời: 0355584522 · hoangtruongkien1710@gmail.com.
- Màu chủ đạo là xanh nước biển theo logo, nền trắng hoặc xanh nhạt. Ảnh thật phải có chú thích. Chuyển động phải có nút tạm dừng và tôn trọng `prefers-reduced-motion`.
- Thay ảnh thì đồng thời: chuyển sang WebP, cạnh dài tối đa 1280px, xoay theo EXIF, cập nhật `album.json` và bảng nguồn ảnh trong `kehoach.md`.
- Ảnh lấy từ bên ngoài phải ghi nguồn, tác giả, giấy phép trong `kehoach.md`. Staging luôn giữ noindex.
- Sau khi sửa: chạy `npm run typecheck`, kiểm tra trang tải được ở 390px và 1440px, rồi ghi kết quả vào `tiendo.md` và cập nhật mục Trạng thái bên dưới.

## Tiết kiệm token
- Đọc file này trước. Chỉ mở `kehoach.md`/`tiendo.md` khi cần chi tiết.
- Không đọc `node_modules/`, `.next/`, ảnh, `package-lock.json`. Tìm bằng grep thay vì đọc cả file lớn.

## Trạng thái (04/12/2026)
- Đã xong: 6 route trả HTTP 200, build đạt, có album và slide ảnh, Payload admin chạy với collection tài khoản quản trị.
- Chưa làm:
  - Đưa nội dung vào Payload (block, Global thương hiệu, draft/publish, phân quyền).
  - SEO.
  - CI.
  - Staging với noindex, UAT.
  - Đo hiệu năng.
- Thư mục chưa phải git repo.
