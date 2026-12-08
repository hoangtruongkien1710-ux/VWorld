'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/captions.css'
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react'
import type { AlbumPhoto } from './photos'

export type CarouselSlide = { photo: AlbumPhoto; title: string; text: string }

/**
 * Slide ảnh lớn bo góc, tiêu đề + mô tả đặt trên ảnh, mũi tên hai bên, chấm vị trí.
 * Tự chạy (mặc định 5 giây), dừng khi rê chuột/focus, vuốt trên điện thoại,
 * phím ← → khi focus trong khối. Khi máy bật giảm chuyển động vẫn đổi ảnh nhưng không trượt. Bấm ảnh để xem lớn.
 */
export function PhotoCarousel({ slides, label, interval = 5000 }: { slides: CarouselSlide[]; label: string; interval?: number }) {
  const [index, setIndex] = useState(0)
  const [hold, setHold] = useState(false)
  const [open, setOpen] = useState(-1)
  const touchX = useRef<number | null>(null)
  const count = slides.length
  const go = (next: number) => setIndex((next + count) % count)

  useEffect(() => {
    if (hold || open >= 0 || count < 2) return
    const timer = window.setInterval(() => setIndex(current => (current + 1) % count), interval)
    return () => window.clearInterval(timer)
  }, [hold, open, interval, count])

  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(index - 1) }
    if (event.key === 'ArrowRight') { event.preventDefault(); go(index + 1) }
  }

  return <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label}
    onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
    onFocusCapture={() => setHold(true)} onBlurCapture={() => setHold(false)} onKeyDown={onKey}>
    <div className="carousel-viewport"
      onTouchStart={event => { touchX.current = event.touches[0].clientX }}
      onTouchEnd={event => {
        if (touchX.current === null) return
        const delta = event.changedTouches[0].clientX - touchX.current
        if (Math.abs(delta) > 40) go(delta < 0 ? index + 1 : index - 1)
        touchX.current = null
      }}>
      <ul className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((slide, i) => <li key={slide.photo.id} className="carousel-slide" aria-roledescription="slide"
          aria-label={`${i + 1} / ${count}: ${slide.title}`} aria-hidden={i !== index}>
          <button type="button" className="carousel-open" tabIndex={i === index ? 0 : -1}
            onClick={() => setOpen(i)} aria-label={`Xem ảnh lớn: ${slide.title}`}>
            <Image src={slide.photo.src} alt={slide.photo.caption} fill quality={85} sizes="(max-width: 1240px) 90vw, 1200px" loading={i === 0 ? 'eager' : 'lazy'} />
          </button>
          <div className="carousel-text">
            <h3>{slide.title}</h3>
            <p>{slide.text}</p>
          </div>
          <span className="carousel-zoom" aria-hidden="true"><Expand size={16} />Xem ảnh lớn</span>
        </li>)}
      </ul>
      <button type="button" className="carousel-arrow prev" onClick={() => go(index - 1)} aria-label="Ảnh trước"><ArrowLeft aria-hidden="true" size={20} /></button>
      <button type="button" className="carousel-arrow next" onClick={() => go(index + 1)} aria-label="Ảnh tiếp theo"><ArrowRight aria-hidden="true" size={20} /></button>
    </div>
    <div className="carousel-dots" role="group" aria-label="Chọn ảnh">
      {slides.map((slide, i) => <button key={slide.photo.id} type="button" aria-current={i === index ? 'true' : undefined}
        aria-label={`Ảnh ${i + 1}: ${slide.title}`} onClick={() => go(i)} />)}
    </div>
    <Lightbox open={open >= 0} index={Math.max(open, 0)} close={() => setOpen(-1)} plugins={[Captions]}
      slides={slides.map(({ photo, title }) => ({ src: photo.src, width: photo.width, height: photo.height, alt: photo.caption, description: title }))}
      labels={{ Previous: 'Ảnh trước', Next: 'Ảnh tiếp theo', Close: 'Đóng' }} />
  </div>
}
