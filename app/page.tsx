
import Header from "@/components/ui/header"
import Banner from "./Banner"
import Sobre from "./Sobre"
import Atractions from "./Atractions"
import Activities from "./Activities"
import Education from "./Education"
import Gallery from "./Gallery"
import Equip from "./Equip"
import Contact from "./Contact"
import Cta from "./Cta"
import Info, { Shops } from "./Info"
import Footer from "./Footer"
import AtractionsCulturals from "./Atractions-Culturals"

export default function GeoparqueLandingPage() {
  return (
    <div className="flex min-h-screen min-w-screen flex-col">
      {/* Header */}
      <Header/>

      <main className="flex-1">
        {/* Hero Section */}
       <Banner/>

        {/* Sobre o Geoparque */}
        <Sobre/>

        {/* Atrações Principais */}
       <Atractions/>
       {/* <AtractionsCulturals/> */}

        {/* Pesquisas */}
        <Education/>

        {/* Onde dormir e onde comer */}
        <Info/>

        {/* O que fazer */}
        <Activities/>

        {/* Lojas */}
        <Shops/>

        {/* Galeria de imagens */}
        <Gallery/>

       {/* <Equip/> */}

        {/* Contato */}
        <Contact/>

        {/* CTA Final */}
       <Cta/>
      </main>

      {/* Footer */}
    <Footer/>
    </div>
  )
}
