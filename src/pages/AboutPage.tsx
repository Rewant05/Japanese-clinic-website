import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CTASection } from '../components/CTASection'
import { SectionHeader } from '../components/SectionHeader'
import { siteConfig } from '../config/siteConfig'
import { clinicValues } from '../data/siteContent'

export function AboutPage() {
  return (
    <main>
      <header className="page-hero page-hero--about"><div className="container"><span>真界デンタルの理念</span><h1>私たちについて</h1><p>一本の歯に、最後まで責任を持つ。</p></div><div className="page-hero__kanji" aria-hidden="true">守</div></header>
      <section className="about-intro section"><div className="container about-intro__grid">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><span className="vertical-label">診療理念</span><h2>今日の治療より、<br />10年後の健康を。</h2></motion.div>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><p className="lead">治療したはずの歯が、また悪くなる。<br />そんな連鎖を終わらせるために、私たちはいます。</p><p>真界デンタルクリニックは、精密な診断と予防管理を診療の軸に据えています。目の前の症状だけではなく、噛み合わせ、生活習慣、セルフケアまで丁寧に確認。患者さまがご自身の歯で食べ、笑い続けられる時間を延ばすことが、私たちの使命です。</p><p>治療の主役は、歯科医師ではなく患者さまです。だからこそ、分かりやすい説明と対話を欠かしません。納得できる選択を、医療の専門家としてまっすぐに支えます。</p></motion.div>
      </div></section>

      <section className="values-section section"><div className="container"><SectionHeader eyebrow="診療の基準" title="譲れない、3つの基準。" light /><div className="values-grid">{clinicValues.map(value => <article key={value.number}><span>{value.number}</span><h3>{value.title}</h3><p>{value.text}</p></article>)}</div></div></section>

      <section className="director-section section"><div className="container director-section__grid">
        <div className="director-portrait"><div className="director-portrait__figure"><img src="/images/clinic-team.png" alt="真界デンタルクリニックの院長と歯科衛生士" loading="lazy" decoding="async" /></div><div className="director-portrait__caption"><small>診療チーム</small><strong>院長 真界 直人・歯科衛生士</strong></div><p className="director-portrait__note">※スタッフイメージ</p></div>
        <div className="director-copy"><SectionHeader eyebrow="院長メッセージ" title="説明できない治療は、しない。" /><p>学生時代、家族が「言われるまま」に歯を失った経験が、私の原点です。どれほど高度な技術でも、患者さまが理解し納得できなければ、よい医療とは呼べません。</p><p>検査結果を一緒に見て、治療しない選択肢も含めて話す。小さな疑問にも立ち止まる。その積み重ねが信頼になり、歯を守る力になると信じています。</p><dl><div><dt>2006年</dt><dd>東京歯科大学 卒業</dd></div><div><dt>2014年</dt><dd>医療法人 精密歯科センター 診療部長</dd></div><div><dt>2019年</dt><dd>{siteConfig.name} 開院</dd></div></dl></div>
      </div></section>

      <section className="safety-section section"><div className="container safety-section__grid"><div><SectionHeader eyebrow="感染対策" title="清潔さは、技術の一部です。" /><p>使用器具は患者さまごとに交換し、世界基準のクラスB滅菌器で処理。治療時に発生する粉じんを吸引する口腔外バキュームも全室に設置しています。</p><Link className="text-link" to="/contact">設備について問い合わせる →</Link></div><div className="safety-cards"><article><strong>最高基準</strong><span>世界基準の高圧蒸気滅菌</span></article><article><strong>100%</strong><span>使い捨て製品の交換</span></article><article><strong>24時間</strong><span>医療用空気清浄機の稼働</span></article></div></div></section>
      <CTASection />
    </main>
  )
}
