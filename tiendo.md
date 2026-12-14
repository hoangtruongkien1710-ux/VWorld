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

## Làm lại giao diện trang chủ — phong cách A (04/12/2026, Claude)
- Mốc quay lại: commit git đầu tiên "Mốc: giao diện bản Codex trước khi làm lại".
- Gói mới: lucide-react, yet-another-react-lightbox. Font Be Vietnam Pro qua next/font.
- Design token trong `:root` của vworld.css: navy, xanh logo, vàng ấm, thang chữ, khoảng cách, bo góc, bóng.
- Header dính (trong suốt trên hero, nền trắng mờ khi cuộn), dải hotline/email, aria-current, menu ☰ toàn màn hình dưới 960px, nút gọi nổi trên điện thoại.
- Trang chủ mới: hero tràn màn hình (ảnh a21, lớp phủ navy, chữ hiện từng từ, 3 số liệu từ đề án), dải trường (liên kết theo đề án / đã cùng tổ chức hoạt động, chạy ngang), giới thiệu ghép 2 ảnh + sứ mệnh/tầm nhìn, 4 thẻ "vì sao" theo đề án + 4 ngành, 5 bước tham gia + địa bàn thực hành, dòng thời gian 3 năm + sau tốt nghiệp, thư viện ảnh so le có lightbox, khối kêu gọi có ảnh nền.
- Footer: logo chữ trắng, mô tả, danh mục, địa chỉ, điện thoại, email, bản đồ Google theo địa chỉ.
- Ảnh: album.json thêm `id`; `photos.ts` lấy ảnh theo id; trang con dùng ảnh album thay ảnh cũ; ảnh giữ tỷ lệ gốc.
- Kiểm tra: typecheck đạt, `next build` đạt (phải xóa `.next` cũ do lỗi cache `/_not-found`). Đã thử trong trình duyệt: không tràn ngang ở 390px, menu ☰ mở/đóng, lightbox mở/đóng bằng Esc. Không chụp ảnh kiểm tra theo yêu cầu chủ dự án.
- Còn trống chờ dữ liệu: mã số thuế, Zalo, Facebook, logo trường, lời nhận xét thật. Các trang con chưa làm lại bố cục.

## Làm lại 5 trang con — phong cách A (05/12/2026, Claude)
- Khối dùng chung `blocks.tsx`: PageHero (ảnh nền + lớp phủ navy + breadcrumb + h1), CtaBand, FramedPhoto, SectionHead. Header trong suốt trên ảnh đầu trang ở mọi trang.
- /gioi-thieu: giới thiệu + bảng thông tin công ty, sứ mệnh/tầm nhìn trên nền navy, 3 trụ cột Kết nối – Đào tạo – Phát triển, 3 thẻ đối tượng có ảnh, khối kêu gọi.
- /chuong-trinh: dải số liệu từ đề án, mô hình đào tạo kép (tại trường / tại doanh nghiệp), 4 thẻ ngành, dòng thời gian 3 năm + sau tốt nghiệp, trường liên kết theo đề án tách khỏi trường trong album, địa bàn thực hành, khối dẫn sang Hồ sơ, khối kêu gọi.
- /hoat-dong: bỏ 5 slideshow; 3 thẻ chủ đề, bộ lọc 5 album + lưới so le + lightbox (đủ 33 ảnh), khối kêu gọi.
- /huong-dan: sơ đồ 4 bước, danh mục 9 giấy tờ dạng checklist, lưu ý xác nhận bằng văn bản (đã bỏ phần số tiền phải nộp), FAQ dạng details/summary dùng được bằng bàn phím, khối kêu gọi.
- /lien-he: form chọn Tư vấn/Hợp tác, bấm gửi mở ứng dụng email với nội dung soạn sẵn (chưa có backend, không lưu dữ liệu), thẻ liên hệ, 2 ảnh, bản đồ Google lớn.
- Kiểm tra: typecheck đạt, build đạt, 6 trang HTTP 200 ở http://127.0.0.1:3200, không tràn ngang ở 390px, bộ lọc album hoạt động. Không chụp ảnh kiểm tra.
- Còn trống: mã số thuế, Zalo, Facebook, logo trường, lời nhận xét thật, ảnh tại nhà máy, backend nhận form liên hệ.

## Sửa giao diện theo file "Sửa giao diện Web.docx" (07/12/2026, Claude)
- Màu chủ đạo toàn site đổi từ navy sang `#0120FA` qua token trong `:root` của `vworld.css` (header, footer, khối nền đậm, nút, icon, dòng thời gian, mọi trang con). Màu cứng rgb navy cũ đã đổi theo tông mới; tiêu đề dùng `--ink`.
- Hero trang chủ: nền sáng, `HeroSlider` 3 ảnh (a21, a16, a10) chuyển mờ 6 giây, lớp phủ trắng, chữ tối; chú thích ảnh, chấm chuyển, nút tạm dừng; không tự chạy khi `prefers-reduced-motion`. Header trang chủ dùng logo màu và chữ tối khi ở trên hero (`.hero-light`).
- Tiêu đề hero: "Công ty Cổ phần V-World Group" (thay "kết nối đào tạo với doanh nghiệp"); bỏ dải "18–27 / 3 năm / 4 ngành"; giữ eyebrow, 1 đoạn mô tả, 2 nút.
- Khối Giới thiệu: tên "V-World Group" cỡ lớn màu xanh, dòng phụ "Cầu nối giữa đào tạo và việc làm".
- Khối mới "Hoạt động của công ty" ngay sau Giới thiệu: 3 thẻ ảnh thật (c1, c26, a18) + thư viện 6 ảnh có lightbox; dải trường chuyển xuống sau khối này.
- Kiểm tra: typecheck đạt, build `.next-preview` đạt, 6 trang HTTP 200 tại http://127.0.0.1:3200. Không chụp ảnh kiểm tra. Commit cục bộ, chưa push.

