import Link from 'next/link'

const footerLinks = [
  { href: '/cursos', label: 'Cursos' },
  { href: '/rutas', label: 'Rutas' },
  { href: '/comunidad', label: 'Comunidad' },
  { href: '/contacto', label: 'Contacto' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/55 text-secondary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-7 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-bold text-foreground">DevAcademy.</p>
          <p className="mt-1 text-sm text-muted-foreground">Aprende. Practica. Crece.</p>
        </div>
        <nav aria-label="Enlaces del pie de página" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm text-muted-foreground">© 2026 DevAcademy</p>
      </div>
    </footer>
  )
}
