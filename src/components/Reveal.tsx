'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/**
 * Hiện dần khi cuộn tới.
 * Nội dung luôn hiển thị nếu JavaScript chưa chạy: chỉ ẩn khi <html> có class "reveal-ready"
 * (gắn bởi script nhỏ trong layout). CSS tắt hiệu ứng khi người dùng chọn giảm chuyển động.
 */
export function Reveal({ children, delay = 0, className, as: Tag = 'div' }:
  { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' | 'article' }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!('IntersectionObserver' in window)) { node.classList.add('is-visible'); return }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
      }
    }, { rootMargin: '0px 0px -10% 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const style = delay ? { '--reveal-delay': `${delay}s` } as CSSProperties : undefined
  return <Tag ref={ref as never} className={`reveal${className ? ` ${className}` : ''}`} style={style}>{children}</Tag>
}
