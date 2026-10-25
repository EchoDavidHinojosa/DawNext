// src/components/FlashCard/FlashcardTest.tsx
import FlashcardTestClient, { Subject } from './FlashcardTestClient'
import path from 'path'
import fs from 'fs/promises'

type FlashcardTestProps = {
  fileNames: string[]
}

export default async function FlashcardTest({ fileNames }: FlashcardTestProps) {
  const loadedSubjects = await Promise.all(
    fileNames.map(async (fileName) => {
      const filePath = path.join(process.cwd(), 'public', fileName)
      const fileContent = await fs.readFile(filePath, 'utf-8')
      const parsed = JSON.parse(fileContent)
      
      // Si el JSON contiene una lista [ ... ], devolvemos la lista. Si es un solo objeto, lo envolvemos en un array.
      return Array.isArray(parsed) ? parsed : [parsed]
    })
  )

  // Usamos .flat() para convertir [[Subject]] en un array simple [Subject]
  const subjects: Subject[] = loadedSubjects.flat()

  return <FlashcardTestClient subjects={subjects} />
}