## Sửa giao diện đợt 2 theo file "Sửa giao diện Web.docx" (07/12/2026, Claude)
- Màu chủ đạo đổi từ `#0120FA` (quá sáng) sang xanh nước biển `#0B45A8`; xanh đậm `#07307f`; tương phản trắng/xanh ~8,6:1.
- `AutoSlides.tsx` dùng chung (3 giây/ảnh, dừng khi rê chuột/focus, reduced-motion không tự chạy); bỏ `HeroSlider.tsx`.
- Trang chủ: hero bỏ chú thích và cụm chấm/tạm dừng; tên "V-World Group" nhỏ lại, một dòng; ảnh ghép bỏ nhãn vàng và chú thích; khối Hoạt động đổi tiêu đề "Đồng hành cùng nhà trường và sinh viên", bỏ icon và chú thích, mỗi thẻ là slide 3 ảnh.
- Mọi trang con: đầu trang lớp phủ trắng, chữ tối, bỏ chú thích ảnh nền; header dùng logo màu, chữ tối ở mọi trang.
- /gioi-thieu: thẻ đối tượng bỏ icon và chú thích, thành slide 3 ảnh; ảnh giới thiệu bỏ chú thích.
- /chuong-trinh: ảnh minh họa Unsplash cho "Tại doanh nghiệp" và 4 ngành; lộ trình 3 ảnh xếp chồng; bỏ banner hồ sơ.
- /hoat-dong: 3 thẻ chủ đề thành thẻ lật ảnh (`FlipCard.tsx`).
- Kiểm tra: typecheck đạt, build `.next-preview` đạt, 6 trang HTTP 200 tại http://127.0.0.1:3200. Không chụp ảnh kiểm tra. Commit cục bộ, chưa push.

## Sửa giao diện đợt 3 (07/12/2026, Claude)
- Email liên hệ đổi thành group.vworld@gmail.com (site.tsx dùng chung cho header, footer, trang Liên hệ, form; tài liệu).
- Hero trang chủ: 3 ảnh (a21, a16, a10) trượt ngang 3 giây/ảnh, không dừng khi rê chuột.
- Khối Hoạt động: lưới 6 ảnh đổi thành `PhotoCarousel` (ảnh lớn bo góc, tiêu đề + mô tả trên ảnh, mũi tên, chấm, vuốt, phím ←/→, 5 giây/ảnh, bấm xem lớn).
- Dải trường: nền ảnh a15 dưới lớp phủ xanh #07307f–#0B45A8 khoảng 86–93%.
- Mobile hero: "CÔNG TY CỔ PHẦN", "V-WORLD GROUP" và dòng "CHƯƠNG TRÌNH SINH VIÊN VÀ DOANH NGHIỆP" mỗi cụm một dòng; giãn dòng và khoảng cách. Đo bằng script DOM ở 360px: rộng 289/276px trong khung 324px, không tràn ngang.
- Phát hiện trình duyệt trên máy đang bật giảm chuyển động nên trước đây slide không tự chạy; nay slide luôn tự đổi ảnh, khi giảm chuyển động chỉ mờ dần.
- Kiểm tra: typecheck đạt, build đạt, 6 trang HTTP 200 tại http://127.0.0.1:3200. Không chụp ảnh. Commit cục bộ, chưa push.

## Sửa giao diện đợt 4 (08/12/2026, Claude)
- /gioi-thieu: khối "Vai trò kết nối" dùng kiểu image box (khung trắng, ảnh 4:3 bo góc vẫn tự đổi 3 ảnh, tiêu đề giữa có gạch vàng, mô tả, hover nổi); khối Sứ mệnh – Tầm nhìn và 3 trụ cột chuyển nền trắng, chữ tối, icon xanh/vàng.
- /chuong-trinh: bỏ dòng "Ảnh minh họa ngành nghề, nguồn Unsplash" (nguồn vẫn ghi trong kehoach.md); lộ trình dùng 5 ảnh xếp chồng a24, a25, a26, a23, a28, xoay -7° đến +6°, viền trắng, bóng đổ, hover nổi lên. Đo DOM: mỗi ảnh lộ 60–100% ở 1366px, 66–100% ở 390px, không tràn ngang.
- Khoảng cách: `--section` từ clamp(4rem, 8vw, 7rem) xuống clamp(2.75rem, 5.5vw, 4.5rem) (44px điện thoại, 72px máy tính) cho toàn site; tiêu đề section cách nội dung 28–44px.
- /hoat-dong: bỏ dòng hướng dẫn và nhãn "Xem mô tả"; thay thẻ lật bằng `RevealCard`: hover/chạm/Enter thì lớp phủ đậm dần và mô tả trượt từ dưới lên (0,5s ease-out); bỏ `FlipCard.tsx`.
- Kiểm tra: typecheck đạt, build đạt, 6 trang HTTP 200 tại http://127.0.0.1:3200. Không chụp ảnh. Commit cục bộ, chưa push.

## Đổi số điện thoại (08/12/2026, Claude)
- Số liên hệ đổi thành 0972669883 (hiển thị 0972 669 883) trong `site.tsx`: thanh trên cùng, nút gọi nổi, menu điện thoại, chân trang, khối kêu gọi, trang Liên hệ. Build đạt, 6 trang HTTP 200.

## Sửa trang Chương trình đợt 5 (08/12/2026, Claude)
- "Tại doanh nghiệp" dùng ảnh chủ dự án gửi (`public/assets/anh-nha-may.webp`, album.json id `anh-nha-may`), không chú thích, alt trung tính; khung 4:3 giữ đủ người. Ảnh có watermark Báo Lao Động và logo Jabil trên áo: cần chủ dự án xác nhận quyền sử dụng.
- Bỏ chú thích dưới ảnh "Tại trường" (a19).
- Tiêu đề "Học tại trường, / rèn nghề tại doanh nghiệp" chia 2 dòng cố định (máy tính không ngắt giữa dòng; điện thoại tự xuống dòng).
- Build đạt, 6 trang HTTP 200 tại http://127.0.0.1:3200. Commit cục bộ, chưa push.

