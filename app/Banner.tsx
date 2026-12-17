'use client'

import { translator, type LocalizedProps } from '@/lib/site-language'
import { Pause, Play } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

const bannerPhotos = [
  '/images/banner-corredeira.svg',
  '/images/banner-museu.svg',
  '/images/banner-cachoeira.svg',
  '/images/banner-colonia-72.svg',
]

const rotationInterval = 6000

function Banner({ locale }: LocalizedProps) {
  const t = translator(locale)
  const [activePhoto, setActivePhoto] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPlayback = () => setIsPlaying(!motionPreference.matches)

    syncPlayback()
    motionPreference.addEventListener('change', syncPlayback)
    return () => motionPreference.removeEventListener('change', syncPlayback)
  }, [])

  useEffect(() => {
    if (!isPlaying) return

    const interval = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % bannerPhotos.length)
    }, rotationInterval)

    return () => window.clearInterval(interval)
  }, [isPlaying])

  return (
    <section className="relative">
      <div className="relative h-[100svh] w-full">
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          {bannerPhotos.map((photo, index) => (
            <Image
              key={photo}
              src={photo}
              alt=""
              fill
              sizes="100vw"
              priority={index === 0}
              loading={index === 0 ? undefined : 'eager'}
              className={`object-cover motion-safe:transition-opacity motion-safe:duration-700 ${
                index === activePhoto ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/70 to-transparent" />
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-start px-8 md:px-16 lg:px-32">
          <div className="relative w-full max-sm:w-[45dvh] max-sm:mr-6 md:w-[60%] lg:w-[72%]">
            <Image
              src="/images/logoBanner.png"
              alt={t("Logotipo do Projeto Geoparque Caiuá")}
              priority
              width={800}
              height={200}
              className="w-full h-auto"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            {t("Bem‑vindo ao Geoparque Caiuá")}
          </h1>
        </div>
        <button
          type="button"
          aria-label={isPlaying ? t("Pausar fotos do banner") : t("Retomar fotos do banner")}
          onClick={() => setIsPlaying((playing) => !playing)}
          className="absolute bottom-5 right-5 z-30 grid size-11 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {isPlaying ? <Pause aria-hidden="true" size={18} /> : <Play aria-hidden="true" size={18} />}
        </button>
      </div>
    </section>
  )
}

export default Banner
