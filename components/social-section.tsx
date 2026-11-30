import { Instagram, Facebook } from "lucide-react"
import { SITE } from "@/lib/site"

export function SocialSection() {
  return (
    <section className="bg-muted py-12">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <span className="inline-block text-sm font-semibold uppercase tracking-widest text-primary">
          Redes sociales
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-foreground sm:text-4xl">
          Seguinos
        </h2>
        <p className="mt-3 text-base text-muted-foreground">
          Enterate de novedades, promociones y tips para tu auto.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            aria-label="Instagram de Lubrishop"
          >
            <Instagram className="h-5 w-5" aria-hidden="true" />
            @lubrishop_sanjusto
          </a>
          <a
            href={SITE.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            aria-label="Facebook de Lubrishop"
          >
            <Facebook className="h-5 w-5" aria-hidden="true" />
            Lubrishop
          </a>
        </div>
      </div>
    </section>
  )
}
