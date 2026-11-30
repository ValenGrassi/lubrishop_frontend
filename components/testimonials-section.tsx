import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Te dan café de cortesía y mientras cambian el aceite te lavan el motor. Recomendable.",
    author: "Cliente verificado",
  },
  {
    quote: "Excelente atención y calidad. Muy recomendable.",
    author: "Cliente verificado",
  },
  {
    quote: "Cambio de aceite rápido, en 15 o 20 minutos. Hace años que vengo.",
    author: "Cliente fiel",
  },
  {
    quote: "Excelente servicio y atención humana. Trabajan muy buena mercadería.",
    author: "Cliente verificado",
  },
  {
    quote: "Muy buenos precios y lugar confortable. Encima hay café mientras esperás.",
    author: "Cliente verificado",
  },
  {
    quote: "Cordialidad, asesoramiento y variedad de productos. Hace 20 años que voy.",
    author: "Cliente histórico",
  },
]

export function TestimonialsSection() {
  return (
    <section id="opiniones" className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center gap-1" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-primary text-primary" />
            ))}
          </div>
          <span className="mt-3 inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            Opiniones reales
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
            Opiniones de clientes
          </h2>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <li
              key={i}
              className="relative flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <Quote
                className="absolute right-4 top-4 h-8 w-8 text-primary/15"
                aria-hidden="true"
              />
              <div className="flex gap-1" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground text-pretty">
                {`"${t.quote}"`}
              </blockquote>
              <footer className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
                  {t.author.charAt(0)}
                </span>
                <span className="text-sm font-semibold text-foreground">{t.author}</span>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