## Hiệu ứng thẻ Hoạt động mềm hơn (08/12/2026, Claude)
- `RevealCard`: vào 0,8s / ra 0,5s, easing cubic-bezier(.22,.61,.36,1); khung mô tả mở bằng grid-template-rows; mô tả mờ dần + trượt 16px + hết nhòe 2px, trễ 0,12s sau tiêu đề; lớp phủ tối dần 0,75s; ảnh zoom 1,04 trong 1,1s. Giữ hiệu ứng cả khi máy bật giảm chuyển động (theo yêu cầu chủ dự án).

## Header điện thoại (08/12/2026, Claude)
- Dưới 960px: lưới 3 cột, nút menu ☰ bên trái (46×46px), logo giữa, cột phải trống (nút gọi nổi vẫn ở góc dưới). Đo DOM: tâm logo trùng tâm màn hình ở 360px và 414px, không tràn ngang; menu mở/đóng và Esc vẫn hoạt động. Máy tính giữ nguyên.

## Rà soát chữ "học bổng" và "chính quy" (08/12/2026, Claude)
- Grep toàn bộ mã nguồn, album.json, tài liệu .md và HTML đã build (có dấu, không dấu, "scholarship"): không có chỗ nào nhắc "học bổng" hay "chính quy". Không phải sửa nội dung; đã ghi quy ước vào CLAUDE.md và kinhnghiem.md.

## Menu điện thoại dạng nút (08/12/2026, Claude)
- Bỏ nút ☰ và menu toàn màn hình. Dưới 960px: logo giữa (104px), bên dưới 6 nút Trang chủ / Giới thiệu / Chương trình / Hoạt động / Hồ sơ & hỗ trợ / Liên hệ xếp 3×2, mỗi nút cao 44px, cách nhau 8px, trang hiện tại nền xanh chữ trắng. Header 157px khi ở đầu trang; cuộn xuống quá 160px thì thu hàng nút còn 61px (chỉ logo), cuộn lên hiện lại. Đo DOM ở 360px: nhãn một dòng, không tràn ngang, logo đúng giữa. Máy tính giữ nguyên.

## Đưa website lên VPS (08/12/2026, Claude)
- VPS 103.180.134.181 (Ubuntu 24.04, 1 CPU, 1GB RAM):
  - đã cập nhật hệ thống và tạo swap 2GB;
  - ufw chỉ mở 22/80/443 (đã bật dịch vụ ufw khi khởi động);
  - đã cài fail2ban, Node 24.22.3, PostgreSQL 16 và Nginx;
  - systemd `vworld` chạy Next tại 127.0.0.1:3000;
  - sao lưu DB mỗi ngày, giữ 7 bản;
  - lệnh cập nhật `vworld-deploy`.
  - Chi tiết trong `DEPLOY.md`.
- Website mở công khai tại http://103.180.134.181 để gửi link cho khách xem, nhưng vẫn noindex:
  - meta robots;
  - robots.txt `Disallow: /`;
  - header `X-Robots-Tag` của Nginx.
- `/admin` và `/api` trả 404 từ Internet, chỉ vào được qua đường hầm SSH.
- Code mới:
  - `SITE_INDEXING` (mặc định off) và `SITE_URL` đọc lúc build;
  - `app/robots.ts` và `app/sitemap.ts`;
  - migration Payload đầu tiên ở `src/migrations`.
- Kiểm tra từ ngoài:
  - 6 trang trả 200; `/admin` và `/api/users` trả 404.
  - Sau khi khởi động lại VPS (2 lần), website và các dịch vụ tự chạy lại.
- Chờ tên miền:
  - trỏ bản ghi A, chạy certbot, đổi `SITE_URL`;
  - khi chủ dự án muốn thì bật `SITE_INDEXING=on`.

## Sửa theo file Word đợt 5 (08/12/2026, Claude)
- Ảnh:
  - Thêm 24 ảnh mới (WebP, cạnh dài 1280px, xoay theo EXIF):
    - 9 ảnh "Sinh viên học tại trường";
    - 10 ảnh "Sinh viên thực hành tại doanh nghiệp";
    - 5 ảnh hợp tác có tên trường.
  - Thêm 1 ảnh ngành Hàn (public domain, Wikimedia Commons).
  - Chú thích ảnh "Cùng sinh viên" đổi thành "Lễ khai giảng…".
- Trang chủ:
  - Hero làm lại theo bố cục mẫu của khách: 2 cột, slide ảnh viền trắng, 3 thẻ nổi, dải 4 thông số. Chữ giữ nguyên, câu dẫn tách thành dải nhấn vàng và đoạn mô tả. Không dùng số liệu mẫu.
  - Hoạt động có thêm thẻ "Thực hành tại doanh nghiệp".
  - Danh sách ngành, lý do và lộ trình đã khớp tài liệu mới.
- Trang Chương trình làm lại toàn bộ theo nội dung công ty gửi:
  - hero 2 cột có slide ảnh;
  - dải thông tin, thanh 30/70 chạy khi cuộn tới;
  - giới thiệu nguyên văn kèm slide ảnh lồng nhau;
  - 3 thẻ đối tượng; 4 ngành;
  - hai khối Tại trường và Tại doanh nghiệp, mỗi khối là slide ảnh thật;
  - lộ trình 03 năm;
  - cơ hội sau tốt nghiệp (giữ điều kiện "nếu đạt yêu cầu tuyển dụng");
  - slide ảnh lớn; trường và địa bàn; khối liên hệ có địa chỉ.
  - Bỏ ảnh anh-nha-may có watermark Báo Lao Động.
- Đồng bộ các trang khác:
  - địa chỉ mới (footer, Giới thiệu, Liên hệ, bản đồ);
  - ngành trong form liên hệ;
  - hồ sơ: bằng THCS, THPT, Sơ cấp hoặc Trung cấp nghề;
  - Hoạt động: thêm 2 album và 2 thẻ.
