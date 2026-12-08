'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Mail, Phone } from 'lucide-react'
import { email, navigation, phone, phoneDisplay } from './site'

export function SiteHeader() {
  const pathname = usePathname()
  // Mọi trang của website đều mở đầu bằng ảnh nền (hero / PageHero), header nằm đè lên.
  const overHero = true
  // Mọi trang đều có đầu trang nền sáng (lớp phủ trắng) nên header dùng logo màu, chữ tối.
  const lightHero = true
  const [scrolled, setScrolled] = useState(false)

  // Điện thoại: cuộn xuống thì thu hàng nút menu, cuộn lên thì hiện lại.
  const [navHidden, setNavHidden] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (Math.abs(y - lastY) > 6) { setNavHidden(y > 160 && y > lastY); lastY = y }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const transparent = overHero && !scrolled
  const last = navigation.length - 1

  return <>
    <a className="skip" href="#main">Đến nội dung chính</a>
    <header className={`site-header${transparent ? ' is-transparent' : ' is-solid'}${overHero ? ' over-hero' : ''}${lightHero ? ' hero-light' : ''}${navHidden ? ' nav-hidden' : ''}`}>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <span>Chương trình Sinh viên và Doanh nghiệp · Bắc Ninh</span>
          <div>
            <a href={`tel:${phone}`}><Phone aria-hidden="true" size={15} />{phoneDisplay}</a>
            <a href={`mailto:${email}`}><Mail aria-hidden="true" size={15} />{email}</a>
          </div>
        </div>
      </div>
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label="V World Group, trang chủ">
          <Image className="logo logo-dark" src="/assets/logo.png" alt="" width={992} height={366} sizes="140px" priority />
          <Image className="logo logo-light" src="/assets/logo-light.png" alt="" width={992} height={366} sizes="140px" priority />
        </Link>
        {/* Máy tính: ẩn "Trang chủ" (đã có logo) và "Liên hệ" (đã có nút Nhận tư vấn).
            Điện thoại: hiện đủ 6 mục thành nút bấm, không dùng nút ☰. */}
        <nav className="main-nav" aria-label="Điều hướng chính">
          {navigation.map(([href, label], i) =>
            <Link key={href} href={href} className={i === 0 || i === last ? 'nav-extra' : undefined}
              aria-current={pathname === href || (href === '/hoat-dong' && pathname.startsWith('/tin-tuc')) ? 'page' : undefined}>{label}</Link>)}
        </nav>
        <div className="bar-actions">
          <Link className="btn btn-gold" href="/lien-he">Nhận tư vấn</Link>
        </div>
      </div>
    </header>
    <a className="call-fab" href={`tel:${phone}`} aria-label={`Gọi ${phoneDisplay}`}><Phone aria-hidden="true" /></a>
  </>
}
