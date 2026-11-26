// src/hooks/useFlashcardSelection.ts
import { useState } from 'react'

export type Flashcard = {
  id: number
  pregunta: string
  respuesta: string
  imagen_url?: string | null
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

export function useFlashcardSelection() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)
  const [selectedTopic, setSelectedTopic] = useState<FlashcardTopic | null>(null)

  const backToSubjects = () => {
    setSelectedSubject(null)
    setSelectedTopic(null)
  }

  const backToTopics = () => {
    setSelectedTopic(null)
  }

  return {
    selectedSubject,
    selectedTopic,
    setSelectedSubject,
    setSelectedTopic,
    backToSubjects,
    backToTopics,
  }
}
