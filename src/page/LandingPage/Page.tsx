import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/hero-section'
import { Navbar } from '@/components/navbar';

function LandingPage() {
  return (
      <div className="min-h-screen">
          <Navbar/>
          <main>
              <HeroSection />
          </main>
          <Footer />
      </div>  )
}

export default LandingPage;
