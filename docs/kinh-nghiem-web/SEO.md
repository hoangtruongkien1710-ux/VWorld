# SEO.md — kỹ năng tối ưu SEO cho website

Đúc kết từ website V World Group (Next.js App Router, 12/2026), viết để dùng lại cho website khác.
Đọc kèm: `03-KY-THUAT-VA-VPS.md` (máy chủ), `02-UX.md` (nội dung), báo cáo thực tế của V World ở `docs/SEO.html`.

---

## 0. SEO gồm 4 phần, làm theo thứ tự

| Phần | Câu hỏi | Ai làm |
|---|---|---|
| 1. Kỹ thuật | Google có vào, đọc và hiểu được web không? | Người làm web |
| 2. Nội dung | Trang có trả lời đúng điều người ta tìm không? | Khách + người làm web |
| 3. Uy tín | Có nơi khác nhắc tới, đặt link về web không? | Khách |
| 4. Đo lường | Bao nhiêu người tìm thấy, họ làm gì trên web? | Khách, người làm web cài đặt |

Kỹ thuật là điều kiện cần. Nội dung và uy tín mới quyết định thứ hạng lâu dài.

---

## 1. Quy tắc vàng

1. **Chặn Google khi đang thử nghiệm, chỉ mở khi đã có tên miền + HTTPS + nội dung thật.** Mở sớm trên địa chỉ IP thì Google lưu sai địa chỉ, phải chuyển lại.
2. **Mở rồi thì mở trọn**: kiểm tra đủ cả ba chỗ chặn (thẻ meta robots, `robots.txt`, header `X-Robots-Tag` của Nginx).
3. **Một trang chỉ có một địa chỉ**: chọn có hoặc không có `www`, chuyển 301 bản còn lại; http chuyển sang https; khai báo `canonical`.
4. **Không bịa**: tiêu đề, mô tả, dữ liệu có cấu trúc chỉ ghi điều có thật trên trang. Google phạt nội dung đánh lừa, khách cũng mất tin.
5. **Dữ liệu mẫu phải `noindex`** và không đưa vào sitemap cho tới khi thay bằng nội dung thật.
6. **Không xóa thẻ xác minh Search Console** sau khi xác minh.
7. **Đo trước khi sửa**: xem Search Console và Analytics rồi mới quyết định sửa trang nào.

---

## 2. SEO kỹ thuật trong Next.js App Router

### 2.1 Biến bật/tắt lập chỉ mục
```ts
// src/components/siteEnv.ts — đọc lúc build, đổi giá trị phải build lại
export const siteUrl = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
export const allowIndexing = process.env.SITE_INDEXING === 'on'        // mặc định TẮT
export const newsIndexable = process.env.NEWS_INDEXING === 'on'        // mục tin tức bật riêng
```

### 2.2 Metadata chung (layout)
```ts
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Thương hiệu | Lợi ích chính bằng từ khóa', template: '%s | Thương hiệu' },
  description: '140–160 ký tự, có từ khóa chính, nói rõ đơn vị làm gì cho ai.',
  alternates: { canonical: './' },                 // mỗi trang tự có canonical của chính nó
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: 'website', locale: 'vi_VN', siteName: 'Thương hiệu', images: [{ url: '/assets/og.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', images: ['/assets/og.jpg'] },
  verification: { google: 'MA_XAC_MINH_SEARCH_CONSOLE' },   // mã công khai, không phải bí mật
}
```
- `<html lang="vi">`.
- Ảnh chia sẻ (Open Graph) 1200×630px, JPG dưới 300KB, chữ to đọc được trên điện thoại.

### 2.3 Metadata từng trang
```ts
export const metadata: Metadata = {
  title: 'Tên trang có từ khóa',        // template tự thêm " | Thương hiệu"
  description: 'Mô tả riêng của trang này.',
}
```
Trang động (bài viết): dùng `generateMetadata` lấy tiêu đề, tóm tắt, ảnh bìa của bài.

### 2.4 robots.txt
```ts
// src/app/robots.ts
export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api'] },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
```

