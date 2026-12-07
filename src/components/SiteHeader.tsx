'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Mail, Menu, Phone, X } from 'lucide-react'
import { email, navigation, phone, phoneDisplay } from './site'

export function SiteHeader() {
  const pathname = usePathname()
  // Mọi trang của website đều mở đầu bằng ảnh nền (hero / PageHero), header nằm đè lên.
  const overHero = true
  // Mọi trang đều có đầu trang nền sáng (lớp phủ trắng) nên header dùng logo màu, chữ tối.
  const lightHero = true
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  const transparent = overHero && !scrolled && !open
  const links = navigation.slice(1, -1)

  return <>
    <a className="skip" href="#main">Đến nội dung chính</a>
    <header className={`site-header${transparent ? ' is-transparent' : ' is-solid'}${overHero ? ' over-hero' : ''}${lightHero ? ' hero-light' : ''}`}>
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
        <nav className="main-nav" aria-label="Điều hướng chính">
          {links.map(([href, label]) =>
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}
        </nav>
        <div className="bar-actions">
          <Link className="btn btn-gold" href="/lien-he">Nhận tư vấn</Link>
          <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? 'Đóng menu' : 'Mở menu'} onClick={() => setOpen(value => !value)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="mobile-menu" data-open={open} hidden={!open}>
        <nav aria-label="Menu điện thoại">
          {navigation.map(([href, label]) =>
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}
        </nav>
        <a className="btn btn-gold" href={`tel:${phone}`}><Phone aria-hidden="true" size={18} />Gọi {phoneDisplay}</a>
      </div>
    </header>
    <a className="call-fab" href={`tel:${phone}`} aria-label={`Gọi ${phoneDisplay}`}><Phone aria-hidden="true" /></a>
  </>
}
