# Kinh nghiệm làm website theo yêu cầu của chủ dự án

## Cách bắt đầu
- Đọc file này trước để hiểu các quyết định thiết kế. Đọc tiếp [kế hoạch](kehoach.md) để tra nguồn nội dung, ảnh và [tiến độ](tiendo.md) để biết việc đã làm.
- Đọc bộ hướng dẫn `../SMEE-Upgrade-V0.9/`, bắt đầu từ START-HERE.md và ENGINEERING-RULES.md. Chủ dự án đã chọn khởi tạo mới trong Web_VWorld với Next.js App Router, TypeScript strict, Payload CMS và PostgreSQL. Thay đổi giao diện ở src/app và src/components. File index.html ở thư mục gốc chỉ là bản mẫu cũ.
- Khi hướng dẫn chạy local, dùng lệnh PowerShell phù hợp với terminal tích hợp của VS Code. Môi trường dự án dùng Node 24.22.3, Docker cho PostgreSQL và cổng web 3100. Kiểm tra trang thực sự tải được sau khi sửa.

## Thiết kế để người xem tin vào công ty và chương trình
- Xây dựng website doanh nghiệp nhiều trang. Trang chủ giúp người xem chọn hướng đi. Giới thiệu, Chương trình, Hoạt động, Hồ sơ và hỗ trợ, Liên hệ có đường dẫn riêng và dùng chung điều hướng.
- Màu chủ đạo là xanh nước biển `#0B45A8` (chốt 07/12/2026; `#0120FA` bị chê quá sáng, không dùng tím than). Dùng ảnh thật kèm chú thích để phụ huynh thấy công ty đã làm việc với ai và trong hoàn cảnh nào. Tránh tự thêm thành tích, số liệu hoặc cam kết tuyển dụng.
- Phối nhiều kiểu trình bày ngay trong từng trang. Ví dụ, đặt ảnh hợp tác cạnh sứ mệnh công ty, dùng thẻ có biểu tượng cho nhóm đối tượng và ngành học, dùng khung ảnh có chú thích cho hoạt động. Chọn biểu tượng giúp nhận ra nội dung hoặc hành động.
- Dùng nhiều ảnh tư liệu. Trang chủ có slide ảnh nổi bật và một section dùng dải ảnh chạy ngang làm nền. Giữ chữ dễ đọc trên nền ảnh, có nút tạm dừng và hỗ trợ giảm chuyển động. Trang Hoạt động chia album để người xem duyệt theo chủ đề.
- Kiểm tra trên điện thoại và máy tính, đặc biệt việc cắt ảnh tập thể, khả năng đọc chú thích, điều hướng, nút chuyển ảnh và liên hệ.

## Tiêu chuẩn giao diện bắt buộc (phong cách A, chốt 04/12/2026)
Các mục dưới đây đo được. Chưa đạt mục nào thì chưa được báo xong.
- Phong cách: doanh nghiệp sang trọng. Xanh `#0B45A8` cho nền khối đậm, footer, liên kết, icon và nút; xanh đậm `#07307f` cho topbar/nền sâu; vàng `#ffc23d` cho nút hành động chính (chữ tối) và điểm nhấn nhỏ trên nền xanh, chữ vàng trên nền trắng dùng `--gold-dark #8f6100`; chữ chính `--ink #0b1233`. Chữ trắng trên `#0B45A8` và chữ `#0B45A8` trên nền trắng đều ~8,6:1 (đạt AAA). Tên biến `--navy-*` giữ lại cho tương thích nhưng trỏ về tông xanh này. Đầu trang (trang chủ và mọi trang con) nền sáng: ảnh dưới lớp phủ trắng, chữ tối, header logo màu; không đặt chú thích hay nút điều khiển trên ảnh nền. Slide ảnh dùng chung `AutoSlides` (3 giây/ảnh, dừng khi rê chuột/focus). Máy của chủ dự án bật giảm chuyển động (Windows tắt hiệu ứng) nên slide vẫn phải tự đổi ảnh; khi `prefers-reduced-motion` chỉ mờ dần, không trượt/phóng. Chữ tiêu đề hero trên điện thoại: "CÔNG TY CỔ PHẦN" và dòng nhỏ phía trên mỗi cụm một dòng (đã đo ở 360px). Chủ dự án không thích icon đè ảnh và dòng chú thích tên trường dưới ảnh/thẻ: alt vẫn mô tả đúng, nhưng không hiện chú thích. Mọi màu, cỡ chữ, khoảng cách, bo góc, bóng đổ lấy từ biến trong `:root` của `src/components/vworld.css`, không viết số rời.
- Chữ: Be Vietnam Pro qua `next/font/google` (layout `(site)`). Không dùng font hệ thống làm font chính.
- Icon: `lucide-react`. Không vẽ tay path SVG. `SiteIcon` chỉ là bảng ánh xạ tên sang icon Lucide.
- Mỗi trang có tối thiểu 3 kiểu khối khác nhau (ví dụ ảnh + chữ, lưới thẻ icon, dòng thời gian, dải số liệu từ đề án, lưới ảnh, khối kêu gọi có ảnh nền) và tối thiểu 3 ảnh tư liệu khác nhau. Một ảnh không lặp lại trên cùng một trang.
- Ảnh tập thể giữ đúng tỷ lệ gốc (không ép 3:2 cắt người). Chỉ ảnh nền trang trí mới được `object-fit: cover`.
- Chú thích ảnh ghi rõ trường, sự kiện, thời gian nếu đọc được trên băng rôn hoặc biết chắc. Không đoán.
- Thư viện ảnh: lưới so le và lightbox (`yet-another-react-lightbox`, component `PhotoGallery`).
- Header dính, có `aria-current` cho trang đang xem. Điện thoại dưới 960px hiện 6 nút menu dưới logo (không dùng ☰) và nút gọi nổi.
- Footer có logo, mô tả, danh mục, địa chỉ, điện thoại, email, bản đồ. Mã số thuế, Zalo, Facebook chỉ thêm khi chủ dự án cung cấp.
- Hiệu ứng: hiện dần khi cuộn (`Reveal`), nổi thẻ và phóng ảnh khi rê chuột, chữ tiêu đề hiện từng từ. Nội dung phải hiện đủ khi JavaScript chưa chạy. Mọi chuyển động tắt khi `prefers-reduced-motion`.
- Kiểm tra: không chụp ảnh kiểm tra. Chỉ chạy `npm run typecheck` và `npm run build`, mở bản xem thử và báo URL; chủ dự án tự kiểm tra bằng mắt.

