// src/components/FlashCard/FlashcardTestClient.tsx
'use client'

import { useFlashcardSelection, Subject } from '@/hooks/useFlashcardSelection'
import { useFlashcardState } from '@/hooks/useFlashcardState'

import FlashcardSubjectSelector from './FlashcardSubjectSelector'
import FlashcardTopicSelector from './FlashcardTopicSelector'
import FlashcardResults from './FlashcardResults'
import FlashcardView from './FlashcardView'

type FlashcardTestClientProps = {
  subjects: Subject[]
}

export default function FlashcardTestClient({ subjects }: FlashcardTestClientProps) {
  const {
    selectedSubject,
    selectedTopic,
    setSelectedSubject,
    setSelectedTopic,
    backToSubjects,
    backToTopics,
  } = useFlashcardSelection()

  const cards = selectedTopic?.cards ?? []
  const flashcardState = useFlashcardState(cards)

  // 1. Selección de Asignatura
  if (!selectedSubject) {
    return <FlashcardSubjectSelector subjects={subjects} onSelectSubject={setSelectedSubject} />
  }

  // 2. Selección de Tema
  if (!selectedTopic) {
    return (
      <FlashcardTopicSelector 
        subject={selectedSubject} 
        onSelectTopic={setSelectedTopic} 
        onBack={backToSubjects} 
      />
    )
  }

  // 3. Resultados al terminar el mazo
  if (flashcardState.finished) {
    return (
      <FlashcardResults 
        onRestart={flashcardState.restart} 
        onBackToTopics={backToTopics} 
      />
    )
  }

  // 4. Visualización y Giro de la Flashcard
  return (
    <FlashcardView 
      selectedTopic={selectedTopic}
      cardsCount={cards.length}
      flashcardState={flashcardState}
      onBack={backToTopics}
    />
  )
}