### 2.5 sitemap.xml
```ts
// src/app/sitemap.ts
export const revalidate = 3600
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = siteRoutes.map(path => ({ url: `${siteUrl}${path === '/' ? '' : path}`, changeFrequency: 'monthly', priority: path === '/' ? 1 : 0.8 }))
  if (!newsIndexable) return pages                      // bài mẫu chưa đưa vào
  const posts = await getNewsPosts()
  return [...pages, ...posts.map(p => ({ url: `${siteUrl}/tin-tuc/${p.slug}`, lastModified: p.updatedAt }))]
}
```

### 2.6 Dữ liệu có cấu trúc (JSON-LD)
Luôn thay `<` bằng `<` khi nhúng để tránh chèn mã.
```tsx
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
```
| Loại | Đặt ở | Ghi chú |
|---|---|---|
| `Organization` | layout | tên, logo, URL, điện thoại, email, địa chỉ, `sameAs` (Facebook, YouTube) |
| `BreadcrumbList` | mỗi trang con | Trang chủ › Tên trang |
| `Article` / `NewsArticle` | trang bài viết | tiêu đề, ảnh, ngày (chỉ khi biết chắc), tác giả là tổ chức |
| `LocalBusiness` | trang liên hệ (nếu có cửa hàng/văn phòng tiếp khách) | địa chỉ, giờ mở cửa |
| ~~`FAQPage`~~ | — | **Từ 2023 Google chỉ hiện cho trang chính phủ, y tế.** Web thường không cần làm |

Kiểm tra: https://search.google.com/test/rich-results và https://validator.schema.org

### 2.7 Máy chủ (Nginx)
- HTTPS bằng Let's Encrypt, http → https 301.
- `www` → không `www` (hoặc ngược lại) 301, bằng khối `server` riêng:
```nginx
server {
    listen 443 ssl; listen [::]:443 ssl;
    server_name www.ten-mien.vn;
    ssl_certificate /etc/letsencrypt/live/ten-mien.vn/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/ten-mien.vn/privkey.pem;
    return 301 https://ten-mien.vn$request_uri;
}
```
- Khi đang thử nghiệm: `add_header X-Robots-Tag "noindex, nofollow" always;`. Mở thì xóa.
- Nén gzip, cache dài cho `/_next/static/`.
- Trang lỗi 404 trả đúng mã 404 (Next làm sẵn với `notFound()`).

### 2.8 Tốc độ (Core Web Vitals)
| Chỉ số | Mục tiêu (điện thoại) | Cách đạt |
|---|---|---|
| LCP (nội dung chính hiện) | < 2,5 giây | ảnh đầu trang `priority`, WebP, `sizes` đúng |
| INP (phản hồi khi bấm) | < 200 ms | ít JavaScript, component client nhỏ |
| CLS (trang không giật) | < 0,1 | ảnh có `width/height`, font qua `next/font` |

Đo: https://pagespeed.web.dev (dùng tab Điện thoại), báo cáo "Chỉ số Thiết yếu về Web" trong Search Console.

### 2.9 Ảnh
- Tên tệp không dấu, có nghĩa (`le-khai-giang-cd-viglacera.webp`, không phải `IMG_1234.webp`).
- `alt` mô tả đúng nội dung ảnh, ghi sự kiện, địa điểm nếu biết chắc.
- WebP, cạnh dài ≤ 2048px, chất lượng ~84.

### 2.10 Đường dẫn (URL)
- Chữ thường, không dấu, nối bằng gạch ngang: `/chuong-trinh`, `/tin-tuc/le-khai-giang-2026`.
- Ngắn, có từ khóa, không đổi sau khi đã lên Google. Bắt buộc đổi thì chuyển 301 từ địa chỉ cũ.

---

## 3. Nội dung và từ khóa

### 3.1 Tìm từ khóa
1. Liệt kê cách khách hàng **thật sự gõ** (hỏi người nghe điện thoại, xem tin nhắn Facebook).
2. Gõ thử trên Google, xem phần **"Mọi người cũng hỏi"** và **"Tìm kiếm liên quan"** cuối trang.
3. Sau khi web chạy: Search Console → **Hiệu suất** → tab **Truy vấn**.
4. Chia 3 nhóm:
   - **Thương hiệu**: tên công ty, tên chương trình (dễ lên top nhất).
   - **Dịch vụ**: "học nghề điện công nghiệp", "cao đẳng nghề vừa học vừa làm".
   - **Địa phương**: dịch vụ + tỉnh/thành ("… Bắc Ninh").

