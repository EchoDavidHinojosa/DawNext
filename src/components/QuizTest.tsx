import { readFile } from 'node:fs/promises'
import path from 'node:path'
import QuizTestClient, { type QuizQuestion } from './QuizTestClient'

type QuizFile = Record<string, Record<string, QuizQuestion[]>>

type QuizTestProps = {
  /** Rutas relativas dentro de public, por ejemplo: ["Tema2.json", "Prueba.json"] */
  fileNames: string[]
}

export default async function QuizTest({ fileNames }: QuizTestProps) {
  const topics = await Promise.all(
    fileNames.map(async (fileName) => {
      const filePath = path.join(process.cwd(), 'public', fileName)
      const file = JSON.parse(await readFile(filePath, 'utf8')) as QuizFile
      const subjects = Object.values(file).flatMap((course) =>
        Object.entries(course).map(([title, questions]) => ({ title, questions })),
      )

      return subjects.map((subject) => ({
        id: `${fileName}-${subject.title}`,
        title: subject.title,
        questions: subject.questions,
      }))
    }),
  )

  return <QuizTestClient topics={topics.flat()} />
}
