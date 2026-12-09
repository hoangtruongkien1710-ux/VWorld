'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { CirclePlay, ClipboardEdit, MessageCircle, Phone, X } from 'lucide-react'
import { facebookUrl, phone, phoneDisplay, youtubeUrl } from './site'

/**
 * Nút nổi góc phải dưới (mọi cỡ màn hình, chủ dự án yêu cầu 10/12/2026). Bấm vào mở 4 lựa chọn: gọi số điện thoại, Facebook, YouTube,
 * Đăng ký (cuộn tới form đăng ký + gửi hồ sơ ở /lien-he#dang-ky). Đóng khi bấm ra ngoài, nhấn Esc hoặc chọn một mục.
 * lucide-react 1.x không có icon thương hiệu nên Facebook/YouTube dùng icon chung.
 */
export function CallFab() {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (event: Event) => { if (box.current && !box.current.contains(event.target as Node)) setOpen(false) }
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [open])

  const close = () => setOpen(false)
  return <div className={`dial${open ? ' is-open' : ''}`} ref={box}>
    <ul id="dial-menu" className="dial-menu" hidden={!open}>
      <li><Link className="dial-item dial-signup" href="/lien-he#dang-ky" onClick={close}><span><ClipboardEdit aria-hidden="true" size={22} /></span>Đăng ký, gửi hồ sơ</Link></li>
      <li><a className="dial-item" href={youtubeUrl} target="_blank" rel="noopener noreferrer" onClick={close}><span><CirclePlay aria-hidden="true" size={22} /></span>YouTube</a></li>
      <li><a className="dial-item" href={facebookUrl} target="_blank" rel="noopener noreferrer" onClick={close}><span><MessageCircle aria-hidden="true" size={22} /></span>Facebook</a></li>
      <li><a className="dial-item dial-call" href={`tel:${phone}`} onClick={close}><span><Phone aria-hidden="true" size={22} /></span>Gọi {phoneDisplay}</a></li>
    </ul>
    <button type="button" className="dial-toggle" aria-expanded={open} aria-controls="dial-menu"
      aria-label={open ? 'Đóng menu liên hệ nhanh' : 'Mở menu liên hệ nhanh: gọi điện, Facebook, YouTube, đăng ký'} onClick={() => setOpen(value => !value)}>
      {open ? <X aria-hidden="true" size={26} /> : <Phone aria-hidden="true" size={26} />}
    </button>
  </div>
}
