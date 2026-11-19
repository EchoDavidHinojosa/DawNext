// src/components/QuizTest/QuizTest.tsx
import QuizTestClient from './QuizTestClient'
import { createClient } from '@/lib/supabase/server'

type QuizFile = Record<string, Record<string, any>>

type TemarioRow = {// implementacion de una interfaz para representar una fila de la tabla 'temario' en Supabase
  contenido: QuizFile | null
  imagen_url: string | null
  imagen_urlflase: string | null
}

type TopicItem = { //estructura que debe de segior el json de cada tema
  id: string
  title: string
  questions: any[]
  imagenUrl: string | null
  imagenUrlFalse: string | null
}

export default async function QuizTest() {
  const supabase = await createClient()

  // 1. Consultar también las nuevas columnas de imagen
  const { data, error } = await supabase
    .from('temario')
    .select('contenido, imagen_url, imagen_urlflase')
    .eq('tipo', 'cuestionario')

  if (error) {
    console.error('Error al cargar los cuestionarios desde Supabase:', error.message)
  }

  const temarioList = data as TemarioRow[] | null
  const subjectsMap: Record<string, TopicItem[]> = {}

  // 2. Procesar todos los JSONs recuperados de la base de datos
  if (temarioList) {
    temarioList.forEach((item, index) => {
      const file = item.contenido
      if (!file || typeof file !== 'object') return

      for (const [subjectName, topicsObj] of Object.entries(file)) {
        if (!subjectsMap[subjectName]) {
          subjectsMap[subjectName] = []
        }

        for (const [topicTitle, questions] of Object.entries(topicsObj)) {
          subjectsMap[subjectName].push({
            id: `db-${index}-${subjectName}-${topicTitle}`,
            title: topicTitle,
            questions: questions as any[],
            imagenUrl: item.imagen_url ?? null,
            imagenUrlFalse: item.imagen_urlflase ?? null,
          })
        }
      }
    })
  }

  const subjects = Object.entries(subjectsMap).map(([name, topics]) => ({
      name,
      topics,
    }))

    return <QuizTestClient subjects={subjects} />
  }