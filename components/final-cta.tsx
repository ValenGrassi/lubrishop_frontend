import Image from "next/image"
import { Phone, MessageCircle } from "lucide-react"
import { SITE, telHref, waHref } from "@/lib/site"

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 opacity-20" aria-hidden="true">
        <Image
          src="/images/motor-rojo.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      {/* Top stripe */}
      <div className="racing-stripe h-2 w-full" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-4 py-16 text-center md:py-24">
        <h2 className="font-display text-3xl font-bold uppercase leading-tight tracking-tight text-balance sm:text-4xl md:text-5xl lg:text-6xl">
          Vení hoy y salí con el <span className="underline decoration-primary-foreground/40 decoration-4 underline-offset-4">service hecho</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/90 md:text-lg text-pretty">
          Sin turno previo. En 15–20 minutos, con café de cortesía y lavado de motor incluido.
        </p>

        <a
          href={telHref}
          className="mt-8 inline-block font-display text-4xl font-bold tracking-wide text-primary-foreground hover:opacity-90 sm:text-5xl md:text-6xl"
          aria-label={`Llamar al ${SITE.phoneDisplay}`}
        >
          {SITE.phoneDisplay}
        </a>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={telHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-secondary px-6 py-4 text-base font-semibold text-secondary-foreground shadow-lg transition-transform hover:scale-[1.02] hover:bg-secondary/90 sm:w-auto"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Llamar ahora
          </a>
          <a
            href={waHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md border-2 border-primary-foreground bg-transparent px-6 py-4 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>

      <div className="racing-stripe h-2 w-full" aria-hidden="true" />
    </section>
  )
}
