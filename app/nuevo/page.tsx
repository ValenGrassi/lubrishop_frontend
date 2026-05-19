import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function NuevoServicePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-balance text-primary md:text-4xl">
            Registrar nuevo service
          </h1>
          <p className="mt-2 text-muted-foreground">
            Completá los datos del vehículo y del service realizado
          </p>
        </div>

        <Card className="border-border shadow-md">
          <CardHeader className="border-b border-border bg-secondary/50">
            <CardTitle className="text-xl text-primary">Datos del service</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-6 md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Patente" htmlFor="patente">
                <Input id="patente" placeholder="AB123CD" className="h-12 uppercase" />
              </Field>
              <Field label="Nombre del cliente" htmlFor="cliente">
                <Input id="cliente" placeholder="Juan Pérez" className="h-12" />
              </Field>
              <Field label="Teléfono" htmlFor="telefono">
                <Input id="telefono" placeholder="11 5555-5555" className="h-12" />
              </Field>
              <Field label="Fecha" htmlFor="fecha">
                <Input id="fecha" type="date" className="h-12" />
              </Field>
              <Field label="Kilometraje" htmlFor="km">
                <Input id="km" type="number" placeholder="85400" className="h-12" />
              </Field>
              <Field label="Tipo de aceite" htmlFor="aceite">
                <Select>
                  <SelectTrigger id="aceite" className="h-12 w-full">
                    <SelectValue placeholder="Seleccionar..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10W40">10W40</SelectItem>
                    <SelectItem value="5W40">5W40</SelectItem>
                    <SelectItem value="5W30">5W30</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="space-y-3 rounded-lg border border-border bg-secondary/30 p-5">
              <Label className="text-sm font-semibold text-primary">Filtros cambiados</Label>
              <div className="grid gap-3 sm:grid-cols-3">
                <CheckRow id="f-aceite" label="Filtro de aceite" />
                <CheckRow id="f-aire" label="Filtro de aire" />
                <CheckRow id="f-combustible" label="Filtro de combustible" />
              </div>
            </div>

            <Field label="Notas" htmlFor="notas">
              <Textarea
                id="notas"
                placeholder="Observaciones adicionales sobre el service..."
                className="min-h-32"
              />
            </Field>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <Button asChild variant="outline" size="lg" className="h-12 border-border sm:w-40">
                <Link href="/buscar">Cancelar</Link>
              </Button>
              <Button size="lg" className="h-12 font-semibold sm:w-48">
                Guardar service
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </Label>
      {children}
    </div>
  )
}

function CheckRow({ id, label }: { id: string; label: string }) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-3 rounded-md border border-border bg-background p-3 transition-colors hover:border-primary"
    >
      <Checkbox id={id} />
      <span className="text-sm font-medium">{label}</span>
    </label>
  )
}
