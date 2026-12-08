'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import type { AlbumPhoto } from './photos'

/**
 * Slide ảnh tự chạy dùng chung (hero, thẻ hoạt động, thẻ giới thiệu, trang Chương trình).
 * Đổi ảnh mỗi `interval` ms (mặc định 3 giây), dừng khi rê chuột hoặc focus vào ảnh,
 * vẫn tự đổi ảnh khi máy bật giảm chuyển động (chủ dự án yêu cầu ảnh luôn chạy) nhưng
 * khi đó chỉ mờ dần, không trượt/phóng (xem vworld.css). Ảnh đầu được tải trước.
 * `decorative`: ảnh nền thuần trang trí (alt rỗng, ẩn với trình đọc màn hình).
 * `effect`: 'fade' (mờ dần, mặc định) hoặc 'slide' (trượt ngang).
 * `controls`: hàng nút nhỏ dưới ảnh (ảnh trước, chấm vị trí, ảnh sau, tạm dừng/phát).
 *   Bấm nút thì đếm lại thời gian từ đầu. Khi bật, `className` áp cho khung ảnh, khối ngoài là `.auto-slides-frame`.
 * `quality`: chất lượng nén của next/image (mặc định 85 để ảnh lớn không bị mờ).
 */
export function AutoSlides({ photos, className, sizes, interval = 3000, priority = false, decorative = false, label, effect = 'fade', pauseOnHover = true, controls = false, quality = 85 }: {
  photos: AlbumPhoto[]; className?: string; sizes: string; interval?: number
  priority?: boolean; decorative?: boolean; label?: string; effect?: 'fade' | 'slide'; pauseOnHover?: boolean
  controls?: boolean; quality?: number
}) {
  const [index, setIndex] = useState(0)
  const [hold, setHold] = useState(false)
  const [paused, setPaused] = useState(false)
  const count = photos.length
  useEffect(() => {
    if (hold || paused || count < 2) return
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % count), interval)
    return () => window.clearTimeout(timer)
  }, [hold, paused, interval, count, index])

  const go = (next: number) => setIndex((next + count) % count)
  const position = (i: number) => i === index ? 'active' : i === (index - 1 + count) % count ? 'prev' : 'next'

  const stage = <div className={`auto-slides is-${effect}${className ? ` ${className}` : ''}`}
    aria-hidden={decorative ? true : undefined}
    role={decorative || controls ? undefined : 'group'} aria-label={decorative || controls ? undefined : label}
    onMouseEnter={pauseOnHover ? () => setHold(true) : undefined} onMouseLeave={pauseOnHover ? () => setHold(false) : undefined}
    onFocusCapture={() => setHold(true)} onBlurCapture={() => setHold(false)}>
    {photos.map((item, i) => <div key={item.id} className="auto-slide" data-active={i === index} data-pos={position(i)}
      aria-hidden={!decorative && i !== index ? true : undefined}>
      <Image src={item.src} alt={decorative ? '' : item.caption} fill sizes={sizes} quality={quality}
        priority={priority && i === 0} loading={priority && i === 0 ? undefined : i === 0 ? 'eager' : 'lazy'} />
    </div>)}
  </div>

  if (!controls || decorative || count < 2) return stage

  return <div className="auto-slides-frame" role="group" aria-roledescription="carousel" aria-label={label}>
    {stage}
    <div className="slide-nav">
      <button type="button" className="slide-nav-btn" onClick={() => go(index - 1)} aria-label="Ảnh trước"><ChevronLeft aria-hidden="true" size={16} /></button>
      <div className="slide-nav-dots">
        {photos.map((item, i) => <button key={item.id} type="button" aria-current={i === index ? 'true' : undefined}
          aria-label={`Chuyển đến ảnh ${i + 1}`} onClick={() => go(i)} />)}
      </div>
      <button type="button" className="slide-nav-btn" onClick={() => go(index + 1)} aria-label="Ảnh sau"><ChevronRight aria-hidden="true" size={16} /></button>
      <button type="button" className="slide-nav-btn" onClick={() => setPaused(value => !value)}
        aria-label={paused ? 'Tiếp tục tự chạy' : 'Tạm dừng tự chạy'} aria-pressed={paused}>
        {paused ? <Play aria-hidden="true" size={14} /> : <Pause aria-hidden="true" size={14} />}
      </button>
    </div>
  </div>
}
