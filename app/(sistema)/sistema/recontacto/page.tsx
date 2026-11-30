"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { toast } from "sonner"
import {
  ArrowLeft,
  Car,
  CalendarClock,
  CheckCircle2,
  MessageCircle,
  PhoneOff,
  Search,
  Settings2,
  User,
} from "lucide-react"

import { getToken } from "@/lib/auth"
import { getVehicles, markRecontacted } from "@/services/vehicleService"
import {
  getSettings,
  updateSettings,
  DEFAULT_SETTINGS,
  type Settings,
} from "@/services/settingsService"
import { buildWhatsappLink, monthsSince } from "@/lib/recontacto"
import { formatDMY } from "@/lib/date"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type Vehicle = {
  id: number
  plate: string
  brand?: string
  model?: string
  ownerName?: string
  phone?: string
  serviceDate: string
  recontacto: boolean
  recontactedAt?: string | null
}

type SortBy = "overdue" | "recent" | "name"

export default function RecontactoPanel() {
  const router = useRouter()

  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
  const [loading, setLoading] = useState(true)
  const [savingInterval, setSavingInterval] = useState(false)

  const [search, setSearch] = useState("")
  const [onlyPending, setOnlyPending] = useState(false)
  const [sortBy, setSortBy] = useState<SortBy>("overdue")

  useEffect(() => {
    const token = getToken()
    if (!token) {
      router.push("/sistema/login")
      return
    }
    load()
  }, [])

  async function load() {
    try {
      const token = getToken()
      if (!token) return
      const [data, cfg] = await Promise.all([getVehicles(token), getSettings()])
      setVehicles(data)
      setSettings(cfg)
    } catch (error) {
      console.log(error)
      setVehicles([])
    } finally {
      setLoading(false)
    }
  }

  async function handleChangeInterval(value: string) {
    const months = Number(value)
    const prev = settings
    setSettings({ ...settings, serviceIntervalMonths: months })
    setSavingInterval(true)
    try {
      const token = getToken()
      if (!token) throw new Error("sin sesión")
      const saved = await updateSettings(
        { serviceIntervalMonths: months },
        token
      )
      setSettings(saved)
      toast.success(`Aviso configurado a los ${months} meses`)
    } catch (error) {
      console.log(error)
      setSettings(prev)
      toast.error("No se pudo guardar la configuración")
    } finally {
      setSavingInterval(false)
    }
  }

  async function handleRecontact(id: number) {
    const nowIso = new Date().toISOString()
    setVehicles((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, recontacto: true, recontactedAt: nowIso } : v
      )
    )

    try {
      const token = getToken()
      if (!token) return
      await markRecontacted(id, token)
    } catch (error) {
      console.log(error)
      setVehicles((prev) =>
        prev.map((v) =>
          v.id === id ? { ...v, recontacto: false, recontactedAt: null } : v
        )
      )
      toast.error("No se pudo marcar el recontacto")
    }
  }

  const threshold = settings.serviceIntervalMonths

  const overdue = useMemo(() => {
    const q = search.trim().toLowerCase()
    return vehicles
      .map((v) => ({ ...v, months: monthsSince(v.serviceDate) }))
      .filter((v) => v.months >= threshold)
      .filter((v) => !onlyPending || !v.recontacto)
      .filter(
        (v) =>
          !q ||
          v.plate.toLowerCase().includes(q) ||
          (v.ownerName || "").toLowerCase().includes(q)
      )
      .sort((a, b) => {
        if (sortBy === "name")
          return (a.ownerName || "").localeCompare(b.ownerName || "")
        if (sortBy === "recent") return a.months - b.months
        return b.months - a.months
      })
  }, [vehicles, threshold, onlyPending, search, sortBy])

  const totalOverdue = useMemo(
    () =>
      vehicles.filter((v) => monthsSince(v.serviceDate) >= threshold).length,
    [vehicles, threshold]
  )
  const pendientes = useMemo(
    () =>
      vehicles.filter(
        (v) => monthsSince(v.serviceDate) >= threshold && !v.recontacto
      ).length,
    [vehicles, threshold]
  )

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4 text-muted-foreground">
          <Settings2 className="size-8 animate-spin text-primary" />
          <p className="text-sm font-medium">Cargando panel...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Recontacto de clientes
            </h1>
            <p className="text-sm font-medium text-muted-foreground">
              Vehículos con {threshold} meses o más desde el último service
            </p>
          </div>

          <Button
            asChild
            variant="ghost"
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <Link href="/sistema/dashboard">
              <ArrowLeft className="size-4" />
              <span className="hidden sm:inline">Volver al dashboard</span>
            </Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Resumen + configuración del intervalo */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Badge variant="secondary" className="px-3 py-1 text-sm">
            {totalOverdue} para recontactar
          </Badge>
          <Badge
            variant="secondary"
            className="bg-amber-500/10 px-3 py-1 text-sm text-amber-700 dark:text-amber-400"
          >
            {pendientes} pendientes
          </Badge>

          <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
            <span className="hidden sm:inline">Avisar a partir de</span>
            <Select
              value={String(threshold)}
              onValueChange={handleChangeInterval}
              disabled={savingInterval}
            >
              <SelectTrigger className="h-9 w-[92px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[3, 4, 5, 6, 7, 8, 9, 10, 12].map((m) => (
                  <SelectItem key={m} value={String(m)}>
                    {m} meses
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Filtros y orden */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por patente o cliente..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <label className="flex cursor-pointer select-none items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={onlyPending}
              onChange={(e) => setOnlyPending(e.target.checked)}
              className="size-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            Solo pendientes
          </label>

          <div className="sm:ml-auto">
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortBy)}>
              <SelectTrigger className="h-9 w-full sm:w-[210px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="overdue">Más atrasado primero</SelectItem>
                <SelectItem value="recent">Menos atrasado primero</SelectItem>
                <SelectItem value="name">Por nombre del cliente</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {overdue.map((vehicle) => (
            <Card
              key={vehicle.id}
              className="flex flex-col overflow-hidden transition-shadow hover:shadow-md"
            >
              <CardHeader className="border-b bg-muted/40 pb-4 pt-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Patente
                    </p>
                    <CardTitle className="font-mono text-2xl font-bold tracking-widest text-primary">
                      {vehicle.plate}
                    </CardTitle>
                  </div>
                  <div className="rounded-full bg-primary/10 p-2 text-primary">
                    <Car className="size-5" />
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex-1 space-y-4 p-5 text-sm">
                <div className="flex items-center gap-2 text-foreground">
                  <User className="size-4 text-muted-foreground" />
                  {vehicle.ownerName || "Sin nombre"}
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Settings2 className="size-4 text-muted-foreground" />
                  {`${vehicle.brand || "-"} ${vehicle.model || ""}`.trim()}
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <CalendarClock className="size-4 text-muted-foreground" />
                  Último service: {formatDMY(vehicle.serviceDate)}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Badge
                    variant="secondary"
                    className="bg-amber-500/10 text-amber-700 dark:text-amber-400"
                  >
                    Hace {vehicle.months} meses
                  </Badge>

                  {vehicle.recontacto ? (
                    <Badge className="gap-1 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400">
                      <CheckCircle2 className="size-3.5" />
                      {vehicle.recontactedAt
                        ? `Recontactado el ${formatDMY(vehicle.recontactedAt)}`
                        : "Recontactado"}
                    </Badge>
                  ) : (
                    <Badge
                      variant="secondary"
                      className="bg-rose-500/10 text-rose-700 dark:text-rose-400"
                    >
                      Pendiente de recontacto
                    </Badge>
                  )}
                </div>
              </CardContent>

              <CardFooter className="border-t bg-muted/20 p-4">
                {vehicle.phone ? (
                  <Button
                    asChild
                    className="w-full gap-2 bg-[#25D366] text-white hover:bg-[#20bd5a]"
                  >
                    <a
                      href={buildWhatsappLink(vehicle.phone, vehicle.months, {
                        ownerName: vehicle.ownerName,
                        brand: vehicle.brand,
                        model: vehicle.model,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleRecontact(vehicle.id)}
                    >
                      <MessageCircle className="size-4" />
                      {vehicle.recontacto
                        ? "Volver a escribir"
                        : "Enviar WhatsApp"}
                    </a>
                  </Button>
                ) : (
                  <Button
                    disabled
                    variant="outline"
                    className="w-full gap-2 text-muted-foreground"
                  >
                    <PhoneOff className="size-4" />
                    Falta teléfono para recontacto
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}

          {overdue.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center text-muted-foreground">
              <CheckCircle2 className="mb-4 size-10 opacity-20" />
              <p>
                {vehicles.length === 0
                  ? "No hay clientes para recontactar por ahora."
                  : "Ningún vehículo coincide con el filtro."}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
