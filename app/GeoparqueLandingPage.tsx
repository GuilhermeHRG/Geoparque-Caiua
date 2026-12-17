import Header from "@/components/ui/header"
import type { LocalizedProps } from "@/lib/site-language"
import Banner from "./Banner"
import Sobre from "./Sobre"
import Atractions from "./Atractions"
import Activities from "./Activities"
import Education from "./Education"
import Gallery from "./Gallery"
import Contact from "./Contact"
import Info, { Shops } from "./Info"
import Footer from "./Footer"

export default function GeoparqueLandingPage({ locale }: LocalizedProps) {
  return (
    <div className="flex min-h-screen min-w-screen flex-col">
      <Header locale={locale} />
      <main className="flex-1">
        <Banner locale={locale} />
        <Sobre locale={locale} />
        <Atractions locale={locale} />
        <Education locale={locale} />
        <Info locale={locale} />
        <Activities locale={locale} />
        <Shops locale={locale} />
        <Gallery locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  )
}
