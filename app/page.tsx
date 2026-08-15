import { Navbar } from "@/components/band/navbar"
import { Slideshow } from "@/components/band/slideshow"
import { BandSection } from "@/components/band/band-section"
import { TourSection } from "@/components/band/tour-section"
import { ContactSection } from "@/components/band/contact-section"
import { Footer } from "@/components/band/footer"

export default function Page() {
  return (
    <main className="pt-14">
      <Navbar />
      <Slideshow />
      <BandSection />
      <TourSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
