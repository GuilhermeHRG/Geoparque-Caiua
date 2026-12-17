'use client'

import { translator, type LocalizedProps } from '@/lib/site-language'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

function Gallery({ locale }: LocalizedProps) {
  const t = translator(locale)
  const fotos = [
    '/images/colonia72.jpg',
    '/images/bannerHome.jpg',
    '/images/dinossauro.jpg',
    '/images/cachoeira.jpg',
  ]

  const imageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  }

  return (
    <section
      id="galeria"
      className="py-16 md:py-24 flex flex-col items-center justify-center"
    >
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-blue-900 mb-8">
          {t("Belezas do Geoparque")}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {fotos.map((src, i) => (
            <motion.div
              key={i}
              className="relative h-48 w-full overflow-hidden rounded-lg will-change-transform"
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={src}
                alt={t("Foto {number} do Geoparque Caiuá", { number: i + 1 })}
                fill
                className="object-cover transition-transform duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
