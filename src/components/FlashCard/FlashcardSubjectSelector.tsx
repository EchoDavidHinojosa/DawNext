// src/components/FlashCard/FlashcardSubjectSelector.tsx
'use client'

import { ChevronRight } from 'lucide-react'
import { Subject } from '@/hooks/useFlashcardSelection'

type FlashcardSubjectSelectorProps = {
  subjects: Subject[]
  onSelectSubject: (subject: Subject) => void
}

export default function FlashcardSubjectSelector({ subjects, onSelectSubject }: FlashcardSubjectSelectorProps) {
  return (
    <section className="w-full max-w-5xl" aria-labelledby="subjects-title">
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Sistema de Flashcards</p>
        <h1 id="subjects-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Selecciona una asignatura</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Escoge la materia para repasar con tarjetas de memoria.</p>
      </div>
      {subjects.length ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {subjects.map((subject, index) => (
            <button
              key={subject.name}
              type="button"
              onClick={() => onSelectSubject(subject)}
              className="academy-card group flex min-h-48 flex-col justify-between p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
            >
              <div>
                <span className="mb-5 flex size-11 items-center justify-center rounded-2xl bg-secondary text-lg font-bold text-ring">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="text-2xl font-bold text-foreground group-hover:text-primary">{subject.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{subject.topics?.length ?? 0} temas disponibles</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Ver temas <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground">No se han encontrado asignaturas.</p>
      )}
    </section>
  )
}