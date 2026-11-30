import Image from "next/image"
import { Phone, MessageCircle, Clock, Coffee, Droplets, CreditCard, Wallet, Award } from "lucide-react"
import { SITE, telHref, waHref } from "@/lib/site"

const trustBullets = [
  { icon: Award, label: "Más de 25 años de experiencia" },
  { icon: Clock, label: "Service en 15–20 minutos" },
  { icon: Coffee, label: "Café de cortesía" },
  { icon: Droplets, label: "Lavado de motor incluido" },
  { icon: CreditCard, label: "3 cuotas sin interés" },
  { icon: Wallet, label: "Descuentos en efectivo" },
]

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-secondary text-secondary-foreground">
      {/* Background image with dark overlay */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/nueva5.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/90 via-secondary/80 to-secondary" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-12 md:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left: text */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
              Abierto hoy · San Justo
            </span>

            <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Cambio de aceite{" "}
              <span className="text-primary">rápido</span>
              <br />
              en San Justo
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary-foreground/80 md:text-lg text-pretty">
              Más de 25 años de experiencia. Atención por sus dueños, café mientras esperás y lavado de motor incluido.
            </p>

            {/* Phone big */}
            <a
              href={telHref}
              className="mt-6 inline-flex items-center gap-3 font-display text-3xl font-bold tracking-wide text-primary hover:text-primary/90 sm:text-4xl"
              aria-label={`Llamar al ${SITE.phoneDisplay}`}
            >
              <Phone className="h-7 w-7" aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>

            {/* CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={telHref}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02] hover:bg-primary/90"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Llamar ahora
              </a>
              <a
                href={waHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-secondary-foreground/20 bg-background/10 px-6 py-4 text-base font-semibold text-secondary-foreground backdrop-blur transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Consultar por WhatsApp
              </a>
            </div>

            {/* Trust bullets */}
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {trustBullets.map((b) => {
                const Icon = b.icon
                return (
                  <li key={b.label} className="flex items-center gap-2.5 text-sm leading-relaxed">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-secondary-foreground/90">{b.label}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Right: image card */}
          <div className="relative hidden lg:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border-4 border-primary shadow-2xl">
              <Image
                src="/images/nueva1.jpeg"
                alt="Audi en el taller Lubrishop sobre rampa de trabajo"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
                priority
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-secondary/95 to-transparent p-6">
                <div className="flex items-center gap-3">
                  <div className="bg-checkered h-10 w-10 rounded" aria-hidden="true" />
                  <div>
                    <p className="font-display text-lg font-bold uppercase text-secondary-foreground">
                      25+ años
                    </p>
                    <p className="text-xs text-secondary-foreground/70">atendiendo San Justo</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -left-4 top-8 rotate-[-6deg] rounded-md bg-primary px-4 py-2 shadow-xl">
              <p className="font-display text-lg font-bold uppercase tracking-wide text-primary-foreground">
                15-20 min
              </p>
              <p className="text-[10px] font-medium uppercase tracking-wider text-primary-foreground/90">
                Service rápido
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
