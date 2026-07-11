import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { SocialProof } from './components/SocialProof'
import { Problem } from './components/Problem'
import { HowItWorks } from './components/HowItWorks'
import { Features } from './components/Features'
import { Screenshots } from './components/Screenshots'
import { WhyItWorks } from './components/WhyItWorks'
import { Waitlist } from './components/Waitlist'
import { FAQ } from './components/FAQ'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Problem />
        <HowItWorks />
        <Features />
        <Screenshots />
        <WhyItWorks />
        <Waitlist />
        <FAQ />
      </main>
    </div>
  )
}
