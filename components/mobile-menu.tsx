"use client"

import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"

export function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Abrir menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex flex-col overflow-y-auto">
        <nav aria-label="Menu principal" className="mt-8 flex flex-col gap-5">
          <SheetClose asChild>
            <a href="#sobre" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Sobre</a>
          </SheetClose>
          <SheetClose asChild>
            <a href="#atracoes" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Atrativos</a>
          </SheetClose>
          <SheetClose asChild>
            <a href="#conservacao" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Pesquisas</a>
          </SheetClose>
          <SheetClose asChild>
            <a href="#onde-dormir" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Onde dormir?</a>
          </SheetClose>
          <SheetClose asChild>
            <a href="#onde-comer" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Onde comer?</a>
          </SheetClose>
          <SheetClose asChild>
            <a href="#atividades" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">O que fazer?</a>
          </SheetClose>
          <SheetClose asChild>
            <a href="#lojas" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Lojas</a>
          </SheetClose>
          <SheetClose asChild>
            <a href="#galeria" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">Galeria</a>
          </SheetClose>
        </nav>
        
      </SheetContent>
    </Sheet>
  )
}
