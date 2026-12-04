import album from './album.json'

export type AlbumPhoto = { id: string; src: string; width: number; height: number; caption: string }

export const albums = album as Record<keyof typeof album, AlbumPhoto[]>
const all = Object.values(albums).flat()

/** Lấy ảnh theo tên tệp gốc (ví dụ 'a21'), không theo vị trí trong mảng. */
export function photo(id: string): AlbumPhoto {
  const found = all.find(item => item.id === id)
  if (!found) throw new Error(`Không có ảnh "${id}" trong album.json`)
  return found
}

export const photoList = (...ids: string[]) => ids.map(photo)
