import Image from "next/image"
import { Zap, Coffee, Droplets, Users, Award, Heart } from "lucide-react"

const reasons = [
  { icon: Zap, title: "Service completo en 15–20 minutos" },
  { icon: Coffee, title: "Café de cortesía mientras esperás" },
  { icon: Droplets, title: "Lavado de motor incluido" },
  { icon: Users, title: "Atención personalizada" },
  { icon: Award, title: "Más de 25 años de experiencia" },
  { icon: Heart, title: "Clientes que vuelven hace décadas" },
]

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-secondary py-16 text-secondary-foreground md:py-24">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <Image
          src="/images/motor-amarok.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            Por qué elegirnos
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-balance sm:text-4xl lg:text-5xl">
            ¿Por qué elegir <span className="text-primary">Lubrishop?</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => {
            const Icon = r.icon
            return (
              <div
                key={r.title}
                className="flex items-start gap-4 rounded-lg border border-secondary-foreground/10 bg-secondary-foreground/[0.03] p-5 backdrop-blur transition-colors hover:border-primary/60"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="pt-1.5 text-base font-semibold leading-snug text-secondary-foreground text-pretty">
                  {r.title}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
