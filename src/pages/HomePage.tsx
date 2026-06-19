import { motion } from 'framer-motion'
import { Hero } from '../components/Hero'
import { SectionHeader } from '../components/SectionHeader'
import { ServiceCard } from '../components/ServiceCard'
import { TestimonialCard } from '../components/TestimonialCard'
import { FAQ } from '../components/FAQ'
import { CTASection } from '../components/CTASection'
import { siteConfig } from '../config/siteConfig'
import { faqs, features, processSteps, services, testimonials } from '../data/siteContent'

const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: .5 } }

export function HomePage() {
  return (
    <main>
      <Hero />
      <section className="alert-strip"><div className="container"><strong>急患対応</strong><p>強い痛み・歯の破折・腫れは、当日診療をご相談ください。</p><a href={siteConfig.phoneHref}>電話する →</a></div></section>

      <section className="services-section section" id="services">
        <div className="container">
          <motion.div {...reveal}><SectionHeader eyebrow="診療内容" title="治療ではなく、再発を止める。" description="一時的に痛みを取り除くだけでは、歯は守れません。原因を見極め、精密に治し、再発させない。すべての診療をこの順序で考えます。" /></motion.div>
          <div className="service-grid">{services.map(service => <motion.div key={service.number} {...reveal}><ServiceCard service={service} /></motion.div>)}</div>
        </div>
      </section>

      <section className="clinic-gallery section">
        <div className="container">
          <motion.div {...reveal}><SectionHeader eyebrow="院内紹介" title="安心できる場所から、治療は始まる。" description="院内は衛生動線とプライバシーに配慮した設計です。落ち着いて相談できる受付と、診療に集中できる個室空間を整えています。" /></motion.div>
          <div className="clinic-gallery__grid">
            <motion.figure {...reveal}>
              <div className="clinic-gallery__image"><img src="/images/clinic-reception.png" alt="木目と赤を基調とした真界デンタルクリニックの受付・待合室" loading="lazy" decoding="async" /></div>
              <figcaption><span>01</span><div><strong>受付・待合室</strong><small>落ち着いて過ごせる、清潔な空間</small></div></figcaption>
            </motion.figure>
            <motion.figure {...reveal}>
              <div className="clinic-gallery__image"><img src="/images/clinic-treatment-room.png" alt="診療台と精密機器を備えた真界デンタルクリニックの個室診療室" loading="lazy" decoding="async" /></div>
              <figcaption><span>02</span><div><strong>個室診療室</strong><small>プライバシーと感染対策に配慮</small></div></figcaption>
            </motion.figure>
          </div>
          <p className="clinic-gallery__note">※院内イメージ</p>
        </div>
      </section>

      <section className="why-section section">
        <div className="container why-section__grid">
          <motion.div className="why-section__copy" {...reveal}>
            <SectionHeader eyebrow="選ばれる理由" title="見えない不安を、確かな根拠に変える。" light />
            <p>治療への恐怖は「何をされるか分からない」ことから生まれます。私たちは診断を可視化し、選択肢を正直にお伝えします。</p>
            <div className="why-section__seal"><strong>18</strong><span>年の<br />臨床経験</span></div>
          </motion.div>
          <div className="feature-list">{features.map((feature, index) => <motion.article key={feature.value} {...reveal}><small>0{index + 1}</small><strong>{feature.value}</strong><div><h3>{feature.title}</h3><p>{feature.text}</p></div></motion.article>)}</div>
        </div>
      </section>

      <section className="process-section section">
        <div className="container">
          <motion.div {...reveal}><SectionHeader eyebrow="受診の流れ" title="納得して進む、4つのステップ。" description="説明を省かず、治療を急がず。患者さまと同じ目線でゴールを決めます。" /></motion.div>
          <div className="process-grid">{processSteps.map((step, index) => <motion.article key={step.number} {...reveal}><span className="process-grid__num">{step.number}</span><div className="process-grid__line"><i /><b>{index < processSteps.length - 1 ? '→' : '✓'}</b></div><h3>{step.title}</h3><p>{step.text}</p></motion.article>)}</div>
        </div>
      </section>

      <section className="voice-section section">
        <div className="container"><motion.div {...reveal}><SectionHeader eyebrow="通院された方の感想" title="患者さまの声。" light /></motion.div><div className="testimonial-grid">{testimonials.map((item, index) => <motion.div key={item.name + index} {...reveal}><TestimonialCard testimonial={item} index={index} /></motion.div>)}</div><p className="voice-note">※個人の感想であり、治療効果を保証するものではありません。</p></div>
      </section>

      <section className="faq-section section"><div className="container faq-section__grid"><motion.div {...reveal}><SectionHeader eyebrow="よくあるご質問" title="受診前の疑問にお答えします。" description="初めての受診前に、よくいただくご質問をまとめました。" /></motion.div><motion.div {...reveal}><FAQ items={faqs} /></motion.div></div></section>
      <CTASection />
    </main>
  )
}
