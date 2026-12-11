// app/Info.tsx
import { Clock, MapPin, Check, Star } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

function VisitorInfo() {
  return (
    <section
      id="visitar"
      className="py-16 md:py-24 bg-stone-50 flex flex-col items-center justify-center"
    >
      <div className="container px-4 md:px-6 text-center">
        <div className="inline-block rounded-lg bg-purple-100 px-3 py-1 text-sm text-purple-800 mb-4">
          Visitação
        </div>
        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-purple-900 mb-4">
          Visite os municípios que compõem o Geoparque Caiuá
        </h2>
        <p className="max-w-2xl mx-auto text-gray-700 mb-8">
          Museu aberto de terça a domingo, das 8h às 17h. Grupos acima de 10 pessoas
          devem agendar com antecedência.
        </p>

        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              icon: <MapPin className="h-8 w-8 text-purple-600" />,
              title: 'Localização',
              description:
                'Rod. PR-272, Km 18, Cruzeiro do Oeste – PR (próximo ao Parque de Exposições).',
            },
            {
              icon: <Clock className="h-8 w-8 text-purple-600" />,
              title: 'Horário',
              description: 'Terça a Domingo, das 8h às 17h.',
            },
            {
              icon: <Check className="h-8 w-8 text-purple-600" />,
              title: 'Visita Guiada',
              description:
                'Disponível mediante agendamento; até 10 pessoas sem custo.',
            },
          ].map((dica, i) => (
            <div
              key={i}
              className="relative flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm"
            >
              {/* Tarja "Em breve" para Visita Guiada */}
              {dica.title === 'Visita Guiada' && (
                <div className="absolute top-2 right-2 bg-orange-400 text-white text-xs font-bold px-2 py-1 rounded">
                  Em breve
                </div>
              )}
              {dica.icon}
              <h4 className="mt-4 font-bold text-purple-800">{dica.title}</h4>
              <p className="text-gray-600">{dica.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const destinations = [
  {
    city: 'Mariluz',
    stays: [
      {
        name: 'Hotel Mariluz', rating: '4,1', reviews: 288,
        address: 'Avenida Marília, 1790, Centro',
        source: 'https://www.tripadvisor.com.br/Hotel_Review-g5420471-d8080819-Reviews-Hotel_Mariluz-Mariluz_State_of_Parana.html',
      },
    ],
  },
  {
    city: 'Cruzeiro do Oeste',
    stays: [
      {
        name: 'Hotel Londres', rating: '3,9', reviews: 191,
        address: 'Avenida Brasil, 1656, Centro',
        source: 'https://sulista.cc/cruzeiro-do-oeste/hoteis/',
      },
      {
        name: 'Ramos Hotel', rating: '4,0', reviews: 14,
        address: 'Avenida Brasil, 1988, Centro',
        source: 'https://cnpj.biz/50098616000115',
      },
      {
        name: 'Hotel da Gaúcha', rating: '3,7', reviews: 28,
        address: 'Rua Peabirú, 834, Centro',
        source: 'https://sulista.cc/cruzeiro-do-oeste/hoteis/',
      },
    ],
  },
  {
    city: 'Alto Piquiri',
    stays: [
      {
        name: 'Hotel Frison', rating: '3,9', reviews: 279,
        address: 'Avenida Brasil, 1321, Centro',
        source: 'https://www.solutudo.com.br/empresas/pr/at-piquiri/diversos/hotel-frison-22193372',
      },
      {
        name: 'Pousada Monteiro', rating: '5,0', reviews: 3,
        address: 'Próxima à Praça Ney Braga, a cerca de 100 m do Santuário São José.',
        airbnb: 'https://www.airbnb.com.br/rooms/1369568468001934725',
      },
    ],
  },
  {
    city: 'Tuneiras do Oeste',
    stays: [
      {
        name: 'Hotel Pouse Bem', rating: '5,0', reviews: 168,
        address: 'Rua Londrina, 353, Centro',
        source: 'https://www.estradanomade.com.br/hospedagem/pr/tuneiras-oeste/hotel-pouse-bem',
      },
      { name: 'Hotel Sol Nascente', rating: '4,2', reviews: 147 },
    ],
  },
]

function Lodging() {
  return (
    <section id="onde-dormir" aria-labelledby="lodging-title" className="scroll-mt-16 bg-white px-4 py-16 text-slate-900 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 id="lodging-title" className="text-center text-3xl font-bold tracking-tight text-orange-800 md:text-4xl">
          Onde dormir?
        </h2>
        <p className="mb-9 mt-2 text-center text-lg">Hospedagens para sua visita ao território</p>
        <div className="grid gap-5 lg:grid-cols-2">
          {destinations.map(({ city, stays }) => (
            <article key={city} className="rounded-2xl border border-stone-200 bg-stone-50/50 p-3 shadow-sm sm:p-5">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold uppercase text-orange-800 sm:text-xl">
                <MapPin aria-hidden="true" className="size-6 shrink-0 text-orange-600" />
                {city}
              </h3>
              <ul className="space-y-3">
                {stays.map((stay) => {
                  const { name, rating, reviews } = stay
                  const query = new URLSearchParams({ api: '1', query: `${name} ${city} PR` })
                  const url = 'airbnb' in stay ? stay.airbnb : `https://www.google.com/maps/search/?${query}`
                  const action = 'airbnb' in stay ? 'Ver no Airbnb' : 'Pesquisar no Google Maps'
                  const label = `${action} — ${name}, ${city}`

                  return (
                    <li key={name} className="flex items-center gap-3 rounded-xl border border-stone-200 bg-white p-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                          <h4 className="font-bold">{name}</h4>
                          <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm">
                            <Star aria-hidden="true" className="size-4 fill-orange-500 text-orange-500" />
                            <strong className="text-orange-700">{rating}/5</strong>
                            <span className="text-xs text-slate-600">({reviews} avaliações)</span>
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-5 text-slate-600">
                          {'source' in stay ? (
                            <a href={stay.source} target="_blank" rel="noopener noreferrer" className="hover:underline" title="Consultar fonte do endereço">
                              {stay.address}
                            </a>
                          ) : 'airbnb' in stay ? stay.address : (
                            <span className="font-medium text-amber-800">Localização não confirmada neste município.</span>
                          )}
                        </p>
                      </div>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className="flex size-11 shrink-0 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-800 transition-colors hover:bg-orange-100 focus-visible:outline-2 focus-visible:outline-orange-700"
                      >
                        <MapPin className="size-5" aria-hidden="true" />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Info() {
  return (
    <>
      <VisitorInfo />
      <Lodging />
    </>
  )
}
