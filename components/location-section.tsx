import { MapPin, Clock, Phone } from "lucide-react"
import { SITE, telHref } from "@/lib/site"

const hours = [
  { day: "Lunes a Viernes", time: "8:00–13:00 y 14:00–18:30" },
  { day: "Sábados", time: "8:00–13:00" },
  { day: "Domingos", time: "Cerrado", closed: true },
]

export function LocationSection() {
  const query = encodeURIComponent(`${SITE.address}, ${SITE.city}`)
  const mapSrc = `https://www.google.com/maps?q=${query}&output=embed`

  return (
    <section id="ubicacion" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            Visitanos
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
            Dónde estamos
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Info */}
          <div className="flex flex-col gap-6">
            <div className="flex gap-4 rounded-xl border border-border bg-card p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold uppercase tracking-wide text-foreground">
                  Dirección
                </h3>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                  {SITE.address}
                  <br />
                  {SITE.city}
                </p>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  Cómo llegar →
                </a>
              </div>
            </div>

            <div className="flex gap-4 rounded-xl border border-border bg-card p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold uppercase tracking-wide text-foreground">
                  Horarios
                </h3>
                <dl className="mt-3 space-y-2">
                  {hours.map((h) => (
                    <div
                      key={h.day}
                      className="flex items-baseline justify-between gap-3 border-b border-dashed border-border pb-2 last:border-0 last:pb-0"
                    >
                      <dt className="text-sm font-semibold text-foreground">{h.day}</dt>
                      <dd
                        className={`text-sm ${
                          h.closed ? "font-semibold text-primary" : "text-muted-foreground"
                        }`}
                      >
                        {h.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <a
              href={telHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-secondary px-6 py-4 text-base font-semibold text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
          </div>

          {/* Map */}
          <div className="relative min-h-[360px] overflow-hidden rounded-xl border-4 border-secondary shadow-lg">
            <iframe
              src={mapSrc}
              title="Ubicación de Lubrishop en el mapa"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}
