// src/actions/user.logout.ts (o donde tengas tu acción)
'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function logoutAction() {
  const supabase = await createClient()

  // 1. Cierra la sesión en Supabase y limpia todas sus cookies automáticamente
  await supabase.auth.signOut()

  // 2. Redirige al usuario a la página de login
  redirect('/login')
}