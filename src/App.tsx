import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { TermsPage } from './pages/TermsPage'
import { SiteLoader } from './components/SiteLoader'

const titles: Record<string, string> = {
  '/': '真界デンタルクリニック｜歯を守るための精密歯科医療',
  '/about': '私たちについて｜真界デンタルクリニック',
  '/contact': 'お問い合わせ・診療予約｜真界デンタルクリニック',
  '/privacy': 'プライバシーポリシー｜真界デンタルクリニック',
  '/terms': '利用規約｜真界デンタルクリニック',
}

function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0); document.title = titles[pathname] ?? titles['/'] }, [pathname])
  return null
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const finishLoading = useCallback(() => setLoading(false), [])

  return (
    <div id="top">
      {loading && <SiteLoader onComplete={finishLoading} />}
      <RouteEffects />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Routes>
      <Footer />
    </div>
  )
}
