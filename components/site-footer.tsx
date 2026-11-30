import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Instagram, Facebook } from "lucide-react"
import { SITE, telHref } from "@/lib/site"

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-md">
                <Image src="/images/logo.jpg" alt="Logo Lubrishop" fill sizes="48px" className="object-cover" />
              </div>
              <div>
                <p className="font-display text-xl font-bold uppercase tracking-wide">
                  Lubr<span className="text-primary">i</span>shop
                </p>
                <p className="text-xs text-secondary-foreground/70">Lubricentro</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-secondary-foreground/70">
              Más de 25 años atendiendo San Justo con rapidez, calidad y trato humano.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-primary">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="text-secondary-foreground/80">
                  {SITE.address}
                  <br />
                  {SITE.city}
                </span>
              </li>
              <li>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2.5 font-semibold text-secondary-foreground hover:text-primary"
                >
                  <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                  {SITE.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-primary">
              Seguinos
            </h3>
            <ul className="mt-4 flex gap-3">
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-secondary-foreground/20 text-secondary-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-secondary-foreground/20 text-secondary-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            </ul>
            <nav className="mt-6" aria-label="Enlaces de pie">
              <ul className="grid grid-cols-2 gap-2 text-sm">
                <li>
                  <Link href="#servicios" className="text-secondary-foreground/70 hover:text-primary">
                    Servicios
                  </Link>
                </li>
                <li>
                  <Link href="#nosotros" className="text-secondary-foreground/70 hover:text-primary">
                    Nosotros
                  </Link>
                </li>
                <li>
                  <Link href="#opiniones" className="text-secondary-foreground/70 hover:text-primary">
                    Opiniones
                  </Link>
                </li>
                <li>
                  <Link href="#ubicacion" className="text-secondary-foreground/70 hover:text-primary">
                    Ubicación
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-10 border-t border-secondary-foreground/10 pt-6 text-center text-xs text-secondary-foreground/60">
          © {year} {SITE.fullName}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
