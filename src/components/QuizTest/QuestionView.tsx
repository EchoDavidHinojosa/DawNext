// src/components/QuizTest/QuestionView.tsx
'use client'

import Image from 'next/image'
import { ArrowLeft, CheckCircle2, ChevronRight, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

type QuestionViewProps = {
  topicTitle: string
  questionsCount: number
  imagenUrl?: string | null
  imagenUrlFalse?: string | null
  quizState: {
    current: number
    selected: number | null
    question: any
    hasAnswered: boolean
    isCorrect: boolean
    chooseAnswer: (index: number) => void
    nextQuestion: () => void
  }
  onBack: () => void
}



export default function QuestionView({
  topicTitle,
  questionsCount,
  imagenUrl,
  imagenUrlFalse,
  quizState,
  onBack,
}: QuestionViewProps) {
  const {
    current,
    selected,
    question,
    hasAnswered,
    isCorrect,
    chooseAnswer,
    nextQuestion,
  } = quizState

  const happySrc = imagenUrl || '/momongaFeliz.png'
  const sadSrc = imagenUrlFalse || '/momongaTriste.png'
  return (
    <section className="w-full max-w-4xl" aria-labelledby="quiz-title">
      <div className="mb-4">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="size-4" />
          Cambiar de tema
        </Button>
      </div>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-chart-5">{topicTitle}</p>
          <h1 id="quiz-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Comprueba lo que sabes</h1>
        </div>
        <span className="shrink-0 rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-ring">
          {current + 1} / {questionsCount}
        </span>
      </div>

      <div className="mb-6 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={questionsCount} aria-valuenow={current + 1} aria-label="Progreso del test">
        <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${((current + 1) / questionsCount) * 100}%` }} />
      </div>

      <article className="academy-card p-5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_220px] lg:items-center">
          
          <div>
            <p className="mb-6 text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">{question.enunciado}</p>
            <div className="space-y-3" role="radiogroup" aria-label="Opciones de respuesta">
              {question.opciones.map((option: string, index: number) => {
                const isSelected = selected === index
                const isRight = question.respuestaCorrecta === index
                const stateClass = !hasAnswered
                  ? 'border-border hover:border-primary hover:bg-secondary/60'
                  : isRight
                    ? 'border-primary bg-secondary'
                    : isSelected
                      ? 'border-destructive bg-destructive/10'
                      : 'border-border opacity-65'
                return (
                  <button
                    key={`${question.id}-${index}`}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={hasAnswered}
                    onClick={() => chooseAnswer(index)}
                    className={`flex w-full items-start gap-3 rounded-xl border-2 p-4 text-left transition-all ${stateClass}`}
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-bold text-muted-foreground">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="pt-0.5 text-sm leading-relaxed text-foreground sm:text-base">{option}</span>
                    {hasAnswered && isRight && <CheckCircle2 className="ml-auto mt-0.5 size-5 shrink-0 text-primary" aria-label="Respuesta correcta" />}
                    {hasAnswered && isSelected && !isRight && <XCircle className="ml-auto mt-0.5 size-5 shrink-0 text-destructive" aria-label="Respuesta incorrecta" />}
                  </button>
                )
              })}
            </div>

            {hasAnswered && (
              <div className={`mt-6 rounded-xl p-4 ${isCorrect ? 'bg-secondary' : 'bg-destructive/10'}`} role="status">
                <p className="font-semibold">{isCorrect ? '¡Correcto!' : 'Respuesta incorrecta'}</p>
                {!isCorrect && (
                  <p className="mt-1 text-sm text-foreground">
                    La opción correcta es: <strong>{question.opciones[question.respuestaCorrecta]}</strong>
                  </p>
                )}
              </div>
            )}

            <div className="mt-7 flex justify-end">
              <Button variant="ghost" size="lg" disabled={!hasAnswered} onClick={nextQuestion}>
                {current === questionsCount - 1 ? 'Ver resultado' : 'Siguiente pregunta'}
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Columna Derecha: Momonga */}
          <div className="flex flex-col items-center justify-center border-t pt-6 lg:border-t-0 lg:pt-0">
            {hasAnswered ? (
              <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-300">
                <Image
                  src={isCorrect ? happySrc : sadSrc}
                  alt={isCorrect ? 'Momonga feliz' : 'Momonga triste'}
                  width={160}
                  height={160}
                  className="object-contain drop-shadow-md"
                  priority
                />
                <span className={`mt-3 text-sm font-bold ${isCorrect ? 'text-primary' : 'text-destructive'}`}>
                  {isCorrect ? '¡Genial!' : '¡Oh no!'}
                </span>
              </div>
            ) : (
              <div className="hidden lg:flex flex-col items-center opacity-40">
                <Image
                  src={imagenUrl || '/momongaLeyendo.png'}
                  alt="Momonga esperando"
                  width={120}
                  height={120}
                  className="object-contain grayscale"
                />
                <span className="mt-3 text-xs font-medium text-muted-foreground text-center">
                  Elige una opción
                </span>
              </div>
            )}
          </div>
        </div>
      </article>
    </section>
  )
}