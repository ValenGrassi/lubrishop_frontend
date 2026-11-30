"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // El tema real recién se conoce en el cliente. Hasta montar, se renderiza
  // un label neutro para que el HTML del server coincida con el del cliente
  // (si no, React tira "hydration mismatch").
  useEffect(() => setMounted(true), [])

  const isDark = resolvedTheme === "dark"

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="size-9 text-muted-foreground hover:text-foreground hover:bg-accent"
      aria-label={
        !mounted ? "Cambiar tema" : isDark ? "Activar modo claro" : "Activar modo oscuro"
      }
    >
      <Sun className="size-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute size-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  )
}
