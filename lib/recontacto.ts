// Utilidades para el panel de recontacto de clientes.

export const RECONTACT_THRESHOLD_MONTHS = 6

// Cantidad de meses completos transcurridos desde una fecha hasta hoy.
export function monthsSince(dateStr: string): number {
  const d = new Date(dateStr)
  const now = new Date()

  let months =
    (now.getFullYear() - d.getFullYear()) * 12 +
    (now.getMonth() - d.getMonth())

  if (now.getDate() < d.getDate()) {
    months--
  }

  return Math.max(0, months)
}

// Normaliza un teléfono argentino a formato internacional para wa.me.
// Ej: "011 15 2345-6789" -> "5492345678 9" (sin espacios) -> "5491123456789"
export function normalizeArPhone(phone: string): string {
  let digits = phone.replace(/\D/g, "")

  // Ya viene con código de país.
  if (digits.startsWith("54")) return digits

  // Saca el 0 inicial de larga distancia y el 15 de celular.
  if (digits.startsWith("0")) digits = digits.slice(1)
  if (digits.startsWith("15")) digits = digits.slice(2)

  // 9 = requerido por WhatsApp para celulares de Argentina.
  return `549${digits}`
}

type RecontactVehicle = {
  ownerName?: string
  brand?: string
  model?: string
}

export function buildRecontactMessage(
  months: number,
  vehicle: RecontactVehicle = {}
): string {
  const nombre =
    vehicle.ownerName && vehicle.ownerName.trim()
      ? ` ${vehicle.ownerName.trim().split(" ")[0]}`
      : ""

  const desc = [vehicle.brand, vehicle.model]
    .map((s) => (s || "").trim())
    .filter(Boolean)
    .join(" ")

  const auto = desc ? `tu ${desc}` : "tu vehículo"

  return `Hola${nombre}, pasaron ${months} meses desde el último service de ${auto} en Lubrishop. ¡Te esperamos!`
}

/** Enlace genérico de WhatsApp a un número con un mensaje ya redactado. */
export function waLink(phone: string, message: string): string {
  return `https://wa.me/${normalizeArPhone(phone)}?text=${encodeURIComponent(message)}`
}

export function buildWhatsappLink(
  phone: string,
  months: number,
  vehicle: RecontactVehicle = {}
): string {
  return waLink(phone, buildRecontactMessage(months, vehicle))
}
