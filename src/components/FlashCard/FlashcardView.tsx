// src/components/FlashCard/FlashcardView.tsx
'use client'

import Image from 'next/image'
import { ArrowLeft, ChevronRight, RotateCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Flashcard, FlashcardTopic } from '@/hooks/useFlashcardSelection'

type FlashcardViewProps = {
  selectedTopic: FlashcardTopic
  cardsCount: number
  flashcardState: {
    current: number
    isFlipped: boolean
    card: Flashcard | undefined
    handleFlip: () => void
    nextCard: () => void
    prevCard: () => void
  }
  onBack: () => void
}

export default function FlashcardView({
  selectedTopic,
  cardsCount,
  flashcardState,
  onBack,
}: FlashcardViewProps) {
  const {
    current,
    isFlipped,
    card,
    handleFlip,
    nextCard,
    prevCard,
  } = flashcardState

  return (
    <section className="w-full max-w-4xl" aria-labelledby="flashcard-title">
      <div className="mb-4">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="size-4" />
          Cambiar de tema
        </Button>
      </div>

      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-chart-5">{selectedTopic.title}</p>
          <h1 id="flashcard-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Tarjeta de memoria</h1>
        </div>

        <span className="shrink-0 rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-secondary-foreground">
          {current + 1} / {cardsCount}
        </span>

      </div>

      <div className="mb-6 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={cardsCount} aria-valuenow={current + 1} aria-label="Progreso del repaso">
        <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${((current + 1) / cardsCount) * 100}%` }} />
      </div>

      <article className="academy-card p-5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_220px] lg:items-center">
          
          {/* Columna Izquierda: Tarjeta interactiva */}
          <div className="flex flex-col items-center">
            
            {/* Contenedor con perspectiva 3D */}
            <div 
              onClick={handleFlip}
              className="w-full min-h-[280px] h-auto cursor-pointer [perspective:1000px]"
            >
              <div className={`relative w-full h-full min-h-[280px] rounded-2xl transition-all duration-500 [transform-style:preserve-3d] shadow-sm ${
                isFlipped ? '[transform:rotateY(180deg)]' : ''
              }`}>
                
                {/* --- FRENTE DE LA TARJETA --- */}
                <div className={`absolute inset-0 w-full h-full flex flex-col justify-between rounded-2xl border-2 p-6 sm:p-8 text-center [backface-visibility:hidden] ${
                  isFlipped ? 'pointer-events-none' : 'border-border bg-card hover:border-primary/50 text-foreground'
                }`}>
                  <div className="flex justify-between items-center w-full text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <span>❓ Pregunta (Frente)</span>
                    <span className="flex items-center gap-1"><RotateCw className="size-3.5" /> Click para voltear</span>
                  </div>

                  <div className="my-8 flex flex-col items-center gap-4">
                    <p className="text-xl sm:text-2xl font-semibold leading-relaxed">
                      {card?.pregunta}
                    </p>
                    {card?.imagen_url && (
                      <Image src={card.imagen_url} alt="Imagen relacionada con la pregunta" width={560} height={224} unoptimized className="max-h-56 max-w-full rounded-xl object-contain" />
                    )}
                  </div>

                  <div className="text-xs text-muted-foreground">
                    Haz clic en cualquier parte de la tarjeta para ver el reverso
                  </div>
                </div>

                {/* --- REVERSO DE LA TARJETA --- */}
                <div className={`absolute inset-0 w-full h-full flex flex-col justify-between rounded-2xl border-2 p-6 sm:p-8 text-center [backface-visibility:hidden] [transform:rotateY(180deg)] ${
                  !isFlipped ? 'pointer-events-none' : 'border-primary bg-primary/5 text-foreground'
                }`}>
                  <div className="flex justify-between items-center w-full text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <span>💡 Respuesta (Reverso)</span>
                    <span className="flex items-center gap-1"><RotateCw className="size-3.5" /> Click para voltear</span>
                  </div>

                  <div className="my-8">
                    <p className="text-xl sm:text-2xl font-semibold leading-relaxed">
                      {card?.respuesta}
                    </p>
                  </div>

                  <div className="text-xs text-muted-foreground">
                    Haz clic en cualquier parte de la tarjeta para ver el frente
                  </div>
                </div>

              </div>
            </div>

            {/* Controles de navegación */}
            <div className="mt-6 flex items-center justify-between w-full">
              <Button variant="ghost" onClick={prevCard} disabled={current === 0}>
                Anterior
              </Button>
              <Button onClick={nextCard} size="lg" variant="ghost">
                {current + 1 === cardsCount ? 'Finalizar repaso' : 'Siguiente tarjeta'}
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>

          </div>

          {/* Columna Derecha: Momonga */}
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
              <span className="mt-3 text-sm font-bold text-chart-5">
                {isFlipped ? '¡Memoria activa!' : 'Piensa la respuesta...'}
              </span>
            </div>
          </div>

        </div>
      </article>
    </section>
  )
}
