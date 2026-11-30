import Image from "next/image"

const photos = [
  { src: "/images/taller-bmw.jpg", alt: "BMW Serie 1 en el taller Lubrishop", span: "row-span-2" },
  { src: "/images/motor-chevrolet.webp", alt: "Motor Chevrolet durante service" },
  { src: "/images/taller-ram.jpg", alt: "Dodge RAM en el taller" },
  { src: "/images/nueva6.jpeg", alt: "Motor Toyota durante cambio de aceite" },
  { src: "/images/nueva8.jpeg", alt: "Motor de auto rojo durante service", span: "row-span-2" },
  { src: "/images/taller-audi.jpg", alt: "Audi A4 negro en el taller" },
  { src: "/images/taller-audi2.jpg", alt: "Frente del local con camionetas" },
  { src: "/images/motor-amarok.webp", alt: "Motor VW Amarok durante service" },
]

export function GallerySection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-sm font-semibold uppercase tracking-widest text-primary">
            Nuestro taller
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
            Trabajos del día a día
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
            Autos, camionetas y vehículos premium confían en nosotros todos los días.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[140px] grid-cols-2 gap-3 md:auto-rows-[180px] md:grid-cols-4">
          {photos.map((p) => (
            <figure
              key={p.src}
              className={`group relative overflow-hidden rounded-lg bg-muted ${p.span ?? ""}`}
            >
              <Image
                src={p.src || "/placeholder.svg"}
                alt={p.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
