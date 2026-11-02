import Link from 'next/link'
import { ArrowRight, Code2, LockKeyhole, Mail } from 'lucide-react'
import loginAction from '@/actions/user/user.loginaction'

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
     
      <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-4 py-12 sm:px-6 lg:py-20">
        <section className="grid w-full items-center gap-12 lg:grid-cols-[1fr_440px] lg:gap-20">
          <div className="hidden lg:block">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold text-secondary-foreground">
              <Code2 aria-hidden="true" /> Aprende. Practica. Crece.
            </div>
            <h1 className="max-w-xl text-5xl font-extrabold tracking-tight text-primary-text xl:text-6xl">
              Tu próxima línea de código empieza aquí.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-secondary-text">
              Accede a tus cursos, sigue tus rutas de aprendizaje y convierte tus ideas en proyectos reales.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium text-secondary-text">
              <span className="rounded-full border border-border bg-card px-4 py-2">Cursos prácticos</span>
              <span className="rounded-full border border-border bg-card px-4 py-2">Rutas guiadas</span>
            </div>
          </div>

          <div className="academy-card w-full p-6 sm:p-8">
            <div className="mb-8">
              <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground md:hidden">
                <Code2 aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-primary">DevAcademy</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-card-foreground">Inicia sesión</h2>
              <p className="mt-2 text-sm text-muted-foreground">Continúa donde lo dejaste.</p>
            </div>

            <form className="flex flex-col gap-5">
              <label className="flex flex-col gap-2 text-sm font-semibold" htmlFor="email">
                Correo electrónico
                <span className="relative">
                  <Mail aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input id="email" name="email" type="email" required placeholder="tu@correo.com" className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-3 font-normal outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" />
                </span>
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold" htmlFor="password">
                Contraseña
                <span className="relative">
                  <LockKeyhole aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input id="password" name="password" type="password" required placeholder="••••••••" className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-3 font-normal outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" />
                </span>
              </label>
              <button type="submit" formAction={loginAction} className="btn-primary mt-1 h-11 w-full gap-2">
                Entrar <ArrowRight aria-hidden="true" />
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              ¿No tienes una cuenta?{' '}
              <Link href="/registros" className="font-semibold text-primary underline-offset-4 hover:underline">Regístrate aquí</Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  )//Midifico el link para que no sea accesible el registro desde el login
}
