// src/components/QuizTest/QuizTest.tsx
import QuizTestClient from './QuizTestClient'
import { createClient } from '@/lib/supabase/server'

type QuizFile = Record<string, Record<string, any>>

export default async function QuizTest() {
  const supabase = await createClient()

  // 1. Consultar directamente los registros de tipo 'test' en Supabase
  const { data: temarioList, error } = await supabase
    .from('temario')
    .select('contenido')
    .eq('tipo', 'cuestionario') // Filtra solo los registros de tipo 'cuestionario'

  if (error) {
    console.error('Error al cargar los cuestionarios desde Supabase:', error.message)
  }

  const subjectsMap: Record<string, { id: string; title: string; questions: any[] }[]> = {}

  // 2. Procesar todos los JSONs recuperados de la base de datos
  if (temarioList) {
    temarioList.forEach((item, index) => {
      const file = item.contenido as QuizFile
      if (!file || typeof file !== 'object') return

      // Recorremos cada asignatura del JSON
      for (const [subjectName, topicsObj] of Object.entries(file)) {
        if (!subjectsMap[subjectName]) {
          subjectsMap[subjectName] = []
        }

        // Recorremos los temas de esa asignatura
        for (const [topicTitle, questions] of Object.entries(topicsObj)) {
          subjectsMap[subjectName].push({
            id: `db-${index}-${subjectName}-${topicTitle}`,
            title: topicTitle,
            questions: questions as any[],
          })
        }
      }
    })
  }

  const subjects: any[] = Object.entries(subjectsMap).map(([name, topics]) => ({
    name,
    topics,
  }))

  return <QuizTestClient subjects={subjects} />
}