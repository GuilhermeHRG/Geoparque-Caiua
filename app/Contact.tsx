// app/Contact.tsx
import { translator, type LocalizedProps } from '@/lib/site-language'
import React from 'react'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Contact({ locale }: LocalizedProps) {
  const t = translator(locale)
  const contactMethods = [
    {
      icon: <Phone className="h-6 w-6 shrink-0" />,
      label: '(44) 3676-4754',
    },
    {
      icon: <Mail className="h-6 w-6 shrink-0" />,
      label: 'geoparquecaiua@gmail.com',
    },
    {
      icon: <MapPin className="h-6 w-6 shrink-0" />,
      label: 'Rod. PR‑272, Km 18, Cruzeiro do Oeste ‑ PR',
    },
  ]

  return (
    <section
      id="contato"
      className="w-full bg-emerald-900 py-16 text-white md:py-24"
    >
      <div className="container mx-auto px-4 text-center md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          {t("Entre em Contato")}
        </h2>
        <p className="mb-8">
          {t("Tem dúvidas, sugestões ou comentários? Fale conosco pelos canais abaixo.")}
        </p>

        <div className="mx-auto w-fit space-y-6 text-left">
          {contactMethods.map((m, i) => (
            <div key={i} className="flex items-center gap-4">
              {m.icon}
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
