import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'

export function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-section__pulse" aria-hidden="true" />
      <div className="container cta-section__inner">
        <div><span className="eyebrow-light">診療予約</span><h2>その痛みを、<br />放置しないでください。</h2><p>小さな違和感の段階で受診することが、歯を守る最短ルートです。</p></div>
        <div className="cta-section__actions">
          <Link className="button button--white" to="/contact">ウェブで予約・相談 <span>↗</span></Link>
          <a className="cta-section__phone" href={siteConfig.phoneHref}><small>お急ぎの方はこちら</small><strong>{siteConfig.phone}</strong><span>{siteConfig.businessHours}</span></a>
        </div>
      </div>
    </section>
  )
}
