'use client'

import { useState } from 'react'
import { PhotoGallery } from './PhotoGallery'
import type { AlbumPhoto } from './photos'

export type Album = { key: string; name: string; photos: AlbumPhoto[] }

/** Bộ lọc theo album + lưới ảnh so le có lightbox. */
export function AlbumGallery({ albums }: { albums: Album[] }) {
  const [active, setActive] = useState('all')
  const all = albums.flatMap(album => album.photos)
  const shown = active === 'all' ? all : albums.find(album => album.key === active)?.photos ?? all

  return <div className="album-gallery">
    <div className="album-filter" role="group" aria-label="Lọc ảnh theo album">
      <button type="button" aria-pressed={active === 'all'} onClick={() => setActive('all')}>
        Tất cả <span>{all.length}</span>
      </button>
      {albums.map(album => <button type="button" key={album.key} aria-pressed={active === album.key} onClick={() => setActive(album.key)}>
        {album.name} <span>{album.photos.length}</span>
      </button>)}
    </div>
    <p className="album-status" aria-live="polite">
      Đang xem {shown.length} ảnh{active === 'all' ? ' từ tất cả album' : ` – ${albums.find(album => album.key === active)?.name}`}. Bấm vào ảnh để xem lớn.
    </p>
    <PhotoGallery key={active} photos={shown} />
  </div>
}
