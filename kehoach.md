# Kế hoạch website V World Group

## Mục tiêu
Giúp học sinh, gia đình và đối tác hiểu vai trò của Công ty Cổ phần V-World Group qua ảnh hoạt động thật, lộ trình học nghề và thông tin liên hệ trực tiếp.

## Quyết định đã chốt
- Phát triển mã web trong Web_VWorld. Nguồn nội dung là ../V World Group/V_World_Group_Noi_dung_website.docx. Dùng logo đã gửi và ảnh trong thư mục tư liệu.
- Lấy tên trường và ngành từ Word. Phân biệt trường liên kết trong đề án với trường xuất hiện trong album.
- Bỏ nội dung về khoản gia đình phải nộp. Trình bày thời điểm và điều kiện hỗ trợ theo đề án.
- Liên hệ tạm thời qua 0972669883 và group.vworld@gmail.com.
- Áp dụng hướng dẫn trong ../SMEE-Upgrade-V0.9 cho thiết kế, khả năng truy cập, hiệu năng và nghiệm thu.

## Cấu trúc
1. Trang chủ dùng logo, ảnh sinh viên, giới thiệu ngắn và nút xem chương trình hoặc liên hệ.
2. Về công ty trình bày vai trò kết nối, sứ mệnh, tầm nhìn và hoạt động hợp tác.
3. Chương trình Sinh viên và Doanh nghiệp nêu độ tuổi 18–27, các ngành trong Word, lộ trình ba năm và cam kết sau tốt nghiệp.
4. Trường và hoạt động giới thiệu mạng lưới theo Word, dùng ảnh tư vấn THPT, hợp tác và sinh viên sau nhập học với chú thích đúng ngữ cảnh.
5. Hướng dẫn tham gia gồm hồ sơ, hỗ trợ, ăn ở, đi lại, thực hành và liên hệ.

## Các mốc
- Đối chiếu nội dung và chú thích ảnh với tư liệu.
- Duyệt giao diện điện thoại trước, sau đó kiểm tra trên máy tính.
- Hoàn thiện nội dung, điều hướng và các kênh liên hệ.
- Kiểm tra trình duyệt, bàn phím, tương phản, tải ảnh và hiệu năng. Ghi kết quả thực đo trước khi bàn giao.
## Kiến trúc triển khai theo SMEE
Nền dự án là Next.js App Router, TypeScript strict, Payload CMS và PostgreSQL qua @payloadcms/db-postgres. Payload quản lý schema. Khởi tạo nền mới theo xác nhận của chủ dự án; dùng lockfile riêng của Web_VWorld.
1. Kiểm kê route, cấu hình Payload và kiểm tra PostgreSQL local riêng của dự án.
2. Tích hợp VWorldHome vào route trang chủ hiện hữu, nạp CSS ở layout frontend và giữ metadata tiếng Việt, trạng thái noindex của staging. Tích hợp theo các block và Global thương hiệu của Payload, kiểm tra phân quyền, draft/publish và media.
3. Hoàn thiện SEO, liên hệ và các module marketing theo phạm vi. Kiểm tra responsive, accessibility, performance và CI.
4. Kiểm thử UAT trên staging, ghi bằng chứng theo từng gate trước khi nghiệm thu.


## Cấu trúc website nhiều trang
- / giới thiệu V World Group và dẫn đến các nội dung chính.
- /gioi-thieu trình bày sứ mệnh, tầm nhìn và vai trò với từng nhóm đối tượng.
- /chuong-trinh trình bày ngành đào tạo, lộ trình và trường liên kết theo đề án.
- /hoat-dong trình bày ảnh tư vấn, hợp tác và đồng hành cùng sinh viên.
- /huong-dan trình bày hồ sơ và chính sách hỗ trợ.
- /lien-he cung cấp kênh gọi và email cho tư vấn hoặc hợp tác.

Dùng màu chủ đạo xanh nước biển `#0B45A8` (chốt 07/12/2026), nền trắng và xanh nhạt, thanh điều hướng và chân trang nhất quán trên toàn bộ website.

## Nguồn ảnh và quy ước thay ảnh

Nguồn ảnh hoạt động nằm trong thư mục `../V World Group/` do chủ dự án cung cấp. Logo đang dùng là ảnh đính kèm của chủ dự án, được lưu ở `public/assets/logo.png`. Bộ ảnh hiện tại dùng tư liệu của chủ dự án.

