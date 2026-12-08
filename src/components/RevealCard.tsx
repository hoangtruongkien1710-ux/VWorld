'use client'

import { useState } from 'react'
import { AutoSlides } from './AutoSlides'
import type { AlbumPhoto } from './photos'

/**
 * Thẻ ảnh lớn + tiêu đề trang Hoạt động. Ảnh trong thẻ tự chạy dạng slide (AutoSlides, khoảng 3 giây/ảnh,
 * `startDelay` để các thẻ không đổi ảnh cùng lúc), dừng khi rê chuột, focus hoặc đang mở mô tả.
 * Khi rê chuột (máy tính), chạm hoặc Enter/Space (nút phủ thẻ), lớp phủ đậm dần và đoạn mô tả trượt nhẹ
 * từ dưới lên. Mô tả luôn có trong DOM cho trình đọc màn hình.
 */
export function RevealCard({ photos, title, text, sizes, startDelay = 0 }: { photos: AlbumPhoto[]; title: string; text: string; sizes: string; startDelay?: number }) {
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState(false)
  return <article className="reveal-card" data-open={open}
    onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
    <AutoSlides photos={photos} sizes={sizes} label={title} paused={hover || open} startDelay={startDelay} />
    <div className="reveal-card-body">
      <h3>{title}</h3>
      <div className="reveal-card-desc"><p className="reveal-card-text">{text}</p></div>
    </div>
    <button type="button" className="reveal-card-toggle" aria-pressed={open}
      aria-label={`Hiện mô tả: ${title}`} onClick={() => setOpen(value => !value)} />
  </article>
}
