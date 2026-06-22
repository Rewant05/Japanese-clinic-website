import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let cancelled = false
    let context: { revert: () => void } | undefined
    const startEnhancement = () => {
      import('gsap').then(({ gsap }) => {
        if (cancelled || !heroRef.current) return
        context = gsap.context(() => {
          gsap.timeline({ defaults: { ease: 'power3.out' } })
            .from('.hero__visual > svg', { scale: .96, rotation: -1, duration: .65 })
            .from('.hero__cross', { scale: 0, rotation: -90, stagger: .06, duration: .3 }, '-=.4')
        }, heroRef)
      })
      window.removeEventListener('pointerdown', startEnhancement)
      window.removeEventListener('keydown', startEnhancement)
    }
    window.addEventListener('pointerdown', startEnhancement, { once: true, passive: true })
    window.addEventListener('keydown', startEnhancement, { once: true })
    return () => {
      cancelled = true
      window.removeEventListener('pointerdown', startEnhancement)
      window.removeEventListener('keydown', startEnhancement)
      context?.revert()
    }
  }, [])

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__content container">
        <div className="hero__copy">
          <span className="hero__eyebrow">精密治療 × 予防管理</span>
          <h1>歯を、<br /><em>守り抜く。</em></h1>
          <p>{siteConfig.tagline}<br />精密診断と徹底した予防で、治療を繰り返さない未来へ。</p>
          <div className="hero__actions"><Link className="button button--primary" to="/contact">診療を予約する <span>↗</span></Link><a className="text-link" href="#services">診療内容を見る <span>↓</span></a></div>
        </div>
        <div className="hero__visual" aria-label="精密歯科治療を象徴する歯のグラフィック">
          <span className="hero__cross hero__cross--one">+</span><span className="hero__cross hero__cross--two">+</span>
          <svg viewBox="0 0 420 520" role="img" aria-hidden="true"><path className="tooth-fill" d="M113 35c-54 16-85 75-69 138 10 39 32 65 34 112 4 84 29 187 74 198 43 10 31-118 58-118s15 128 58 118c45-11 70-114 74-198 2-47 24-73 34-112 16-63-15-122-69-138-39-12-66 11-97 11S152 23 113 35Z"/><path className="tooth-line" d="M113 35c-54 16-85 75-69 138 10 39 32 65 34 112 4 84 29 187 74 198 43 10 31-118 58-118s15 128 58 118c45-11 70-114 74-198 2-47 24-73 34-112 16-63-15-122-69-138-39-12-66 11-97 11S152 23 113 35Z"/><path className="tooth-detail" d="M117 72c-27 20-41 56-32 92M292 77c32 23 43 62 29 101"/></svg>
          <div className="hero__stat"><strong>98.6<small>%</small></strong><span>定期管理への<br />移行率</span></div>
          <div className="hero__badge"><span>負担を抑える治療</span><strong>痛みに配慮</strong></div>
        </div>
      </div>
      <div className="hero__ticker" aria-hidden="true"><span>精密歯科治療　/　予防管理　/　痛みに配慮した治療　/　</span><span>精密歯科治療　/　予防管理　/　痛みに配慮した治療　/　</span></div>
    </section>
  )
}
