// app/Atractions.tsx
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ChevronRight } from 'lucide-react'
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
  ]

  return (
    <section
      id="atracoes"
      className="py-16 md:py-24 flex flex-col items-center justify-center"
    >
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-orange-900 mb-4">
            Geossítios Imperdíveis
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {atracoes.map((atracao, i) => (
            <Card key={i} className="overflow-hidden">
              <div className="relative h-48 w-full">
                <Image
                  src={atracao.image}
                  alt={atracao.title}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-orange-800 mb-2">
                  {atracao.title}
                </h3>
                <p className="text-gray-600">{atracao.description}</p>
                <Button
                  variant="link"
                  className="p-0 h-auto mt-4 text-orange-600"
                >
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Atractions
