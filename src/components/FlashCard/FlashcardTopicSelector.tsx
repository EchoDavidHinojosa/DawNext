// src/components/FlashCard/FlashcardTopicSelector.tsx
'use client'

import { ArrowLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Subject, FlashcardTopic } from '@/hooks/useFlashcardSelection'

type FlashcardTopicSelectorProps = {
  subject: Subject
  onSelectTopic: (topic: FlashcardTopic) => void
  onBack: () => void
}

export default function FlashcardTopicSelector({ subject, onSelectTopic, onBack }: FlashcardTopicSelectorProps) {
  return (
    <section className="w-full max-w-5xl" aria-labelledby="topics-title">
      <div className="mb-4">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="size-4" />
          Cambiar de asignatura
        </Button>
      </div>
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">{subject.name}</p>
        <h1 id="topics-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Selecciona un tema</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Escoge el mazo de tarjetas que quieres repasar.</p>
      </div>
      {subject.topics?.length ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {subject.topics.map((topic, index) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(topic)}
              className="academy-card group flex min-h-48 flex-col justify-between p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
            >
              <div>
                <span className="mb-5 flex size-11 items-center justify-center rounded-2xl bg-secondary text-lg font-bold text-secondary-foreground">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="text-2xl font-bold text-foreground group-hover:text-primary">{topic.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{topic.cards?.length ?? 0} tarjetas disponibles</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Empezar repaso <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground">No se han encontrado temas en esta asignatura.</p>
      )}
    </section>
  )
}