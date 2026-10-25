import { Suspense } from 'react'
import QuizTest from '@/components/QuizTest/QuizTest'

const names = ["Planificacion.json", "Prueba2Asign.json", "EC.json"]//En un futo tengo que sustituir esto por una llamada a una api.


export default function Cuestionario() {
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
      
      {}
      <Suspense fallback={<div>Cargando test...</div>}>
        <QuizTest fileNames={names} />
      </Suspense>
    </main>
  )
}
