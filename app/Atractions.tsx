// app/Atractions.tsx
import { translator, type LocalizedProps } from '@/lib/site-language'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Phone } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

type Attraction = {
  title: Parameters<ReturnType<typeof translator>>[0]
  description: React.ReactNode
  image: string
  mapUrl?: string
  contactUrl?: string
}

function Atractions({ locale }: LocalizedProps) {
  const t = translator(locale)
  const atracoes: Attraction[] = [
    {
      title: "Afloramento Dunas do Passado",
      description:
        t("Afloramento de arenitos com estruturas sedimentares que preservam registros de antigas dunas, áreas interdunares e episódios de acumulação de água em um antigo ambiente desértico."),
      image: '/images/afloramento-dunas-do-passado.webp',
    },
    {
      title: 'Apertados do Piquiri',
      description:
        t("Trecho do Rio Piquiri que atravessa afloramentos de basalto, formando um estreitamento fluvial marcado por fraturas."),
      image: '/images/Apertados-do-piquiri.webp',
      mapUrl: 'https://maps.app.goo.gl/yziLkE7xUhQuxAjx5',
    },
    {
      title: "Cachoeira da Pedreira",
      description:
        t("Cachoeira de aproximadamente 2 metros de altura, com poço represado e leito sedimentar, cercada por basaltos maciços e vesiculares da Formação Paranapanema, recobertos parcialmente por líquens."),
      image: '/images/cachoeira-da-pedreira.webp',
    },
    {
      title: "Cachoeira do Tatara",
      description:
        t("Cachoeira de aproximadamente 4 metros de altura, com queda dividida em dois fluxos por um obstáculo central, cercada por basaltos maciços, vesiculares e amigdaloides, com cavidades preenchidas por minerais e óxidos de ferro."),
      image: '/images/cachoeira-tatara.webp',
    },
    {
      title: "Cachoeira Fumagalli",
      description:
        t("Cachoeira formada em arenitos quartzosos avermelhados da Formação Goio-Erê, com estratificações cruzadas que preservam registros de antigas dunas eólicas e ambientes úmidos interdunares."),
      image: '/images/cachoeira-fumagali.webp',
    },
    {
      title: "Cachoeira São Luiz",
      description:
        t("Cachoeira desenvolvida sobre basaltos maciços e vesiculares da Formação Paranapanema, cujas diferentes texturas evidenciam a origem vulcânica das rochas."),
      image: '/images/cachoeira-sao-luis.webp',
    },
    {
      title: "Capela Bairro Cafeeiros",
      description:
        t("Construída em 1953 no bairro Cafeeiros, a Capela da Imaculada Conceição preserva sua arquitetura em madeira e é patrimônio histórico de Cruzeiro do Oeste. Referência do turismo religioso, a capela recebe celebrações, quermesses e o Acampamento no Limite com Cristo."),
      image: '/images/capela-dos-cafeeiros.webp',
    },
    {
      title: "Cascata do Pinhal",
      description:
        t("Cachoeira de aproximadamente 18 metros de altura, formada sobre basaltos maciços e vesiculares da Formação Paranapanema, com fraturas preenchidas por arenito e estruturas que condicionam sua evolução."),
      image: '/images/cachoeira-pinhal.webp',
    },
    {
      title: "Corredeira Pedro Lino",
      description:
        t("Corredeira de aproximadamente 70 metros de largura, formada sobre basaltos maciços e vesiculares, com marmitas esculpidas pela abrasão da água e dos seixos e desnível controlado por estruturas geológicas."),
      image: '/images/corredeira%20pedro%20lino.webp',
    },
    {
      title: "Museu de Paleontologia",
      description: (
        <>
          {t("No Museu de Paleontologia de Cruzeiro do Oeste, você pode ver fósseis como do pterossauro")}{" "}
          <em>Caiuajara dobruskii</em>{" "}{t("e do dinossauro")}{" "}<em>Vespersaurus paranaensis</em>{t(", que viveram no Cretáceo, entre 80 e 100 milhões de anos atrás.")}
        </>
      ),
      image: '/images/museu-paleontologia.webp',
      mapUrl: 'https://maps.app.goo.gl/pkiEYa1cSnxFbdvZ6',
      contactUrl: 'https://visite.museus.gov.br/instituicoes/museu-de-paleontologia-de-cruzeiro-do-oeste-alexandre-gustavo-dobruski/',
    },
    {
      title: "Reserva Biológica dos Perobas",
      description:
        t("Árvores imponentes dão nome à Reserva Biológica das Perobas, entre Cianorte e Tuneiras do Oeste. São 8.716 hectares de Mata Atlântica que guardam um pedaço da paisagem original do Paraná."),
      image: '/images/perobas.webp',
    },
    {
      title: "Salto Paiquerê",
      description:
        t("Cachoeira de aproximadamente 20 metros de altura e 100 metros de largura, formada sobre basaltos do Grupo Serra Geral, com fraturas, juntas e marmitas resultantes da erosão fluvial."),
      image: '/images/paiqueere.webp',
    },
  ]

  return (
    <section
      id="atracoes"
      className="py-16 md:py-24 flex flex-col items-center justify-center"
    >
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-orange-900 mb-4">
            {t("Atrativos Imperdíveis")}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {atracoes.map((atracao, i) => {
            const displayName = t(atracao.title)
            return (
              <Card key={i} className="flex flex-col overflow-hidden">
                <div className="relative h-48 w-full shrink-0">
                  <Image
                    src={atracao.image}
                    alt={displayName}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-orange-800 mb-2">
                    {displayName}
                  </h3>
                  <p className="text-gray-600">{atracao.description}</p>
                  {atracao.mapUrl && (
                    <div className="mt-auto flex flex-wrap justify-end gap-2 pt-4">
                      {atracao.contactUrl && (
                        <a
                          href={atracao.contactUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t("Contato de {name} (nova aba)", { name: displayName })}
                          title={t("Contato")}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-800 transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
                        >
                          <Phone className="h-5 w-5" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={atracao.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("Abrir localização de {name} no Google Maps (nova aba)", { name: displayName })}
                        title={t("Localização")}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-800 transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
                      >
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Atractions
// app/Atractions.tsx
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Phone } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

function Atractions() {
  const atracoes = [
    {
      title: 'Afloramento Dunas do Passado',
      description:
        'Afloramento de arenitos com estruturas sedimentares que preservam registros de antigas dunas, áreas interdunares e episódios de acumulação de água em um antigo ambiente desértico.',
      image: '/images/afloramento-dunas-do-passado.webp',
    },
    {
      title: 'Apertados do Piquiri',
      description:
        'Trecho do Rio Piquiri que atravessa afloramentos de basalto, formando um estreitamento fluvial marcado por fraturas.',
      image: '/images/Apertados-do-piquiri.webp',
      mapUrl: 'https://maps.app.goo.gl/yziLkE7xUhQuxAjx5',
    },
    {
      title: 'Cachoeira da Pedreira',
      description:
        'Cachoeira de aproximadamente 2 metros de altura, com poço represado e leito sedimentar, cercada por basaltos maciços e vesiculares da Formação Paranapanema, recobertos parcialmente por líquens.',
      image: '/images/cachoeira-da-pedreira.webp',
    },
    {
      title: 'Cachoeira do Tatara',
      description:
        'Cachoeira de aproximadamente 4 metros de altura, com queda dividida em dois fluxos por um obstáculo central, cercada por basaltos maciços, vesiculares e amigdaloides, com cavidades preenchidas por minerais e óxidos de ferro.',
      image: '/images/cachoeira-tatara.webp',
    },
    {
      title: 'Cachoeira Fumagalli',
      description:
        'Cachoeira formada em arenitos quartzosos avermelhados da Formação Goio-Erê, com estratificações cruzadas que preservam registros de antigas dunas eólicas e ambientes úmidos interdunares.',
      image: '/images/cachoeira-fumagali.webp',
    },
    {
      title: 'Cachoeira São Luiz',
      description:
        'Cachoeira desenvolvida sobre basaltos maciços e vesiculares da Formação Paranapanema, cujas diferentes texturas evidenciam a origem vulcânica das rochas.',
      image: '/images/cachoeira-sao-luis.webp',
    },
    {
      title: 'Capela Bairro Cafeeiros',
      description:
        'Construída em 1953 no bairro Cafeeiros, a Capela da Imaculada Conceição preserva sua arquitetura em madeira e é patrimônio histórico de Cruzeiro do Oeste. Referência do turismo religioso, a capela recebe celebrações, quermesses e o Acampamento no Limite com Cristo.',
      image: '/images/capela-dos-cafeeiros.webp',
    },
    {
      title: 'Cascata do Pinhal',
      description:
        'Cachoeira de aproximadamente 18 metros de altura, formada sobre basaltos maciços e vesiculares da Formação Paranapanema, com fraturas preenchidas por arenito e estruturas que condicionam sua evolução.',
      image: '/images/cachoeira-pinhal.webp',
    },
    {
      title: 'Corredeira Pedro Lino',
      description:
        'Corredeira de aproximadamente 70 metros de largura, formada sobre basaltos maciços e vesiculares, com marmitas esculpidas pela abrasão da água e dos seixos e desnível controlado por estruturas geológicas.',
      image: '/images/corredeira%20pedro%20lino.webp',
    },
    {
      title: 'Museu de Paleontologia',
      description: (
        <>
          No Museu de Paleontologia de Cruzeiro do Oeste, você pode ver fósseis como do pterossauro{' '}
          <em>Caiuajara dobruskii</em> e do dinossauro <em>Vespersaurus paranaensis</em>, que viveram no
          Cretáceo, entre 80 e 100 milhões de anos atrás.
        </>
      ),
      image: '/images/museu-paleontologia.webp',
      mapUrl: 'https://maps.app.goo.gl/pkiEYa1cSnxFbdvZ6',
      contactUrl: 'https://visite.museus.gov.br/instituicoes/museu-de-paleontologia-de-cruzeiro-do-oeste-alexandre-gustavo-dobruski/',
    },
    {
      title: 'Reserva Biológica dos Perobas',
      description:
        'Árvores imponentes dão nome à Reserva Biológica das Perobas, entre Cianorte e Tuneiras do Oeste. São 8.716 hectares de Mata Atlântica que guardam um pedaço da paisagem original do Paraná.',
      image: '/images/perobas.webp',
    },
    {
      title: 'Salto Paiquerê',
      description:
        'Cachoeira de aproximadamente 20 metros de altura e 100 metros de largura, formada sobre basaltos do Grupo Serra Geral, com fraturas, juntas e marmitas resultantes da erosão fluvial.',
      image: '/images/paiqueere.webp',
    },
  ]

  return (
    <section
      id="atracoes"
      className="py-16 md:py-24 flex flex-col items-center justify-center"
    >
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-orange-900 mb-4">
            Atrativos Imperdíveis
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {atracoes.map((atracao, i) => (
            <Card key={i} className="flex flex-col overflow-hidden">
              <div className="relative h-48 w-full shrink-0">
                <Image
                  src={atracao.image}
                  alt={atracao.title}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-orange-800 mb-2">
                  {atracao.title}
                </h3>
                <p className="text-gray-600">{atracao.description}</p>
                {atracao.mapUrl && (
                  <div className="mt-auto flex flex-wrap justify-end gap-2 pt-4">
                    {atracao.contactUrl && (
                      <a
                        href={atracao.contactUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Contato de ${atracao.title} (nova aba)`}
                        title="Contato"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-800 transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
                      >
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={atracao.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir localização de ${atracao.title} no Google Maps (nova aba)`}
                      title="Localização"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-800 transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
                    >
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Atractions
