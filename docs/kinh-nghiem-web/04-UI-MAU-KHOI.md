# 4. UI — mẫu khối giao diện dùng lại

Bốn kiểu trình bày được khách khen đẹp nhất ở web V World Group: **hero có slide ảnh và thẻ nổi**, **ảnh ghép lớn + nhỏ (khối giới thiệu)**, **slide ảnh tự chạy** và **ảnh xếp chồng như ảnh dán**. Mỗi mẫu dưới đây có mã đầy đủ để chép sang web mới. Chỉ cần đổi ảnh, chữ và màu (biến `:root` trong 01-UI.md).

Mã gốc ở dự án V World: `src/components/AutoSlides.tsx`, `VWorldHome.tsx`, `Reveal.tsx`, `vworld.css`.

## Điều kiện để mẫu đẹp
1. **Ảnh thật, đủ nét** (2048px cạnh dài, WebP) và cùng tông. Một ảnh mờ làm hỏng cả khối.
2. **Nền sáng, khoảng trắng rộng, một màu chủ đạo + một màu nhấn.**
3. **Bóng đổ mềm, bo góc lớn, viền trắng quanh ảnh.** Đây là thứ làm ảnh "nổi" lên.
4. **Chuyển động chậm và ít** (0,4–1 giây, easing mềm).
5. Có bản điện thoại riêng, không chỉ thu nhỏ bản máy tính.

## Mẫu 1. Slide ảnh tự chạy
Dùng cho: hero, thẻ hoạt động, ảnh giới thiệu. Ảnh đổi sau 3 giây, mờ dần hoặc trượt ngang, dừng khi rê chuột hoặc focus, có hàng nút nhỏ dưới ảnh.

Cách gọi:
```tsx
<AutoSlides
  photos={photoList('a21', 'thuchanh2', 'a16')}
  className="hero-photo"
  sizes="(max-width: 960px) 90vw, 560px"
  priority                 // chỉ cho slide đầu trang
  effect="slide"           // 'fade' (mặc định) hoặc 'slide'
  controls                 // hàng nút trước / chấm / sau dưới ảnh
  label="Ảnh hoạt động"
/>
```
Tùy chọn: `interval` (ms, mặc định 3000), `startDelay` (để nhiều slide cạnh nhau không đổi cùng lúc), `pauseOnHover`, `quality`, `decorative`.

Cách hoạt động:
- Mỗi ảnh là một lớp `position: absolute`, ảnh đang xem có `data-active="true"`. Đổi ảnh bằng bộ hẹn giờ `setTimeout`.
- Mờ dần: `opacity` chuyển 1 giây. Trượt: ảnh đang xem `translateX(0)`, ảnh trước `-100%`, ảnh sau `100%`.
- Ảnh đầu tải ngay, các ảnh sau tải chậm. Ảnh sau cùng không có `priority`.

CSS tối thiểu:
```css
.auto-slides { position: relative; overflow: hidden; background: var(--surface); }
.auto-slide { position: absolute; inset: 0; opacity: 0; transition: opacity 1s ease; }
.auto-slide[data-active='true'] { opacity: 1; }
.auto-slide img { object-fit: cover; }
/* kiểu trượt ngang */
.auto-slides.is-slide .auto-slide { opacity: 1; transform: translateX(100%); transition: transform 1s var(--ease); }
.auto-slides.is-slide .auto-slide[data-pos='active'] { transform: translateX(0); }
.auto-slides.is-slide .auto-slide[data-pos='prev'] { transform: translateX(-100%); }
.auto-slides.is-slide .auto-slide[data-pos='next'] { transition: none; }
/* khung ảnh */
.hero-photo { aspect-ratio: 4 / 3; border: 6px solid #fff; border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); }
/* hàng nút */
.slide-nav { display: flex; align-items: center; justify-content: center; gap: .35rem; margin-top: .7rem; }
.slide-nav-btn { display: grid; place-items: center; width: 30px; height: 30px; border: 1px solid var(--line); border-radius: 50%; background: #fff; color: var(--blue); cursor: pointer; }
.slide-nav-dots button { display: grid; place-items: center; width: 24px; height: 24px; border: 0; background: none; cursor: pointer; }
.slide-nav-dots button::after { content: ''; width: 8px; height: 8px; border-radius: 999px; background: #a7b4cf; transition: width .3s var(--ease), background-color .3s; }
.slide-nav-dots button[aria-current='true']::after { width: 20px; background: var(--blue); }
```
Lưu ý:
- Ảnh trong cùng slide nên cùng hướng (đều ngang). Khung 4:3 hoặc 3:2 cắt ảnh 16:9 hai bên; chỉnh `object-position` để không cắt mất mặt.
- Chủ dự án bỏ nút tạm dừng nên không có. Nếu khách cần, thêm theo tiêu chuẩn tiếp cận.
- Tôn trọng `prefers-reduced-motion` nhưng vẫn cho đổi ảnh (xem 01-UI.md).

