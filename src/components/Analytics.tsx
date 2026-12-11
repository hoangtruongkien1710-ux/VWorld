'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'

const KEY = 'vw-cookie'
type Gtag = (...args: unknown[]) => void

/** Gửi sự kiện tới Google Analytics nếu người xem đã đồng ý. Không gửi tên, số điện thoại hay nội dung form. */
export function track(name: string) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  gtag?.('event', name)
}

/**
 * Google Analytics 4 có xin đồng ý cookie. Chưa bấm "Đồng ý" thì không tải mã của Google.
 * Sự kiện tự đếm: bấm gọi điện (click_call), Facebook (click_facebook), YouTube (click_youtube).
 * Gửi đăng ký thành công (generate_lead) do ContactForm gọi `track`.
 */
export function Analytics({ id }: { id?: string }) {
  const [choice, setChoice] = useState<'yes' | 'no' | null | undefined>(undefined)

  useEffect(() => {
    let saved: string | null = null
    try { saved = localStorage.getItem(KEY) } catch { /* trình duyệt chặn lưu trữ */ }
    setChoice(saved === 'yes' || saved === 'no' ? saved : null)
  }, [])

  useEffect(() => {
    if (choice !== 'yes') return
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a')
      const href = link?.getAttribute('href') ?? ''
      if (href.startsWith('tel:')) track('click_call')
      else if (href.includes('facebook.com')) track('click_facebook')
      else if (href.includes('youtu')) track('click_youtube')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [choice])

  if (!id || choice === undefined) return null

  const decide = (value: 'yes' | 'no') => {
    try { localStorage.setItem(KEY, value) } catch { /* bỏ qua */ }
    setChoice(value)
  }

  return <>
    {choice === 'yes' && <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}');`}</Script>
    </>}
    {choice === null && <section className="cookie-bar" aria-label="Thông báo về cookie">
      <p>Website dùng cookie của Google Analytics để thống kê lượt truy cập, giúp cải thiện nội dung. Chúng tôi không thu thập họ tên hay số điện thoại qua công cụ này.</p>
      <div className="cookie-actions">
        <button type="button" className="btn btn-outline-blue" onClick={() => decide('no')}>Từ chối</button>
        <button type="button" className="btn" onClick={() => decide('yes')}>Đồng ý</button>
      </div>
    </section>}
  </>
}
