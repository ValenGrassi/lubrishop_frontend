import Image from "next/image"
import Link from "next/link"
import { Phone } from "lucide-react"
import { SITE, telHref } from "@/lib/site"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="#top" className="flex items-center gap-3" aria-label="Lubrishop inicio">
          <div className="relative h-10 w-10 overflow-hidden rounded-md bg-secondary">
            <Image
              src="/images/logo.jpg"
              alt="Logo Lubrishop"
              fill
              sizes="40px"
              className="object-cover"
              priority
            />
          </div>
          <span className="font-display text-xl font-bold tracking-wide text-secondary-foreground">
            LUBR<span className="text-primary">I</span>SHOP
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegación principal">
          <Link href="#servicios" className="text-sm font-medium hover:text-primary transition-colors">
            Servicios
          </Link>
          <Link href="#nosotros" className="text-sm font-medium hover:text-primary transition-colors">
            Nosotros
          </Link>
          <Link href="#opiniones" className="text-sm font-medium hover:text-primary transition-colors">
            Opiniones
          </Link>
          <Link href="#ubicacion" className="text-sm font-medium hover:text-primary transition-colors">
            Ubicación
          </Link>
        </nav>

        <a
          href={telHref}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          aria-label={`Llamar al ${SITE.phoneDisplay}`}
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">{SITE.phoneDisplay}</span>
          <span className="sm:hidden">Llamar</span>
        </a>
      </div>
      {/* Racing stripe */}
      <div className="racing-stripe h-1.5 w-full" aria-hidden="true" />
    </header>
  )
}
