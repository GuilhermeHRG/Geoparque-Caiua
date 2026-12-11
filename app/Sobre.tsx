// app/Sobre.tsx
import { ArrowRight, Leaf, MapPin, Mountain, Users } from 'lucide-react'
import React from 'react'

function Sobre() {
  return (
    <section
      id="sobre"
      className="py-16 md:py-24 bg-stone-50 w-full flex flex-col items-center"
    >
      <div className="container px-4 md:px-6 flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-emerald-900 mb-4">
          Sobre o Geoparque Caiuá
        </h2>
        <p className="max-w-2xl text-gray-700 mb-12">
          O território do Geoparque Caiuá reúne cachoeiras, fósseis e paisagens marcantes do noroeste do Paraná. Seu objetivo é conservar esse patrimônio e incentivar a educação e o turismo na região.
        </p>
        <div className="w-full max-w-2xl aspect-video mb-4">
          <iframe
            className="w-full h-full rounded-lg"
            src="https://www.youtube.com/embed/51wK_LU4hac?autoplay=1&mute=1"
            title="Apresentação - História do Geoparque Caiuá"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>

        <div className="mb-12 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span className="font-bold tracking-tight text-emerald-800">Conheça mais sobre nós</span>
          <div className="flex items-center">
            <a
              href="https://www.youtube.com/channel/UCxsspV2kPQ2UfOrWT0nfi-A"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Geoparque Caiuá no YouTube"
              className="grid size-10 place-items-center rounded-lg transition-colors hover:bg-red-50 focus-visible:outline-emerald-700"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
                <path fill="#ff0000" d="M23.5 6.4a3 3 0 0 0-2.1-2.1C19.5 3.8 12 3.8 12 3.8s-7.5 0-9.4.5A3 3 0 0 0 .5 6.4C0 8.2 0 12 0 12s0 3.8.5 5.6a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.8 24 12 24 12s0-3.8-.5-5.6Z" />
                <path fill="white" d="M9.6 8.4v7.2L16 12Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/geoparquecaiua/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Geoparque Caiuá no Instagram"
              className="grid size-10 place-items-center rounded-lg transition-colors hover:bg-pink-50 focus-visible:outline-emerald-700"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
                <defs>
                  <radialGradient id="sobre-instagram" cx="25%" cy="100%" r="110%">
                    <stop stopColor="#ffdf69" />
                    <stop offset=".35" stopColor="#ff743b" />
                    <stop offset=".65" stopColor="#e42483" />
                    <stop offset="1" stopColor="#6439d6" />
                  </radialGradient>
                </defs>
                <g fill="none" stroke="url(#sobre-instagram)" strokeWidth="2.2">
                  <rect x="2" y="2" width="20" height="20" rx="5.5" />
                  <circle cx="12" cy="12" r="4.7" />
                </g>
                <circle cx="17.8" cy="6.3" r="1.35" fill="#b12cb5" />
              </svg>
            </a>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-4 max-sm:w-full">
          {[
            {
              icon: <MapPin className="h-8 w-8 text-emerald-600" />,
              title: 'Municípios',
              value: '4',
            },
            {
              icon: <Mountain className="h-8 w-8 text-emerald-600" />,
              title: 'Geossítios',
              value: '4',
            },
            {
              icon: <Leaf className="h-8 w-8  text-emerald-600" />,
              title: 'Sítios de Geodiversidade',
              value: '8',
            },
            {
              icon: <Users className="h-8 w-8 text-emerald-600" />,
              title: 'Visitas Anuais',
              value: '20K+',
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm"
            >
              {stat.icon}
              <h3 className="mt-4 text-3xl font-bold text-emerald-800">
                {stat.value}
              </h3>
              <p className="text-gray-600">{stat.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Sobre
