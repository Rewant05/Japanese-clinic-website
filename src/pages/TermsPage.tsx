import { LegalPageLayout } from '../components/LegalPageLayout'
import { termsSections } from '../data/siteContent'

export function TermsPage() {
  return <LegalPageLayout eyebrow="ウェブサイト利用条件" title="利用規約" intro="当ウェブサイトを安心してご利用いただくための条件を定めています。" sections={termsSections} />
}
