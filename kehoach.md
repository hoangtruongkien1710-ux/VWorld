# Kế hoạch website V World Group

## Mục tiêu
Giúp học sinh, gia đình và đối tác hiểu vai trò của Công ty Cổ phần V-World Group qua ảnh hoạt động thật, lộ trình học nghề và thông tin liên hệ trực tiếp.

## Quyết định đã chốt
- Phát triển mã web trong Web_VWorld. Nguồn nội dung là ../V World Group/V_World_Group_Noi_dung_website.docx. Dùng logo đã gửi và ảnh trong thư mục tư liệu.
- Lấy tên trường và ngành từ Word. Phân biệt trường liên kết trong đề án với trường xuất hiện trong album.
- Bỏ nội dung về khoản gia đình phải nộp. Trình bày thời điểm và điều kiện hỗ trợ theo đề án.
- Liên hệ tạm thời qua 0979870954 và group.vworld@gmail.com.
- Áp dụng hướng dẫn trong ../SMEE-Upgrade-V0.9 cho thiết kế, khả năng truy cập, hiệu năng và nghiệm thu.

## Cấu trúc
1. Trang chủ dùng logo, ảnh sinh viên, giới thiệu ngắn và nút xem chương trình hoặc liên hệ.
2. Về công ty trình bày vai trò kết nối, sứ mệnh, tầm nhìn và hoạt động hợp tác.
3. Chương trình Sinh viên và Doanh nghiệp theo tài liệu công ty gửi 08/12/2026: độ tuổi 18–30, 4 ngành (Điện công nghiệp; Cơ khí cắt gọt kim loại; Công nghệ lắp ráp và sửa chữa ô tô; Hàn / Điện lạnh), 30% lý thuyết – 70% thực hành, toàn khóa 03 năm, cơ hội sau tốt nghiệp.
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
- /hoat-dong trình bày ảnh tư vấn, hợp tác và đồng hành cùng sinh viên, kèm mục Tin tức & sự kiện (bài nổi bật + 3 thẻ) dẫn tới /tin-tuc.
- /tin-tuc (danh sách, xem thêm), /tin-tuc/danh-muc/[slug] (3 danh mục), /tin-tuc/[slug] (bài chi tiết, cột danh mục, bài liên quan). Dữ liệu mẫu `src/data/news.ts`. Không có trong menu/footer.
- /huong-dan trình bày hồ sơ và chính sách hỗ trợ.
- /lien-he cung cấp kênh gọi và email, form đăng ký (giao diện + kiểm tra; gửi vào Google Sheet làm sau) và form hợp tác (mailto).

Dùng màu chủ đạo xanh nước biển `#0B45A8` (chốt 07/12/2026), nền trắng và xanh nhạt, thanh điều hướng và chân trang nhất quán trên toàn bộ website.

## Nguồn ảnh và quy ước thay ảnh

Nguồn ảnh hoạt động nằm trong thư mục `../V World Group/` do chủ dự án cung cấp. Logo đang dùng là ảnh đính kèm của chủ dự án, được lưu ở `public/assets/logo.png`. Bộ ảnh hiện tại dùng tư liệu của chủ dự án.

