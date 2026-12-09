'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

/** Nút về đầu trang ở góc trái dưới, hiện khi đã cuộn xuống hơn một màn hình. Giảm chuyển động thì nhảy thẳng lên. */
export function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }
  return <button type="button" className={`to-top${visible ? ' is-visible' : ''}`} onClick={toTop}
    aria-label="Về đầu trang" tabIndex={visible ? 0 : -1} aria-hidden={!visible}>
    <ArrowUp aria-hidden="true" size={22} />
  </button>
}
