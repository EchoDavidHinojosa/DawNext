// src/components/QuizTest/QuizResults.tsx
'use client'

import { RotateCcw, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'

type QuizResultsProps = {
  correctAnswers: number
  totalQuestions: number
  onRestart: () => void
  onBackToTopics: () => void
}

export default function QuizResults({
  correctAnswers,
  totalQuestions,
  onRestart,
  onBackToTopics,
}: QuizResultsProps) {
  const finalPercentage = Math.round((correctAnswers / totalQuestions) * 100)

  return (
    <section className="academy-card mx-auto w-full max-w-3xl overflow-hidden text-center">
      <div className="bg-primary px-6 py-12 text-primary-foreground sm:px-12">
        <Trophy className="mx-auto mb-4 size-12" aria-hidden="true" />
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground/75">
          Test completado
        </p>
        <h2 className="text-3xl font-bold sm:text-4xl">Este es tu resultado</h2>
      </div>
      <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-10">
        <div className="rounded-2xl bg-secondary p-6">
          <p className="text-sm font-medium text-secondary-foreground">Porcentaje de acierto</p>
          <p className="mt-2 text-5xl font-bold text-foreground">{finalPercentage}%</p>
        </div>
        <div className="rounded-2xl bg-muted p-6">
          <p className="text-sm font-medium text-muted-foreground">Preguntas correctas</p>
          <p className="mt-2 text-5xl font-bold text-foreground">
            {correctAnswers}<span className="text-2xl text-muted-foreground">/{totalQuestions}</span>
          </p>
        </div>
      </div>
      <div className="px-6 pb-8 sm:px-10 flex justify-center gap-4">
        <Button size="lg" onClick={onRestart}>
          <RotateCcw aria-hidden="true" />
          Repetir test
        </Button>
        <Button size="lg" variant="outline" onClick={onBackToTopics}>
          Elegir otro tema
        </Button>
      </div>
    </section>
  )
}