- Kiểm tra:
  - typecheck và build đạt; 6 trang trả 200 tại http://127.0.0.1:3200.
  - Đo DOM ở 360px: không tràn ngang; "CÔNG TY CỔ PHẦN" nằm trên 1 dòng; dải thông số 2×2.
- Chủ dự án đã xác nhận: bỏ thẻ hỗ trợ học phí 70/30; chú thích thuchanh6–8 đúng; trường liên kết và địa bàn giữ theo đề án cũ.

## Chỉnh sau góp ý (08/12/2026 tối, Claude)
- Đã bỏ nội dung hỗ trợ học phí 70% Nhà nước / 30% doanh nghiệp:
  - trang chủ: thẻ lý do, nay còn 3 thẻ xếp 3 cột;
  - trang Hồ sơ: câu hỏi FAQ đổi thành "Các khoản hỗ trợ được trao khi nào?";
  - trang Hồ sơ: mô tả meta.
- Đầu trang Chương trình:
  - Bỏ "dành cho hệ cao đẳng" trong tiêu đề.
  - "“Danh hiệu Kỹ sư thực hành”" thành dòng phụ nhỏ: 15px trên điện thoại, 20px trên máy tính 1280px.
  - Tăng line-height tiêu đề lên 1.24 (đo: bước dòng 29px với chữ 23.8px ở 360px, 47px với chữ 38.4px ở 1280px), không còn chồng dấu.
  - Tăng line-height tiêu đề trang chủ lên 1.16.
- Nút bấm nhỏ lại:
  - máy tính: 44px (`.btn`) và 46px (`.btn-lg`), chữ 15px;
  - điện thoại: cao 42px, chữ 14px, rộng theo nội dung, 2 nút đứng cạnh nhau.
- Ảnh mờ, nguyên nhân:
  - ảnh xuất ở cạnh dài 1280px trong khi slide lớn hiển thị tới 1200px trên màn hình mật độ điểm ảnh cao;
  - chất lượng nén next/image mặc định là 75;
  - `sizes` quá nhỏ cho ảnh 16:9 bị cắt vào khung 4:3;
  - ảnh lớn bị xoay nghiêng.
- Ảnh mờ, cách sửa:
  - Xuất lại toàn bộ 57 ảnh album từ ảnh gốc, cạnh dài tới 2048px, chất lượng WebP 84; ảnh Hàn tải lại 2048px.
  - `quality` 85 cho slide và ảnh trang Chương trình.
  - Tăng `sizes`.
  - Bỏ xoay ở ảnh hero trang chủ và ảnh phụ phần giới thiệu.
  - Ảnh gốc nhỏ không thể nét hơn: c1, c3, c4, c5, c6, c7, c26 (khoảng 1280px) và a14 (1286px).
- `AutoSlides` có thêm hàng nút nhỏ dưới ảnh (trước / chấm vị trí / sau / tạm dừng, nút 30px, chấm 24px). Bật ở 4 slide trang Chương trình: hero, Học tại trường, Thực tập tại nhà máy, Cơ hội sau tốt nghiệp. Đã thử bấm nút sau, chấm 3 và tạm dừng: đều hoạt động.
- Kiểm tra: typecheck và build đạt, 6 trang trả 200; không tràn ngang ở 360px.

## Sửa theo file Word đợt 6 (08/12/2026 tối, Claude)
1. Hero trang chủ:
   - Dòng nhấn đổi thành "Kết nối sinh viên với doanh nghiệp".
   - Đoạn mô tả lấy nguyên văn "Đơn vị tiên phong… và người lao động."
   - Mô tả meta không dùng câu cũ nên giữ nguyên.
2. Bỏ link "Xem toàn bộ thư viện" ở khối Hoạt động trang chủ.
3. Bỏ "Đông Anh" ở trang chủ, trang Chương trình và tệp mẫu cũ `index.html`. Grep toàn repo không còn kết quả.
4. Tiêu đề lộ trình dùng `.title-lines`: "Học đi đôi với hành," nằm 1 dòng ở 360/390/414px (đã đo).
5. Nút CTA cuối trang:
   - Gọn: cao 42px trên điện thoại, rộng theo chữ.
   - Gọi điện và email nằm cạnh nhau, căn giữa.
6. `KeepPhrases.tsx` giữ từ ghép không bị ngắt dòng, thêm `text-wrap: pretty` cho đoạn văn.
   - Đo trên 6 trang + tin tức: không còn từ ghép trong danh sách dùng dấu cách thường.
   - Không tràn ngang ở 360/390/414/1280px.
   - HTML do máy chủ trả về vẫn dùng dấu cách thường. Dấu cách không ngắt được thay sau khi trang hiện.
7. Bỏ nút tạm dừng/phát ở mọi slide. Rê chuột hoặc focus vẫn tạm dừng.
8. Trang Hoạt động:
   - 5 thẻ "V World Group đã làm gì?" chạy slide 3 ảnh mỗi thẻ (`RevealCard` dùng `AutoSlides`), lệch nhau 0,6 giây, dừng khi rê chuột hoặc mở mô tả.
   - Bỏ tiêu đề và đoạn chữ của thư viện, chỉ giữ một h2 ẩn cho trình đọc màn hình.
9. Tin tức & sự kiện:
   - Mục trên trang Hoạt động: 1 bài nổi bật, 3 thẻ (mỗi danh mục 1 bài), chip danh mục và "Xem tất cả tin tức".
   - Trang `/tin-tuc`: hiện 6 bài, nút "Xem thêm bài viết".
   - Trang `/tin-tuc/danh-muc/[slug]`.
   - Trang `/tin-tuc/[slug]`: breadcrumb, slide ảnh, nội dung có tiêu đề phụ và ảnh có chú thích, cột phải dính gồm 3 danh mục kèm số bài và "Bài mới nhất", 3 bài liên quan.
   - Có metadata, canonical, JSON-LD Article và sitemap.
   - 11 bài mẫu trong `src/data/news.ts`. Chỉ bài THPT Giáp Hải có ngày (22/01/2026), các bài khác không hiện ngày.
   - Sau chỉ đạo bổ sung: tin tức không có trong menu hay footer. Breadcrumb ghi Hoạt động > Tin tức & sự kiện, menu tô "Hoạt động".
