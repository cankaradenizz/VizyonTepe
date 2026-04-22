import HeroSection from '@/components/home/HeroSection'
import StatsBar from '@/components/home/StatsBar'
import IntroSection from '@/components/home/IntroSection'
import HighlightsSection from '@/components/home/HighlightsSection'
import TypesTeaser from '@/components/home/TypesTeaser'
import CtaBand from '@/components/home/CtaBand'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <IntroSection />
      <HighlightsSection />
      <TypesTeaser />
      <CtaBand />
    </>
  )
}
