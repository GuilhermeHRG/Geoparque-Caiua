import { translator, type LocalizedProps } from '@/lib/site-language'
import React from 'react'

function Footer({ locale }: LocalizedProps) {
  const t = translator(locale)
  return (
    <footer className="w-full border-t bg-white py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6 flex flex-col gap-12">
        <img
          src="/images/logo.jpg"
          alt={t("Logotipo Geoparque Caiuá")}
          className="mx-auto h-auto max-h-32 w-auto max-w-full object-contain"
        />
        <div className="border-t pt-6">
          <p className="text-center text-xs text-gray-500 sm:text-left">
            &copy; {new Date().getFullYear()} Geoparque Caiuá. {t("Todos os direitos reservados.")}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
