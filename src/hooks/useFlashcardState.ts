// src/hooks/useFlashcardState.ts
import { useState, useEffect } from 'react'
import { Flashcard } from './useFlashcardSelection'

export function useFlashcardState(cards: Flashcard[]) {
  const [current, setCurrent] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [finished, setFinished] = useState(false)

  // Resetea el progreso automáticamente cada vez que cambian las tarjetas (al cambiar de tema o volver atrás)
  useEffect(() => {
    setCurrent(0)
    setIsFlipped(false)
    setFinished(false)
  }, [cards])

  const card = cards[current]

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
  }

  const nextCard = () => {
    setIsFlipped(false)
    if (current === cards.length - 1) {
      setFinished(true)
      return
    }
    setCurrent((value) => value + 1)
  }

  const prevCard = () => {
    if (current === 0) return
    setIsFlipped(false)
    setCurrent((value) => value - 1)
  }

  const restart = () => {
    setCurrent(0)
    setIsFlipped(false)
    setFinished(false)
  }

  return {
    current,
    isFlipped,
    finished,
    card,
    handleFlip,
    nextCard,
    prevCard,
    restart,
  }
}