import { Hero } from '../components/Hero'
import { SectionHeader } from '../components/SectionHeader'
import { ServiceCard } from '../components/ServiceCard'
import { TestimonialCard } from '../components/TestimonialCard'
import { FAQ } from '../components/FAQ'
import { CTASection } from '../components/CTASection'
import { siteConfig } from '../config/siteConfig'
import { faqs, features, processSteps, services, testimonials } from '../data/siteContent'

export function HomePage() {
  return (
    <main>
      <Hero />
      <section className="alert-strip"><div className="container"><strong>急患対応</strong><p>強い痛み・歯の破折・腫れは、当日診療をご相談ください。</p><a href={siteConfig.phoneHref}>電話する →</a></div></section>

      <section className="services-section section" id="services">
        <div className="container">
          <div><SectionHeader eyebrow="診療内容" title="治療ではなく、再発を止める。" description="一時的に痛みを取り除くだけでは、歯は守れません。原因を見極め、精密に治し、再発させない。すべての診療をこの順序で考えます。" /></div>
          <div className="service-grid">{services.map(service => <div key={service.number}><ServiceCard service={service} /></div>)}</div>
        </div>
      </section>

      <section className="clinic-gallery section">
        <div className="container">
          <div><SectionHeader eyebrow="院内紹介" title="安心できる場所から、治療は始まる。" description="院内は衛生動線とプライバシーに配慮した設計です。落ち着いて相談できる受付と、診療に集中できる個室空間を整えています。" /></div>
          <div className="clinic-gallery__grid">
            <figure>
              <div className="clinic-gallery__image"><img src="/images/clinic-reception-1280.jpg" srcSet="/images/clinic-reception-768.jpg 768w, /images/clinic-reception-1280.jpg 1280w" sizes="(max-width: 780px) calc(100vw - 36px), 55vw" width="1280" height="853" alt="木目と赤を基調とした真界デンタルクリニックの受付・待合室" loading="lazy" decoding="async" /></div>
              <figcaption><span>01</span><div><strong>受付・待合室</strong><small>落ち着いて過ごせる、清潔な空間</small></div></figcaption>
            </figure>
            <figure>
              <div className="clinic-gallery__image"><img src="/images/clinic-treatment-room-1280.jpg" srcSet="/images/clinic-treatment-room-768.jpg 768w, /images/clinic-treatment-room-1280.jpg 1280w" sizes="(max-width: 780px) calc(100vw - 36px), 43vw" width="1280" height="726" alt="診療台と精密機器を備えた真界デンタルクリニックの個室診療室" loading="lazy" decoding="async" /></div>
              <figcaption><span>02</span><div><strong>個室診療室</strong><small>プライバシーと感染対策に配慮</small></div></figcaption>
            </figure>
          </div>
          <p className="clinic-gallery__note">※院内イメージ</p>
        </div>
      </section>

      <section className="why-section section">
        <div className="container why-section__grid">
          <div className="why-section__copy">
            <SectionHeader eyebrow="選ばれる理由" title="見えない不安を、確かな根拠に変える。" light />
            <p>治療への恐怖は「何をされるか分からない」ことから生まれます。私たちは診断を可視化し、選択肢を正直にお伝えします。</p>
            <div className="why-section__seal"><strong>18</strong><span>年の<br />臨床経験</span></div>
          </div>
          <div className="feature-list">{features.map((feature, index) => <article key={feature.value}><small>0{index + 1}</small><strong>{feature.value}</strong><div><h3>{feature.title}</h3><p>{feature.text}</p></div></article>)}</div>
        </div>
      </section>

      <section className="process-section section">
        <div className="container">
          <div><SectionHeader eyebrow="受診の流れ" title="納得して進む、4つのステップ。" description="説明を省かず、治療を急がず。患者さまと同じ目線でゴールを決めます。" /></div>
          <div className="process-grid">{processSteps.map((step, index) => <article key={step.number}><span className="process-grid__num">{step.number}</span><div className="process-grid__line"><i /><b>{index < processSteps.length - 1 ? '→' : '✓'}</b></div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
        </div>
      </section>

      <section className="voice-section section">
        <div className="container"><div><SectionHeader eyebrow="通院された方の感想" title="患者さまの声。" light /></div><div className="testimonial-grid">{testimonials.map((item, index) => <div key={item.name + index}><TestimonialCard testimonial={item} index={index} /></div>)}</div><p className="voice-note">※個人の感想であり、治療効果を保証するものではありません。</p></div>
      </section>

      <section className="faq-section section"><div className="container faq-section__grid"><div><SectionHeader eyebrow="よくあるご質問" title="受診前の疑問にお答えします。" description="初めての受診前に、よくいただくご質問をまとめました。" /></div><div><FAQ items={faqs} /></div></div></section>
      <CTASection />
    </main>
  )
}
