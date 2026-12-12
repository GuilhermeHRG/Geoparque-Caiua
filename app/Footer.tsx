import { Facebook, Instagram, Twitter } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

function Footer() {
  return (
    <footer className="w-full border-t bg-white py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6 flex flex-col gap-12">
        {/* Topo: Logo + descrição + menus */}
        <div className="flex flex-col items-center gap-8 text-center">

          {/* Branding */}
          <div className="w-full max-w-sm space-y-4">
            <div className="flex flex-col items-center gap-2">
              <img
                src="/images/logo.jpg"
                alt="Logotipo Geoparque Caiuá"
                className="h-auto max-h-32 w-auto max-w-full object-contain"
              />
              <span className="text-2xl font-bold text-emerald-800">
                Geoparque Caiuá
              </span>
            </div>
            <p className="text-gray-600">
              Território reunindo 4 municípios do Paraná, dedicado à conservação
              de afloramentos mesozóicos, fósseis e trilhas educativas.
            </p>
          </div>

          {/* Navegação */}
          <div className="grid w-full max-w-md grid-cols-3 gap-3 sm:gap-8">
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">
                Explorar
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li>
                  <Link
                    href="#sobre"
                    className="hover:text-emerald-600 transition-colors"
                  >
                    Sobre
                  </Link>
                </li>
                <li>
                  <Link
                    href="#atracoes"
                    className="hover:text-emerald-600 transition-colors"
                  >
                    Atrações
                  </Link>
                </li>
                <li>
                  <Link
                    href="#atividades"
                    className="hover:text-emerald-600 transition-colors"
                  >
                    Atividades
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">
                Visitação
              </h4>
              <ul className="space-y-2 text-gray-600">
               
                <li>
                  <Link
                    href="#como-chegar"
                    className="hover:text-emerald-600 transition-colors"
                  >
                    Como Chegar
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">
                Recursos
              </h4>
              <ul className="space-y-2 text-gray-600">
                
                <li>
                  <Link
                    href="#galeria"
                    className="hover:text-emerald-600 transition-colors"
                  >
                    Galeria
                  </Link>
                </li>
                
              </ul>
            </div>
            
          </div>
        </div>

        {/* Rodapé: direitos + redes sociais */}
        <div className="flex flex-col items-center gap-4 border-t pt-6 sm:grid sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <p className="text-center text-xs text-gray-500 sm:text-left">
            &copy; {new Date().getFullYear()} Geoparque Caiuá. Todos os direitos
            reservados.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="https://www.facebook.com/profile.php?id=61551064623617"
              className="text-gray-600 hover:text-emerald-600 transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </Link>
            <Link
              href="https://instagram.com/geoparquecaiua"
              className="text-gray-600 hover:text-emerald-600 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </Link>
           
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
