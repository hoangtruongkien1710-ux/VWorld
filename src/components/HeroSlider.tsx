'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import type { AlbumPhoto } from './photos'

/**
 * Ảnh nền hero chạy 3 slide (mờ dần), có chấm chuyển slide và nút tạm dừng.
 * Khi người dùng chọn giảm chuyển động: không tự chạy, vẫn chuyển được bằng chấm.
 */
export function HeroSlider({ photos, interval = 6000 }: { photos: AlbumPhoto[]; interval?: number }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const playing = !paused && !reduced
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setIndex(current => (current + 1) % photos.length), interval)
    return () => window.clearInterval(timer)
  }, [playing, interval, photos.length])

  return <>
    <div className="hero-slides" aria-hidden="true">
      {photos.map((item, position) => <div key={item.id} className="hero-slide" data-active={position === index}>
        <Image src={item.src} alt="" fill priority={position === 0} sizes="100vw" />
      </div>)}
    </div>
    <div className="hero-slider-bar">
      <p className="hero-slide-caption" aria-live={playing ? 'off' : 'polite'}>
        <span className="sr-only">Ảnh nền {index + 1}/{photos.length}: </span>{photos[index].caption}
      </p>
      <div className="hero-slide-controls">
        <div className="hero-dots" role="group" aria-label="Chọn ảnh nền">
          {photos.map((item, position) => <button key={item.id} type="button" aria-current={position === index ? 'true' : undefined}
            aria-label={`Ảnh ${position + 1}: ${item.caption}`} onClick={() => setIndex(position)} />)}
        </div>
        {reduced ? null : <button type="button" className="hero-pause" onClick={() => setPaused(value => !value)}
          aria-label={paused ? 'Chạy slide ảnh nền' : 'Tạm dừng slide ảnh nền'}>
          {paused ? <Play aria-hidden="true" size={16} /> : <Pause aria-hidden="true" size={16} />}
        </button>}
      </div>
    </div>
  </>
}
