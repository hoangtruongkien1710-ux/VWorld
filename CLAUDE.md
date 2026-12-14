# CLAUDE.md — Web_VWorld

Website nhiều trang tiếng Việt cho Công ty CP V-World Group (Chương trình Sinh viên và Doanh nghiệp hệ cao đẳng nghề, 18–30 tuổi, kết nối trường và doanh nghiệp).

## Đọc khi cần (đừng đọc hết mỗi lần)
- `HANDOFF.md`: bàn giao mới nhất, đọc đầu tiên khi bắt đầu phiên mới.
- `kinhnghiem.md`: quy ước thiết kế và nội dung, đọc trước khi sửa giao diện hoặc nội dung.
- `kehoach.md`: kế hoạch, route, bảng nguồn ảnh, đọc khi thêm hoặc thay ảnh, nội dung.
- `tiendo.md`: việc đã làm. **Ghi thêm kết quả vào đây sau mỗi đợt việc.**
- `../SMEE-Upgrade-V0.9/START-HERE.md`, `ENGINEERING-RULES.md`: chuẩn kỹ thuật và nghiệm thu, chỉ đọc khi làm kiến trúc, CI hoặc nghiệm thu.
- Nguồn nội dung: `../V World Group/V_World_Group_Noi_dung_website.docx`. Ảnh gốc nằm trong `../V World Group/`.

## Stack
Next.js 15.4 App Router · TypeScript strict · Payload CMS 3.94.2 · PostgreSQL 16 (Docker) · Node 24.22.3 · React 19 · lucide-react (icon) · yet-another-react-lightbox · font Be Vietnam Pro (next/font/google).

## Cấu trúc
- `src/app/(site)/`: website. `page.tsx` là trang chủ, các route `gioi-thieu`, `chuong-trinh`, `hoat-dong`, `huong-dan`, `lien-he`, `layout.tsx` dùng chung.
- `src/app/(payload)/`: Payload admin (`/admin`) và API (`/api`). Không sửa tay `importMap.js`.
- `src/components/`:
  - `VWorldHome.tsx`: trang chủ (hero là ảnh banner `hero-vworld.webp` + chữ HTML đặt lên ảnh, cỡ chữ theo `cqw`, class `.hero-banner*`; giới thiệu, hoạt động của công ty + thư viện, dải trường, vì sao, 5 bước, lộ trình, CTA).
  - `AutoSlides.tsx` (client): slide ảnh tự chạy dùng chung, 3 giây/ảnh, `effect` fade hoặc slide (hero trượt ngang), dừng khi rê chuột/focus. Vẫn tự chạy khi máy bật giảm chuyển động (chủ dự án yêu cầu) nhưng chỉ mờ dần.
  - `PhotoCarousel.tsx` (client): slide ảnh lớn có tiêu đề trên ảnh, mũi tên, chấm, vuốt, phím ←/→, lightbox (khối Hoạt động trang chủ).
  - `RevealCard.tsx` (client): thẻ ảnh trang Hoạt động, hover/chạm/Enter thì mô tả trượt nhẹ từ dưới lên (reduced-motion chỉ hiện mờ).
  - `SiteHeader.tsx` (client): header dính, nút gọi nổi. Điện thoại (<960px) **không dùng ☰**: logo giữa + 6 nút menu hiện sẵn (lưới 3×2, cao 44px), cuộn xuống thu hàng nút, cuộn lên hiện lại. `site.tsx`: menu, liên hệ, footer, PageIntro, Photo.
  - `photos.ts`: lấy ảnh theo id từ `album.json` (ảnh, kích thước, chú thích, id = tên tệp).
  - `PhotoGallery.tsx` (lưới so le + lightbox), `Reveal.tsx` (hiện dần khi cuộn), `SiteIcon.tsx` (ánh xạ Lucide).
  - `PhotoSlides.tsx` (trang Hoạt động), `MovingPhotoBand.tsx` (hiện không dùng).
  - `vworld.css`: design token trong `:root` + toàn bộ style.