| Nhóm ảnh | Thư mục nguồn, tính từ F:/Web_Kien | Tệp gốc |
|---|---|---|
| Tư vấn THPT | V World Group/Tư vấn tại trường Trung học phổ thông | c1.jpg, c3.jpg, c4.jpg, c5.jpg, c6.jpg, c7.jpg |
| Hợp tác | V World Group/Ảnh hợp tác các trường Cao đẳng, Đại học | a29.jpg, a4.jpg, a5.jpg, a6.jpg, a7.jpg, a9.jpg, c26.jpg; bổ sung 08/12: 5 ảnh đặt tên theo trường → ht-cong-nghe-cao-ha-noi, ht-gtvt-tw2, ht-viet-han, ht-viet-han-2, ht-kinh-te-du-lich-ha-noi |
| Lễ khai giảng: Bách khoa Việt Nam | V World Group/Ảnh cùng sinh viên_lễ khai giảng/Trường Cao đẳng Bách khoa Việt Nam | a15.JPG, a16.JPG, a17.JPG, a18.JPG, a19.JPG, a24.JPG, a25.JPG, a26.JPG |
| Lễ khai giảng: Công nghệ Hà Nội | V World Group/Ảnh cùng sinh viên_lễ khai giảng/Trường Cao đẳng công nghệ Hà Nội | a20.JPG, a21.JPG, a22.JPG, a23.JPG, a27.JPG, a28.JPG |
| Lễ khai giảng: Viglacera | V World Group/Ảnh cùng sinh viên_lễ khai giảng/Trường Cao đẳng Viglacera | a3.jpg, a10.jpg, a11.jpg, a12.jpg, a13.jpg, a14.jpg |
| Sinh viên học tại trường (mới 08/12) | V World Group/Sinh viên học tại trường | hoc1–hoc9.jpg (album `hocTaiTruong`) |
| Thực hành tại doanh nghiệp (mới 08/12) | V World Group/Sinh viên thực hành tại doanh nghiệp | thuchanh1–thuchanh10.jpg (album `thucHanh`) |

- 08/12/2026: thư mục "Ảnh cùng sinh viên" đổi tên thành "Ảnh cùng sinh viên_lễ khai giảng" (ảnh lễ khai giảng của sinh viên chương trình tại các trường). Chú thích "Cùng sinh viên…" đã đổi thành "Lễ khai giảng của sinh viên chương trình Sinh viên và Doanh nghiệp tại …". Tên trường ảnh hợp tác đọc từ tên tệp và băng rôn: CĐ Công nghệ cao Hà Nội, CĐ GTVT Trung ương II ("Chương trình trao đổi hợp tác"), CĐ nghề Việt Nam – Hàn Quốc thành phố Hà Nội, Trung cấp Kinh tế và Du lịch Hà Nội. Ảnh thuchanh6–8 (sinh viên tập trung với vali) ghi "tập trung trước khi đến doanh nghiệp thực hành", cần chủ dự án xác nhận.
- Tổng 57 ảnh album + 7 ảnh `stock`.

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
| cat-got-kim-loai.webp | s-cat-got-kim-loai | https://unsplash.com/photos/eaanLTG7TCU | Sven Daniel | /chuong-trinh (Cơ khí cắt gọt kim loại) |
| han-dien-lanh.webp (08/12/2026, 1280px) | s-han-dien-lanh | https://commons.wikimedia.org/wiki/File:Sparks_fly_at_metal_tech_150623-F-CB366-073.jpg (gốc https://www.dvidshub.net/image/2034117) | Airman 1st Class David Owsianka, U.S. Air Force. **Public domain** (Wikimedia Commons, không phải Unsplash; Unsplash chặn trình duyệt tự động) | /chuong-trinh (Hàn / Điện lạnh) |

08/12/2026: s-nha-may và s-ky-thuat-co-khi không còn dùng (thay bằng ảnh thật thuchanh1 ở /gioi-thieu; ngành Cơ khí cắt gọt kim loại dùng s-cat-got-kim-loai).

### Bố cục ảnh và biểu tượng theo trang

Trang chủ dùng slide ảnh có điều khiển, khối ảnh kèm giới thiệu công ty, dải ảnh nền chạy ngang và thẻ ảnh hoạt động. Trang Giới thiệu kết hợp ảnh hợp tác với sứ mệnh, tầm nhìn và thẻ biểu tượng cho ba nhóm đối tượng. Trang Chương trình dùng ảnh sinh viên cạnh phần mô hình học, thẻ biểu tượng cho bốn ngành và khối lộ trình ba năm. Trang Hoạt động dùng năm album theo chủ đề. Trang Hồ sơ và Liên hệ dùng ảnh tư vấn hoặc hợp tác cạnh khối thông tin và hành động.

