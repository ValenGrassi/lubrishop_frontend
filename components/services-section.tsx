import { Droplet, ClipboardCheck, SprayCan, Package, CreditCard } from "lucide-react"

const services = [
  {
    icon: Droplet,
    title: "Cambio de aceite y filtros",
    description: "Service rápido y profesional.",
  },
  {
    icon: ClipboardCheck,
    title: "Control completo de fluidos",
    description: "Revisión integral incluida.",
  },
  {
    icon: SprayCan,
    title: "Lavado de motor a vapor",
    description: "Sin costo adicional.",
  },
  {
    icon: Package,
    title: "Amplia variedad de productos",
    description: "Opciones para todos los presupuestos.",
  },
  {
    icon: CreditCard,
    title: "Todas las formas de pago",
    description: "3 cuotas sin interés y descuentos en efectivo.",
  },
]

export function ServicesSection() {
  return (
    <section id="servicios" className="relative bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            Nuestros servicios
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
            Service completo para tu auto
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
            Todo lo que tu vehículo necesita en un solo lugar, con la calidad y rapidez que nos
            caracteriza.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon
            // Make the last card span wider on larger screens for balance
            const isWide = i === services.length - 1
            return (
              <article
                key={s.title}
                className={`group relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg ${
                  isWide ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-wide text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
                <div
                  className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-300 group-hover:w-full"
                  aria-hidden="true"
                />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
