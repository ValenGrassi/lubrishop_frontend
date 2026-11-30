import Link from 'next/link'

// Con múltiples root layouts (grupos (landing) y (sistema)), el not-found
// de la raíz necesita renderizar su propio <html>/<body>.
export default function NotFound() {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: '100dvh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
          background: '#0a0a0a',
          color: '#fafafa',
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <h1 style={{ fontSize: '3rem', margin: 0 }}>404</h1>
        <p style={{ opacity: 0.7, margin: 0 }}>
          No encontramos la página que buscás.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
          <Link
            href="/"
            style={{
              color: '#fafafa',
              border: '1px solid #333',
              borderRadius: '0.5rem',
              padding: '0.5rem 1rem',
              textDecoration: 'none',
            }}
          >
            Ir al inicio
          </Link>
          <Link
            href="/sistema"
            style={{
              color: '#fafafa',
              border: '1px solid #333',
              borderRadius: '0.5rem',
              padding: '0.5rem 1rem',
              textDecoration: 'none',
            }}
          >
            Ir al sistema
          </Link>
        </div>
      </body>
    </html>
  )
}
