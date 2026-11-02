// app/dashboard/page.tsx
import { Suspense } from "react";
import { BookOpen, Database, LayoutDashboard, ShieldCheck, Users } from "lucide-react";
import ListaUsers from "@/components/dashboard/admin/listaUser";
import FlashcardJsonImporter from "@/components/dashboard/admin/FlashcardJsonImporter";
import QuizJsonImporter from "@/components/dashboard/admin/QuizJsonImporter";
import LogoutButton from "@/components/dashboard/unlogbutton";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import FlashcardPdfPromptGenerator from "@/components/dashboard/admin/TutorialFlashCard";
import QuizPdfPromptGenerator from "@/components/dashboard/admin/TutorialCuestionario";
export const instant = false;

export default async function DashboardPage() {
  await connection();
  const supabase = await createClient();

  // 1. Obtener el usuario autenticado
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    redirect("/login");
  }

  // 2. Consultar su rol en la tabla 'perfiles'
  const { data: perfil } = await supabase
    .from("perfiles")
    .select("rol")
    .eq("id", user.id)
    .single();

  // 3. Si no es administrador, bloquear el acceso
  if (perfil?.rol !== "administrador") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background p-6">
        <div className="academy-card flex w-full max-w-md flex-col items-center gap-4 p-8 text-center">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <ShieldCheck aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-bold">Acceso denegado</h1>
            <p className="text-sm leading-6 text-muted-foreground">No tienes los permisos necesarios para ver este panel.</p>
          </div>
          <LogoutButton />
        </div>
      </main>
    );
  }

  // 4. Si es administrador, renderizar el panel completo con gestión y herramientas
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="relative overflow-hidden rounded-3xl bg-primary p-6 text-primary-foreground shadow-lg sm:p-8">
          <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex max-w-2xl flex-col gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold opacity-80">
                <LayoutDashboard aria-hidden="true" /> Área privada
              </div>
              <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Panel de administración</h1>
                <p className="text-sm leading-6 opacity-80">Un espacio sencillo para cuidar la comunidad y mantener el contenido al día.</p>
              </div>
              <p className="text-sm font-medium opacity-90">Sesión iniciada como {user.email}</p>
            </div>
            <LogoutButton />
          </div>
          <div className="pointer-events-none absolute -right-12 -top-20 size-64 rounded-full border-[28px] border-white/10" />
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Usuarios", value: "Comunidad", icon: Users },
            { label: "Contenido", value: "Biblioteca", icon: BookOpen },
            { label: "Datos", value: "Supabase", icon: Database },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="academy-card flex items-center gap-3 p-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground"><Icon aria-hidden="true" /></div>
              <div className="flex flex-col"><span className="text-xs text-muted-foreground">{label}</span><span className="text-sm font-semibold">{value}</span></div>
            </div>
          ))}
        </div>

        <section className="flex flex-col gap-4" aria-labelledby="users-title">
          <div className="flex items-end justify-between gap-4">
            <div><p className="text-sm font-semibold text-primary">Comunidad</p><h2 id="users-title" className="text-2xl font-bold tracking-tight">Gestión de usuarios</h2></div>
          </div>
          <div className="academy-card p-5 sm:p-6">
            <Suspense fallback={<p className="rounded-xl bg-muted/60 p-4 text-sm text-muted-foreground">Cargando usuarios...</p>}><ListaUsers /></Suspense>
          </div>
        </section>

        <section className="flex flex-col gap-5" aria-labelledby="content-tools-title">
          <div><p className="text-sm font-semibold text-primary">Biblioteca</p><h2 id="content-tools-title" className="text-2xl font-bold tracking-tight">Herramientas de contenido</h2><p className="mt-1 text-sm text-muted-foreground">Prepara, revisa y publica material educativo sin salir del panel.</p></div>
          <div className="grid gap-6">
            <FlashcardJsonImporter />
            <FlashcardPdfPromptGenerator />
            <QuizJsonImporter />
            <QuizPdfPromptGenerator />
          </div>
        </section>
      </div>
    </main>
  );
}
