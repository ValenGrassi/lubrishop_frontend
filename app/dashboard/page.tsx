"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  Car,
  Plus,
  Search,
  LogOut,
  Pencil,
  Phone,
  Gauge,
  Droplet,
  Calendar,
  User,
  Trash2,
  Settings2,
  FileText
} from "lucide-react"

import { getToken, logout } from "@/lib/auth"
import API_URL from "@/lib/api"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

type Vehicle = {
  id: number
  plate: string
  mileage: number
  brand?: string
  model?: string
  ownerName?: string
  phone?: string
  nextServiceMileage?: number
  cabinFilter: boolean
  oilType?: string
  oilFilter: boolean
  airFilter: boolean
  fuelFilter: boolean
  serviceDate: string
  notes?: string
}

export default function Dashboard() {
  const router = useRouter()

  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [filteredVehicles, setFilteredVehicles] = useState<Vehicle[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null)

  const [formData, setFormData] = useState({
    plate: "",
    mileage: "",
    nextServiceMileage: "",
    brand: "",
    model: "",
    ownerName: "",
    phone: "",
    oilType: "",
    oilFilter: false,
    airFilter: false,
    fuelFilter: false,
    cabinFilter: false,
    notes: "",
    serviceDate: "",
  })

  useEffect(() => {
    const token = getToken()
    if (!token) {
      router.push("/login")
      return
    }
    fetchVehicles()
  }, [])

  useEffect(() => {
    const filtered = vehicles.filter(
      (vehicle) =>
        vehicle.plate.toLowerCase().includes(search.toLowerCase()) ||
        (vehicle.ownerName || "").toLowerCase().includes(search.toLowerCase())
    )
    setFilteredVehicles(filtered)
  }, [search, vehicles])

  async function fetchVehicles() {
    try {
      const token = getToken()
      const response = await fetch(`${API_URL}/vehicles`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error("Error obteniendo vehículos")
      }

      const data = await response.json()
      setVehicles(data)
      setFilteredVehicles(data)
    } catch (error) {
      console.log(error)
      setVehicles([])
      setFilteredVehicles([])
    } finally {
      setLoading(false)
    }
  }

  function handleLogout() {
    logout()
    router.push("/login")
  }

  function handleOpenCreate() {
    setEditingVehicle(null)
    setFormData({
      plate: "",
      mileage: "",
      brand: "",
      model: "",
      ownerName: "",
      phone: "",
      oilType: "",
      nextServiceMileage: "",
      cabinFilter: false,
      oilFilter: false,
      airFilter: false,
      fuelFilter: false,
      notes: "",
      serviceDate: "",
    })
    setOpen(true)
  }

  function handleEdit(vehicle: Vehicle) {
    setEditingVehicle(vehicle)
    setFormData({
      plate: vehicle.plate,
      mileage: vehicle.mileage.toString(),
      nextServiceMileage:
        vehicle.nextServiceMileage
          ?.toString() || "",
      cabinFilter:
        vehicle.cabinFilter,
      brand: vehicle.brand || "",
      model: vehicle.model || "",
      ownerName: vehicle.ownerName || "",
      phone: vehicle.phone || "",
      oilType: vehicle.oilType || "",
      oilFilter: vehicle.oilFilter,
      airFilter: vehicle.airFilter,
      fuelFilter: vehicle.fuelFilter,
      notes: vehicle.notes || "",
      serviceDate: vehicle.serviceDate?.split("T")[0] || "",
    })
    setOpen(true)
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault()
  
    try {
      const token = getToken()
  
      const method =
        editingVehicle
          ? "PUT"
          : "POST"
  
      const url = editingVehicle
        ? `${API_URL}/vehicles/${editingVehicle.id}`
        : `${API_URL}/vehicles`
  
      const mileageNumber = Number(
        formData.mileage
      )
  
      const nextServiceMileage =
        formData.nextServiceMileage &&
        formData.nextServiceMileage !== ""
          ? Number(
              formData.nextServiceMileage
            )
          : mileageNumber + 5000
  
      await fetch(url, {
        method,
  
        headers: {
          "Content-Type":
            "application/json",
  
          Authorization:
            `Bearer ${token}`,
        },
  
        body: JSON.stringify({
          ...formData,
  
          mileage: mileageNumber,
  
          nextServiceMileage,
        }),
      })
  
      setOpen(false)
  
      fetchVehicles()
    } catch (error) {
      console.log(error)
    }
  }

  async function handleDelete(id: number) {
    const confirmed = confirm("¿Estás seguro de que deseas eliminar este vehículo?")
    if (!confirmed) return

    try {
      const token = getToken()
      await fetch(`${API_URL}/vehicles/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      fetchVehicles()
    } catch (error) {
      console.log(error)
    }
  }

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
      {/* Header Fijo con Glassmorphism */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Dashboard
            </h1>
            <p className="text-sm font-medium text-muted-foreground">
              Gestión de services automotores
            </p>
          </div>

          <Button
            variant="ghost"
            onClick={handleLogout}
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <LogOut className="size-4" />
            <span className="hidden sm:inline">Cerrar sesión</span>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Top actions */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por patente o cliente..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 shadow-sm transition-colors focus-visible:ring-primary"
            />
          </div>

          <Button onClick={handleOpenCreate} className="gap-2 shadow-sm">
            <Plus className="size-4" />
            Nuevo service
          </Button>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVehicles.map((vehicle) => (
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

              <CardContent className="flex-1 space-y-6 p-5">
                {/* Cliente */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 border-b pb-2 text-sm font-semibold text-foreground/80">
                    <User className="size-4" /> Cliente
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <InfoItem label="Nombre" value={vehicle.ownerName || "-"} />
                    <InfoItem label="Teléfono" value={vehicle.phone || "-"} />
                  </div>
                </div>

                {/* Vehículo */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 border-b pb-2 text-sm font-semibold text-foreground/80">
                    <Settings2 className="size-4" /> Vehículo
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <InfoItem
                      label="Modelo"
                      value={`${vehicle.brand || "-"} ${vehicle.model || ""}`}
                    />
                    <InfoItem
                      label="Kilometraje"
                      value={`${vehicle.mileage.toLocaleString("es-AR")} km`}
                    />
                    <InfoItem
                      label="Próximo Service"
                      value={
                        vehicle.nextServiceMileage
                          ? `${vehicle.nextServiceMileage.toLocaleString(
                              "es-AR"
                            )} km`
                          : "-"
                      }                    
                    />
                  </div>
                </div>

                {/* Service */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 border-b pb-2 text-sm font-semibold text-foreground/80">
                    <FileText className="size-4" /> Último Service
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <InfoItem label="Aceite Usado" value={vehicle.oilType || "-"} />
                    <InfoItem
                      label="Fecha"
                      value={new Date(vehicle.serviceDate).toLocaleDateString("es-AR")}
                    />
                  </div>
                  
                  {/* Filtros Badges */}
                  <div className="pt-2">
                    <p className="mb-2 text-xs text-muted-foreground">Filtros cambiados:</p>
                    <div className="flex flex-wrap gap-2">
                      <FilterBadge active={vehicle.oilFilter} label="Aceite" />
                      <FilterBadge active={vehicle.airFilter} label="Aire" />
                      <FilterBadge active={vehicle.fuelFilter} label="Combustible" />
                      <FilterBadge active={vehicle.cabinFilter} label="Habitáculo" />
                    </div>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="grid grid-cols-2 gap-3 border-t bg-muted/20 p-4">
                <Button
                  variant="outline"
                  onClick={() => handleEdit(vehicle)}
                  className="w-full gap-2 text-primary hover:text-primary"
                >
                  <Pencil className="size-4" />
                  Editar
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleDelete(vehicle.id)}
                  className="w-full gap-2 text-destructive hover:bg-destructive hover:text-destructive-foreground border-destructive/30"
                >
                  <Trash2 className="size-4" />
                  Eliminar
                </Button>
              </CardFooter>
            </Card>
          ))}

          {filteredVehicles.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center text-muted-foreground">
              <Car className="mb-4 size-10 opacity-20" />
              <p>No se encontraron vehículos.</p>
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader className="pb-4 border-b">
            <DialogTitle className="text-xl">
              {editingVehicle ? "Editar Service" : "Registrar Nuevo Service"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="mt-4 space-y-8">
            {/* Sección Vehículo */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Datos del Vehículo
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground/80">Patente</label>
                  <Input
                    placeholder="AAA123 o AA123AA"
                    value={formData.plate}
                    onChange={(e) =>
                      setFormData({ ...formData, plate: e.target.value.toUpperCase() })
                    }
                    disabled={!!editingVehicle}
                    className="font-mono uppercase"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground/80">Kilometraje actual</label>
                  <Input
                    placeholder="Ej: 50000"
                    type="number"
                    value={formData.mileage}
                    onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground/80">Próximo service (km)</label>
                  <Input
                    placeholder="Ej: 55000"
                    type="number"
                    value={
                      formData.nextServiceMileage
                    }                  
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                  
                        nextServiceMileage:
                          e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground/80">Marca</label>
                  <Input
                    placeholder="Ej: Ford"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground/80">Modelo</label>
                  <Input
                    placeholder="Ej: Fiesta"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Sección Cliente */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Datos del Cliente
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground/80">Nombre completo</label>
                  <Input
                    placeholder="Nombre del propietario"
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground/80">Teléfono</label>
                  <Input
                    placeholder="Ej: 1123456789"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Sección Service */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Detalle del Service
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground/80">Tipo de Aceite</label>
                  <Input
                    placeholder="Ej: Sintético 5W-30"
                    value={formData.oilType}
                    onChange={(e) => setFormData({ ...formData, oilType: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground/80">Fecha de servicio</label>
                  <Input
                    type="date"
                    value={formData.serviceDate}
                    onChange={(e) => setFormData({ ...formData, serviceDate: e.target.value })}
                  />
                </div>
              </div>

              {/* Checkboxes de Filtros */}
              <div className="rounded-lg border border-border bg-muted/30 p-4">
                <p className="mb-3 text-xs font-medium text-foreground/80">Filtros reemplazados:</p>
                <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
                  <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
                    <input
                      type="checkbox"
                      checked={formData.oilFilter}
                      onChange={(e) =>
                        setFormData({ ...formData, oilFilter: e.target.checked })
                      }
                      className="size-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    Filtro de aceite
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
                    <input
                      type="checkbox"
                      checked={formData.airFilter}
                      onChange={(e) =>
                        setFormData({ ...formData, airFilter: e.target.checked })
                      }
                      className="size-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    Filtro de aire
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
                    <input
                      type="checkbox"
                      checked={formData.fuelFilter}
                      onChange={(e) =>
                        setFormData({ ...formData, fuelFilter: e.target.checked })
                      }
                      className="size-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    Filtro de combustible
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
                    <input
                      type="checkbox"
                      checked={
                        formData.cabinFilter
                      }
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                  
                          cabinFilter:
                            e.target.checked,
                        })
                      }
                      className="size-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    Filtro de habitáculo
                  </label>
                </div>
              </div>

              {/* Notas */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-foreground/80">Notas adicionales</label>
                <textarea
                  placeholder="Observaciones, próximos arreglos sugeridos, etc."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
            </div>

            {/* Footer Modal */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" className="min-w-[140px]">
                {editingVehicle ? "Guardar cambios" : "Registrar service"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Componentes Auxiliares para UI más limpia

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[11px] font-medium text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value || "—"}</span>
    </div>
  )
}

function FilterBadge({ active, label }: { active: boolean; label: string }) {
  return (
    <Badge
      variant={active ? "default" : "secondary"}
      className={
        active
          ? "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400"
          : "bg-muted text-muted-foreground"
      }
    >
      {label}: {active ? "Sí" : "No"}
    </Badge>
  )
}