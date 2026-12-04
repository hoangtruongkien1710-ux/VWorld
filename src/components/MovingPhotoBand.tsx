'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { AlbumPhoto } from './PhotoSlides'
import { SiteIcon } from './SiteIcon'

export function MovingPhotoBand({ photos }: { photos: AlbumPhoto[] }) {
  const [paused, setPaused] = useState(false)

  return <section className="moving-band" aria-labelledby="moving-band-title">
    <div className="moving-track" data-paused={paused} aria-hidden="true">
      {[0, 1].map(copy => <div className="moving-strip" key={copy}>
        {photos.map(photo => <Image key={photo.src} src={photo.src} alt="" width={photo.width} height={photo.height} sizes="(max-width: 740px) 75vw, 420px" />)}
      </div>)}
    </div>
    <div className="wrap moving-content">
      <h2 id="moving-band-title">Từ tư vấn hướng nghiệp đến ngày nhập học</h2>
      <Link className="btn" href="/hoat-dong">Xem ảnh hoạt động</Link>
    </div>
    <button type="button" className="motion-toggle" onClick={() => setPaused(value => !value)}
      aria-label={paused ? 'Phát dải ảnh nền' : 'Tạm dừng dải ảnh nền'}>
      <SiteIcon name={paused ? 'play' : 'pause'} />
    </button>
  </section>
}