- `src/payload.config.ts`, `src/collections/` (Media, News). `src/payload-types.ts` sinh bằng `npm run generate:types`; đổi collection thì chạy `npx payload migrate:create <ten>` và `npx payload generate:importmap`.
- `public/assets/`: logo.png, ảnh minh họa, `album/*.webp` (57 ảnh: tư vấn THPT, hợp tác, lễ khai giảng theo 3 trường, học tại trường `hoc*`, thực hành tại doanh nghiệp `thuchanh*`), `stock/` (ảnh minh họa ngành).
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
- **Nội dung chương trình lấy theo tài liệu công ty gửi 08/12/2026** (đã đưa nguyên văn vào `src/app/(site)/chuong-trinh/page.tsx`): H1 "Chương trình Sinh viên và Doanh nghiệp dành cho hệ cao đẳng “Danh hiệu Kỹ sư thực hành”", 18–30 tuổi, 4 ngành (Điện công nghiệp; Cơ khí cắt gọt kim loại; Công nghệ lắp ráp và sửa chữa ô tô; Hàn / Điện lạnh), 30% lý thuyết – 70% thực hành, toàn khóa 03 năm, trụ sở Số 2 TDP. Duệ Bao, Phường Tiên Du, TP. Bắc Ninh. Trang khác phải khớp trang Chương trình. Thông tin cũ khác (trường liên kết, hồ sơ) lấy theo bản Word.
- **Không dùng số liệu mẫu trong ảnh bố cục khách gửi** (100%, 150+, 10.000+, 200+, 12+, 05+…): chỉ điền thông tin có trong tài liệu chương trình. **Không** đưa vào khoản tiền gia đình phải nộp. Không tự thêm thành tích, số liệu hay cam kết tuyển dụng.
- **Không có chương trình học bổng**: không ghi "học bổng"; tên chương trình là "Chương trình Sinh viên và Doanh nghiệp". Văn bằng chỉ ghi "bằng cao đẳng nghề", không ghi "chính quy" (tên trường như "Trường Cao đẳng nghề số 1" giữ nguyên).
- Trường liên kết lấy theo đề án Word. Tên trường ghi trên thư mục ảnh chỉ dùng để chú thích ảnh.
- Liên hệ tạm thời: 0979870954 · group.vworld@gmail.com.
- **Tiêu chuẩn giao diện bắt buộc** (chi tiết trong `kinhnghiem.md`): phong cách A, màu chủ đạo xanh nước biển `#0B45A8` (không dùng tím than, không dùng `#0120FA` quá sáng) + vàng `#ffc23d` cho nút chính + chữ `#0b1233`; dùng biến trong `:root` của `vworld.css`; font Be Vietnam Pro (next/font); icon `lucide-react`; mỗi trang ≥ 3 kiểu khối và ≥ 3 ảnh khác nhau, không lặp ảnh; không cắt ảnh tập thể; chú thích ảnh ghi rõ trường/sự kiện nếu biết chắc; thư viện ảnh dùng `PhotoGallery` (lightbox); dưới 960px menu là 6 nút hiện sẵn (không dùng ☰); hiệu ứng qua `Reveal`, tắt khi `prefers-reduced-motion`.
- Ảnh lấy theo tên tệp bằng `photo('a21')` trong `src/components/photos.ts`, không chọn theo vị trí mảng.
- Không đặt class `.light`, `.blue`, `.grid` cho thành phần mới (là class cũ của trang con, dễ đụng).
- **Không có thông tin hỗ trợ học phí 70% Nhà nước / 30% doanh nghiệp** (chủ dự án bỏ 08/12/2026). Tỉ lệ 30/70 trên website chỉ là lý thuyết tại trường / thực hành tại doanh nghiệp.
- Cỡ nút chuẩn (08/12/2026): `.btn` cao 44px, `.btn-lg` 46px chữ 15px trên máy tính; dưới 740px nút cao 42px chữ 14px, rộng theo nội dung (không kéo hết chiều ngang).
- Slide ảnh: `AutoSlides` có `controls` (hàng nút nhỏ dưới ảnh: trước/chấm/sau), `quality` mặc định 85. **Không có nút tạm dừng/phát** (chủ dự án bỏ 08/12/2026); rê chuột/focus vẫn tạm dừng.
- **Từ ghép không bị ngắt dòng** (08/12/2026): `KeepPhrases.tsx` (gắn trong layout) thay dấu cách trong các từ ghép ở `PHRASES` (đào tạo, sinh viên, doanh nghiệp, sản xuất, thực hành…) bằng dấu cách không ngắt sau khi trang hiện. Thêm từ mới vào `PHRASES`. CSS `text-wrap: pretty` cho đoạn văn, `balance` cho tiêu đề.
- **Không ghi "Đông Anh"** ở bất kỳ đâu (chủ dự án bỏ 08/12/2026). Tên trường chính thức giữ nguyên, ví dụ "Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội".
- **Tin tức & sự kiện đăng trong Payload CMS** (10/12/2026, collection `news`, đọc qua `src/lib/news.ts`). **Payload CHỈ dùng cho Tin tức**; ảnh, chữ các trang khác sửa trong code. `src/data/news.ts` giờ chỉ là bài mẫu để seed (`scripts/seed-news.ts`) và dự phòng trên máy dev không có DB. Nguyên tắc nội dung bài mẫu cũ: dữ liệu MẪU ở `src/data/news.ts` (một file, có dòng `// MOCK DATA`). Chỉ viết theo hoạt động và ảnh thật, không bịa trích dẫn, tên, số liệu, thành tích. Ngày chỉ ghi khi biết chắc (hiện chỉ bài THPT Giáp Hải 22/01/2026), còn lại để trống và không hiện. Tin tức là mục con của Hoạt động: **không đưa vào menu chính, menu điện thoại hay footer**. Lối vào là mục "Tin tức & sự kiện" trên `/hoat-dong`. Breadcrumb ghi Hoạt động > Tin tức & sự kiện; menu tô "Hoạt động" khi ở `/tin-tuc`.
- **Form đăng ký** (`ContactForm.tsx`, `registration.ts`): gửi tới `POST /dang-ky/gui` (`src/app/dang-ky/gui/route.ts`), máy chủ chuyển sang Google Apps Script, Apps Script ghi vào Google Sheet của công ty (bật 08/12/2026). **Không dùng email/SMTP, không mailto cho đăng ký, không ghi log dữ liệu cá nhân.** Biến chỉ máy chủ: `GOOGLE_SCRIPT_URL`, `GOOGLE_SCRIPT_SECRET`. Trên máy dev đặt trong `.env.local`; trên VPS đặt trong `/home/vworld/config/app.env`. **Không commit URL.** Chưa đặt URL thì form báo thật "đang được kích hoạt, gọi 0979 870 954". Mã Apps Script ở `docs/google-sheet/`. **Không còn mục Hợp tác**; form có ô hồ sơ đính kèm (`FilePicker.tsx`), tệp gửi cùng `POST /dang-ky/gui` (multipart), Apps Script lưu vào Google Drive và ghi link thư mục vào cột cuối "Link hồ sơ" của Sheet (`docs/google-sheet/README.md` mục 5).
- **Quét tệp hồ sơ tải lên** (09/12/2026): `src/lib/fileScan.ts`, kiểm tra nội dung (EICAR, macro, PDF có JavaScript, tệp thực thi trong docx) và tùy chọn ClamAV (`CLAMD_SOCKET`/`CLAMD_HOST`, `AV_REQUIRED=1`). VPS 1GB RAM chưa chạy được ClamAV. Không bỏ lớp kiểm tra này khi sửa `/dang-ky/gui`.
- Thay ảnh thì đồng thời: chuyển sang WebP, cạnh dài tối đa 2048px (từ 08/12/2026, để ảnh lớn không mờ; ảnh gốc nhỏ hơn thì giữ nguyên cỡ), xoay theo EXIF, cập nhật `album.json` và bảng nguồn ảnh trong `kehoach.md`.
- Ảnh lấy từ bên ngoài phải ghi nguồn, tác giả, giấy phép trong `kehoach.md`. Staging luôn giữ noindex.
- Không chụp ảnh kiểm tra; chỉ chạy typecheck/build và báo URL xem thử, người dùng tự kiểm tra bằng mắt. Sau đó ghi kết quả vào `tiendo.md` và cập nhật mục Trạng thái bên dưới.
- Nếu `next build` báo `PageNotFoundError /_not-found`: xóa `.next` rồi build lại (cache cũ).
- Thư mục do tài khoản Codex tạo: `sed -i`, `git stash/checkout` có thể lỗi quyền ghi. Sửa tệp bằng công cụ Edit/Write; chạy git với `git -c safe.directory=F:/Web_Kien/Web_VWorld`.