10. Form đăng ký:
    - Có 10 trường, trường cao đẳng và ngành là danh sách chọn, kèm lựa chọn "Cần tư vấn thêm".
    - Có ô đồng ý liên hệ, báo lỗi tiếng Việt cạnh từng ô và focus vào ô lỗi đầu tiên. Máy tính 2 cột, điện thoại 1 cột.
    - Ban đầu làm theo SMTP, sau đó đổi sang Google Sheet theo chỉ đạo mới: `POST /dang-ky/gui` → Apps Script (`GOOGLE_SCRIPT_URL`, `GOOGLE_SCRIPT_SECRET`) → Sheet. Đã gỡ nodemailer.
    - Chống spam: ô bẫy, giới hạn 5 lần/giờ mỗi IP, chặn gửi từ tên miền khác.
    - Chưa có URL thì form báo "đang được kích hoạt, gọi 0972 669 883".
    - Mã Apps Script và hướng dẫn ở `docs/google-sheet/`.
- Kiểm tra:
  - typecheck và build đạt.
  - 6 trang, `/tin-tuc`, trang danh mục và trang bài đều trả 200; slug sai trả 404.
  - Thử route với Apps Script giả trên máy (POST, chuyển hướng 302, trả `{"ok":true}`):
    - chưa cấu hình: 503;
    - dữ liệu sai: 400 kèm lỗi;
    - hợp lệ: 200, và Apps Script giả nhận đúng 12 khóa;
    - ô bẫy: 200 giả;
    - gửi từ tên miền khác: 403;
    - lần thứ 6 trong giờ: 429.
- Chỉ đạo bổ sung (ưu tiên giao diện):
  - Form đăng ký chỉ còn giao diện và kiểm tra trên trình duyệt. Bấm gửi thì form báo "Chức năng gửi đăng ký đang được kích hoạt, vui lòng gọi 0972 669 883 để được tư vấn", kèm nút gọi; không gửi dữ liệu đi đâu.
  - Đã tạm gỡ route `/dang-ky/gui` (bản mẫu và kết quả thử với Apps Script giả nằm ở commit e79b80b). Hàm `sendRegistration` trong `ContactForm.tsx` là chỗ để nối lại.
  - Giữ `docs/google-sheet/` cho bước sau.
- Bật form Google Sheet (08/12/2026, theo tin nhắn chủ dự án kèm link Apps Script):
  - Khôi phục route `/dang-ky/gui`; `sendRegistration` gọi route này.
  - Link nằm trong `.env.local`, đã gitignore, không commit.
  - Gửi thử 1 đăng ký mẫu (tên "Dòng thử website - xin xóa"): Apps Script trả `{"ok":true}`. Chủ dự án cần xóa dòng này trong Sheet.
  - VPS chưa cập nhật.
- Thêm Facebook và YouTube ở chân trang và trang Liên hệ (commit 91eb9fb).
- Yêu cầu bổ sung tối 08/12/2026:
  - Viết lại 11 bài tin mẫu: có danh sách, câu nhấn, lời mời gọi 0972 669 883; thời gian đọc tự tính.
  - "V World Group" và "V-World Group" không tách dòng (KeepPhrases).
  - Gửi form thành công: màn hình thành công đứng yên, giữ chiều cao khối, có Facebook/YouTube bên dưới.
  - Chân trang có link Giấy chứng nhận đăng ký doanh nghiệp (Google Drive).
  - Thẻ "V World Group đã làm gì?": bỏ ảnh c7 (mờ) ở thẻ Tư vấn, thay bằng c4/c5/c3.
    - Thẻ chuyển sang khung ngang: máy tính 2 thẻ/hàng, tỉ lệ 3:2; điện thoại 4:3, thẻ tự cao thêm khi mở mô tả dài.
    - Cả 5 ảnh gốc của thẻ Tư vấn đều là ảnh ngang. c4 là ảnh rất rộng (1280×591) nên bị cắt hai bên.
    - Tệp c7 vẫn giữ trong album.
- 09/12/2026: Giới thiệu, mục "Chúng tôi là ai": tiêu đề rút gọn "Cùng xây dựng lộ trình nghề", đoạn dẫn 1 câu; ảnh bên phải bỏ nghiêng, thành khung thẳng có slide 5 ảnh (a5, a21, hoc3, thuchanh3, a18) kèm nút trước/sau.
- 09/12/2026: "Chúng tôi là ai" đổi tiêu đề thành "Công ty Cổ phần V-World Group" và đoạn dẫn theo câu chủ dự án gửi.
- 09/12/2026: thêm HANDOFF.md (bàn giao cho tài khoản/phiên mới), CLAUDE.md trỏ tới HANDOFF.md.
- 09/12/2026 (phiên Claude mới): **Ban lãnh đạo** trên Giới thiệu (giữa "Chúng tôi là ai" và "Sứ mệnh"): 3 thẻ ảnh 4:5, Chủ tịch HĐQT Hoàng Văn Công nổi bật ở giữa/đầu, Phó Chủ tịch HĐQT Cao Thị Ngừng, Tổng giám đốc Thạc sĩ Đỗ Quang Khiểm. Ảnh gốc trong `../V World Group/Ảnh lãnh đạo/`, đã cắt 4:5 + WebP ở `public/assets/lanhdao/`. CSS `.leaders` cuối `vworld.css`.
- 09/12/2026: **Bỏ mục "Hợp tác"** ở form `/lien-he` (không còn mailto). Các link `/lien-he?muc-dich=hop-tac` ở Giới thiệu, CtaBand, trang chủ đổi thành `/lien-he`.
- 09/12/2026: **Hồ sơ đính kèm gộp vào form đăng ký** (chủ dự án chọn, thay cho tab "Gửi hồ sơ online" riêng): `FilePicker.tsx` (tối đa 10 tệp JPG/PNG/WebP/PDF/DOC/DOCX, 8MB/tệp, 18MB tổng, không bắt buộc), form gửi multipart tới `POST /dang-ky/gui` (route kiểm tra thêm đuôi và chữ ký byte, hết thời gian 120 giây khi có tệp, không thử lại để khỏi nhân đôi thư mục), `registration.ts` (`Purpose = 'tu-van'`, `filesError`, `signatureOk`). Trang Hồ sơ và hỗ trợ có nút "Gửi hồ sơ online" → `/lien-he`.
  - **Lưu Google Drive, không lưu VPS.** `docs/google-sheet/Code.gs`: nếu có tệp thì tạo thư mục con mỗi học viên trong thư mục `HOSO_FOLDER_ID` (Script property, không commit) và ghi link vào **cột cuối "Link hồ sơ"** của dòng Sheet. README mục 5.
  - **Chủ dự án cần làm:** dán lại Code.gs, đặt `HOSO_FOLDER_ID` (link thư mục chủ dự án đã gửi), chạy `setupHoso`, cấp quyền Drive, Triển khai phiên bản mới (URL giữ nguyên). Chưa thử đầu cuối với Drive thật. Chưa push, chưa deploy.
