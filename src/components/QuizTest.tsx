import { readFile } from 'node:fs/promises'
import path from 'node:path'
import QuizTestClient, { type QuizQuestion } from './QuizTestClient'

type QuizFile = Record<string, Record<string, QuizQuestion[]>>

type QuizTestProps = {
  /** Ruta relativa dentro de public, por ejemplo: "Prueba.json" */
  fileName: string
}

export default async function QuizTest({ fileName }: QuizTestProps) {
  const filePath = path.join(process.cwd(), 'public', fileName)
  const file = JSON.parse(await readFile(filePath, 'utf8')) as QuizFile
  const questions = Object.values(file).flatMap((subject) =>
    Object.values(subject).flat(),
  )

  return <QuizTestClient questions={questions} />
}
