"use client"

import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from "@/components/ui/sheet"
import { siteNavigation, translator, type LocalizedProps } from "@/lib/site-language"

export function MobileMenu({ locale }: LocalizedProps) {
  const t = translator(locale)

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="xl:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">{t("Abrir menu")}</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="flex flex-col overflow-y-auto"
        closeLabel={t("Fechar menu")}
        aria-describedby={undefined}
      >
        <SheetTitle className="sr-only">{t("Menu principal")}</SheetTitle>
        <nav aria-label={t("Menu principal")} className="mt-8 flex flex-col gap-5">
          {siteNavigation.map(([href, label]) => (
            <SheetClose asChild key={href}>
              <a href={href} className="text-sm font-medium text-gray-700 transition-colors hover:text-emerald-600">
                {t(label)}
              </a>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