| Nhóm ảnh | Thư mục nguồn, tính từ F:/Web_Kien | Tệp gốc |
|---|---|---|
| Tư vấn THPT | V World Group/Tư vấn tại trường Trung học phổ thông | c1.jpg, c3.jpg, c4.jpg, c5.jpg, c6.jpg, c7.jpg |
| Hợp tác | V World Group/Ảnh hợp tác các trường Cao đẳng, Đại học | a29.jpg, a4.jpg, a5.jpg, a6.jpg, a7.jpg, a9.jpg, c26.jpg |
| Sinh viên Bách khoa Việt Nam | V World Group/Ảnh cùng sinh viên/Trường Cao đẳng Bách khoa Việt Nam | a15.JPG, a16.JPG, a17.JPG, a18.JPG, a19.JPG, a24.JPG, a25.JPG, a26.JPG |
| Sinh viên Công nghệ Hà Nội | V World Group/Ảnh cùng sinh viên/Trường Cao đẳng công nghệ Hà Nội | a20.JPG, a21.JPG, a22.JPG, a23.JPG, a27.JPG, a28.JPG |
| Sinh viên Viglacera | V World Group/Ảnh cùng sinh viên/Trường Cao đẳng Viglacera | a3.jpg, a10.jpg, a11.jpg, a12.jpg, a13.jpg, a14.jpg |

- 33 ảnh album được chuyển sang WebP ở `public/assets/album/`, giữ nguyên tên tệp trước phần mở rộng. Ảnh được xoay đúng theo EXIF và giới hạn cạnh dài ở 1280 px. Bản gốc nằm trong thư mục tư liệu.
- `src/components/album.json` lưu đường dẫn web, kích thước và chú thích theo album. Khi thêm ảnh, cập nhật tệp này và dùng chú thích dựa trên tư liệu đã xác nhận. Ảnh trong album sinh viên là ảnh hoạt động theo trường ghi trên thư mục, còn danh sách trường liên kết của chương trình lấy theo đề án Word.
- Trang chủ (sửa đợt 2, 07/12/2026) chọn ảnh theo id trong `src/components/VWorldHome.tsx`, không ảnh nào lặp lại: slide hero a21, a16, a10; khối giới thiệu a4 và a9 (không nhãn, không chú thích); khối Hoạt động của công ty là 3 slide: tư vấn c1, c3, c6; hợp tác c26, a29, a7; sinh viên a18, a11, a22; slide ảnh lớn (thay lưới, đợt 3) c5, a12, a20, a26, c7, a3; nền dải trường a15 (lớp phủ xanh); lộ trình a19; nền khối kêu gọi a14.
- Chú thích đã ghi rõ theo chữ đọc được trên băng rôn: c1 (Chương trình tư vấn, hướng nghiệp học sinh THPT năm 2026, Trường THPT Giáp Hải, Bắc Ninh, 22/01/2026), c26 (Trường Cao đẳng GTVT Trung ương II), a18 (Chào mừng tân sinh viên K14, CĐ Bách khoa Việt Nam), a11/a12/a13 (Chào mừng tân sinh viên cao đẳng ĐCN K26, CĐ Viglacera).
- Trang con (05/12/2026), mỗi trang không lặp ảnh:
  - /gioi-thieu: đầu trang a6; giới thiệu a5 (không chú thích); ba thẻ đối tượng là slide: sinh viên và gia đình a10, a13, a25; nhà trường a29, a7, c26; doanh nghiệp a9, a4, s-nha-may (ảnh minh họa); khối kêu gọi a28.
  - /chuong-trinh: đầu trang a17; tại trường a19; tại doanh nghiệp anh-nha-may (ảnh chủ dự án gửi, không chú thích); tại trường a19 không chú thích; bốn ngành s-dien-cong-nghiep, s-cong-nghe-o-to, s-ky-thuat-co-khi, s-cat-got-kim-loai; lộ trình 5 ảnh chồng a24, a25, a26, a23, a28; khối kêu gọi a27. Đã bỏ banner "Chuẩn bị hồ sơ và tìm hiểu chính sách hỗ trợ".
  - /hoat-dong: đầu trang c6; 3 thẻ ảnh hiện mô tả khi hover c7, a5, a12; thư viện đủ 33 ảnh, lọc theo 5 album; khối kêu gọi a22.
  - /huong-dan: đầu trang c4; hồ sơ a25; chính sách a11; khối kêu gọi a15.
  - /lien-he: đầu trang c3; ảnh bên a23, a13.
