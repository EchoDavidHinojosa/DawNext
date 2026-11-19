// src/components/QuizTest/QuizTestClient.tsx
'use client'

import { useState } from 'react'
import { useQuizSelection } from '@/hooks/useQuizSelection'
import { useQuizState } from '@/hooks/useQuizState'
import { Subject } from '@/hooks/useQuizSelection'

import SubjectSelector from './SubjectSelector'
import TopicSelector from './TopicSelector'
import QuizResults from './QuizResults'
import QuestionView from './QuestionView'

type QuizTestClientProps = {
  subjects: Subject[]
}

export default function QuizTestClient({ subjects }: QuizTestClientProps) {
  const {
    selectedSubject,
    selectedTopic,
    setSelectedSubject,
    setSelectedTopic,
    backToSubjects,
    backToTopics,
  } = useQuizSelection()

  const [searchTerm, setSearchTerm] = useState('')

  // Filtrar las asignaturas según el nombre ingresado
  const filteredSubjects = subjects.filter((subject) =>
    subject.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const questions = selectedTopic?.questions ?? []
  
  const quizState = useQuizState(questions)

  // Paso 1: Selección de Asignatura (con buscador por asignatura)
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
          <SubjectSelector 
            subjects={filteredSubjects} 
            onSelectSubject={setSelectedSubject} 
          />
        )}
      </div>
    )
  }

  // Paso 2: Selección de Tema
  if (!selectedTopic) {
    return (
      <TopicSelector 
        subject={selectedSubject} 
        onSelectTopic={setSelectedTopic} 
        onBack={backToSubjects} 
      />
    )
  }

  // Paso 3: Resultados
  if (quizState.finished) {
    return (
      <QuizResults 
        correctAnswers={quizState.correctAnswers} 
        totalQuestions={questions.length} 
        onRestart={quizState.restart} 
        onBackToTopics={backToTopics} 
      />
    )
  }

  // Paso 4: Ejecución del Cuestionario
return (
    <QuestionView
      topicTitle={selectedTopic.title}
      questionsCount={questions.length}
      imagenUrl={selectedTopic.imagenUrl}
      imagenUrlFalse={selectedTopic.imagenUrlFalse}
      quizState={quizState}
      onBack={backToTopics}
    />
  )
}