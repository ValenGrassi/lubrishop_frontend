import Image from "next/image"

export function AboutSection() {
  return (
    <section id="nosotros" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-lg">
                <Image
                  src="/images/nueva4.jpeg"
                  alt="Frente del local Lubrishop en San Justo"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src="/images/nueva3.jpeg"
                  alt="Interior del local con productos Castrol, Total y más"
                  fill
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src="/images/sala-espera.jpg"
                  alt="Sala de espera con café de cortesía"
                  fill
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="inline-block border-l-4 border-primary pl-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Sobre nosotros
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
              Un clásico de <span className="text-primary">San Justo</span>
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              <p className="text-pretty">
                Lubrishop es un lubricentro con más de{" "}
                <strong className="text-foreground">25 años de trayectoria</strong>, atendido por
                sus dueños y reconocido por su atención humana, rapidez y excelentes precios.
              </p>
              <p className="text-pretty">
                Todos los servicios incluyen{" "}
                <strong className="text-foreground">control de fluidos</strong> y{" "}
                <strong className="text-foreground">lavado a vapor del motor</strong> sin costo
                extra.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-8">
              <div>
                <p className="font-display text-3xl font-bold text-primary md:text-4xl">25+</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Años de experiencia
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-primary md:text-4xl">15′</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Service rápido
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-primary md:text-4xl">100%</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Atención por dueños
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
