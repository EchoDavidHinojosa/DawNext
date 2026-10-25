import Image from 'next/image'
import { ArrowLeft, Home, Sparkles } from 'lucide-react'

import { ButtonLink } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="relative isolate flex flex-1 items-center justify-center overflow-hidden px-6 py-10 sm:px-8 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[min(80vw,42rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
       

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-primary">
          Error 404
        </p>
        <h1 className="max-w-xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Parece que tomamos un desvío
        </h1>
        <p className="mt-5 max-w-lg text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
          La página que buscas no está aquí. No pasa nada: podemos llevarte de vuelta a un lugar conocido.
        </p>
         <div className="relative flex size-28 items-center justify-center sm:size-50">
          <Image
            src="/momongaVolando.png"
            alt="Momonga volando"
            width={500}
            height={500}
            className="size-full object-contain"
            priority
          />
        </div>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg" variant="ghost" className="h-11 rounded-xl px-5">
            <Home data-icon="inline-start" />
            Volver al inicio
          </ButtonLink>
          <ButtonLink href="/dashboard" variant="outline" size="lg" className="h-11 rounded-xl px-5">
            Explorar mi panel
            <ArrowLeft data-icon="inline-end" className="rotate-180" />
          </ButtonLink>
        </div>

        <p className="mt-10 text-sm text-muted-foreground">
          Si crees que esto es un error, intenta actualizar la página o vuelve a intentarlo más tarde.
        </p>
      </div>
    </main>
  )
}