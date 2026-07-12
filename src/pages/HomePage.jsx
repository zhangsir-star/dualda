import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import ProductGrid from '../components/ProductGrid'
import FeaturedDiamonds from '../components/FeaturedDiamonds'
import DiamondInformation from '../components/DiamondInformation'
import ConfidenceHighlights from '../components/ConfidenceHighlights'
import LabDiamondStory from '../components/LabDiamondStory'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ProductGrid />
        <ConfidenceHighlights />
        <LabDiamondStory />
        <FeaturedDiamonds />
        <DiamondInformation />
      </main>
      <Footer />
    </>
  )
}
