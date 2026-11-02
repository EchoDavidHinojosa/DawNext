// app/actions/temario.ts
'use server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function crearTemario(formData: FormData) {
  // 💡 AGREGAR 'await' AQUÍ
  const cookieStore = await cookies()

  // Cliente de Supabase optimizado para Server Actions / Server Components
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // El método setAll puede fallar en Server Components puros, se ignora si es solo lectura
          }
        },
      },
    }
  )

  // 1. Obtener el usuario autenticado actual
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    throw new Error('No autorizado')
  }

  const tipo = formData.get('tipo') as 'cuestionario' | 'flashcard'
  const contenidoStr = formData.get('contenido') as string
  const contenidoJson = JSON.parse(contenidoStr) // Asegurarnos de que sea un objeto JSON válido

  // 2. Insertar en la tabla temario usando el id del usuario autenticado como creador_id
  const { data, error } = await supabase
    .from('temario')
    .insert([
      {
        tipo,
        contenido: contenidoJson,
        creador_id: user.id, // ID del usuario logueado
      },
    ])
    .select()

  if (error) {
    throw new Error(`Error al guardar: ${error.message}`)
  }

  return { success: true, data }
}