"use client"

import { useState } from "react"

import Image from "next/image"
import Link from "next/link"

import {
  Search,
  Calendar,
  Gauge,
  Droplet,
  Phone,
  User,
  LogIn,
  AlertCircle,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

import { searchVehicle } from "@/services/vehicleService"

type SearchState =
  | "idle"
  | "found"
  | "not-found"
  | "loading"

export default function HomePage() {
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

      setResult(data)

      setSearchState("found")
    } catch {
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

          <Button
            asChild
            variant="ghost"
            size="sm"
            className="gap-2 text-primary hover:text-primary"
          >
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
              Consultá tu último
              service
            </h1>

            <p className="mt-2 text-base text-muted-foreground">
              Ingresá la patente de tu
              vehículo para ver el
              historial
            </p>
          </div>
        </div>

        {/* Search form */}
        <form
          onSubmit={handleSearch}
          className="w-full"
        >
          <div className="flex items-center overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm transition-colors focus-within:border-primary">
            <Input
              value={query}
              onChange={(e) =>
                setQuery(
                  e.target.value.toUpperCase()
                )
              }
              placeholder="AB123CD"
              maxLength={8}
              aria-label="Patente del vehículo"
              className="h-16 flex-1 border-0 bg-transparent text-center text-2xl font-bold uppercase tracking-[0.3em] shadow-none outline-none ring-0 placeholder:text-muted-foreground/40 focus-visible:ring-0 md:text-3xl"
            />

            <Button
              type="submit"
              size="lg"
              disabled={
                searchState ===
                "loading"
              }
              className="m-1.5 h-12 gap-2 rounded-lg px-6 text-sm font-semibold"
            >
              <Search className="size-4" />

              <span>
                {searchState ===
                "loading"
                  ? "Buscando..."
                  : "Buscar"}
              </span>
            </Button>
          </div>
        </form>

        {/* Result area */}
        <div className="mt-8 w-full">
          {searchState ===
            "not-found" && (
            <div className="flex items-center gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-5 text-sm text-destructive">
              <AlertCircle className="size-5 shrink-0" />

              <div>
                <p className="font-semibold">
                  No encontramos
                  resultados para esa
                  patente.
                </p>

                <p className="mt-0.5 text-xs text-muted-foreground">
                  Verificá que sea
                  correcta o consultá
                  con el personal.
                </p>
              </div>
            </div>
          )}

          {searchState === "found" &&
            result && (
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-border bg-primary px-6 py-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-primary-foreground/70">
                      Patente
                    </p>

                    <p className="font-mono text-2xl font-bold tracking-widest text-primary-foreground">
                      {result.plate}
                    </p>
                  </div>

                  <Badge className="bg-primary-foreground font-semibold text-primary">
                    Encontrado
                  </Badge>
                </div>

                <div className="space-y-6 p-6">
                  {/* Client info */}
                  <div className="grid gap-3 sm:grid-cols-2">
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
                      value={
                        result.phone
                      }
                    />
                  </div>
                  

                  <Separator />

                  {/* Service details */}
                  <div>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Último service
                    </p>

                    <div className="grid gap-3 sm:grid-cols-3">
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
                  </div>

                  {/* Filters */}
                  <div className="flex flex-wrap gap-2">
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
                </div>
              </div>
            )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        &copy;{" "}
        {new Date().getFullYear()}{" "}
        Lubricar. Todos los derechos
        reservados.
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

      <div className="text-base font-semibold text-foreground">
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
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
        active
          ? "bg-primary text-primary-foreground"
          : "bg-muted text-muted-foreground"
      }`}
    >
      <span
        className={`flex size-3.5 items-center justify-center rounded-full text-[10px] ${
          active
            ? "bg-primary-foreground text-primary"
            : "bg-muted-foreground/30 text-muted-foreground"
        }`}
      >
        {active ? "✓" : "—"}
      </span>

      {label}
    </span>
  )
}