### 3.2 Gán từ khóa cho trang
Mỗi trang **một từ khóa chính** + vài từ phụ. Hai trang không tranh cùng một từ khóa.

### 3.3 Viết tiêu đề (title)
- 50–60 ký tự (dài hơn bị cắt), từ khóa chính ở đầu, tên thương hiệu ở cuối.
- Mỗi trang một tiêu đề khác nhau.
- Viết cho người đọc muốn bấm vào, không nhồi từ khóa.

### 3.4 Viết mô tả (description)
- 140–160 ký tự, tóm đúng nội dung trang, có từ khóa (Google in đậm chữ trùng).
- Có lời mời hành động ("Gửi hồ sơ online", "Gọi tư vấn").
- Google có thể tự chọn đoạn khác, nhưng mô tả tốt làm tăng tỉ lệ bấm.

### 3.5 Trong trang
- Một `h1` duy nhất, chứa từ khóa chính. `h2`, `h3` theo thứ tự, không nhảy cấp.
- Đoạn đầu trang nói rõ trang này về gì.
- Liên kết nội bộ có chữ mô tả ("xem danh mục hồ sơ" thay vì "bấm vào đây").
- Nội dung đủ sâu để trả lời câu hỏi: ai, điều kiện, các bước, chi phí/quyền lợi (nếu được phép công bố), liên hệ.

### 3.6 Tin tức, bài viết
- Đều đặn 1–2 bài/tuần tốt hơn 10 bài một lần rồi bỏ.
- Mỗi bài trả lời một câu hỏi hoặc kể một sự kiện thật, có ảnh thật.
- Tiêu đề bài có từ khóa, đường dẫn ngắn, ảnh bìa có `alt`.
- Liên kết từ bài về trang dịch vụ chính.

---

## 4. Uy tín bên ngoài (off-page)

1. **Hồ sơ doanh nghiệp trên Google (Google Business Profile)**: https://business.google.com — quan trọng nhất cho tìm theo tên và theo địa phương. Xác minh bằng mã gửi qua điện thoại/bưu thiếp/video.
2. Địa chỉ web trong phần **Giới thiệu** của Facebook, YouTube, Zalo OA, TikTok.
3. **Tên – địa chỉ – điện thoại (NAP) giống hệt nhau** ở mọi nơi.
4. Link từ đối tác (trường, doanh nghiệp, hiệp hội), báo địa phương, danh bạ doanh nghiệp uy tín.
5. Không mua link hàng loạt, không trao đổi link rác: dễ bị Google phạt.

---

## 5. Google Search Console (quy trình chuẩn)

Địa chỉ: https://search.google.com/search-console

### 5.1 Thêm và xác minh web
1. **Thêm tài sản** → chọn **Tiền tố URL** → nhập `https://ten-mien.vn/`.
   (Hoặc **Miền** nếu có quyền sửa DNS: xác minh bằng bản ghi TXT, gom cả www/http.)
2. Chọn **Thẻ HTML**, chép mã `content="..."`.
3. Gắn vào `metadata.verification.google`, build, đưa lên web thật.
4. Bấm **Xác minh**. Nên thêm cách xác minh thứ hai (Google Analytics hoặc DNS) phòng khi thẻ bị xóa.

### 5.2 Gửi sơ đồ trang web
**Lập chỉ mục → Sơ đồ trang web** → ô bên cạnh tên miền chỉ gõ `sitemap.xml` → **Gửi**.
Kết quả mong muốn: Trạng thái **Thành công**, số trang khám phá đúng số trang thật.
"Lỗi xử lý tạm thời" thường tự hết sau 1–2 ngày.

### 5.3 Yêu cầu lập chỉ mục
Dán địa chỉ trang vào **thanh tìm kiếm trên cùng** → Enter → **Yêu cầu lập chỉ mục**.
- Chỉ làm cho trang chính và trang vừa sửa nhiều. Có giới hạn số lần mỗi ngày.
- Gửi lại nhiều lần không nhanh hơn.
- **Kiểm tra URL đang hoạt động** để xem Google đọc trang hiện tại thế nào (được phép lập chỉ mục chưa, canonical là gì).

