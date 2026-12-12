import { Mountain } from 'lucide-react'
import React from 'react'
import { MobileMenu } from '../mobile-menu'

function Header() {
    return (
        <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md">
            <div className="container flex h-16 items-center justify-between gap-4 px-4">
                <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
                    <img
                        src="/images/logo.png"
                        alt="Logotipo Geoparque Caiuá"
                        className=" w-32 xl:ml-2 rounded"
                    />
                    <span className="text-xl font-bold text-orange-800">Geoparque Caiuá</span>
                </div>
                <nav aria-label="Menu principal" className="hidden items-center gap-x-5 whitespace-nowrap lg:flex xl:gap-x-8 2xl:gap-x-10">
                    <a href="#sobre" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Sobre</a>
                    <a href="#atracoes" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Atrativos</a>
                    <a href="#conservacao" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Pesquisas</a>
                    <a href="#onde-dormir" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Onde dormir?</a>
                    <a href="#onde-comer" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Onde comer?</a>
                    <a href="#atividades" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">O que fazer?</a>
                    <a href="#lojas" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Lojas</a>
                    <a href="#galeria" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Galeria</a>
                </nav>
                <MobileMenu />
            </div>
        </header>
    )
}

export default Header
