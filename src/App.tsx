import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'

const AboutPage = lazy(() => import('./pages/AboutPage').then(module => ({ default: module.AboutPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then(module => ({ default: module.ContactPage })))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then(module => ({ default: module.PrivacyPage })))
const TermsPage = lazy(() => import('./pages/TermsPage').then(module => ({ default: module.TermsPage })))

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
  return (
    <div id="top">
      <RouteEffects />
      <Navbar />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Routes>
      </Suspense>
      <Footer />
    </div>
  )
}
