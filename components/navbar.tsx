import Link from "next/link"
import Image from "next/image"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="/buscar" className="flex items-center gap-3">
            <div className="relative h-12 w-24 md:h-14 md:w-28">
            <Image
              src="/lubricentro-logo.png"
              alt="Lubricentro 208"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="hidden flex-col leading-tight sm:flex">
            <span className="text-base font-bold text-primary">Service Tracker</span>
            <span className="text-xs text-muted-foreground">Lubricentro 208</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Button asChild variant="ghost" className="text-sm font-medium">
            <Link href="/buscar">Buscar</Link>
          </Button>
          <Button asChild variant="ghost" className="text-sm font-medium">
            <Link href="/nuevo">Nuevo service</Link>
          </Button>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex cursor-pointer items-center gap-2 rounded-full p-1 transition-colors hover:bg-accent">
              <Avatar className="h-9 w-9 border-2 border-primary">
                <AvatarFallback className="bg-primary text-sm font-semibold text-primary-foreground">
                  AD
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Admin</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/buscar">Buscar service</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/nuevo">Nuevo service</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/login">Cerrar sesión</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
