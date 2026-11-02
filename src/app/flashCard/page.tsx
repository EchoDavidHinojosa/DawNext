// src/app/flashCard/page.tsx
import { Suspense } from 'react'
import FlashcardTest from '@/components/FlashCard/FlashcardTest'
import { connection } from 'next/server'


export const instant = false;

export default async function FlashCardPage() {
  // Forzar la conexión dinámica para evitar el prerenderizado estático y el conflicto con Date.now()
  await connection()

  return (
    <main className="flex flex-1 flex-col items-center bg-background px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-10 w-full max-w-3xl text-center">
        <p className="mx-auto mb-4 inline-flex rounded-full bg-chart-2 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-accent-foreground">
          Tarjetas de Memoria
        </p>
        <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
          Repasa conceptos clave mediante el volteo de tarjetas y mejora tu retención activa a largo plazo.
        </p>
      </div>

      <Suspense fallback={<div className="text-muted-foreground">Cargando flashcards desde la base de datos...</div>}>
        <FlashcardTest />
      </Suspense>
    </main>
  )
}
