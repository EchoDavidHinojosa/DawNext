import { useState } from 'react'

export type QuizTopic = {
  id: string
  title: string
  questions: any[]
  imagenUrl?: string | null
  imagenUrlFalse?: string | null
}

export type Subject = {
  name: string
  topics: QuizTopic[]
}

export function useQuizSelection() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)
  const [selectedTopic, setSelectedTopic] = useState<QuizTopic | null>(null)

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