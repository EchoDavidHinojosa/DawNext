'use client'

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

  const questions = selectedTopic?.questions ?? []
  
  const quizState = useQuizState(questions)

  // Paso 1: Selección de Asignatura
  if (!selectedSubject) {
    return <SubjectSelector subjects={subjects} onSelectSubject={setSelectedSubject} />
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
      quizState={quizState}
      onBack={backToTopics}
    />
  )
}