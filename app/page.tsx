"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Search, Calendar, Gauge, Droplet, Phone, User, LogIn, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

// Mock data — replace with real API call
const MOCK_RESULT = {
  patente: "AB123CD",
  cliente: "Juan Pérez",
  telefono: "11 5555-5555",
  fecha: "10/05/2026",
  kilometraje: "85.400 km",
  aceite: "5W40",
  filtros: [
    { label: "Filtro de aceite", activo: true },
    { label: "Filtro de aire", activo: true },
    { label: "Filtro de combustible", activo: false },
  ],
  proximoService: "90.400 km",
}

type SearchState = "idle" | "found" | "not-found"

export default function HomePage() {
  const [query, setQuery] = useState("")
  const [searchState, setSearchState] = useState<SearchState>("idle")
  const [result, setResult] = useState<typeof MOCK_RESULT | null>(null)

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const normalized = query.trim().toUpperCase()
    if (!normalized) return

    if (normalized === MOCK_RESULT.patente) {
      setResult(MOCK_RESULT)
      setSearchState("found")
    } else {
      setResult(null)
      setSearchState("not-found")
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      {/* Top bar */}
      <header className="w-full border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-14">
              <Image
                src="/lubricar-logo.jpg"
                alt="Lubricar"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="hidden text-sm font-semibold tracking-wide text-foreground sm:block">
              Service Tracker
            </span>
          </div>

          <Button asChild variant="ghost" size="sm" className="gap-2 text-primary hover:text-primary">
            <Link href="/login">
              <LogIn className="size-4" />
              <span>Ingresar</span>
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center px-4 py-16 md:py-24">
        {/* Logo + title */}
        <div className="mb-10 flex flex-col items-center gap-4 text-center">
          <div className="relative h-28 w-48 md:h-36 md:w-60">
            <Image
              src="/lubricar-logo.jpg"
              alt="Lubricar logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
              Consultá tu último service
            </h1>
            <p className="mt-2 text-base text-muted-foreground">
              Ingresá la patente de tu vehículo para ver el historial
            </p>
          </div>
        </div>

        {/* Search form */}
        <form onSubmit={handleSearch} className="w-full">
          <div className="flex items-center overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm transition-colors focus-within:border-primary">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value.toUpperCase())}
              placeholder="AB 123 CD"
              maxLength={8}
              aria-label="Patente del vehículo"
              className="h-16 flex-1 border-0 bg-transparent text-center text-2xl font-bold uppercase tracking-[0.3em] shadow-none outline-none ring-0 placeholder:text-muted-foreground/40 focus-visible:ring-0 md:text-3xl"
            />
            <Button
              type="submit"
              size="lg"
              className="m-1.5 h-12 gap-2 rounded-lg px-6 text-sm font-semibold"
            >
              <Search className="size-4" />
              <span>Buscar</span>
            </Button>
          </div>
        </form>

        {/* Result area */}
        <div className="mt-8 w-full">
          {searchState === "not-found" && (
            <div className="flex items-center gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-5 text-sm text-destructive">
              <AlertCircle className="size-5 shrink-0" />
              <div>
                <p className="font-semibold">No encontramos resultados para esa patente.</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Verificá que sea correcta o consultá con el personal.
                </p>
              </div>
            </div>
          )}

          {searchState === "found" && result && (
            <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
              {/* Card header */}
              <div className="flex items-center justify-between border-b border-border bg-primary px-6 py-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-primary-foreground/70">
                    Patente
                  </p>
                  <p className="font-mono text-2xl font-bold tracking-widest text-primary-foreground">
                    {result.patente}
                  </p>
                </div>
                <Badge className="bg-primary-foreground text-primary font-semibold">
                  Encontrado
                </Badge>
              </div>

              <div className="p-6 space-y-6">
                {/* Client info */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <InfoItem icon={<User className="size-4" />} label="Cliente" value={result.cliente} />
                  <InfoItem icon={<Phone className="size-4" />} label="Teléfono" value={result.telefono} />
                </div>

                <Separator />

                {/* Service details */}
                <div>
                  <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Último service
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <InfoItem icon={<Calendar className="size-4" />} label="Fecha" value={result.fecha} />
                    <InfoItem icon={<Gauge className="size-4" />} label="Kilometraje" value={result.kilometraje} />
                    <InfoItem icon={<Droplet className="size-4" />} label="Aceite" value={result.aceite} />
                  </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2">
                  {result.filtros.map((f) => (
                    <span
                      key={f.label}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                        f.activo
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <span
                        className={`flex size-3.5 items-center justify-center rounded-full text-[10px] ${
                          f.activo ? "bg-primary-foreground text-primary" : "bg-muted-foreground/30 text-muted-foreground"
                        }`}
                      >
                        {f.activo ? "✓" : "—"}
                      </span>
                      {f.label}
                    </span>
                  ))}
                </div>

                <Separator />

                <div className="flex items-center justify-between rounded-lg bg-secondary/60 px-4 py-3">
                  <span className="text-sm text-muted-foreground">Próximo service estimado</span>
                  <span className="font-semibold text-foreground">{result.proximoService}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Lubricar. Todos los derechos reservados.
      </footer>
    </div>
  )
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="rounded-lg border border-border bg-secondary/30 p-4">
      <div className="mb-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className="text-base font-semibold text-foreground">{value}</div>
    </div>
  )
}