## Mẫu 2. Hero (đầu trang chủ) 2 cột
Bố cục: bên trái chữ (nhãn nhỏ, tiêu đề lớn, câu nhấn, đoạn dẫn, 2 nút); bên phải slide ảnh có viền trắng và 3 thẻ nổi quanh ảnh; bên dưới là dải 4 thông số.

Cấu trúc:
```tsx
<section className="home-hero">
  <div className="wrap hero-grid">
    <div className="home-hero-content">
      <p className="hero-kicker"><Icon size={18} />Tên chương trình</p>
      <h1 className="hero-title"><span>Công ty Cổ phần</span> <span className="hero-title-brand">Tên Thương Hiệu</span></h1>
      <p className="hero-highlight">Một câu lợi ích ngắn</p>
      <p className="hero-lead">Đoạn mô tả 1–2 câu.</p>
      <div className="actions">
        <Link className="btn btn-lg" href="/chuong-trinh">Khám phá<ArrowRight size={20} /></Link>
        <Link className="btn btn-outline-blue btn-lg" href="/lien-he">Nhận tư vấn</Link>
      </div>
    </div>
    <div className="hero-visual">
      <AutoSlides photos={...} className="hero-photo" effect="slide" priority sizes="..." />
      {badges.map((b, i) => <p className={`hero-badge hero-badge-${i + 1}`}>…</p>)}
    </div>
  </div>
  <div className="wrap"><ul className="hero-stats">…4 thông số…</ul></div>
</section>
```
CSS chính:
```css
.home-hero { position: relative; isolation: isolate; overflow: hidden; padding-block: calc(var(--header-h) + 3.5rem) 0;
  background: linear-gradient(180deg, #fff 0%, #f6f9fe 70%, var(--blue-50) 100%); }
.home-hero::before { content: ''; position: absolute; z-index: -1; width: 46rem; height: 46rem; right: -14rem; top: -10rem;
  border-radius: 50%; background: radial-gradient(circle, rgb(11 69 168 / .08), transparent 65%); }   /* vệt sáng mờ ở góc */
.hero-grid { display: grid; grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr); align-items: center; gap: clamp(2rem, 5vw, 4.5rem); }
.hero-kicker { display: inline-flex; align-items: center; gap: .5rem; font-size: var(--fs-xs); font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
.hero-title { font-size: clamp(2.3rem, 4.6vw, 3.9rem); line-height: 1.16; letter-spacing: -.03em; text-transform: uppercase; }
.hero-title span { display: block; white-space: nowrap; }
.hero-title-brand { color: var(--blue); }
.hero-highlight { display: inline-block; padding: .45rem .9rem; border-left: 4px solid var(--gold); border-radius: 0 var(--radius-sm) var(--radius-sm) 0; background: var(--gold-50); font-weight: 700; text-transform: uppercase; }
.hero-visual { position: relative; padding: 1.5rem 1.25rem 2rem; }
.hero-badge { position: absolute; z-index: 2; display: flex; align-items: center; gap: .65rem; padding: .65rem .95rem .65rem .7rem;
  border: 1px solid var(--line); border-radius: var(--radius); background: rgb(255 255 255 / .96); box-shadow: var(--shadow); animation: badge-float 6s ease-in-out infinite; }
.hero-badge-1 { left: -1rem; top: 3.5rem; }
.hero-badge-2 { right: -.75rem; top: .25rem; animation-delay: -2s; }
.hero-badge-3 { left: -.5rem; bottom: .5rem; animation-delay: -4s; }
@keyframes badge-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
.hero-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: 3.5rem; padding: 1.4rem 0; border-top: 1px solid var(--line); }
.hero-stats li + li { border-left: 1px solid var(--blue-100); }
.hero-stats strong { color: var(--blue); font-size: clamp(1.35rem, 2.3vw, 1.85rem); font-weight: 800; }
.hero-stats li:nth-child(even) strong { color: var(--gold-dark); }
```
Điện thoại (≤ 960px thành 1 cột, ≤ 740px):
```css
.hero-grid { grid-template-columns: 1fr; }
.hero-title { font-size: min(8.4vw, 2.4rem); }
.hero-visual { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5rem; padding: .5rem 0 0; }  /* 3 thẻ xuống dưới ảnh */
.hero-photo { grid-column: 1 / -1; }
.hero-badge { position: static; flex-direction: column; text-align: center; animation: none; }
.hero-stats { grid-template-columns: repeat(2, 1fr); }
```
Nội dung:
- Dải thông số chỉ ghi số **có thật**. Không dùng số mẫu.
- Tiêu đề ngắn, mỗi ý một dòng (`white-space: nowrap` cho từng `span`), đo ở 360px.
- Chỉ một nút nổi bật (vàng hoặc xanh đặc), nút kia viền.