- 09/12/2026: form đăng ký cho **chọn cả thư mục hồ sơ** (`webkitdirectory`, nút "Chọn cả thư mục" trong `FilePicker.tsx`): giữ đường dẫn tương đối (field `paths`), Apps Script dựng lại thư mục con (tối đa 4 cấp); tối đa 30 tệp, vẫn 8MB/tệp và 18MB tổng vì Nginx 20MB. Điện thoại thường chỉ chọn được tệp lẻ.
- 09/12/2026: **nâng dung lượng hồ sơ lên 100MB / 60 tệp / 12MB mỗi tệp** (chủ dự án yêu cầu >30MB): trình duyệt chia thành đợt ≤ 14MB, gửi lần lượt `step=files` + `uploadId` (hiện "Đang tải hồ sơ lên (2/5)…", lỗi giữa chừng thì gửi lại tiếp từ đợt dở), đợt cuối kèm form đầy đủ; Apps Script gom theo uploadId vào một thư mục (CacheService 6 giờ). `registration.ts`: `splitBatches`, `isUploadId`, `filesError(files, batch)`. Nginx vẫn 20MB/yêu cầu. Drive công ty đã dùng 23,5/30GB: cần nâng gói. Giới hạn chống lạm dụng: 40 đợt/giờ/IP.
- 09/12/2026: đổi tiêu đề khối lãnh đạo thành "Lãnh đạo dẫn dắt V World Group".
- 09/12/2026: **Chống tệp độc hại cho hồ sơ tải lên** (`src/lib/fileScan.ts`, gọi trong `/dang-ky/gui` cho từng tệp, sau khi kiểm tra đuôi và chữ ký byte):
  - Lớp 1 (luôn bật, không cần cài thêm): chặn chuỗi thử virus EICAR; PDF có `/JavaScript`, `/JS`, `/Launch`, `/EmbeddedFile`, `/RichMedia` (kể cả giấu tên kiểu `/J#61vaScript`); `.docx` có `vbaProject`, `activeX`, `embeddings/`, tệp thực thi (.exe, .js, .bat…), bom nén; `.doc` có macro/đối tượng nhúng. Không chặn `/OpenAction` (PDF hợp lệ hay dùng). Đã thử bằng mẫu giả, không có dương tính giả với PDF/docx thường.
  - Lớp 2 (tùy chọn, mặc định tắt): ClamAV qua `clamd` (giao thức INSTREAM) khi đặt `CLAMD_SOCKET` hoặc `CLAMD_HOST` (+`CLAMD_PORT`), `AV_REQUIRED=1` để từ chối khi ClamAV không trả lời. Đã thử bằng clamd giả (sạch, virus, chết). **Chưa bật trên VPS**: VPS Ubuntu 24.04, 1 CPU, 961MB RAM (còn ~495MB trống); clamd cần khoảng 1GB+ RAM nên cần nâng RAM ≥ 2GB trước.
  - Chưa deploy.
