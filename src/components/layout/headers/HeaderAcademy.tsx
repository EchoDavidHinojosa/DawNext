'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const links = [
  { href: '/cuestionario', label: 'Cuestionario' },
  { href: '/rutas', label: 'Rutas' },
  { href: '/comunidad', label: 'Comunidad' },
  { href: '/contacto', label: 'Contacto' },
]

export default function HeaderAcademy() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/15 bg-primary text-primary-foreground ">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setIsOpen(false)}>
          <span className="flex size-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 font-mono text-lg font-bold backdrop-blur-sm transition-transform group-hover:scale-105">
            &lt;/&gt;
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            DevAcademy<span className="opacity-75">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 text-sm font-medium md:flex" aria-label="Navegación principal">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-lg px-4 py-2 transition-colors hover:bg-white/10">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="hidden rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-accent/85 sm:inline-flex">
            Área Privada
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 transition-colors hover:bg-white/20 md:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav id="mobile-navigation" className="border-t border-white/15 bg-primary px-4 py-3 md:hidden" aria-label="Navegación móvil">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-white/10" onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/dashboard" className="mt-2 inline-flex justify-center rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground sm:hidden" onClick={() => setIsOpen(false)}>
              Área Privada
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
