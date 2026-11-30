import { Check } from "lucide-react"

const badges = [
  "Atendido por sus dueños",
  "Service rápido",
  "Mejores precios de la zona",
  "Clientes hace más de 20 años",
]

export function TrustBar() {
  return (
    <section aria-label="Nuestras garantías" className="border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-5">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-center">
          {badges.map((b) => (
            <li
              key={b}
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-3 w-3" aria-hidden="true" strokeWidth={3} />
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
