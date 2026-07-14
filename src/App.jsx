import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import RingsPage from './pages/RingsPage'
import EarringsPage from './pages/EarringsPage'
import BraceletsPage from './pages/BraceletsPage'
import NecklacesPage from './pages/NecklacesPage'
import AboutPage from './pages/AboutPage'
import ProductPage from './pages/ProductPage'
import LabGrownDiamondsPage from './pages/LabGrownDiamondsPage'
import ColorDiamondsPage from './pages/ColorDiamondsPage'
import CertifiedLabDiamondsPage from './pages/CertifiedLabDiamondsPage'
import CustomPage from './pages/CustomPage'
import PartnershipPage from './pages/PartnershipPage'
import ReturnsExchangesPage from './pages/ReturnsExchangesPage'
import ShippingPolicyPage from './pages/ShippingPolicyPage'
import WarrantyPage from './pages/WarrantyPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import ScrollToHash from './components/ScrollToHash'
import AutoTranslate from './components/AutoTranslate'
import WhatsAppButton from './components/WhatsAppButton'
import MaintenancePage from './components/MaintenancePage'
import TestSiteNotice from './components/TestSiteNotice'
import { shouldShowMaintenance } from './utils/accessControl'

function App() {
  const [showMaintenance, setShowMaintenance] = useState(null)

  useEffect(() => {
    let isMounted = true

    shouldShowMaintenance().then(result => {
      if (isMounted) setShowMaintenance(result)
    })

    return () => {
      isMounted = false
    }
  }, [])

  if (showMaintenance === null) {
    return <div className="min-h-[100dvh] bg-[#fbfaf7]" aria-hidden="true" />
  }

  if (showMaintenance) {
    return <MaintenancePage />
  }

  return (
    <Router>
      <AutoTranslate />
      <TestSiteNotice />
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/rings" element={<RingsPage />} />
        <Route path="/earrings" element={<EarringsPage />} />
        <Route path="/bracelets" element={<BraceletsPage />} />
        <Route path="/necklaces" element={<NecklacesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/lab-grown-diamonds" element={<LabGrownDiamondsPage />} />
        <Route path="/color-diamonds" element={<ColorDiamondsPage />} />
        <Route path="/certified-lab-diamonds" element={<CertifiedLabDiamondsPage />} />
        <Route path="/custom" element={<CustomPage />} />
        <Route path="/partnership" element={<PartnershipPage />} />
        <Route path="/returns-exchanges" element={<ReturnsExchangesPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
        <Route path="/warranty" element={<WarrantyPage />} />
      </Routes>
      <WhatsAppButton />
    </Router>
  )
}

export default App
