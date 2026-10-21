
import type { Metadata, Viewport } from 'next'
import './globals.css'
import Footer from '@/components/layout/footer'
import  HeaderAcademy  from '@/components/layout/headers/HeaderAcademy'

export const metadata: Metadata = {
  title: 'DevAcademy | Aprende desarrollo web',
  description: 'Accede a tus cursos y rutas de aprendizaje en DevAcademy.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f4fbf8',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="light">
      <body className="flex min-h-screen flex-col bg-background antialiased">
        <HeaderAcademy />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        {process.env.NODE_ENV === 'production'}
      </body>
    </html>
  )
}
