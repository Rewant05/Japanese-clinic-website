import { ContactForm } from '../components/ContactForm'
import { siteConfig } from '../config/siteConfig'

export function ContactPage() {
  return (
    <main>
      <header className="page-hero page-hero--contact"><div className="container"><span>お問い合わせ・診療予約</span><h1>お問い合わせ</h1><p>診療のご予約、症状に関するご相談はこちらから。</p></div></header>
      <section className="contact-section section"><div className="container contact-section__grid">
        <aside className="contact-info"><span className="vertical-label">医院情報</span><h2>まずは、<br />お話を聞かせてください。</h2><p>フォーム送信後、原則1診療日以内にご連絡します。急な痛みや腫れがある方は、お電話でお問い合わせください。</p><div className="contact-info__block"><small>電話</small><a href={siteConfig.phoneHref}>{siteConfig.phone}</a><p>{siteConfig.businessHours}<br />休診：{siteConfig.closedDays}</p></div><div className="contact-info__block"><small>所在地</small><p>{siteConfig.address}<br />{siteConfig.access}</p></div><div className="contact-info__block"><small>メール</small><a className="contact-info__email" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div></aside>
        <div className="contact-form-wrap"><div className="contact-form-wrap__head"><span>入力フォーム</span><h2>診療予約・ご相談フォーム</h2><p><b>必須</b>は必須項目です。予約は当院からの確認連絡をもって確定となります。</p></div><ContactForm /></div>
      </div></section>
      <section className="access-section"><div className="container access-section__grid"><div className="map-placeholder"><div className="map-grid" /><span className="map-pin">+</span><p>みなとみらい駅</p><strong>{siteConfig.shortName}</strong></div><div><span className="section-header__eyebrow">アクセス</span><h2>駅から徒歩3分。<br />通いやすい医療モール内。</h2><p>{siteConfig.address}</p><ul><li>みなとみらい線「みなとみらい駅」1番出口から徒歩3分</li><li>提携駐車場あり（受付で駐車券をご提示ください）</li><li>院内は段差のないバリアフリー設計</li></ul></div></div></section>
    </main>
  )
}
