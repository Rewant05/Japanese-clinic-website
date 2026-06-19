import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top container">
        <div className="footer__brand">
          <Logo inverse />
          <p>{siteConfig.tagline}</p>
        </div>
        <div className="footer__nav">
          <div><p className="footer__label">サイト案内</p>{siteConfig.navigation.map(item => <Link key={item.href} to={item.href}>{item.label}</Link>)}</div>
          <div><p className="footer__label">各種方針</p>{siteConfig.legalLinks.map(item => <Link key={item.href} to={item.href}>{item.label}</Link>)}</div>
          <div><p className="footer__label">公式アカウント</p>{siteConfig.socialLinks.map(item => <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label} ↗</a>)}</div>
        </div>
      </div>
      <div className="footer__contact container">
        <div><span>所在地</span><p>{siteConfig.address}</p><small>{siteConfig.access}</small></div>
        <div><span>お問い合わせ</span><a href={siteConfig.phoneHref}>{siteConfig.phone}</a><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div>
        <div><span>診療時間</span><p>{siteConfig.businessHours}</p><small>休診：{siteConfig.closedDays}</small></div>
      </div>
      <div className="footer__bottom container"><small>© {new Date().getFullYear()} {siteConfig.name}</small><a href="#top">ページ上部へ ↑</a></div>
    </footer>
  )
}