## Tiết kiệm token
- Đọc file này trước. Chỉ mở `kehoach.md`/`tiendo.md` khi cần chi tiết.
- Không đọc `node_modules/`, `.next/`, ảnh, `package-lock.json`. Tìm bằng grep thay vì đọc cả file lớn.

## Trạng thái
- **09/12/2026 chiều:** thêm Ban lãnh đạo ở Giới thiệu và hồ sơ đính kèm trong form đăng ký (chi tiết cuối `tiendo.md`). Chờ chủ dự án cập nhật Apps Script, rồi mới push/deploy.
- **09/12/2026: đọc `HANDOFF.md` trước** (tình trạng mới nhất, site https://vworldgroup.vn, cách deploy, việc còn mở). Các dòng dưới là lịch sử 07/12.
- Đã xong: 6 route trả HTTP 200, build đạt, Payload admin chạy với collection tài khoản quản trị.
- Giao diện mới phong cách A: **cả 6 trang** + header + footer đã làm lại (05/12/2026). Khối dùng chung cho trang con ở `blocks.tsx` (PageHero, CtaBand, FramedPhoto, SectionHead); `AlbumGallery.tsx` (lọc album), `ContactForm.tsx` (đăng ký → Google Sheet qua `/dang-ky/gui`, hợp tác → mailto). Tin tức: `news.tsx`, `NewsMore.tsx`, dữ liệu mẫu `src/data/news.ts`, route `src/app/(site)/tin-tuc/`.
- 07/12/2026: sửa theo file "Sửa giao diện Web.docx" hai đợt. Đợt 4: Giới thiệu dùng image box + khối sứ mệnh nền trắng, khoảng cách section gọn (`--section` 44–72px), lộ trình 5 ảnh xếp chồng, thẻ Hoạt động hiện mô tả từ dưới lên. Đợt 3: email group.vworld@gmail.com, hero trượt ngang, slide ảnh lớn thay lưới 6 ảnh, dải trường nền ảnh a15, chữ hero mobile một dòng. Đợt 2: màu `#0B45A8`, đầu trang con nền trắng, slide 3 giây, thẻ lật trang Hoạt động, ảnh minh họa Unsplash ở `public/assets/stock/` (khai báo trong album.json, khóa `stock`, id `s-...`). Đã commit cục bộ, **chưa push** các commit đợt 1–5 + đổi số điện thoại 0972669883 (chờ chủ dự án nhắn "push").
- Bản xem thử: build ra `.next-preview` (`$env:NEXT_DIST_DIR='.next-preview'; npx next build`) rồi `next start --port 3200`, để không đụng `.next` của dev server khác.
- `PhotoSlides.tsx`, `MovingPhotoBand.tsx` không còn dùng (chưa xóa được do quyền tệp của tài khoản Codex).
- GitHub: https://github.com/hoangtruongkien1710-ux/VWorld (nhánh main).
- Đã có Facebook và YouTube (08/12/2026, `site.tsx`). Chờ chủ dự án cung cấp: mã số thuế, Zalo, logo trường đối tác, lời nhận xét thật của sinh viên/phụ huynh.
- Chưa làm:
  - Đưa nội dung vào Payload (block, Global thương hiệu, draft/publish, phân quyền).
  - SEO.
  - CI.
  - Staging với noindex, UAT.
  - Đo hiệu năng.
- Git: nhánh main, remote origin trên GitHub. Commit đầu là mốc bản Codex.
