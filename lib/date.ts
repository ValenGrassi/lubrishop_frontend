// Formato de fechas del sistema: día/mes/año (es-AR), ancladas a la zona
// horaria de Argentina para que una fecha guardada en UTC (Render) se muestre
// siempre con el día de calendario correcto.

const AR_TZ = "America/Argentina/Buenos_Aires"

/** ISO string o Date -> "dd/mm/aaaa" (con ceros a la izquierda). */
export function formatDMY(value: string | Date | null | undefined): string {
  if (!value) return "—"
  const d = typeof value === "string" ? new Date(value) : value
  if (isNaN(d.getTime())) return "—"
  return new Intl.DateTimeFormat("es-AR", {
    timeZone: AR_TZ,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(d)
}

/** Suma meses a una fecha, ajustando fin de mes (31/01 + 1 mes -> 28/02). */
export function addMonths(value: string | Date, months: number): Date {
  const base = typeof value === "string" ? new Date(value) : value
  const d = new Date(base.getTime())
  const day = d.getDate()
  d.setMonth(d.getMonth() + months)
  if (d.getDate() < day) d.setDate(0)
  return d
}

/** Va poniendo las barras mientras se tipea: "27022025" -> "27/02/2025". */
export function maskDMY(input: string): string {
  const digits = input.replace(/\D/g, "").slice(0, 8)
  const parts = [
    digits.slice(0, 2),
    digits.slice(2, 4),
    digits.slice(4, 8),
  ].filter(Boolean)
  return parts.join("/")
}

/**
 * "dd/mm/aaaa" -> "aaaa-mm-dd" para mandar al backend.
 * Devuelve "" si la fecha no es válida (ej: 31/02/2026, texto incompleto).
 */
export function dmyToISO(dmy: string): string {
  const m = dmy.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (!m) return ""

  const day = Number(m[1])
  const month = Number(m[2])
  const year = Number(m[3])

  if (month < 1 || month > 12 || day < 1 || day > 31) return ""

  // Rechaza días que no existen en el mes (ej: 30/02) sin depender de la zona horaria.
  const check = new Date(year, month - 1, day)
  if (
    check.getFullYear() !== year ||
    check.getMonth() !== month - 1 ||
    check.getDate() !== day
  ) {
    return ""
  }

  return `${m[3]}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}
