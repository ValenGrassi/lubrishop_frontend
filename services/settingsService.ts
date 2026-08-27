import API_URL from "@/lib/api"

export type Settings = {
  serviceIntervalMonths: number
}

export const DEFAULT_SETTINGS: Settings = {
  serviceIntervalMonths: 6,
}

/**
 * Trae la config del sistema. Si el backend no tiene el endpoint todavía
 * (versión vieja en Render), devuelve los valores por defecto sin romper.
 */
export async function getSettings(): Promise<Settings> {
  try {
    const res = await fetch(`${API_URL}/settings`)
    if (!res.ok) throw new Error("settings no disponible")
    const data = await res.json()
    return {
      serviceIntervalMonths:
        Number(data?.serviceIntervalMonths) || DEFAULT_SETTINGS.serviceIntervalMonths,
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export async function updateSettings(
  data: Settings,
  token: string
): Promise<Settings> {
  const res = await fetch(`${API_URL}/settings`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error("No se pudo guardar la configuración")
  }

  return res.json()
}