### 5.4 Đọc kết quả kiểm tra URL
| Thông báo | Ý nghĩa | Làm gì |
|---|---|---|
| URL nằm trên Google | Đã lập chỉ mục | Không cần làm gì |
| URL không nằm trên Google + Đã yêu cầu lập chỉ mục | Đang chờ | Chờ vài ngày |
| Bị chặn bởi robots.txt / noindex | Đang chặn | Kiểm tra 3 chỗ chặn ở mục 1 |
| Trang có chuyển hướng | Đang xem bản www/http | Kiểm tra bản chính |
| Google chọn canonical khác | Trùng nội dung | Kiểm tra canonical, chuyển 301 |

"Không có thông tin nào cho trang này" trên Google: Google biết địa chỉ nhưng từng bị chặn đọc. Mở chặn rồi yêu cầu lập chỉ mục, chờ Google đọc lại.

### 5.5 Theo dõi hằng tuần
- **Hiệu suất**: lượt nhấp, lượt hiển thị, CTR, **vị trí trung bình**; lọc theo **Truy vấn** và **Trang**.
  - Hiển thị nhiều, nhấp ít → sửa tiêu đề/mô tả cho hấp dẫn hơn.
  - Vị trí 8–20 → bổ sung nội dung, link nội bộ cho trang đó.
- **Trang** (Lập chỉ mục): trang nào chưa được lập chỉ mục và vì sao.
- **Chỉ số Thiết yếu về Web**, **Trải nghiệm**: lỗi tốc độ, lỗi trên điện thoại.
- **Thao tác thủ công**, **Vấn đề bảo mật**: phải trống.

### 5.6 Xem thứ hạng một từ khóa
**Hiệu suất → Kết quả tìm kiếm → + Mới → Truy vấn → Truy vấn chứa** → gõ từ khóa → cột **Vị trí trung bình**.
Tự gõ trên Google thì dùng tab ẩn danh; kết quả khác nhau theo người và nơi, số Search Console mới đáng tin.

---

## 6. Google Analytics 4 (quy trình chuẩn)

Địa chỉ: https://analytics.google.com

### 6.1 Tạo
1. **Quản trị (bánh răng) → + Tạo → Tài khoản**. Mỗi khách **một tài khoản riêng**, không gắn vào tài khoản của khách khác.
2. Chia sẻ dữ liệu: nên bỏ tích (web có dữ liệu cá nhân thì càng ít chia sẻ càng tốt).
3. **Tài sản**: tên miền, múi giờ **Việt Nam**, tiền tệ **VND**.
4. Chi tiết kinh doanh và mục tiêu: chọn gần đúng (không ảnh hưởng đo lường).
5. **Luồng dữ liệu → Web** → `https://ten-mien.vn`, giữ **Tính năng đo lường nâng cao** bật.
6. Chép **Mã đo lường** `G-XXXXXXXXXX` (mã công khai).

### 6.2 Gắn vào web có xin đồng ý cookie
- Chỉ tải `gtag.js` sau khi người xem bấm **Đồng ý**; lưu lựa chọn trong `localStorage`.
- Chỉ bật trên web thật (cùng điều kiện `SITE_INDEXING=on`), máy dev và bản thử không gửi số liệu.
- Mã mẫu: `src/components/Analytics.tsx` của dự án V World.
- Lưu ý: bản xem thử trên máy build ở chế độ web thật sẽ gửi số liệu thật nếu bấm Đồng ý. Build bản thử với `SITE_INDEXING` tắt.

### 6.3 Sự kiện nên đếm
| Sự kiện | Khi nào |
|---|---|
| `click_call` | bấm link `tel:` |
| `click_facebook`, `click_youtube`, `click_zalo` | bấm link mạng xã hội |
| `generate_lead` | gửi form đăng ký thành công |

**Không gửi** tên, số điện thoại, email, nội dung form lên Analytics.
Sau khi có dữ liệu: **Quản trị → Sự kiện** → đánh dấu `generate_lead`, `click_call` là **Sự kiện chính** (key event) để báo cáo chuyển đổi.

