import { readFile } from 'node:fs/promises'
import path from 'node:path'
import QuizTestClient, { type Subject } from './QuizTestClient'

type QuizFile = Record<string, Record<string, any>>

type QuizTestProps = {
  fileNames: string[]
}

export default async function QuizTest({ fileNames }: QuizTestProps) {
  const subjectsMap: Record<string, { id: string; title: string; questions: any[] }[]> = {}
  //Ya funciona esto, No tocar 
  for (const fileName of fileNames) {
    const filePath = path.join(process.cwd(), 'public', fileName)
    const file = JSON.parse(await readFile(filePath, 'utf8')) as QuizFile

    // Recorremos cada asignatura del JSON
    for (const [subjectName, topicsObj] of Object.entries(file)) {
      if (!subjectsMap[subjectName]) {
        subjectsMap[subjectName] = []
      }

      // Recorremos los temas de esa asignatura
      for (const [topicTitle, questions] of Object.entries(topicsObj)) {
        subjectsMap[subjectName].push({
          id: `${fileName}-${subjectName}-${topicTitle}`,
          title: topicTitle,
          questions: questions as any[],
        })
      }
    }
  }

  const subjects: Subject[] = Object.entries(subjectsMap).map(([name, topics]) => ({
    name,
    topics,
  }))

  return <QuizTestClient subjects={subjects} />
}