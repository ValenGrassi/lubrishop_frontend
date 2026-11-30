"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Search, LogIn, CarFront, Wrench, AlertCircle, MessageCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/theme-toggle"

import { searchVehicle } from "@/services/vehicleService"
import { formatDMY, addMonths } from "@/lib/date"
import { monthsSince, waLink } from "@/lib/recontacto"
import {
  getSettings,
  DEFAULT_SETTINGS,
  type Settings,
} from "@/services/settingsService"
import { SHOP_NAME, SHOP_WHATSAPP, SHOP_WHATSAPP_SET } from "@/lib/shop"

interface VehicleData {
  plate: string;
  ownerName: string;
  phone: string;
  serviceDate: string;
  mileage: number;
  oilType: string;
  oilFilter: boolean;
  airFilter: boolean;
  fuelFilter: boolean;
  cabinFilter?: boolean;
  brand?: string;
  model?: string;
  nextServiceMileage?: number;
  notes?: string;
}

type SearchState = "idle" | "found" | "not-found" | "loading"

export default function HomePage() {
  const [query, setQuery] = useState("")
  const [searchState, setSearchState] = useState<SearchState>("idle")
  const [result, setResult] = useState<VehicleData | null>(null)
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)

  useEffect(() => {
    getSettings().then(setSettings)
  }, [])

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const normalized = query.trim().toUpperCase()
    if (!normalized) return

    try {
      setSearchState("loading")
      const data = await searchVehicle(normalized)
      setResult(data)
      setSearchState("found")
    } catch {
      setResult(null)
      setSearchState("not-found")
    }
  }

  const getChangedFiltersText = (res: VehicleData) => {
    const filters = []
    if (res.oilFilter) filters.push("aceite")
    if (res.airFilter) filters.push("aire")
    if (res.fuelFilter) filters.push("combustible")
    if (res.cabinFilter) filters.push("habitáculo")
    
    if (filters.length === 0) return "ningún filtro extra"
    if (filters.length === 1) return `el filtro de ${filters[0]}`
    return `los filtros de ${filters.slice(0, -1).join(", ")} y ${filters[filters.length - 1]}`
  }

  const monthsOld = result ? monthsSince(result.serviceDate) : 0
  const isDue = !!result && monthsOld >= settings.serviceIntervalMonths
  const autoLabel = result
    ? `${result.brand || ""} ${result.model || ""}`.trim() || "mi vehículo"
    : "mi vehículo"

  return (
    <div className="flex min-h-[100dvh] md:h-screen w-full flex-col bg-background font-sans text-foreground md:overflow-hidden">
      
      {/* Cabecera ultra minimalista */}
      <header className="flex-none flex items-center justify-between px-4 sm:px-6 py-4 md:px-12">
        <div className="relative h-11 w-40 shrink-0 overflow-hidden rounded-md border border-border bg-card p-1 md:h-14 md:w-48">
          <Image
            src="/lubrishop-logo.png"
            alt="Lubrishop"
            fill
            className="object-contain"
            priority
          />
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button asChild variant="ghost" className="text-muted-foreground hover:text-primary hover:bg-primary/10">
            <Link href="/sistema/login" className="flex items-center gap-2">
              <LogIn className="size-4 md:size-5" />
              <span className="hidden sm:inline font-medium">Ingreso</span>
            </Link>
          </Button>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 md:px-12 py-8 md:pb-10">
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-20 items-center">
          
          {/* Columna Izquierda: Búsqueda */}
          <div className="flex flex-col gap-4 md:gap-6 animate-in fade-in slide-in-from-left-8 duration-700">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-3 md:mb-4">
                ¡Revisá tu auto <br className="hidden md:block"/> en un segundo! 🚗
              </h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-md">
                Ingresá tu patente para saber cuándo fue tu último service y cuándo te toca el próximo. Fácil y rápido.
              </p>
            </div>

            <form onSubmit={handleSearch} className="w-full max-w-md mt-2 md:mt-4">
              <div className="flex flex-col gap-3 md:gap-4">
                <div className="relative">
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value.toUpperCase())}
                    placeholder="AB123CD"
                    maxLength={8}
                    className="h-16 md:h-24 w-full rounded-xl md:rounded-2xl border-2 border-border bg-card px-4 md:px-6 text-center text-xl md:text-3xl font-black uppercase tracking-[0.2em] md:tracking-[0.2em] text-foreground shadow-sm transition-colors placeholder:text-muted-foreground/40 focus-visible:border-primary focus-visible:ring-0"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={searchState === "loading" || query.length < 6}
                  className="h-14 md:h-16 w-full rounded-xl md:rounded-2xl bg-primary text-base md:text-lg font-bold shadow-md hover:bg-primary/90 transition-all"
                >
                  <Search className="mr-2 size-4 md:size-5" />
                  {searchState === "loading" ? "Buscando..." : "Buscar mi auto"}
                </Button>
              </div>
            </form>
          </div>

          {/* Columna Derecha: Resultados */}
          <div className="relative flex min-h-[320px] md:min-h-0 md:h-[450px] w-full items-center justify-center rounded-3xl border-2 border-dashed border-border bg-muted/50 p-5 md:p-10">
            
            {/* Estado Inicial */}
            {searchState === "idle" && (
              <div className="text-center text-muted-foreground animate-in fade-in zoom-in-95 duration-500">
                <CarFront className="mx-auto size-12 md:size-16 mb-3 md:mb-4 opacity-50" />
                <p className="text-base md:text-lg font-medium">Acá vas a ver los datos <br/> de tu vehículo.</p>
              </div>
            )}

            {/* No encontrado */}
            {searchState === "not-found" && (
              <div className="text-center text-destructive animate-in fade-in zoom-in-95 duration-300">
                <div className="mx-auto mb-3 md:mb-4 flex size-12 md:size-16 items-center justify-center rounded-full bg-destructive/10">
                  <AlertCircle className="size-6 md:size-8" />
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-2">¡Ups! No lo encontramos</h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  No tenemos registros para la patente <b>{query}</b>. ¿Está bien escrita?
                </p>
              </div>
            )}

            {/* Encontrado - Modo Conversacional */}
            {searchState === "found" && result && (
              <div className="absolute inset-0 h-full w-full rounded-3xl bg-card p-6 md:p-8 shadow-xl border border-border flex flex-col justify-between overflow-y-auto animate-in fade-in zoom-in-95 duration-500">
                
                <div>
                  <div className="mb-3 md:mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 md:gap-3">
                      <div className="flex px-2 py-1 md:px-3 md:py-1 bg-muted border border-border rounded-lg text-base md:text-lg font-black tracking-widest text-foreground">
                        {result.plate}
                      </div>
                    </div>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-2 md:mb-3">
                    ¡Hola, {result.ownerName ? result.ownerName.split(" ")[0] : "Cliente"}! 👋
                  </h2>

                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    El último service {result.brand ? `a tu ${result.brand} ${result.model || ""}`.trim() : "a tu vehículo"} lo hicimos el <b className="text-foreground">{formatDMY(result.serviceDate)}</b>, cuando tenía <b className="text-foreground">{result.mileage.toLocaleString("es-AR")} km</b>.
                  </p>
                  
                  <div className="mt-3 flex flex-col gap-2 rounded-xl bg-muted p-3 md:p-4 border border-border">
                    <div className="flex items-start gap-2 md:gap-3">
                      <Wrench className="size-4 md:size-5 text-primary mt-0.5 shrink-0" />
                      <p className="text-xs md:text-sm text-muted-foreground">
                        Ese día usamos aceite <b className="text-foreground">{result.oilType || "No detallado"}</b> y te renovamos {getChangedFiltersText(result)}.
                      </p>
                    </div>
                    {result.notes && (
                      <p className="text-[11px] md:text-xs text-muted-foreground italic border-t border-border pt-2 mt-1">
                        <b>Nota técnica:</b> {result.notes}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 shrink-0 space-y-3">
                  {isDue && (
                    <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 md:p-4 text-center">
                      <p className="text-sm md:text-base font-bold text-amber-700 dark:text-amber-400">
                        🔧 Ya te toca el service
                      </p>
                      <p className="mt-1 text-xs md:text-sm text-muted-foreground">
                        Pasaron {monthsOld} meses desde el último. Coordiná tu turno:
                      </p>
                      {SHOP_WHATSAPP_SET ? (
                        <Button
                          asChild
                          className="mt-2 w-full gap-2 bg-[#25D366] text-white hover:bg-[#20bd5a]"
                        >
                          <a
                            href={waLink(
                              SHOP_WHATSAPP,
                              `Hola, quiero coordinar un turno para el service de ${autoLabel} (patente ${result.plate}).`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="size-4" />
                            Pedir turno por WhatsApp
                          </a>
                        </Button>
                      ) : (
                        <p className="mt-1 text-xs text-muted-foreground">
                          Escribinos o pasá por {SHOP_NAME}.
                        </p>
                      )}
                    </div>
                  )}

                  <div className="rounded-xl md:rounded-2xl bg-primary p-4 md:p-5 text-primary-foreground shadow-lg text-center flex flex-col justify-center">
                    <p className="text-primary-foreground/70 text-[10px] md:text-xs font-medium uppercase tracking-wider mb-1">
                      Próximo service recomendado
                    </p>
                    <p className="text-2xl md:text-3xl font-black">
                      A los {(result.nextServiceMileage || result.mileage + 5000).toLocaleString("es-AR")} km
                    </p>
                    <p className="mt-0.5 text-xs md:text-sm font-semibold text-primary-foreground/80">
                      o aprox. el {formatDMY(addMonths(result.serviceDate, settings.serviceIntervalMonths))}
                    </p>
                    <p className="mt-1 md:mt-2 text-xs md:text-sm font-semibold text-primary-foreground/80">
                      ¡Te esperamos en {SHOP_NAME}!
                    </p>
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>
      </main>

      <footer className="flex-none border-t border-border px-4 py-3 text-center text-xs text-muted-foreground sm:px-6 md:px-12">
        <span className="font-medium text-foreground">Lubrishop</span> &mdash; Pres. Juan Domingo Perón 1201,
        B1753AWY San Justo, Provincia de Buenos Aires
      </footer>
    </div>
  )
}
