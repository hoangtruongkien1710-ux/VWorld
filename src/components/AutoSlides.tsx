'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { AlbumPhoto } from './photos'

/**
 * Slide ảnh tự chạy dùng chung (hero, thẻ hoạt động, thẻ giới thiệu, thẻ lật).
 * Đổi ảnh mỗi `interval` ms (mặc định 3 giây), dừng khi rê chuột hoặc focus vào khối,
 * vẫn tự đổi ảnh khi máy bật giảm chuyển động (chủ dự án yêu cầu ảnh luôn chạy) nhưng
 * khi đó chỉ mờ dần, không trượt/phóng (xem vworld.css). Ảnh đầu được tải trước.
 * `decorative`: ảnh nền thuần trang trí (alt rỗng, ẩn với trình đọc màn hình).
 * `effect`: 'fade' (mờ dần, mặc định) hoặc 'slide' (trượt ngang).
 */
export function AutoSlides({ photos, className, sizes, interval = 3000, priority = false, decorative = false, label, effect = 'fade', pauseOnHover = true }: {
  photos: AlbumPhoto[]; className?: string; sizes: string; interval?: number
  priority?: boolean; decorative?: boolean; label?: string; effect?: 'fade' | 'slide'; pauseOnHover?: boolean
}) {
  const [index, setIndex] = useState(0)
  const [hold, setHold] = useState(false)
  useEffect(() => {
    if (hold || photos.length < 2) return
    const timer = window.setInterval(() => setIndex(current => (current + 1) % photos.length), interval)
    return () => window.clearInterval(timer)
  }, [hold, interval, photos.length])

  const count = photos.length
  const position = (i: number) => i === index ? 'active' : i === (index - 1 + count) % count ? 'prev' : 'next'

  return <div className={`auto-slides is-${effect}${className ? ` ${className}` : ''}`}
    aria-hidden={decorative ? true : undefined}
    role={decorative ? undefined : 'group'} aria-label={decorative ? undefined : label}
    onMouseEnter={pauseOnHover ? () => setHold(true) : undefined} onMouseLeave={pauseOnHover ? () => setHold(false) : undefined}
    onFocusCapture={() => setHold(true)} onBlurCapture={() => setHold(false)}>
    {photos.map((item, i) => <div key={item.id} className="auto-slide" data-active={i === index} data-pos={position(i)}
      aria-hidden={!decorative && i !== index ? true : undefined}>
      <Image src={item.src} alt={decorative ? '' : item.caption} fill sizes={sizes}
        priority={priority && i === 0} loading={priority && i === 0 ? undefined : i === 0 ? 'eager' : 'lazy'} />
    </div>)}
  </div>
}
