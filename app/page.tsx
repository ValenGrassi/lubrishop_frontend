import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-background via-background to-secondary px-4 py-12">
      <div className="w-full max-w-md">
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

        <Card className="border-border shadow-lg">
          <CardHeader className="space-y-2 text-center">
            <CardTitle className="text-2xl font-bold text-balance text-primary">
              Sistema de Servicios Vehiculares
            </CardTitle>
            <p className="text-sm text-muted-foreground">Ingresá con tu cuenta de personal</p>
          </CardHeader>
          <CardContent className="space-y-5">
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
              <Input id="password" type="password" placeholder="••••••••" className="h-12 text-base" />
            </div>

            <Button asChild size="lg" className="h-12 w-full text-base font-semibold">
              <Link href="/buscar">Ingresar</Link>
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Acceso solo para personal autorizado
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
