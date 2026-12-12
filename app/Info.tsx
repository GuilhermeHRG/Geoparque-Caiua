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

type CityGuide = {
  city: string
  places: {
    name: string
    rating?: string
    reviews?: number
    mapUrl?: string
    address?: string
    source?: string
    mapName?: string
    placeId?: string
    airbnb?: string
  }[]
}

const lodging: CityGuide[] = [
  {
    city: 'Alto Piquiri',
    places: [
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
    city: 'Cruzeiro do Oeste',
    places: [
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
    city: 'Mariluz',
    places: [
      {
        name: 'Hotel Mariluz', rating: '4,1', reviews: 288,
        address: 'Avenida Marília, 1790, Centro',
        source: 'https://www.tripadvisor.com.br/Hotel_Review-g5420471-d8080819-Reviews-Hotel_Mariluz-Mariluz_State_of_Parana.html',
      },
    ],
  },
  {
    city: 'Tuneiras do Oeste',
    places: [
      {
        name: 'Hotel Pouse Bem', rating: '5,0', reviews: 168,
        address: 'Rua Londrina, 353, Centro',
        source: 'https://www.estradanomade.com.br/hospedagem/pr/tuneiras-oeste/hotel-pouse-bem',
      },
      { name: 'Hotel Sol Nascente', rating: '4,2', reviews: 147 },
    ],
  },
]

const dining: CityGuide[] = [
  {
    city: 'Alto Piquiri',
    places: [
      {
        name: 'Lanchonete e Choperia Tropical', rating: '4,8', reviews: 135,
        address: 'Avenida Brasil, 1797, Centro',
        source: 'https://restaurantguru.com/Lanchonete-E-Choperia-Tropical-Brazil',
      },
      {
        name: 'Pizzaria Empório dos Sabores', rating: '4,8', reviews: 129,
        address: 'Avenida Brasil, 2113, Centro',
        mapName: 'Pizzaria Emporio dos Sabores',
        placeId: 'ChIJRwmkps8h85QRJuVGiNHgsSI',
        source: 'https://cardapio.menu/restaurants/alto-piquiri/emporio-dos-sabores-9',
      },
      {
        name: 'Panificadora e Confeitaria Kipão', rating: '4,8', reviews: 98,
        address: 'Avenida Brasil, 1468',
        mapName: 'Panificadora Kipao',
        placeId: 'ChIJFc66G88h85QRqfZjcEfGk0A',
        source: 'https://guiafacil.com/site/panificadora-e-confeitaria-kipao/alto-piquiri/pr/89152830',
      },
      {
        name: 'Celeiro Choperia', rating: '4,8', reviews: 27,
        address: 'Rua Tupã, Jardim Madri, área de chácaras',
        source: 'https://restaurantguru.com/Celeiro-Choperia-Alto-Piquiri',
      },
    ],
  },
  {
    city: 'Cruzeiro do Oeste',
    places: [
      {
        name: 'Restaurante Cruzeirão', rating: '4,8', reviews: 1032,
        address: 'Rodovia PR-323, 4790, km 277',
        mapName: 'Restaurante Cruzeirao',
        source: 'https://restaurantespertodemim.com/e/restaurante-cruzeirao-atefnp/',
      },
      {
        name: 'Fogão a Lenha', rating: '4,8', reviews: 1701,
        address: 'Rodovia João Jorge Saad, 4356',
        mapName: 'Churrascaria Fogao a Lenha',
        source: 'https://guiafacil.com/site/churrascaria-fogao-a-lenha/cruzeiro-do-oeste/pr/88868525',
      },
      {
        name: 'Pizzaria Lumio', rating: '4,8', reviews: 139,
        address: 'Avenida Palmas, 93, Jardim da Luz',
        source: 'https://www.solutudo.com.br/empresas/pr/cruzeiro-oeste/panificadoras-e-padarias/l-castanha-de-oliveira-queiroz-pizzaria-15136679',
      },
      {
        name: 'Restaurante Canaã', rating: '4,2', reviews: 570,
        address: 'Avenida São Paulo, 910, Centro',
        mapName: 'Restaurante Canaa',
        source: 'https://www.solutudo.com.br/empresas/pr/cruzeiro-oeste/restaurantes/restaurante-canaa-10810608',
      },
      {
        name: "Vila L'Amour Cafeteria e Restaurante", rating: '4,6', reviews: 13,
        address: 'Rua João Ormindo de Resende, 394, Centro',
        mapName: 'Vila LAmour Cafeteria',
        source: 'https://www.solutudo.com.br/empresas/pr/cruzeiro-oeste/restaurantes/vila-l-amour-cafeteria-e-restaurante-34649769',
      },
      {
        name: 'Panificadora Real', rating: '4,4', reviews: 315,
        address: 'Avenida Paraná, 1389, Jardim da Luz',
        source: 'https://www.solutudo.com.br/empresas/pr/cruzeiro-oeste/panificadoras-e-padarias/panificadora-real-16157142',
      },
    ],
  },
  {
    city: 'Mariluz',
    places: [
      {
        name: 'Restaurante Plazza Beer', rating: '4,8', reviews: 119,
        address: 'Avenida Marília, 1762, Centro',
        source: 'https://www.waze.com/live-map/directions/br/pr/restaurante-plazza-beer%2C-restaurante-lanchonete-e-pizzaria?to=place.ChIJxZIv4HPp8pQRjSTQBrmdqZk',
      },
      {
        name: 'London Café', rating: '4,8', reviews: 210,
        address: 'Avenida Coronel Galdino de Almeida, 1169, Centro',
        mapName: 'London Coffee',
        source: 'https://www.tripadvisor.com.br/Restaurant_Review-g5420471-d27894324-Reviews-London_Cafe-Mariluz_State_of_Parana.html',
      },
      {
        name: 'Kimassa Pastelaria', rating: '4,8', reviews: 63,
        address: 'Avenida Marília, 1414',
        source: 'https://restaurantguru.com/Pastelecia-Mariluz',
      },
      {
        name: 'Tempero Brasileiro', rating: '4,6', reviews: 208,
        address: 'Rua Marcelino Medeiros, 596, Centro',
        mapName: 'Restaurante Tempero Brasileiro',
        source: 'https://www.solutudo.com.br/empresas/pr/mariluz/restaurantes/listas/6-restaurantes-que-voce-deveria-conhecer-em-mariluz-pr',
      },
    ],
  },
  {
    city: 'Tuneiras do Oeste',
    places: [
      {
        name: 'Restaurante Tio Pancinha', rating: '4,8', reviews: 79,
        address: 'Avenida Arthur Thomas, 272, Centro',
        placeId: 'ChIJw7AhkL298pQRxxQYBZj7QHs',
        source: 'https://www.econodata.com.br/consulta-empresa/27740809000106-sergio-roberto-marques-restaurante',
      },
      {
        name: 'Pesque-Pague Tunas', rating: '3,6', reviews: 18,
        address: 'Rodovia BR-487, zona rural',
        mapName: 'Pesque Pague Tunas',
        placeId: 'ChIJQ9fDocu98pQRAhYfNcpfGfI',
        source: 'https://www.viajandar.com.br/estabelecimentos/tuneiras-do-oeste/PR/tunas-pesque-e-pague-14013919000124',
      },
      {
        name: 'Hamburgueria Os Manos', rating: '3,0', reviews: 18,
        address: 'Avenida Rio de Janeiro, 78, Centro (localização comercial)',
        placeId: 'ChIJ1ahg5Ge98pQRst40Uk_fiOM',
      },
    ],
  },
]

const shops: CityGuide[] = [
  {
    city: 'Cruzeiro do Oeste',
    places: [
      {
        name: 'Dino Store',
        address: 'Rua Peabirú, 176, Centro',
        mapUrl: 'https://maps.app.goo.gl/aBXZ7ELMo5dczgRx6',
      },
    ],
  },
]

type DirectoryProps = {
  id: string
  title: string
  subtitle?: string
  destinations: CityGuide[]
}

function Directory({ id, title, subtitle, destinations }: DirectoryProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 bg-white px-4 py-16 text-slate-900 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 id={`${id}-title`} className="text-center text-3xl font-bold tracking-tight text-orange-800 md:text-4xl">
          {title}
        </h2>
        {subtitle && <p className="mt-2 text-center text-lg">{subtitle}</p>}
        <div className="mt-9 grid gap-5 lg:grid-cols-4">
          {destinations.map(({ city, places }) => (
            <article key={city} className="rounded-2xl border border-stone-200 bg-stone-50/50 p-3 shadow-sm sm:p-5 lg:col-span-2 lg:only:col-start-2">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold uppercase text-orange-800 sm:text-xl">
                <MapPin aria-hidden="true" className="size-6 shrink-0 text-orange-600" />
                {city}
              </h3>
              <ul className="space-y-3">
                {places.map((place) => {
                  const { name, rating, reviews } = place
                  const query = new URLSearchParams({ api: '1', query: `${place.mapName ?? name} ${city} PR` })
                  if (place.placeId) query.set('query_place_id', place.placeId)
                  const url = place.airbnb ?? place.mapUrl ?? `https://www.google.com/maps/search/?${query}`
                  const mapAction = place.mapUrl ? 'Ver no Google Maps' : 'Pesquisar no Google Maps'
                  const action = place.airbnb ? 'Ver no Airbnb' : mapAction
                  const label = `${action} — ${name}, ${city}`

                  return (
                    <li key={name} className="flex items-center gap-3 rounded-xl border border-stone-200 bg-white p-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                          <h4 className="text-base font-bold leading-6">{name}</h4>
                          {rating && reviews !== undefined && (
                            <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm">
                              <Star aria-hidden="true" className="size-4 fill-orange-500 text-orange-500" />
                              <strong className="text-orange-700">{rating}/5</strong>
                              <span className="text-xs text-slate-600">({reviews.toLocaleString('pt-BR')} avaliações)</span>
                            </span>
                          )}
                        </div>
                        {(place.address || !place.mapUrl) && (
                          <p className="mt-1 text-sm leading-5 text-slate-600">
                            {place.source ? (
                              <a href={place.source} target="_blank" rel="noopener noreferrer" className="hover:underline" title="Consultar fonte do endereço">
                                {place.address}
                              </a>
                            ) : place.address ?? (
                              <span className="font-medium text-amber-800">Localização não confirmada neste município.</span>
                            )}
                          </p>
                        )}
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
      <Directory
        id="onde-dormir"
        title="Onde dormir?"
        subtitle="Hospedagens para sua visita ao território"
        destinations={lodging}
      />
      <Directory
        id="onde-comer"
        title="Onde comer?"
        subtitle="Sabores para descobrir pelo território"
        destinations={dining}
      />
      <Directory id="lojas" title="Lojas" destinations={shops} />
    </>
  )
}
