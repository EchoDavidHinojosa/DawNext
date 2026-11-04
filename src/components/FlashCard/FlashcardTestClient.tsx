// src/components/FlashCard/FlashcardTestClient.tsx
'use client'

import { useState } from 'react'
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

  const [searchTerm, setSearchTerm] = useState('')

  // Filtrar las asignaturas según el nombre ingresado
  const filteredSubjects = subjects.filter((subject) =>
    subject.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const cards = selectedTopic?.cards ?? []
  const flashcardState = useFlashcardState(cards)

  // 1. Selección de Asignatura (con buscador por asignatura)
  if (!selectedSubject) {
    return (
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Barra de búsqueda por asignatura */}
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar asignatura por nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-ring focus:bg-ring/3 bg-background text-foreground"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm font-semibold"
            >
              ✕ Limpiar
            </button>
          )}
        </div>

        {/* Muestra las asignaturas filtradas */}
        {filteredSubjects.length === 0 ? (
          <p className="text-gray-500 text-center py-8 bg-white rounded-xl border">
            No se encontraron asignaturas que coincidan con &quot;{searchTerm}&quot;.
          </p>
        ) : (
          <FlashcardSubjectSelector 
            subjects={filteredSubjects} 
            onSelectSubject={setSelectedSubject} 
          />
        )}
      </div>
    )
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