### Ảnh do chủ dự án cung cấp (08/12/2026)
| Tệp | id | Nguồn | Dùng ở |
|---|---|---|---|
| public/assets/anh-nha-may.webp (từ anh-nha-may.jpg, 998×561, giữ nguyên ảnh) | anh-nha-may | Ảnh do chủ dự án cung cấp (anh-nha-may.jpg), có watermark Báo Lao Động và đồng phục Jabil; **cần xác nhận quyền sử dụng**. Không xóa watermark. | **Không còn dùng từ 08/12/2026** (đã thay bằng ảnh thật thư mục "Sinh viên thực hành tại doanh nghiệp") |

### Ảnh theo trang sau đợt sửa 08/12/2026
- Trang chủ: hero 2 cột, slide a21, thuchanh2, a16; 3 thẻ nổi (Cao đẳng nghề / Vừa học vừa làm / Nhà trường – Doanh nghiệp) và dải 4 thông số (18 – 30, 03 năm, 4 ngành, 30% – 70%) chỉ lấy từ tài liệu chương trình. Hoạt động: 4 thẻ slide (thêm thực hành thuchanh1, thuchanh4, thuchanh10); slide lớn c5, a12, a20, thuchanh3, c7, ht-viet-han.
- /chuong-trinh: hero slide a18, thuchanh4, hoc1; giới thiệu a12, a24, a20 + ảnh phụ ht-cong-nghe-cao-ha-noi, ht-gtvt-tw2, ht-viet-han-2; đối tượng hoc3, thuchanh5, hoc8; 4 ngành s-dien-cong-nghiep, s-cat-got-kim-loai, s-cong-nghe-o-to, s-han-dien-lanh; tại trường hoc2, hoc6, hoc9, hoc4; tại doanh nghiệp thuchanh2, thuchanh10, thuchanh1, thuchanh9; lộ trình a25, a26, a23, a28, a27; sau tốt nghiệp thuchanh6, thuchanh8, thuchanh7; slide lớn a22, thuchanh3, ht-viet-han, hoc7, a11, ht-kinh-te-du-lich-ha-noi; liên hệ nền a17.
- /gioi-thieu: thẻ Doanh nghiệp a9, thuchanh1, a4.
- /hoat-dong (đợt 6): 5 thẻ chạy slide (khung ngang 3:2 trên máy tính, 4:3 trên điện thoại) c4/c5/c3 (bỏ c7 vì mờ, 08/12/2026), ht-viet-han/ht-cong-nghe-cao-ha-noi/c26, a12/a10/a21, hoc5/hoc2/hoc7, thuchanh8/thuchanh2/thuchanh9; tin tức bìa c1, ht-gtvt-tw2, a16, thuchanh6; thư viện 7 album (thêm "Sinh viên học tại trường", "Thực hành tại doanh nghiệp").

- 08/12/2026 tối: xuất lại toàn bộ ảnh album từ ảnh gốc, cạnh dài tối đa 2048px, WebP chất lượng 84. Ảnh gốc nhỏ hơn 1600px giữ nguyên cỡ: c1, c3, c4, c5, c6, c7, c26, a14. han-dien-lanh.webp tải lại 2048×1435.

## Mạng xã hội (08/12/2026)
- Facebook https://www.facebook.com/profile.php?id=61597186807092 và YouTube https://youtu.be/-M_fQlM50Qs (video "Chương trình Sinh viên và Doanh nghiệp") do công ty cung cấp, khai báo ở `src/components/site.tsx` (`facebookUrl`, `youtubeUrl`, `SocialLinks`). Hiện ở chân trang (mọi trang) và khối liên hệ trang /lien-he, mở tab mới. Chưa nhúng video (chờ chủ dự án đồng ý).

### Ảnh hero trang chủ (14/12/2026)
- `public/assets/hero-vworld.webp`: do chủ dự án cung cấp (tệp `section_hero.png`, không chữ; bản có chữ `anh_goc.png` dùng làm mẫu để dựng chữ HTML). WebP chất lượng 86, 2048×768.