## Mẫu 3. Khối giới thiệu ảnh lớn + ảnh nhỏ chồng góc
Bên trái hai ảnh: ảnh lớn, ảnh nhỏ viền trắng đè lên góc dưới phải, có thể thêm thẻ vàng ở góc trên trái. Bên phải là chữ.
```tsx
<section className="section">
  <div className="wrap about">
    <Reveal className="about-media">
      <figure className="about-main"><Image src={main.src} alt={main.caption} width={main.width} height={main.height} sizes="(max-width: 900px) 90vw, 560px" /></figure>
      <figure className="about-side"><Image src={side.src} alt={side.caption} width={side.width} height={side.height} sizes="(max-width: 900px) 50vw, 280px" /></figure>
    </Reveal>
    <Reveal delay={0.1}>
      <p className="eyebrow"><span />Về chúng tôi</p>
      <h2>Tiêu đề</h2>
      <p className="lead">Đoạn dẫn.</p>
    </Reveal>
  </div>
</section>
```
```css
.about { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: clamp(2.5rem, 6vw, 5.5rem); align-items: center; }
.about-media { position: relative; padding: 0 12% 14% 0; }     /* chừa chỗ cho ảnh nhỏ */
.about-main img { display: block; width: 100%; height: auto; border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); }
.about-side { position: absolute; right: 0; bottom: 0; width: 52%; padding: .5rem; background: #fff; border-radius: var(--radius); box-shadow: var(--shadow-lg); }
.about-side img { display: block; width: 100%; height: auto; border-radius: calc(var(--radius) - .25rem); }
.about-badge { position: absolute; left: -1rem; top: 1.5rem; padding: .9rem 1.1rem; background: var(--gold); color: var(--navy-950); border-radius: var(--radius); box-shadow: var(--shadow); font-weight: 700; }
.eyebrow { display: inline-flex; align-items: center; gap: .65rem; color: var(--blue); font-size: var(--fs-xs); font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
.eyebrow span { width: 2rem; height: 2px; background: var(--gold); border-radius: 2px; }   /* gạch vàng trước nhãn */
@media (max-width: 960px) { .about { grid-template-columns: 1fr; } }
```
Biến thể đang dùng ở trang Giới thiệu: thay cột ảnh bằng khung thẳng viền trắng chứa một `AutoSlides` (5 ảnh) kèm `controls`.

