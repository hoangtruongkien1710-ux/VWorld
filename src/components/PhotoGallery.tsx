'use client'

import Image from 'next/image'
import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/captions.css'
import { Expand } from 'lucide-react'
import type { AlbumPhoto } from './photos'

/** Lưới ảnh so le giữ nguyên tỷ lệ ảnh (không cắt người), bấm để xem lớn. */
export function PhotoGallery({ photos }: { photos: AlbumPhoto[] }) {
  const [index, setIndex] = useState(-1)

  return <>
    <ul className="masonry">
      {photos.map((item, position) => <li key={item.id}>
        <button type="button" onClick={() => setIndex(position)} aria-label={`Xem ảnh lớn: ${item.caption}`}>
          <Image src={item.src} alt={item.caption} width={item.width} height={item.height}
            sizes="(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 380px" />
          <span className="masonry-caption"><Expand aria-hidden="true" size={16} />{item.caption}</span>
        </button>
      </li>)}
    </ul>
    <Lightbox open={index >= 0} index={index} close={() => setIndex(-1)} plugins={[Captions]}
      slides={photos.map(item => ({ src: item.src, width: item.width, height: item.height, alt: item.caption, description: item.caption }))}
      labels={{ Previous: 'Ảnh trước', Next: 'Ảnh tiếp theo', Close: 'Đóng' }} />
  </>
}
