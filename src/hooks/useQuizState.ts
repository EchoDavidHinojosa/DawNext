
import { useEffect, useState } from 'react'

export function useQuizState(questions: any[]) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = questions[current]
  const hasAnswered = selected !== null
  const isCorrect = selected === question?.respuestaCorrecta

  const chooseAnswer = (option: number) => {
    if (hasAnswered) return
    setSelected(option)
    if (option === question.respuestaCorrecta) {
      setCorrectAnswers((score) => score + 1)
    }
  }

  useEffect(() => {
    setCurrent(0)
    setSelected(null)
    setCorrectAnswers(0)
    setFinished(false)
  }, [questions])


  const nextQuestion = () => {
    if (current === questions.length - 1) {
      setFinished(true)
      return
    }
    setCurrent((value) => value + 1)
    setSelected(null)
  }

  const restart = () => {
    setCurrent(0)
    setSelected(null)
    setCorrectAnswers(0)
    setFinished(false)
  }

  return {
    current,
    selected,
    correctAnswers,
    finished,
    question,
    hasAnswered,
    isCorrect,
    chooseAnswer,
    nextQuestion,
    restart,
  }
}