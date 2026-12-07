'use client'

import Image from 'next/image'
import { useState } from 'react'
import { RotateCw } from 'lucide-react'
import type { AlbumPhoto } from './photos'

/**
 * Thẻ lật ảnh: mặt trước là ảnh thật + tiêu đề, mặt sau là mô tả.
 * Lật khi rê chuột (máy tính), khi bấm/chạm hoặc Enter/Space trên nút phủ thẻ.
 * Mặt sau luôn nằm trong DOM nên trình đọc màn hình vẫn đọc được.
 * Khi giảm chuyển động: thay lật 3D bằng hiện/ẩn mờ (xem vworld.css).
 */
export function FlipCard({ photo, title, text, sizes }: { photo: AlbumPhoto; title: string; text: string; sizes: string }) {
  const [flipped, setFlipped] = useState(false)
  return <article className="flip-card" data-flipped={flipped}>
    <div className="flip-inner">
      <div className="flip-face flip-front">
        <Image src={photo.src} alt={photo.caption} fill sizes={sizes} />
        <div className="flip-front-text">
          <h3>{title}</h3>
          <span className="flip-hint" aria-hidden="true"><RotateCw size={15} />Xem mô tả</span>
        </div>
      </div>
      <div className="flip-face flip-back">
        <p className="flip-back-title" aria-hidden="true">{title}</p>
        <p>{text}</p>
      </div>
    </div>
    <button type="button" className="flip-toggle" aria-pressed={flipped}
      aria-label={`Lật thẻ ${title} để xem mô tả`} onClick={() => setFlipped(value => !value)} />
  </article>
}