### 6.4 Kiểm tra
**Báo cáo → Tổng quan theo thời gian thực**, mở web ở tab ẩn danh, bấm Đồng ý → thấy 1 người dùng, sự kiện `page_view`.
Nhớ kiểm tra **đúng tài sản** ở góc trên trái.

### 6.5 Nên làm thêm
- **Liên kết Search Console với Analytics**: Quản trị → Liên kết sản phẩm → Search Console.
- **Giữ dữ liệu 14 tháng**: Quản trị → Thu thập và sửa đổi dữ liệu → Lưu giữ dữ liệu.
- Lọc lưu lượng nội bộ (IP văn phòng) nếu nhân viên vào web nhiều.

### 6.6 Báo cáo nên xem hằng tháng
- **Thu nạp → Thu nạp lưu lượng truy cập**: người đến từ Google, Facebook, trực tiếp…
- **Tương tác → Trang và màn hình**: trang xem nhiều nhất, thời gian xem.
- **Tương tác → Sự kiện**: số lần gọi, gửi đăng ký.
- **Người dùng → Công nghệ**: tỉ lệ điện thoại/máy tính.

---

## 7. Lộ trình SEO cho một website mới (A → Z)

| Giai đoạn | Việc |
|---|---|
| **Trước khi làm** | Từ khóa theo 3 nhóm; danh sách trang và từ khóa của từng trang; tên miền |
| **Khi code** | noindex mặc định; metadata, canonical, OG; robots, sitemap; JSON-LD; URL không dấu; ảnh WebP + alt; một h1/trang |
| **Đưa lên VPS** | HTTPS, http→https, www→không www; vẫn noindex; khách duyệt nội dung |
| **Ngày mở** | `SITE_INDEXING=on`, bỏ X-Robots-Tag, build lại; kiểm tra robots.txt, thẻ meta, header |
| **Ngay sau khi mở** | Search Console: xác minh, gửi sitemap, yêu cầu lập chỉ mục trang chính; Analytics + cookie |
| **Tuần đầu** | Google Business Profile; link trên Facebook, YouTube; `site:ten-mien.vn` |
| **Tháng đầu** | Đo PageSpeed; sửa lỗi Search Console báo; đăng bài đều; đánh dấu sự kiện chính |
| **Hằng tháng** | Xem Hiệu suất, sửa tiêu đề trang CTR thấp; thêm nội dung cho trang hạng 8–20; xin link đối tác |

---

## 8. Danh sách kiểm tra trước khi mở cho Google

- [ ] Tên miền + HTTPS hoạt động, http và www chuyển 301 về một địa chỉ
- [ ] `robots.txt` có `Allow: /` và dòng `Sitemap:`
- [ ] Thẻ meta robots `index, follow` trên mọi trang cần lên Google
- [ ] Không còn header `X-Robots-Tag: noindex`
- [ ] `sitemap.xml` mở được, chỉ chứa trang thật, địa chỉ đúng tên miền
- [ ] Mỗi trang: title riêng, description riêng, canonical, một h1
- [ ] Ảnh chia sẻ hiện đúng khi dán link lên Facebook/Zalo (thử bằng https://developers.facebook.com/tools/debug/)
- [ ] JSON-LD qua được Rich Results Test
- [ ] Dữ liệu mẫu đang noindex
- [ ] Trang sai đường dẫn trả 404
- [ ] PageSpeed điện thoại không có lỗi đỏ lớn

## 9. Lỗi đã gặp

| Hiện tượng | Nguyên nhân | Cách xử |
|---|---|---|
| Google ghi "Không có thông tin nào cho trang này" | Google ghé lúc web còn chặn | Mở chặn, gửi sitemap, yêu cầu lập chỉ mục, chờ |
| Analytics 0 người dùng dù đã vào web | Đang xem nhầm tài sản của khách khác | Đổi tài sản ở góc trên trái |
| Bản thử trên máy gửi số liệu thật | Build bản thử với `SITE_INDEXING=on` | Build lại với biến tắt |
| `www` vẫn trả 200 | Chung khối `server` với tên miền chính | Tách khối riêng cho www, `return 301` |
| Đổi `SITE_INDEXING` không có tác dụng | Biến đọc lúc build | Build lại (`vworld-deploy`) |