- 09/12/2026 (tối): **Nút liên hệ nhanh trên điện thoại** (`CallFab.tsx`, thay nút gọi tròn): bấm mở 4 lựa chọn Gọi 0972 669 883, Facebook, YouTube, Đăng ký (→ `/lien-he#dang-ky`, cuộn tới form có ô hồ sơ; `#dang-ky` có `scroll-margin-top` để không bị header che). Đóng khi bấm ra ngoài/Esc/chọn mục; chỉ hiện dưới 960px.
- 09/12/2026 (tối): **Mở index cho Google + SEO**: chân trang và mô tả SEO bỏ "cao đẳng", "sản xuất" (khớp trang Giới thiệu); thêm canonical, Open Graph/Twitter (ảnh `public/assets/og-vworld.jpg` 1200×630), JSON-LD Organization trong `layout.tsx` (chỉ thông tin công khai có sẵn). **Tin tức vẫn noindex và không vào sitemap** vì là dữ liệu MẪU (`tin-tuc/layout.tsx`, biến `NEWS_INDEXING=on` bật lại khi có bài thật). Trên VPS: `SITE_URL=https://vworldgroup.vn`, `SITE_INDEXING=on`, bỏ 2 dòng `X-Robots-Tag` trong Nginx.
- 09/12/2026 (tối): **CI** `.github/workflows/ci.yml` (typecheck + build với biến giả) chạy khi push main và pull request.
- 10/12/2026 (rạng sáng): **Payload CMS chỉ để đăng Tin tức** (chủ dự án chốt: Payload chỉ đăng tin; ảnh, chữ giao diện vẫn sửa trong code ở máy).
  - `src/payload.config.ts`: collections `users` (khóa 10 phút sau 5 lần sai), `media` (`src/collections/Media.ts`, ảnh JPG/PNG/WebP ≤ 12MB, lưu ở `MEDIA_DIR`, mặc định `./media`, đã gitignore), `news` (`src/collections/News.ts`: tiêu đề, đường dẫn tự tạo không dấu, danh mục 3 loại, ngày (không bắt buộc), tóm tắt, ảnh đại diện, nội dung Lexical, ảnh slide thêm; nháp/xuất bản, giữ 15 phiên bản). Trình soạn thảo `@payloadcms/richtext-lexical`, quản trị tiếng Việt (`@payloadcms/translations`), `sharp`. Migration `src/migrations/20261209_170025_tin_tuc.ts`.
  - Website đọc bài **đã xuất bản** qua `src/lib/news.ts` (`getNewsPosts`), các trang `/tin-tuc`, `/tin-tuc/[slug]`, `/tin-tuc/danh-muc/[slug]`, `/hoat-dong` là `force-dynamic` để bài mới/sửa/xóa hiện ngay (đã thử ISR + revalidatePath trong hook nhưng danh sách không làm mới). Thân bài render bằng `NewsContent.tsx` (ảnh chèn dùng FramedPhoto, Trích dẫn → câu nhấn). Ảnh phát qua route `/media/[...path]`.
  - Máy dev không có cơ sở dữ liệu (hoặc `NEWS_SOURCE=static`) thì tự dùng bài mẫu `src/data/news.ts`; production lỗi DB thì hiện "Tin tức đang được cập nhật".
  - `scripts/seed-news.ts` (`npx payload run scripts/seed-news.ts`): chuyển 11 bài mẫu + 35 ảnh vào Payload, chạy lại không trùng.
  - Thử trên Postgres tạm (embedded-postgres trong thư mục scratch, cổng 55432, cơ sở dữ liệu UTF8): nháp không hiện, xuất bản hiện ngay ở danh sách và trang bài, xóa thì 404; khách không đọc được nháp qua API.
  - Máy này không có Docker Desktop. Postgres thử phải tạo với `ENCODING 'UTF8' TEMPLATE template0` (mặc định WIN1252 làm hỏng tiếng Việt).
