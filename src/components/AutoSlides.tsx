'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { AlbumPhoto } from './photos'

/**
 * Slide ảnh tự chạy dùng chung (hero, thẻ hoạt động, thẻ giới thiệu, thẻ lật).
 * Đổi ảnh mỗi `interval` ms (mặc định 3 giây), dừng khi rê chuột hoặc focus vào khối,
 * không tự chạy khi người dùng chọn giảm chuyển động. Ảnh đầu được tải trước.
 * `decorative`: ảnh nền thuần trang trí (alt rỗng, ẩn với trình đọc màn hình).
 */
export function AutoSlides({ photos, className, sizes, interval = 3000, priority = false, decorative = false, label }: {
  photos: AlbumPhoto[]; className?: string; sizes: string; interval?: number
  priority?: boolean; decorative?: boolean; label?: string
}) {
  const [index, setIndex] = useState(0)
  const [hold, setHold] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (hold || reduced || photos.length < 2) return
    const timer = window.setInterval(() => setIndex(current => (current + 1) % photos.length), interval)
    return () => window.clearInterval(timer)
  }, [hold, reduced, interval, photos.length])

  return <div className={`auto-slides${className ? ` ${className}` : ''}`}
    aria-hidden={decorative ? true : undefined}
    role={decorative ? undefined : 'group'} aria-label={decorative ? undefined : label}
    onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
    onFocusCapture={() => setHold(true)} onBlurCapture={() => setHold(false)}>
    {photos.map((item, position) => <div key={item.id} className="auto-slide" data-active={position === index}
      aria-hidden={!decorative && position !== index ? true : undefined}>
      <Image src={item.src} alt={decorative ? '' : item.caption} fill sizes={sizes}
        priority={priority && position === 0} loading={priority && position === 0 ? undefined : position === 0 ? 'eager' : 'lazy'} />
    </div>)}
  </div>
}