- `public/assets/logo-light.png` là bản logo có chữ trắng, sinh từ logo.png (đổi màu phần chữ) để đặt trên nền tối.
- Chưa dùng ảnh hay icon tải từ mạng. Icon lấy từ gói `lucide-react` (giấy phép ISC). Font Be Vietnam Pro (SIL Open Font License) nạp qua Google Fonts bằng next/font. Trang Hoạt động dùng đủ năm album trong `src/app/(site)/hoat-dong/page.tsx`.
- Các ảnh minh họa đã dùng từ trước ở `public/assets/` gồm sinh-vien.webp từ a16.JPG, hop-tac.webp từ a4.jpg, tu-van.webp từ c3.jpg, viglacera.webp từ a12.jpg và ha-noi.webp từ a21.JPG.
- Nếu bổ sung ảnh bên ngoài sau này, ghi URL nguồn, tác giả, giấy phép, tên tệp lưu và trang sử dụng trong mục này.

### Ảnh minh họa tải từ web (07/12/2026)
Chỉ dùng làm ảnh minh họa, chú thích/alt ghi "Ảnh minh họa", không nói là ảnh hoạt động hay đối tác của V World. Tất cả theo Unsplash License (dùng miễn phí cho mục đích thương mại, không bắt buộc ghi công). Đã chuyển WebP, cạnh dài tối đa 1600px, lưu ở `public/assets/stock/`, khai báo trong `album.json` khóa `stock`.

| Tệp | id | Nguồn | Tác giả | Dùng ở |
|---|---|---|---|---|
| nha-may.webp | s-nha-may | https://unsplash.com/photos/WjOWazUPAss | ThisisEngineering | /gioi-thieu (thẻ Doanh nghiệp) |
| dien-cong-nghiep.webp | s-dien-cong-nghiep | https://unsplash.com/photos/PkHf7BUWbtk | Toolmash Expo | /chuong-trinh (Điện công nghiệp) |
| cong-nghe-o-to.webp | s-cong-nghe-o-to | https://unsplash.com/photos/bEGTsOCnHro | Kate Ibragimova | /chuong-trinh (Công nghệ ô tô) |
| ky-thuat-co-khi.webp | s-ky-thuat-co-khi | https://unsplash.com/photos/SRqJ3eli-4I | EnCata PD | /chuong-trinh (Kỹ thuật cơ khí) |
| cat-got-kim-loai.webp | s-cat-got-kim-loai | https://unsplash.com/photos/eaanLTG7TCU | Sven Daniel | /chuong-trinh (Cắt gọt kim loại) |

### Bố cục ảnh và biểu tượng theo trang

Trang chủ dùng slide ảnh có điều khiển, khối ảnh kèm giới thiệu công ty, dải ảnh nền chạy ngang và thẻ ảnh hoạt động. Trang Giới thiệu kết hợp ảnh hợp tác với sứ mệnh, tầm nhìn và thẻ biểu tượng cho ba nhóm đối tượng. Trang Chương trình dùng ảnh sinh viên cạnh phần mô hình học, thẻ biểu tượng cho bốn ngành và khối lộ trình ba năm. Trang Hoạt động dùng năm album theo chủ đề. Trang Hồ sơ và Liên hệ dùng ảnh tư vấn hoặc hợp tác cạnh khối thông tin và hành động.

### Ảnh do chủ dự án cung cấp (08/12/2026)
| Tệp | id | Nguồn | Dùng ở |
|---|---|---|---|
| public/assets/anh-nha-may.webp (từ anh-nha-may.jpg, 998×561, giữ nguyên ảnh) | anh-nha-may | Ảnh do chủ dự án cung cấp (anh-nha-may.jpg), có watermark Báo Lao Động và đồng phục Jabil; **cần xác nhận quyền sử dụng**. Không xóa watermark. | /chuong-trinh, khối "Tại doanh nghiệp" |
