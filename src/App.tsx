import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { Marquee } from '@/components/Marquee'
import { Approach } from '@/components/Approach'
import { Services } from '@/components/Services'
import { Practitioner } from '@/components/Practitioner'
import { Reviews } from '@/components/Reviews'
import { Faq } from '@/components/Faq'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Direct naar inhoud
      </a>
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Approach />
        <Services />
        <Practitioner />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
