// src/components/FlashCard/FlashcardTest.tsx
import FlashcardTestClient from './FlashcardTestClient'
import { createClient } from '@/lib/supabase/server'

export default async function FlashcardTest() {
  const supabase = await createClient()

  // 1. Consultar directamente los registros de tipo 'flashcard' en Supabase
  const { data: temarioList, error } = await supabase
    .from('temario')
    .select('contenido')
    .eq('tipo', 'flashcard')

  if (error) {
    console.error('Error al cargar las flashcards desde Supabase:', error.message)
  }

  // 2. Cada 'contenido' es un array de asignaturas almacenado en el JSONB
  // Usamos .map y .flat() para unificar todas las asignaturas en un único array simple
  const loadedSubjects = temarioList?.map((item) => item.contenido) || []
  const subjects: any[] = loadedSubjects.flat()

  return <FlashcardTestClient subjects={subjects} />
}