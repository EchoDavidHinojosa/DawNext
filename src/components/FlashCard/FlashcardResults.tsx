// src/components/FlashCard/FlashcardResults.tsx
'use client'

import { RotateCcw, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

type FlashcardResultsProps = {
  onRestart: () => void
  onBackToTopics: () => void
}

export default function FlashcardResults({ onRestart, onBackToTopics }: FlashcardResultsProps) {
  return (
    <section className="academy-card mx-auto w-full max-w-3xl overflow-hidden text-center">
      <div className="bg-primary px-6 py-12 text-primary-foreground sm:px-12">
        <Sparkles className="mx-auto mb-4 size-12" aria-hidden="true" />
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground/75">¡Repaso completado!</p>
        <h2 className="text-3xl font-bold sm:text-4xl">Has repasado todo el mazo</h2>
      </div>
      <div className="p-8 sm:p-10">
        <p className="text-lg text-muted-foreground mb-6">Repasar de forma activa mejora notablemente la retención de memoria a largo plazo.</p>
        <div className="flex justify-center gap-4">
          <Button size="lg" variant="outline" onClick={onRestart}>
            <RotateCcw aria-hidden="true" />
            Repetir mazo
          </Button>
          <Button size="lg" variant="ghost" onClick={onBackToTopics}>
            Elegir otro tema
          </Button>
        </div>
      </div>
    </section>
  )
}
