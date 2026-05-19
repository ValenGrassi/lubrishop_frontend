"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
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
import { CheckCircle2 } from "lucide-react"

const FILTROS = [
  { id: "f-aceite", label: "Filtro de aceite" },
  { id: "f-aire", label: "Filtro de aire" },
  { id: "f-combustible", label: "Filtro de combustible" },
]

export default function NuevoServicePage() {
  const router = useRouter()

  const [form, setForm] = useState({
    patente: "",
    cliente: "",
    telefono: "",
    fecha: "",
    km: "",
    aceite: "",
    notas: "",
  })
  const [filtros, setFiltros] = useState<Record<string, boolean>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)

  function handleChange(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }))
  }

  function toggleFiltro(id: string, checked: boolean) {
    setFiltros((prev) => ({ ...prev, [id]: checked }))
  }

  function validate() {
    const next: Record<string, string> = {}
    if (!form.patente.trim()) next.patente = "La patente es requerida"
    if (!form.cliente.trim()) next.cliente = "El nombre del cliente es requerido"
    if (!form.fecha) next.fecha = "La fecha es requerida"
    if (!form.km.trim()) next.km = "El kilometraje es requerido"
    if (!form.aceite) next.aceite = "El tipo de aceite es requerido"
    return next
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setSaving(true)
    // Simulate save
    setTimeout(() => {
      setSaving(false)
      setSaved(true)
    }, 900)
  }

  if (saved) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center md:py-32">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle2 className="size-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Service registrado</h2>
          <p className="mt-2 text-muted-foreground">
            El service para la patente{" "}
            <span className="font-semibold text-foreground">{form.patente.toUpperCase()}</span>{" "}
            fue guardado correctamente.
          </p>
          <div className="mt-8 flex gap-3">
            <Button
              variant="outline"
              className="cursor-pointer"
              onClick={() => {
                setSaved(false)
                setForm({ patente: "", cliente: "", telefono: "", fecha: "", km: "", aceite: "", notas: "" })
                setFiltros({})
                setErrors({})
              }}
            >
              Nuevo registro
            </Button>
            <Button className="cursor-pointer" onClick={() => router.push("/buscar")}>
              Volver a buscar
            </Button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
        <div className="mb-8">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-primary md:text-4xl">
            Registrar nuevo service
          </h1>
          <p className="mt-2 text-muted-foreground">
            Completá los datos del vehículo y del service realizado
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <Card className="border-border shadow-md">
            <CardHeader className="border-b border-border bg-secondary/50">
              <CardTitle className="text-xl text-primary">Datos del service</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 p-6 md:p-8">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Patente *" htmlFor="patente" error={errors.patente}>
                  <Input
                    id="patente"
                    value={form.patente}
                    onChange={(e) => handleChange("patente", e.target.value.toUpperCase())}
                    placeholder="AB123CD"
                    maxLength={8}
                    className={`h-12 uppercase ${errors.patente ? "border-destructive" : ""}`}
                  />
                </Field>
                <Field label="Nombre del cliente *" htmlFor="cliente" error={errors.cliente}>
                  <Input
                    id="cliente"
                    value={form.cliente}
                    onChange={(e) => handleChange("cliente", e.target.value)}
                    placeholder="Juan Pérez"
                    className={`h-12 ${errors.cliente ? "border-destructive" : ""}`}
                  />
                </Field>
                <Field label="Teléfono" htmlFor="telefono">
                  <Input
                    id="telefono"
                    value={form.telefono}
                    onChange={(e) => handleChange("telefono", e.target.value)}
                    placeholder="11 5555-5555"
                    className="h-12"
                  />
                </Field>
                <Field label="Fecha *" htmlFor="fecha" error={errors.fecha}>
                  <Input
                    id="fecha"
                    type="date"
                    value={form.fecha}
                    onChange={(e) => handleChange("fecha", e.target.value)}
                    className={`h-12 ${errors.fecha ? "border-destructive" : ""}`}
                  />
                </Field>
                <Field label="Kilometraje *" htmlFor="km" error={errors.km}>
                  <Input
                    id="km"
                    type="number"
                    value={form.km}
                    onChange={(e) => handleChange("km", e.target.value)}
                    placeholder="85400"
                    className={`h-12 ${errors.km ? "border-destructive" : ""}`}
                  />
                </Field>
                <Field label="Tipo de aceite *" htmlFor="aceite" error={errors.aceite}>
                  <Select
                    value={form.aceite}
                    onValueChange={(v) => handleChange("aceite", v)}
                  >
                    <SelectTrigger
                      id="aceite"
                      className={`h-12 w-full cursor-pointer ${errors.aceite ? "border-destructive" : ""}`}
                    >
                      <SelectValue placeholder="Seleccionar..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem className="cursor-pointer" value="10W40">10W40</SelectItem>
                      <SelectItem className="cursor-pointer" value="5W40">5W40</SelectItem>
                      <SelectItem className="cursor-pointer" value="5W30">5W30</SelectItem>
                      <SelectItem className="cursor-pointer" value="0W20">0W20</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <div className="space-y-3 rounded-lg border border-border bg-secondary/30 p-5">
                <Label className="text-sm font-semibold text-primary">Filtros cambiados</Label>
                <div className="grid gap-3 sm:grid-cols-3">
                  {FILTROS.map((f) => (
                    <label
                      key={f.id}
                      htmlFor={f.id}
                      className="flex cursor-pointer items-center gap-3 rounded-md border border-border bg-background p-3 transition-colors hover:border-primary"
                    >
                      <Checkbox
                        id={f.id}
                        checked={!!filtros[f.id]}
                        onCheckedChange={(checked) => toggleFiltro(f.id, !!checked)}
                      />
                      <span className="text-sm font-medium">{f.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Field label="Notas" htmlFor="notas">
                <Textarea
                  id="notas"
                  value={form.notas}
                  onChange={(e) => handleChange("notas", e.target.value)}
                  placeholder="Observaciones adicionales sobre el service..."
                  className="min-h-32"
                />
              </Field>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="h-12 cursor-pointer border-border sm:w-40"
                  onClick={() => router.push("/buscar")}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  size="lg"
                  disabled={saving}
                  className="h-12 cursor-pointer font-semibold sm:w-48"
                >
                  {saving ? "Guardando..." : "Guardar service"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </main>
    </div>
  )
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
