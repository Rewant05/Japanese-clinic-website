import { LegalPageLayout } from '../components/LegalPageLayout'
import { privacySections } from '../data/siteContent'

export function PrivacyPage() {
  return <LegalPageLayout eyebrow="個人情報保護方針" title="プライバシーポリシー" intro="患者さまの大切な情報を、医療と同じ誠実さで取り扱います。" sections={privacySections} />
}
