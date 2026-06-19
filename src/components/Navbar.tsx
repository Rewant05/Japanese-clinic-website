import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { Logo } from './Logo'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Logo />
        <nav className="desktop-nav" aria-label="メインナビゲーション">
          {siteConfig.navigation.map((item) => (
            <NavLink key={item.href} to={item.href} className={({ isActive }) => isActive ? 'is-active' : ''}>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <a className="header-phone" href={siteConfig.phoneHref}>
          <span>急患・ご予約</span><strong>{siteConfig.phone}</strong>
        </a>
        <Link className="header-cta" to="/contact">ウェブ予約 <span aria-hidden="true">↗</span></Link>
        <button className={`menu-toggle ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="メニューを開閉">
          <span /><span />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="mobile-menu" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: .24 }}>
            <nav aria-label="モバイルナビゲーション">
              {siteConfig.navigation.map((item, index) => (
                <NavLink key={item.href} to={item.href}><small>0{index + 1}</small>{item.label}<span>→</span></NavLink>
              ))}
            </nav>
            <div className="mobile-menu__contact">
              <p>痛み・腫れなど急な症状もご相談ください</p>
              <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
              <span>{siteConfig.businessHours}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
