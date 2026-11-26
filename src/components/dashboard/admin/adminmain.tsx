import FlashcardPdfPromptGenerator from "@/components/dashboard/TutorialFlashCard";
import QuizPdfPromptGenerator from "@/components/dashboard/TutorialCuestionario";
import FlashcardJsonImporter from "@/components/dashboard/admin/FlashcardJsonImporterAdmin";
import QuizJsonImporter from "@/components/dashboard/admin/QuizJsonImporterAdmin";
import ListaUsers from "@/components/dashboard/admin/listaUser";
import { connection } from "next/server";
import { Suspense } from "react";
import DashboardSectionSelector from "./DashboardSectionSelectorAdmin";
import LogoutButton from "../unlogbutton";
import { LayoutDashboard } from "lucide-react";
import type { User } from "@supabase/supabase-js";

export const instant = false;

export default async function AdminDashboardPage({ user }: { user: User }) {
 
  await connection();

   return (
     <main className="min-h-screen bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="relative overflow-hidden rounded-3xl bg-primary p-6 text-foreground shadow-lg sm:p-8">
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

        <section className="flex flex-col gap-5" aria-labelledby="dashboard-sections-title">
          <div>
            <p className="text-sm font-semibold text-chart-5">Espacio de trabajo</p>
            <h2 id="dashboard-sections-title" className="text-2xl font-bold tracking-tight">¿Qué quieres gestionar?</h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">Elige una sección para mantener el panel despejado y centrarte en una tarea cada vez.</p>
          </div>

          <DashboardSectionSelector
            users={
              <section className="flex flex-col gap-4" aria-labelledby="users-title">
                <div><p className="text-sm font-semibold text-primary">Comunidad</p><h3 id="users-title" className="text-xl font-bold tracking-tight">Gestión de usuarios</h3></div>
                <div className="academy-card p-5 sm:p-6">
                  <Suspense fallback={<p className="rounded-xl bg-muted/60 p-4 text-sm text-muted-foreground">Cargando usuarios...</p>}><ListaUsers /></Suspense>
                </div>
              </section>
            }
            flashcards={
              <section className="flex flex-col gap-5" aria-labelledby="flashcards-title">
                <div><p className="text-sm font-semibold text-chart-5">Biblioteca</p><h3 id="flashcards-title" className="text-xl font-bold tracking-tight">Herramientas de flashcards</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">Prepara tarjetas de estudio listas para compartir.</p></div>
                <div className="grid gap-6"><FlashcardJsonImporter enableImagePicker /><FlashcardPdfPromptGenerator /></div>
              </section>
            }
            quiz={
              <section className="flex flex-col gap-5" aria-labelledby="quiz-title">
                <div><p className="text-sm font-semibold text-chart-5">Biblioteca</p><h3 id="quiz-title" className="text-xl font-bold tracking-tight">Herramientas de cuestionarios</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">Crea, revisa y publica preguntas para la comunidad.</p></div>
                <div className="grid gap-6"><QuizJsonImporter enableImagePicker /><QuizPdfPromptGenerator /></div>
              </section>
            }
          />
        </section>
      </div>
    </main>
    
   )



}
