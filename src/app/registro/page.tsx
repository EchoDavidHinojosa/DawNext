'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Code2, LockKeyhole, Mail } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'





export default  function RegistroPage() {
    
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [loading, setLoading] = useState(false)
  
  const router = useRouter()
  const supabase = createClient()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')
    setLoading(true)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
      emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    })

    setLoading(false)

    if (error) {
      setErrorMsg(error.message)
    } else {
      setSuccessMsg('¡Cuenta creada con éxito! Redirigiendo...')
      setTimeout(() => {
        router.push('/dashboard')
        router.refresh()
      }, 2000)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-4 py-12 sm:px-6 lg:py-20">
        <section className="grid w-full items-center gap-12 lg:grid-cols-[1fr_440px] lg:gap-20">
          
          {/* Columna Izquierda: Mensaje de Bienvenida */}
          <div className="hidden lg:block">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold text-secondary-foreground">
              <Code2 aria-hidden="true" /> Empieza hoy gratis
            </div>
            <h1 className="max-w-xl text-5xl font-extrabold tracking-tight text-primary-text xl:text-6xl">
              Crea tu cuenta y potencia tu aprendizaje.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-secondary-text">
              Regístrate para acceder a cuestionarios, flashcards interactivas y gestionar tus rutas de estudio personalizadas.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium text-secondary-text">
              <span className="rounded-full border border-border bg-card px-4 py-2">Acceso instantáneo</span>
              <span className="rounded-full border border-border bg-card px-4 py-2">Seguro y rápido</span>
            </div>
          </div>

          {/* Columna Derecha: Formulario de Registro */}
          <div className="academy-card w-full p-6 sm:p-8 bg-card border border-border rounded-2xl shadow-lg">
            <div className="mb-8">
              <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground md:hidden">
                <Code2 aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-primary">DevAcademy</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-card-foreground">Crear una cuenta</h2>
              <p className="mt-2 text-sm text-muted-foreground">Completa tus datos para empezar.</p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 text-sm text-red-600 bg-red-100 dark:bg-destructive/50 dark:text-red-400 rounded-xl">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="mb-4 p-3 text-sm text-green-600 bg-green-100 dark:bg-green-950/50 dark:text-green-400 rounded-xl">
                {successMsg}
              </div>
            )}

            <form onSubmit={handleSignUp} className="flex flex-col gap-5">
              <label className="flex flex-col gap-2 text-sm font-semibold" htmlFor="email">
                Correo electrónico
                <span className="relative">
                  <Mail aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                  <input 
                    id="email" 
                    name="email" 
                    type="email" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com" 
                    className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-3 font-normal outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" 
                  />
                </span>
              </label>

              <label className="flex flex-col gap-2 text-sm font-semibold" htmlFor="password">
                Contraseña
                <span className="relative">
                  <LockKeyhole aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
                  <input 
                    id="password" 
                    name="password" 
                    type="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••" 
                    className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-3 font-normal outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" 
                  />
                </span>
              </label>

              <button 
                type="submit" 
                disabled={loading}
                className="btn-primary mt-1 h-11 w-full gap-2 flex items-center justify-center bg-primary text-primary-foreground font-medium rounded-xl hover:opacity-95 transition"
              >
                {loading ? 'Registrando...' : <>Registrarse <ArrowRight aria-hidden="true" className="size-4" /></>}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              ¿Ya tienes una cuenta?{' '}
              <Link href="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
                Inicia sesión
              </Link>
            </p>
          </div>

        </section>
      </main>
    </div>
  )
}