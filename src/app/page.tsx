import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import HowItWorksSection from '@/components/HowItWorksSection'
import PricingSection from '@/components/PricingSection'
import CommunitySection from '@/components/CommunitySection'
import LeadCaptureForm from '@/components/LeadCaptureForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <PricingSection />
        <CommunitySection />
        <LeadCaptureForm />
      </main>
      <Footer />
    </>
  )
}
