'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, CheckCircle2, ChevronRight, RotateCcw, Trophy, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export type QuizQuestion = {
  id: number
  enunciado: string
  opciones: string[]
  respuestaCorrecta: number
}

export type QuizTopic = {
  id: string
  title: string
  questions: QuizQuestion[]
}

export type Subject = {
  name: string
  topics: QuizTopic[]
}

type QuizTestClientProps = {
  subjects: Subject[]
}

export default function QuizTestClient({ subjects }: QuizTestClientProps) {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)
  const [selectedTopic, setSelectedTopic] = useState<QuizTopic | null>(null)

  const questions = selectedTopic?.questions ?? []
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = questions[current]
  const hasAnswered = selected !== null
  const isCorrect = selected === question?.respuestaCorrecta

  function chooseAnswer(option: number) {
    if (hasAnswered) return
    setSelected(option)
    if (option === question.respuestaCorrecta) setCorrectAnswers((score) => score + 1)
  }

  function backToSubjects() {
    setSelectedSubject(null)
    setSelectedTopic(null)
    restart()
  }

  function backToTopics() {
    setSelectedTopic(null)
    restart()
  }

  function nextQuestion() {
    if (current === questions.length - 1) {
      setFinished(true)
      return
    }
    setCurrent((value) => value + 1)
    setSelected(null)
  }

  function restart() {
    setCurrent(0)
    setSelected(null)
    setCorrectAnswers(0)
    setFinished(false)
  }

  // PASO 1: Selección de Asignatura
  if (!selectedSubject) {
    return (
      <section className="w-full max-w-5xl" aria-labelledby="subjects-title">
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Plataforma de estudio</p>
          <h1 id="subjects-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Selecciona una asignatura</h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Escoge la materia en la que deseas poner a prueba tus conocimientos.</p>
        </div>
        {subjects.length ? (
          <div className="grid gap-5 sm:grid-cols-2">
            {subjects.map((subject, index) => (
              <button
                key={subject.name}
                type="button"
                onClick={() => setSelectedSubject(subject)}
                className="academy-card group flex min-h-48 flex-col justify-between p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
              >
                <div>
                  <span className="mb-5 flex size-11 items-center justify-center rounded-2xl bg-secondary text-lg font-bold text-ring">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-2xl font-bold text-foreground group-hover:text-primary">{subject.name}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{subject.topics.length} temas disponibles</p>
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

  // PASO 2: Selección de Tema dentro de la Asignatura
  if (!selectedTopic) {
    return (
      <section className="w-full max-w-5xl" aria-labelledby="topics-title">
        <div className="mb-4">
          <Button variant="ghost" size="sm" onClick={backToSubjects}>
            <ArrowLeft className="size-4" />
            Cambiar de asignatura
          </Button>
        </div>
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">{selectedSubject.name}</p>
          <h1 id="topics-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Selecciona un tema</h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Escoge el tema que quieres practicar hoy.</p>
        </div>
        {selectedSubject.topics.length ? (
          <div className="grid gap-5 sm:grid-cols-2">
            {selectedSubject.topics.map((topic, index) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className="academy-card group flex min-h-48 flex-col justify-between p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
              >
                <div>
                  <span className="mb-5 flex size-11 items-center justify-center rounded-2xl bg-secondary text-lg font-bold text-secondary-foreground">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-2xl font-bold text-foreground group-hover:text-primary">{topic.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{topic.questions.length} preguntas disponibles</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Empezar cuestionario <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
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

  // PASO 3: Resultados del Cuestionario
  if (finished) {
    const finalPercentage = Math.round((correctAnswers / questions.length) * 100)
    return (
      <section className="academy-card mx-auto w-full max-w-3xl overflow-hidden text-center">
        <div className="bg-primary px-6 py-12 text-primary-foreground sm:px-12">
          <Trophy className="mx-auto mb-4 size-12" aria-hidden="true" />
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground/75">Test completado</p>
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
              {correctAnswers}<span className="text-2xl text-muted-foreground">/{questions.length}</span>
            </p>
          </div>
        </div>
        <div className="px-6 pb-8 sm:px-10 flex justify-center gap-4">
          <Button size="lg" onClick={restart}>
            <RotateCcw aria-hidden="true" />
            Repetir test
          </Button>
          <Button size="lg" variant="outline" onClick={backToTopics}>
            Elegir otro tema
          </Button>
        </div>
      </section>
    )
  }

  // PASO 4: Ejecución del Cuestionario con Momonga a la derecha
  return (
    <section className="w-full max-w-4xl" aria-labelledby="quiz-title">
      <div className="mb-4">
        <Button variant="ghost" size="sm" onClick={backToTopics}>
          <ArrowLeft className="size-4" />
          Cambiar de tema
        </Button>
      </div>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">{selectedTopic.title}</p>
          <h1 id="quiz-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Comprueba lo que sabes</h1>
        </div>
        <span className="shrink-0 rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-secondary-foreground">
          {current + 1} / {questions.length}
        </span>
      </div>

      <div className="mb-6 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={current + 1} aria-label="Progreso del test">
        <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
      </div>

      <article className="academy-card p-5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_220px] lg:items-center">
          
          {/* Columna Izquierda: Pregunta, Opciones y Retroalimentación */}
          <div>
            <p className="mb-6 text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">{question.enunciado}</p>
            <div className="space-y-3" role="radiogroup" aria-label="Opciones de respuesta">
              {question.opciones.map((option, index) => {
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
                {current === questions.length - 1 ? 'Ver resultado' : 'Siguiente pregunta'}
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Columna Derecha: Imagen dinámica de Momonga */}
          <div className="flex flex-col items-center justify-center border-t pt-6 lg:border-t-0 lg:pt-0">
            {hasAnswered ? (
              <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-300">
                <Image
                  src={isCorrect ? '/momongaFeliz.png' : '/momongaTriste.png'}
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
                  src="/momongaLeyendo.png"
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