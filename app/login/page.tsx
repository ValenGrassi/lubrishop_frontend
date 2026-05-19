import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      {/* Top bar */}
      <header className="w-full border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-4 md:px-6">
          <Button asChild variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
            <Link href="/">
              <ArrowLeft className="size-4" />
              <span>Volver</span>
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center gap-3">
            <div className="relative h-20 w-32">
              <Image
                src="/lubricar-logo.jpg"
                alt="Lubricar"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          <Card className="border-border shadow-md">
            <CardHeader className="space-y-1 border-b border-border pb-6 text-center">
              <CardTitle className="text-2xl font-bold text-balance text-foreground">
                Acceso al sistema
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Solo para personal autorizado de Lubricar
              </p>
            </CardHeader>
            <CardContent className="space-y-5 p-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="nombre@lubricar.com"
                  className="h-12 text-base"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium">
                  Contraseña
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="h-12 text-base"
                />
              </div>

              <Button asChild size="lg" className="h-12 w-full text-base font-semibold">
                <Link href="/buscar">Ingresar</Link>
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                ¿Problemas para acceder? Contactá al administrador.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Lubricar. Todos los derechos reservados.
      </footer>
    </div>
  )
}
