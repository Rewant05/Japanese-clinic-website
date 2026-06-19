export const siteConfig = {
  name: '真界デンタルクリニック',
  shortName: '真界デンタル',
  tagline: '治すだけで終わらない。歯を、生涯守り抜く。',
  address: '〒220-0012 神奈川県横浜市西区みなとみらい4-7-1 真界メディカルタワー2F',
  phone: '045-555-4618',
  phoneHref: 'tel:0455554618',
  email: 'care@shinkai-dental.jp',
  businessHours: '平日 9:00–13:00 / 14:30–19:00　土曜 9:00–17:00',
  closedDays: '日曜・祝日',
  access: 'みなとみらい線「みなとみらい駅」1番出口より徒歩3分',
  socialLinks: [
    { label: 'インスタグラム', href: 'https://www.instagram.com/' },
    { label: '公式ライン', href: 'https://line.me/' },
  ],
  navigation: [
    { label: 'ホーム', href: '/' },
    { label: '私たちについて', href: '/about' },
    { label: 'お問い合わせ', href: '/contact' },
  ],
  legalLinks: [
    { label: 'プライバシーポリシー', href: '/privacy' },
    { label: '利用規約', href: '/terms' },
  ],
} as const

export type NavItem = (typeof siteConfig.navigation)[number]