- 10/12/2026: nút liên hệ nhanh (CallFab) hiện **cả trên máy tính** (góc phải dưới); thêm nút **về đầu trang** `BackToTop.tsx` góc trái dưới (hiện khi cuộn quá 80% màn hình, giảm chuyển động thì nhảy thẳng).
- 10/12/2026: **Đã push (commit 7d96e78) và deploy VPS**. CI GitHub chạy đạt. Trên VPS: `SITE_URL=https://vworldgroup.vn`, `SITE_INDEXING=on`, `MEDIA_DIR=/home/vworld/media`; bỏ 2 dòng X-Robots-Tag trong Nginx (sao lưu cũ: `/root/app.env.bak-20261210`, `/root/nginx-vworld.bak-20261210`); migration tin tức chạy, seed 11 bài + 35 ảnh vào Payload VPS. Các trang trả 200, thời gian phản hồi máy chủ 0,1–0,27 giây (trang chủ nén gzip ~22KB). Tin tức noindex. `/admin`, `/api` **vẫn chặn** ở Nginx, chờ email quản trị để tạo tài khoản rồi mới mở. PageSpeed API hết lượt miễn phí, chưa đo điểm Lighthouse.
- 11/12/2026: đổi số điện thoại toàn web thành **0979 870 954** (`site.tsx`, thông báo lỗi trong `dang-ky/gui/route.ts`, `registration.ts`). Bài tin đã seed vào Payload còn số cũ trong nội dung, cần cập nhật cơ sở dữ liệu khi deploy.
- 11/12/2026: đã push (commit 0bb6e84), deploy VPS và đổi số trong 11 bài tin trên Payload. Kiểm tra web thật: không còn số cũ.
- 11/12/2026: viết bộ kinh nghiệm làm web để dùng cho dự án khác ở `docs/kinh-nghiem-web/` (README, 01-UI, 02-UX, 03-KY-THUAT-VA-VPS), chưa commit. Tạo tài khoản admin Payload trên VPS: chủ dự án hẹn làm sau (email đã gửi trong chat; 0 tài khoản, `/admin` vẫn chặn; cách làm: đường hầm SSH cổng 3300 rồi chủ dự án tự đặt mật khẩu, sau đó mở Nginx).
- 11/12/2026: bổ sung vào `docs/kinh-nghiem-web/01-UI.md` phần giao diện trên các thiết bị (mốc màn hình, cảm ứng, iPhone/Android, danh sách kiểm tra).
- 11/12/2026: bổ sung phần UX (➕) vào `docs/kinh-nghiem-web/02-UX.md`.
- 11/12/2026: đã push (commit 422c2ef) và deploy thẻ xác minh Google Search Console (`verification.google` trong `src/app/(site)/layout.tsx`). Viết `docs/kinh-nghiem-web/04-UI-MAU-KHOI.md` (mẫu hero, slide ảnh, ảnh ghép, ảnh xếp chồng, Reveal).
- 11/12/2026: chủ dự án đã xác minh quyền sở hữu vworldgroup.vn trên Google Search Console bằng thẻ HTML. **Không xóa** `verification.google` trong `src/app/(site)/layout.tsx`. Việc còn lại (chủ dự án làm): gửi `sitemap.xml`, yêu cầu lập chỉ mục các trang chính.
- 11/12/2026: **Google Analytics 4** (mã đo lường công khai `G-QHL49YP95M` trong `siteEnv.ts`, chỉ bật khi `SITE_INDEXING=on`). `Analytics.tsx` (gắn trong `(site)/layout.tsx`): dải xin đồng ý cookie (Đồng ý/Từ chối, lưu `localStorage` khóa `vw-cookie`), chưa đồng ý thì không tải mã Google. Sự kiện: `click_call`, `click_facebook`, `click_youtube`, `generate_lead` (gửi đăng ký thành công, không kèm dữ liệu cá nhân). Build đạt, HTML không tải googletagmanager trước khi đồng ý. Chưa push/deploy.
- 11/12/2026: đã push (commit 6e09c99) và deploy Google Analytics lên VPS. Web thật có mã `G-QHL49YP95M`, không tải googletagmanager trước khi đồng ý cookie.
- 11/12/2026: SEO đợt 2 (chưa push/deploy): viết lại tiêu đề + mô tả 6 trang theo từ khóa thật (học nghề vừa học vừa làm, cao đẳng nghề, 4 ngành), thêm `BreadcrumbLd.tsx` (BreadcrumbList JSON-LD) ở Giới thiệu, Chương trình, Hoạt động, Hồ sơ và hỗ trợ, Liên hệ. **Không làm FAQPage JSON-LD** vì Google từ 2023 chỉ hiện kết quả FAQ cho trang chính phủ/y tế. Việc còn: chuyển `www.vworldgroup.vn` → `vworldgroup.vn` (301) trong Nginx khi deploy.
- 11/12/2026: đã push (commit c9b0755) và deploy SEO đợt 2. Nginx: `www.vworldgroup.vn` chuyển 301 về `vworldgroup.vn` (khối server riêng cho www; sao lưu trước khi sửa: `/root/nginx-vworld.bak-www-20261211`). Việc chủ dự án: yêu cầu lập chỉ mục lại trang chủ và `/chuong-trinh` trong Search Console.
- 14/12/2026: làm lại hero (section 1) trang chủ theo ảnh chủ dự án gửi: một ảnh banner `public/assets/hero-vworld.webp` (từ `section_hero.png`, 2048×768) và chữ đặt lên ảnh bằng HTML cho giống `anh_goc.png` (CÔNG TY CỔ PHẦN / V-WORLD GROUP / Kết nối sinh viên với doanh nghiệp / Kết nối – Đào tạo – Phát triển). Đã bỏ khỏi hero: dòng nhỏ "Chương trình Sinh viên và Doanh nghiệp", đoạn giới thiệu, 2 nút, 3 thẻ nổi, 4 thông số, slide 3 ảnh. Cỡ chữ dùng đơn vị `cqw` (theo bề rộng khung ảnh) nên chữ luôn đúng vị trí trên ảnh; đã đo khớp bản gốc. Từ 900px trở lên: chữ nằm trên ảnh (tỉ lệ 8:3); dưới 900px: chữ ở trên, ảnh bên dưới. CSS hero cũ (`.home-hero`, `.hero-*`) đã xóa, thay bằng `.hero-banner*` trong `vworld.css`. Chưa push/deploy.
- 14/12/2026 (bổ sung hero): kiểm tra theo thiết bị. Điện thoại (<600px): chữ trên, ảnh dưới (16:11). Máy tính bảng dọc (600–899px): chữ nhỏ hơn, ảnh 2:1. Từ 900px (tablet ngang, laptop, màn lớn): chữ đặt lên ảnh, khung 8:3, tối đa 2200px; chừa thêm 2.4rem phía trên để dải liên hệ và menu không đè lên ảnh.
- 14/12/2026 (sửa hero lần 2, theo yêu cầu chủ dự án): H1 trang chủ chỉ là "V-World Group" ("Công ty Cổ phần" là đoạn `p` ngay trên H1). Hero điện thoại giống hệt máy tính, chỉ thu nhỏ theo tỉ lệ: mọi cỡ màn hình dùng khung ảnh 8:3 và chữ đặt lên ảnh (cỡ chữ `cqw`), đã bỏ bố cục chữ-trên/ảnh-dưới của đợt trước. Trên điện thoại dòng "Kết nối – Đào tạo – Phát triển" khá nhỏ (khoảng 8px) vì đúng tỉ lệ.
- 14/12/2026: thêm hai danh mục tin "Hướng nghiệp" (`huong-nghiep`, để đăng tin ngoài công ty) và "Tuyển sinh" (`tuyen-sinh`, tin tuyển sinh các trường). Sửa `src/data/news.ts` (newsCategories), `src/collections/News.ts` (newsCategoryOptions), migration `20261214_155918_them_danh_muc_tin` (thêm giá trị enum cho `news` và `_news_v`), `payload-types.ts`. Hai trang `/tin-tuc/danh-muc/huong-nghiep` và `/tuyen-sinh` mở được, đang trống (hiện "Danh mục này đang được cập nhật"). Chưa push/deploy; khi deploy `vworld-deploy` sẽ tự chạy migration.
- 14/12/2026: viết 20 bài danh mục Hướng nghiệp (6 hướng nghiệp chung, 4 điện công nghiệp, 3 cơ khí cắt gọt, 3 ô tô, 2 hàn, 2 điện lạnh), mỗi bài 500–700 chữ, tiêu đề ≤70 ký tự, tóm tắt 140–165 ký tự, đường dẫn có từ khóa, có liên kết nội bộ tới Chương trình và Liên hệ. Chỉ viết kiến thức nghề chung, không số liệu lương hay tỉ lệ việc làm, không cam kết; phần kết nối với Chương trình chỉ dùng thông tin trong tài liệu chương trình. Nội dung ở `scripts/huong-nghiep/part1-4.ts`, nạp bằng `npx payload run scripts/seed-huong-nghiep.ts` (chạy lại không trùng bài). Ảnh ở `public/assets/huong-nghiep/` (nguồn trong `kehoach.md`). **Đã push (12f3734), deploy và nạp 20/20 bài lên VPS.** Mục Tin tức vẫn noindex (`NEWS_INDEXING` chưa bật) nên Google chưa lập chỉ mục các bài này; trước khi bật cần quyết định về 11 bài mẫu cũ. Thêm hai danh mục `huong-nghiep` và `tuyen-sinh` (migration `20261214_155918_them_danh_muc_tin`, đã chạy trên VPS).
