'use server'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function loginAction(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    // Si hay un error, puedes redirigir de vuelta al login con un parámetro de error 
    // o manejarlo según prefieras. Por ahora, lo mandamos de vuelta con el mensaje.
    redirect(`/login?error=${encodeURIComponent(error.message)}`)
  }

  // Si todo sale bien, redirigimos al usuario al dashboard protegido
  redirect('/dashboard')
}