### Ảnh bài Hướng nghiệp (14/12/2026)
Ảnh minh họa lấy từ Wikimedia Commons, chỉ chọn giấy phép cho phép dùng thương mại (CC0, Public domain, CC BY, CC BY-SA; không dùng NC/ND). Chuyển WebP, cạnh dài tối đa 1600px, lưu ở `public/assets/huong-nghiep/`, nạp vào Payload bằng `scripts/seed-huong-nghiep.ts`. Ghi công tác giả và liên kết Wikimedia Commons ở cuối mỗi bài. Chú thích/alt ghi "Ảnh minh họa", không nói là ảnh hoạt động của V World. Ảnh CC BY-SA: chỉ ảnh phải giữ giấy phép đó, không áp lên cả trang.

| Tệp | Tác giả | Giấy phép | Trang gốc |
|---|---|---|---|
| hn-sinh-vien-thuc-hanh-dien.webp | Dbuudehradun | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Electrical_Engineering_students_at_Lab.jpg |
| hn-day-chuyen-lap-rap.webp | Steve Jurvetson | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Tesla_Motors_Assembly_Line_(6858583426).jpg |
| hn-han-ong-ngoai-troi.webp | Newfoundlandguy | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Welding_pipe.jpg |
| hn-tho-dien-lam-viec.webp | editor B (Flickr) | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Electrician_Working.jpg |
| hn-tho-han-tren-khung-thep.webp | FBenjr123 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Baliwagenyo_welder_with_green_hard_hat_working_atop_a_petrol_station_metal_structure_01.jpg |
| hn-may-cnc-van-hanh.webp | Elma Verhouden | Public domain | https://commons.wikimedia.org/wiki/File:CNC_machine.jpg |
| hn-tho-dien-lap-cong-to.webp | Jeromi Mikhael | CC0 | https://commons.wikimedia.org/wiki/File:Electricians_fixing_electricity_meter_5.jpg |
| hn-dong-ho-van-nang.webp | K.Venkataramana | CC0 | https://commons.wikimedia.org/wiki/File:Digital_Multimeter_(To_measure_Voltage,_Current_and_Resistance).jpg |
| hn-tu-dien-xuong.webp | W.carter | Public domain | https://commons.wikimedia.org/wiki/File:Distribution_board_and_wall_in_workshop.jpg |
| hn-sua-quat-dien.webp | Kwamitsey | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Electrician_repairing_a_fun_3.jpg |
| hn-may-tien.webp | Andrew Magill | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Lathe_in_action.jpg |
| hn-may-phay-cnc.webp | Impressionmanufacturer | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:CNC_milling_machine.jpg |
| hn-tho-may-tien-phanh.webp | Amuzujoe | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Lathe_machine_6.jpg |
| hn-han-mig.webp | Prowelder87 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Mig_Welding_Overhead.jpg |
| hn-han-que.webp | Prowelder87 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Shielded_Metal_Arc_Welding_.jpg |
| hn-xuong-sua-o-to.webp | Martin Vorel | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Car_repair_shop.jpg |
| hn-sua-dong-co-o-to.webp | Shixart1985 | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Car_engine_maintenance_involves_a_mechanic_inspecting_and_adjusting_parts_under_the_hood.jpg |
| hn-tho-sua-o-to.webp | Azorbli | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Auto_mechanic_02.jpg |
| hn-do-ap-suat-may-lanh.webp | Airman 1st Class Derrick Bole, U.S. Air Force | Public domain | https://commons.wikimedia.org/wiki/File:379th_ECES_HVAC_technicians_combat_rising_temperatures_(8502255).jpg |
| hn-dan-nong-dieu-hoa.webp | Tony Webster | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Carrier_Outdoor_Split_Air_Conditioner_Heat_Pump_System_(55005181522).jpg |
