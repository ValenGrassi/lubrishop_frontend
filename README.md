# Lubrishop — Frontend

App de **Next.js 16** (App Router) que contiene:

- **Landing** institucional en `/` — estática, sin backend. Grupo de rutas
  `app/(landing)/`, con su propio root layout, tipografías (Inter + Oswald) y
  `globals.css`. Quedó **idéntica** a la versión original.
- **Sistema** de gestión en `/sistema/*` — grupo de rutas `app/(sistema)/`, con
  su propio root layout, tema oscuro por defecto + toggle, y `globals.css`
  propio. Consume el backend por `NEXT_PUBLIC_API_URL` desde el navegador.

Al ser dos root layouts distintos, cruzar entre `/` y `/sistema` hace una carga
completa de página: los temas y tipografías quedan totalmente aislados.

## Estructura

```
app/
├── not-found.tsx            # 404 (root propio por multi-layout)
├── (landing)/
│   ├── layout.tsx           # <html> de la landing
│   ├── globals.css          # paleta + fuentes de la landing
│   └── page.tsx             # /
└── (sistema)/
    ├── layout.tsx           # <html> del sistema (ThemeProvider + Toaster)
    ├── globals.css          # paleta + fuentes del sistema
    └── sistema/
        ├── page.tsx         # /sistema           (buscar por patente)
        ├── login/page.tsx   # /sistema/login
        ├── dashboard/page.tsx      # /sistema/dashboard
        └── recontacto/page.tsx     # /sistema/recontacto

components/   # secciones de la landing + ui/ (shadcn) + navbar + theme-toggle
lib/          # site.ts (landing) · api/auth/date/recontacto/shop.ts (sistema)
services/     # authService · vehicleService · settingsService (sistema)
```

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
```

`.env`:

```
NEXT_PUBLIC_API_URL=http://localhost:4000/api   # backend local
# o la URL del backend en Render (valor por defecto del .env incluido)
```

## Build

```bash
npm run build      # genera sitio estático en out/  (output: 'export')
```
