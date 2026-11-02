// src/app/cuestionario/page.tsx
import { Suspense } from 'react'
import QuizTest from '@/components/QuizTest/QuizTest'
import { connection } from 'next/server'


export const instant = false;

export default async function Cuestionario() {
  // Fuerza el comportamiento dinámico en tiempo de ejecución
  await connection()

  return (
    <main className="flex flex-1 flex-col items-center bg-background px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-10 w-full max-w-3xl text-center">
        <p className="mx-auto mb-4 inline-flex rounded-full bg-chart-2 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-accent-foreground">
          Cuestionarios
        </p>
        <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
          Responde a todas las preguntas y recibe la corrección al instante cuando cometas un error.
        </p>
      </div>

      <Suspense fallback={<div className="text-muted-foreground">Cargando test desde la base de datos...</div>}>
        <QuizTest />
      </Suspense>
    </main>
  )
}