"use client"

import { useState } from "react"
import Link from "next/link"

import {
  Plus,
  Search,
  Phone,
  User,
  Calendar,
  Gauge,
  Droplet,
  AlertCircle,
} from "lucide-react"

import { Navbar } from "@/components/navbar"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

import { searchVehicle } from "@/services/vehicleService"

type SearchState =
  | "idle"
  | "found"
  | "not-found"
  | "loading"

export default function BuscarPage() {
  const [query, setQuery] =
    useState("")

  const [searchState, setSearchState] =
    useState<SearchState>("idle")

  const [result, setResult] =
    useState<any>(null)

  async function handleSearch(
    e: React.FormEvent
  ) {
    e.preventDefault()

    const normalized = query
      .trim()
      .toUpperCase()

    if (!normalized) return

    try {
      setSearchState("loading")

      const data =
        await searchVehicle(
          normalized
        )

      console.log(data)
      setResult(data)

      setSearchState("found")
    } catch {
      setResult(null)

      setSearchState("not-found")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-balance text-primary md:text-4xl">
            Buscar último service
          </h1>

          <p className="mt-2 text-muted-foreground">
            Ingresá la patente del
            vehículo para ver el último
            service registrado
          </p>
        </div>

        {/* Search form */}
        <Card className="mb-8 border-border shadow-md">
          <CardContent className="p-6 md:p-8">
            <form
              onSubmit={handleSearch}
              className="flex flex-col gap-4 md:flex-row md:items-end"
            >
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Patente
                </label>

                <Input
                  value={query}
                  onChange={(e) =>
                    setQuery(
                      e.target.value.toUpperCase()
                    )
                  }
                  placeholder="Ej: AB123CD"
                  maxLength={8}
                  aria-label="Patente del vehículo"
                  className="h-16 text-center text-2xl font-bold uppercase tracking-widest md:text-3xl"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={
                  searchState ===
                  "loading"
                }
                className="h-16 cursor-pointer px-8 text-base font-semibold md:w-auto"
              >
                <Search className="mr-2 size-5" />

                {searchState ===
                "loading"
                  ? "Buscando..."
                  : "Buscar"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Not found */}
        {searchState ===
          "not-found" && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-5 text-sm text-destructive">
            <AlertCircle className="size-5 shrink-0" />

            <div>
              <p className="font-semibold">
                No encontramos resultados
                para esa patente.
              </p>

              <p className="mt-0.5 text-xs text-muted-foreground">
                Verificá que la patente
                sea correcta o consultá
                con el personal.
              </p>
            </div>
          </div>
        )}

        {/* Result */}
        {searchState === "found" &&
          result && (
            <Card className="border-border shadow-md">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border bg-primary px-6 py-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-primary-foreground/70">
                    Patente
                  </p>

                  <CardTitle className="font-mono text-2xl tracking-widest text-primary-foreground">
                    {result.plate}
                  </CardTitle>
                </div>

                <Badge className="bg-primary-foreground text-primary font-semibold">
                  Encontrado
                </Badge>
              </CardHeader>

              <CardContent className="space-y-6 p-6 md:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <InfoItem
                    icon={
                      <User className="size-4" />
                    }
                    label="Cliente"
                    value={
                      result.ownerName
                    }
                  />

                  <InfoItem
                    icon={
                      <Phone className="size-4" />
                    }
                    label="Teléfono"
                    value={result.phone}
                  />
                </div>

                <Separator />

                <div>
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Último service
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <InfoItem
                      icon={
                        <Calendar className="size-4" />
                      }
                      label="Fecha"
                      value={new Date(
                        result.serviceDate
                      ).toLocaleDateString(
                        "es-AR"
                      )}
                    />

                    <InfoItem
                      icon={
                        <Gauge className="size-4" />
                      }
                      label="Kilometraje"
                      value={`${result.mileage.toLocaleString(
                        "es-AR"
                      )} km`}
                    />

                    <InfoItem
                      icon={
                        <Droplet className="size-4" />
                      }
                      label="Aceite"
                      value={
                        result.oilType
                      }
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <FilterBadge
                      label="Filtro de aceite"
                      active={
                        result.oilFilter
                      }
                    />

                    <FilterBadge
                      label="Filtro de aire"
                      active={
                        result.airFilter
                      }
                    />

                    <FilterBadge
                      label="Filtro de combustible"
                      active={
                        result.fuelFilter
                      }
                    />
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between rounded-lg bg-secondary/60 px-4 py-3">
                  <span className="text-sm text-muted-foreground">
                    Próximo service
                    estimado
                  </span>

                  <span className="font-semibold text-foreground">
                    {(
                      result.mileage +
                      5000
                    ).toLocaleString(
                      "es-AR"
                    )}{" "}
                    km
                  </span>
                </div>
              </CardContent>
            </Card>
          )}
      </main>

      {/* FAB */}
      <Button
        asChild
        size="lg"
        className="fixed bottom-6 right-6 h-14 cursor-pointer gap-2 rounded-full px-6 text-base font-semibold shadow-xl md:bottom-8 md:right-8"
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
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="rounded-lg border border-border bg-secondary/30 p-4">
      <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {icon}
        {label}
      </div>

      <div className="text-lg font-semibold text-foreground">
        {value}
      </div>
    </div>
  )
}

function FilterBadge({
  label,
  active,
}: {
  label: string
  active: boolean
}) {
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
          active
            ? "bg-primary-foreground text-primary"
            : "bg-muted text-muted-foreground"
        }`}
      >
        {active ? "✓" : "—"}
      </span>

      {label}
    </div>
  )
}