'use client'

import Image from 'next/image'
import { useState } from 'react'
import { SiteIcon } from './SiteIcon'

export type AlbumPhoto = { src: string; width: number; height: number; caption: string }

export function PhotoSlides({ photos, label, priority = false }: { photos: AlbumPhoto[]; label: string; priority?: boolean }) {
  const [index, setIndex] = useState(0)
  const photo = photos[index]

  function step(direction: number) {
    setIndex(current => (current + direction + photos.length) % photos.length)
  }

  return <section className="photo slides" aria-label={label} aria-roledescription="trình chiếu">
    <figure aria-live="polite">
      <a href={photo.src} aria-label={`Xem ảnh ${index + 1} kích thước lớn`}>
        <Image key={photo.src} src={photo.src} alt={photo.caption} width={photo.width} height={photo.height}
          priority={priority && index === 0} sizes="(max-width: 740px) 90vw, 580px" />
      </a>
      <figcaption>{photo.caption} <span className="slide-count">{index + 1} / {photos.length}</span></figcaption>
    </figure>
    <div className="slide-controls">
      <button type="button" aria-label={`Ảnh trước – ${label}`} onClick={() => step(-1)}><SiteIcon name="left" /></button>
      <div className="slide-dots">{photos.map((item, position) =>
        <button type="button" key={item.src} aria-label={`Xem ảnh ${position + 1} – ${label}`}
          aria-current={position === index ? 'true' : undefined} onClick={() => setIndex(position)} />
      )}</div>
      <button type="button" aria-label={`Ảnh tiếp theo – ${label}`} onClick={() => step(1)}><SiteIcon name="right" /></button>
    </div>
  </section>
}
