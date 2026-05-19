import Link from "next/link"
import { Plus, Search, Phone, User, Calendar, Gauge, Droplet } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export default function BuscarPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-balance text-primary md:text-4xl">
            Buscar último service
          </h1>
          <p className="mt-2 text-muted-foreground">
            Ingresá la patente del vehículo para ver el historial de servicios
          </p>
        </div>

        <Card className="mb-10 border-border shadow-md">
          <CardContent className="p-6 md:p-8">
            <form className="flex flex-col gap-4 md:flex-row md:items-end">
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium text-foreground">Patente</label>
                <Input
                  placeholder="Ej: AB123CD o AAA123"
                  className="h-16 text-center text-2xl font-bold uppercase tracking-widest md:text-3xl"
                />
              </div>
              <Button size="lg" className="h-16 px-8 text-base font-semibold md:w-auto">
                <Search className="mr-2 size-5" />
                Buscar
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-border shadow-md">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border bg-secondary/50">
            <CardTitle className="text-xl text-primary">Resultado</CardTitle>
            <Badge className="bg-primary text-primary-foreground">Encontrado</Badge>
          </CardHeader>
          <CardContent className="space-y-6 p-6 md:p-8">
            <div className="grid gap-4 sm:grid-cols-3">
              <InfoItem icon={<Search className="size-4" />} label="Patente" value="AB123CD" mono />
              <InfoItem icon={<User className="size-4" />} label="Cliente" value="Juan Pérez" />
              <InfoItem icon={<Phone className="size-4" />} label="Teléfono" value="11 5555-5555" />
            </div>

            <Separator />

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Último service
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <InfoItem icon={<Calendar className="size-4" />} label="Fecha" value="10/05/2026" />
                <InfoItem icon={<Gauge className="size-4" />} label="Kilometraje" value="85.400 km" />
                <InfoItem icon={<Droplet className="size-4" />} label="Aceite" value="5W40" />
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <FilterBadge label="Filtro de aceite" active />
                <FilterBadge label="Filtro de aire" active />
                <FilterBadge label="Filtro de combustible" active={false} />
              </div>
            </div>

            <Separator />

            <Button variant="outline" className="w-full border-primary text-primary hover:bg-secondary">
              Ver historial
            </Button>
          </CardContent>
        </Card>
      </main>

      <Button
        asChild
        size="lg"
        className="fixed bottom-6 right-6 h-14 gap-2 rounded-full px-6 text-base font-semibold shadow-xl md:bottom-8 md:right-8"
      >
        <Link href="/nuevo">
          <Plus className="size-5" />
          Nuevo service
        </Link>
      </Button>
    </div>
  )
}

function InfoItem({
  icon,
  label,
  value,
  mono,
}: {
  icon: React.ReactNode
  label: string
  value: string
  mono?: boolean
}) {
  return (
    <div className="rounded-lg border border-border bg-secondary/30 p-4">
      <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className={`text-lg font-semibold text-foreground ${mono ? "font-mono tracking-wider" : ""}`}>
        {value}
      </div>
    </div>
  )
}

function FilterBadge({ label, active }: { label: string; active: boolean }) {
  return (
    <div
      className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background text-muted-foreground"
      }`}
    >
      <span
        className={`flex size-4 items-center justify-center rounded-full text-xs ${
          active ? "bg-primary-foreground text-primary" : "bg-muted text-muted-foreground"
        }`}
      >
        {active ? "✓" : "—"}
      </span>
      {label}
    </div>
  )
}