## Nội dung và nguồn ảnh của V World Group
- Menu điện thoại hiện sẵn dạng nút bấm (3 cột × 2 hàng, mỗi nút cao ≥ 44px), không dùng nút ☰, để người không rành công nghệ nhìn là biết bấm.
- Nội dung chương trình (08/12/2026) theo tài liệu công ty: 18–30 tuổi; 4 ngành Điện công nghiệp, Cơ khí cắt gọt kim loại, Công nghệ lắp ráp và sửa chữa ô tô, Hàn / Điện lạnh; 30% lý thuyết – 70% thực hành; 03 năm; trụ sở Số 2 TDP. Duệ Bao, Phường Tiên Du, TP. Bắc Ninh. Các trang khác phải khớp trang Chương trình. Ảnh bố cục khách gửi có số liệu mẫu (100%, 150+, 10.000+…): chỉ học bố cục, không dùng số. Thư mục ảnh "Ảnh cùng sinh viên_lễ khai giảng" là ảnh lễ khai giảng, chú thích ghi "Lễ khai giảng…".
- Không có thông tin hỗ trợ học phí 70% Nhà nước / 30% doanh nghiệp (chủ dự án bỏ 08/12/2026).
- Tiêu đề chữ hoa tiếng Việt có dấu cần line-height ≥ 1.16–1.24 để dấu không chạm dòng trên. Không xoay (rotate) ảnh lớn vì làm ảnh mờ; ảnh xếp chồng nhỏ thì được.
- Không có chương trình học bổng: không dùng chữ "học bổng", gọi đúng tên "Chương trình Sinh viên và Doanh nghiệp". Văn bằng chỉ ghi "bằng cao đẳng nghề", không ghi "chính quy" (chủ dự án lưu ý 08/12/2026).
- Lấy nội dung, tên trường và ngành từ `../V World Group/V_World_Group_Noi_dung_website.docx`. Theo yêu cầu của chủ dự án, bỏ nội dung về khoản gia đình phải nộp. Thông tin liên hệ tạm thời là 0979870954 và group.vworld@gmail.com.
- Ưu tiên ảnh chủ dự án cung cấp theo ba nhóm: sinh viên sau nhập học, hợp tác với cao đẳng/đại học và tư vấn tại THPT. Tên trường trong thư mục ảnh dùng để chú thích hoạt động. Danh sách trường liên kết của chương trình lấy từ bản Word.
- Có thể dùng ảnh trên mạng làm phần tử giao diện. Khi dùng, ghi nguồn, tác giả và giấy phép nếu có; dùng ảnh hoạt động thực tế của công ty cho các nội dung giới thiệu sự kiện của công ty.
- Mỗi lần thêm hoặc thay ảnh, cập nhật mục nguồn ảnh trong kehoach.md với thư mục hoặc URL nguồn, tên tệp gốc, tệp dùng trên web và trang/slide sử dụng. Cập nhật album.json nếu thay album. Ghi kết quả thực hiện và kiểm tra vào tiendo.md để AI sau tiếp tục đúng chỗ.

## Quy ước thêm từ đợt 6 (08/12/2026)
- Từ ghép tiếng Việt không được tách hai dòng, ví dụ "đào tạo", "sinh viên", "doanh nghiệp", "sản xuất". Dùng `KeepPhrases` (danh sách `PHRASES`). Không chèn `&nbsp;` tay vào từng chỗ.
- Tiêu đề hai vế có thể dùng `.title-lines` (mỗi vế một `span`). Vế đầu không xuống dòng, ví dụ "Học đi đôi với hành," trên điện thoại.
- Slide không có nút tạm dừng/phát. Chỉ dùng mũi tên và chấm; rê chuột hoặc focus thì dừng.
- Nút CTA (gọi điện, gửi email) gọn: cao khoảng 42px, rộng theo chữ, đặt cạnh nhau hoặc căn giữa.
- Không ghi "Đông Anh".
- Tin tức hiện là dữ liệu mẫu (`src/data/news.ts`), chỉ lấy từ ảnh và sự kiện thật. Không hiện ngày khi chưa biết chắc. Tin tức nằm trong trang Hoạt động, không nằm trong menu hay footer.
- Form đăng ký hiện chỉ có giao diện và kiểm tra. Khi bấm gửi, form báo thật là chức năng đang được kích hoạt, kèm số điện thoại. Không giả vờ thành công, không gửi email. Sau này gửi tiếp qua Apps Script vào Google Sheet (`docs/google-sheet/`).
- Thẻ "V World Group đã làm gì?" chạy slide 3 ảnh/thẻ, mỗi thẻ lệch nhau 0,6 giây. Trong cùng một trang, ảnh slide không trùng ảnh bìa tin tức.
