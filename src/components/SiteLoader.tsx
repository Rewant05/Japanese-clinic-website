import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'

export function SiteLoader({ onComplete }: { onComplete: () => void }) {
  const loaderRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const loader = loaderRef.current
    if (!loader) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    document.body.style.overflow = 'hidden'
    const counter = { value: 0 }
    const counterNode = loader.querySelector<HTMLElement>('.site-loader__counter strong')
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          document.body.style.overflow = ''
          onComplete()
        },
      })

      timeline
        .fromTo('.site-loader__mark', { scale: 0, rotation: -90 }, { scale: 1, rotation: 45, duration: .55 })
        .from('.site-loader__title span', { yPercent: 115, duration: .55, stagger: .08 }, '-=.22')
        .to(counter, {
          value: 100,
          duration: .85,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (counterNode) counterNode.textContent = String(Math.round(counter.value)).padStart(3, '0')
          },
        }, '-=.25')
        .fromTo('.site-loader__progress i', { scaleX: 0 }, { scaleX: 1, duration: .85, ease: 'power2.inOut' }, '<')
        .to('.site-loader__content', { opacity: 0, y: -22, duration: .28, ease: 'power2.in' })
        .to('.site-loader__panel', { scaleY: 0, duration: .7, stagger: .08, transformOrigin: 'top center', ease: 'power4.inOut' }, '-=.05')
    }, loader)

    return () => {
      context.revert()
      document.body.style.overflow = ''
    }
  }, [onComplete])

  return (
    <div className="site-loader" ref={loaderRef} role="status" aria-label="サイトを読み込み中">
      <div className="site-loader__panel site-loader__panel--ink" />
      <div className="site-loader__panel site-loader__panel--red" />
      <div className="site-loader__content">
        <div className="site-loader__mark" aria-hidden="true"><i /><i /></div>
        <div className="site-loader__title" aria-hidden="true"><span>歯を、</span><span>守り抜く。</span></div>
        <div className="site-loader__progress" aria-hidden="true"><i /></div>
        <div className="site-loader__counter" aria-hidden="true"><strong>000</strong><span>/ 100</span></div>
      </div>
    </div>
  )
}
