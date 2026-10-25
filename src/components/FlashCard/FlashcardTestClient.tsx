'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ChevronRight, RotateCcw, RotateCw, Sparkles, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'

export type Flashcard = {
  id: number
  pregunta: string
  respuesta: string
}

export type FlashcardTopic = {
  id: string
  title: string
  cards: Flashcard[]
}

export type Subject = {
  name: string
  topics: FlashcardTopic[]
}

type FlashcardTestClientProps = {
  subjects: Subject[]
}

export default function FlashcardTestClient({ subjects }: FlashcardTestClientProps) {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)
  const [selectedTopic, setSelectedTopic] = useState<FlashcardTopic | null>(null)

  const cards = selectedTopic?.cards ?? []
  const [current, setCurrent] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [finished, setFinished] = useState(false)

  const card = cards[current]

  function handleFlip() {
    setIsFlipped(!isFlipped)
  }

  function nextCard() {
    setIsFlipped(false)
    if (current === cards.length - 1) {
      setFinished(true)
      return
    }
    setCurrent((value) => value + 1)
  }

  function prevCard() {
    if (current === 0) return
    setIsFlipped(false)
    setCurrent((value) => value - 1)
  }

  function restart() {
    setCurrent(0)
    setIsFlipped(false)
    setFinished(false)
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

  // PASO 1: Selección de Asignatura
  if (!selectedSubject) {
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

  // PASO 2: Selección de Tema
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
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Escoge el mazo de tarjetas que quieres repasar.</p>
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
                  <p className="mt-2 text-sm text-muted-foreground">{topic.cards.length} tarjetas disponibles</p>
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

  // PASO 3: Resultados al terminar el mazo
  if (finished) {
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
            <Button size="lg" onClick={restart}>
              <RotateCcw aria-hidden="true" />
              Repetir mazo
            </Button>
            <Button size="lg" variant="outline" onClick={backToTopics}>
              Elegir otro tema
            </Button>
          </div>
        </div>
      </section>
    )
  }

  // PASO 4: Visualización y Giro de la Flashcard + Momonga
  return (
    <section className="w-full max-w-4xl" aria-labelledby="flashcard-title">
      <div className="mb-4">
        <Button variant="ghost" size="sm" onClick={backToTopics}>
          <ArrowLeft className="size-4" />
          Cambiar de tema
        </Button>
      </div>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">{selectedTopic.title}</p>
          <h1 id="flashcard-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Tarjeta de memoria</h1>
        </div>
        <span className="shrink-0 rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-secondary-foreground">
          {current + 1} / {cards.length}
        </span>
      </div>

      <div className="mb-6 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={cards.length} aria-valuenow={current + 1} aria-label="Progreso del repaso">
        <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${((current + 1) / cards.length) * 100}%` }} />
      </div>

      <article className="academy-card p-5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_220px] lg:items-center">
          
          {/* Columna Izquierda: Tarjeta interactiva */}
          <div className="flex flex-col items-center">
            
            {/* Caja de la tarjeta con efecto de volteo visual o transición */}
            <div 
              onClick={handleFlip}
              className={`w-full min-h-[240px] flex flex-col justify-between cursor-pointer rounded-2xl border-2 p-6 sm:p-8 text-center transition-all duration-300 shadow-sm ${
                isFlipped 
                  ? 'border-primary bg-primary/5 text-foreground' 
                  : 'border-border bg-card hover:border-primary/50 text-foreground'
              }`}
            >
              <div className="flex justify-between items-center w-full text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span>{isFlipped ? '💡 Respuesta (Reverso)' : '❓ Pregunta (Frente)'}</span>
                <span className="flex items-center gap-1"><RotateCw className="size-3.5" /> Click para voltear</span>
              </div>

              <div className="my-8">
                <p className="text-xl sm:text-2xl font-semibold leading-relaxed">
                  {isFlipped ? card.respuesta : card.pregunta}
                </p>
              </div>

              <div className="text-xs text-muted-foreground">
                Haz clic en cualquier parte de la tarjeta para ver el {isFlipped ? 'frente' : 'reverso'}
              </div>
            </div>

            {/* Controles de navegación */}
            <div className="mt-6 flex items-center justify-between w-full">
              <Button variant="outline" onClick={prevCard} disabled={current === 0}>
                Anterior
              </Button>
              <Button onClick={nextCard} size="lg">
                {current === cards.length - 1 ? 'Finalizar repaso' : 'Siguiente tarjeta'}
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>

          </div>

          {/* Columna Derecha: Momonga acompañando */}
          <div className="flex flex-col items-center justify-center border-t pt-6 lg:border-t-0 lg:pt-0">
            <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-300">
              <Image
                src={isFlipped ? '/momongaFeliz.png' : '/momongaLeyendo.png'}
                alt="Momonga estudiando"
                width={150}
                height={150}
                className="object-contain drop-shadow-md"
                priority
              />
              <span className="mt-3 text-sm font-bold text-primary">
                {isFlipped ? '¡Memoria activa!' : 'Piensa la respuesta...'}
              </span>
            </div>
          </div>

        </div>
      </article>
    </section>
  )
}