import type { Metadata, Viewport } from "next"
import { Inter, Oswald } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Lubrishop | Cambio de aceite rápido en San Justo",
  description:
    "Lubricentro Lubrishop — Más de 25 años de experiencia en San Justo. Cambio de aceite en 15-20 minutos, lavado de motor incluido, café de cortesía y 3 cuotas sin interés.",
  keywords: [
    "lubricentro",
    "cambio de aceite",
    "San Justo",
    "Lubrishop",
    "lavado de motor",
    "service rápido",
    "aceite y filtros",
  ],
  openGraph: {
    title: "Lubrishop | Cambio de aceite rápido en San Justo",
    description:
      "Más de 25 años de experiencia. Cambio de aceite en 15-20 minutos, lavado de motor incluido y café de cortesía.",
    type: "website",
    locale: "es_AR",
  },
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#DC1F26",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${oswald.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
