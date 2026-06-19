import { siteConfig } from '../config/siteConfig'

type Section = { title: string; body: readonly string[] }

export function LegalPageLayout({ eyebrow, title, intro, sections }: { eyebrow: string; title: string; intro: string; sections: readonly Section[] }) {
  return (
    <main className="legal-page">
      <header className="page-hero page-hero--legal"><div className="container"><span>{eyebrow}</span><h1>{title}</h1><p>{intro}</p></div></header>
      <div className="legal-content container">
        <aside><span>文書情報</span><p>{siteConfig.name}</p><small>制定日：2025年4月1日<br />最終改定日：2026年4月1日</small></aside>
        <article>{sections.map(section => <section key={section.title}><h2>{section.title}</h2>{section.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</section>)}</article>
      </div>
    </main>
  )
}