## Mẫu 4. Ảnh xếp chồng như ảnh dán
Năm ảnh có viền trắng, nghiêng nhẹ, chồng lên nhau; rê chuột thì ảnh đứng thẳng, phóng to và nổi lên trên.
```tsx
<Reveal className="roadmap-stack" delay={0.15}>
  {photoList('a25', 'a26', 'a23', 'a28', 'a27').map((item, i) =>
    <figure key={item.id} className={`stack-photo stack-${i + 1}`}>
      <Image src={item.src} alt={item.caption} width={item.width} height={item.height} quality={85} sizes="(max-width: 900px) 70vw, 400px" />
    </figure>)}
</Reveal>
```
```css
.roadmap-stack { position: relative; min-height: clamp(440px, 48vw, 580px); }
.stack-photo { position: absolute; width: 54%; margin: 0; padding: .5rem .5rem 1.4rem; background: #fff; border-radius: 8px;
  box-shadow: 0 16px 34px -12px rgb(9 45 110 / .4), 0 2px 6px rgb(9 45 110 / .1);
  transition: transform .45s var(--ease), box-shadow .45s var(--ease); }
.stack-photo img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 4px; }
.stack-1 { top: 0;    left: 0;   transform: rotate(-7deg); z-index: 1; }
.stack-2 { top: 3%;   right: 0;  transform: rotate(6deg);  z-index: 2; }
.stack-3 { top: 33%;  left: 6%;  transform: rotate(4deg);  z-index: 3; }
.stack-4 { top: 39%;  right: 2%; transform: rotate(-5deg); z-index: 4; }
.stack-5 { bottom: 0; left: 23%; transform: rotate(-2deg); z-index: 5; }
.stack-photo:hover { transform: rotate(0) scale(1.06); z-index: 6; box-shadow: 0 26px 50px -16px rgb(9 45 110 / .5); }
@media (max-width: 960px) { .roadmap-stack { max-width: 480px; margin-inline: auto; min-height: clamp(380px, 118vw, 520px); } }
```
Mẹo:
- Mỗi ảnh lệch góc khác nhau (-7° đến +6°), phần dưới viền dày hơn viền trên (kiểu ảnh Polaroid).
- Mỗi ảnh phải lộ ít nhất 60% diện tích. Đo ở 390px và 1366px.
- Đặt cạnh nội dung dạng danh sách (lộ trình, các bước) để ảnh không đứng trơ trọi.
- Chỉ dùng ảnh nhỏ nghiêng. Ảnh lớn nghiêng bị mờ.
- Trên máy cảm ứng không có rê chuột, hiệu ứng nổi chỉ là phần thêm.

## Mẫu 5. Hiện dần khi cuộn (`Reveal`)
Bọc khối cần hiện dần:
```tsx
'use client'
export function Reveal({ children, delay = 0, className, as: Tag = 'div' }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const node = ref.current; if (!node) return
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target) }
    }), { rootMargin: '0px 0px -10% 0px' })
    io.observe(node); return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${className ?? ''}`} style={{ '--reveal-delay': `${delay}s` }}>{children}</Tag>
}
```
```css
.reveal-ready .reveal { opacity: 0; transform: translateY(28px);
  transition: opacity .8s var(--ease) var(--reveal-delay, 0s), transform .8s var(--ease) var(--reveal-delay, 0s); }
.reveal-ready .reveal.is-visible { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .reveal-ready .reveal { opacity: 1; transform: none; } }
```
Chỉ ẩn khi `<html>` có class `reveal-ready` (một script nhỏ trong layout thêm vào) để nội dung vẫn thấy được nếu JavaScript chưa chạy hoặc bị lỗi. Các khối đứng cạnh nhau cho `delay` lệch nhau 0,08–0,1 giây. Tắt khi `prefers-reduced-motion`.

## Mẫu 6. Thẻ ảnh có mô tả trượt lên
Thẻ ảnh dọc (tỉ lệ 4:5 hoặc 3:2), tiêu đề nằm dưới ảnh, rê chuột/chạm/Enter thì lớp phủ tối dần và mô tả trượt từ dưới lên (mờ dần, hết nhòe, trễ 0,12 giây sau tiêu đề). Trên máy cảm ứng bấm một lần để mở.

## Cách nhờ Claude làm web mới giống kiểu này
Nhắn:
> Đọc 4 tệp trong thư mục kinh-nghiem-web. Làm trang chủ cho [tên đơn vị] với hero 2 cột có slide ảnh và 3 thẻ nổi (mẫu 2), khối giới thiệu ảnh lớn + ảnh nhỏ (mẫu 3), lộ trình có ảnh xếp chồng (mẫu 4), dùng slide AutoSlides (mẫu 1). Màu chủ đạo [mã màu], màu nút [mã màu]. Ảnh trong thư mục [đường dẫn].

Chuẩn bị trước khi giao việc: 8–15 ảnh thật cùng tông, logo, nội dung từng khối, màu chủ đạo.

## Kiểm tra sau khi làm
- [ ] Hero ở 360px: tiêu đề mỗi ý một dòng, 3 thẻ xuống dưới ảnh, không tràn ngang
- [ ] Slide tự chạy, dừng khi rê chuột, nút trước/sau bấm được
- [ ] Ảnh xếp chồng lộ đủ mặt người ở 390px và 1366px
- [ ] Ảnh nhỏ chồng góc không che chữ khi xuống 1 cột
- [ ] Bóng đổ và bo góc đồng nhất (dùng biến `--shadow`, `--radius`)
- [ ] Máy tắt hiệu ứng vẫn thấy đủ nội dung
