import { Suspense } from 'react'
import QuizTest from '@/components/QuizTest'

export default function Cuestionario() {
  return (
    <main className="flex flex-1 flex-col items-center bg-background px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-10 w-full max-w-3xl text-center">
        <p className="mx-auto mb-4 inline-flex rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-accent-foreground">
          Planificación y control estratégicos
        </p>
        <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
          Responde a todas las preguntas y recibe la corrección al instante cuando cometas un error.
        </p>
      </div>
      
      {/* Wrap QuizTest with Suspense */}
      <Suspense fallback={<div>Cargando test...</div>}>
        <QuizTest fileNames={[ "Prueba.json","Tema2.json", "Tema3.json"]} />
      </Suspense>
    </main>
  )
}
