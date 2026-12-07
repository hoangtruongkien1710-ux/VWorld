'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { AlbumPhoto } from './photos'

/**
 * Thẻ ảnh lớn + tiêu đề. Khi rê chuột (máy tính), chạm hoặc Enter/Space (nút phủ thẻ),
 * lớp phủ đậm dần và đoạn mô tả trượt nhẹ từ dưới lên. Mô tả luôn có trong DOM
 * cho trình đọc màn hình. Khi giảm chuyển động: chỉ hiện mờ, không trượt (vworld.css).
 */
export function RevealCard({ photo, title, text, sizes }: { photo: AlbumPhoto; title: string; text: string; sizes: string }) {
  const [open, setOpen] = useState(false)
  return <article className="reveal-card" data-open={open}>
    <Image src={photo.src} alt={photo.caption} fill sizes={sizes} />
    <div className="reveal-card-body">
      <h3>{title}</h3>
      <p className="reveal-card-text">{text}</p>
    </div>
    <button type="button" className="reveal-card-toggle" aria-pressed={open}
      aria-label={`Hiện mô tả: ${title}`} onClick={() => setOpen(value => !value)} />
  </article>
}
