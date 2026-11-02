import FlashcardPdfPromptGenerator from "@/components/dashboard/admin/TutorialFlashCard";
import QuizPdfPromptGenerator from "@/components/dashboard/admin/TutorialCuestionario";
import FlashcardJsonImporter from "@/components/dashboard/admin/FlashcardJsonImporter";
import QuizJsonImporter from "@/components/dashboard/admin/QuizJsonImporter";
import ListaUsers from "@/components/dashboard/admin/listaUser";
import { createClient } from "@/lib/supabase/client";
import { connection } from "next/server";
import { Suspense } from "react";

export const instant = false;

export default async function AdminDashboardPage() {
 
  await connection();

   return (
    <main>
     <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight">Gestión de Usuarios</h2>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <Suspense fallback={<p className="text-gray-500">Cargando usuarios...</p>}>
            <ListaUsers />
          </Suspense>
        </div>
      </section>
      <section className="space-y-6">
        <h2 className="text-xl font-bold tracking-tight">Herramientas de Contenido</h2>
        <div className="grid gap-6 lg:grid-cols-1">
          {/* Importador de Flashcards */}
          <FlashcardJsonImporter />
          <FlashcardPdfPromptGenerator />
          {/* Importador de Cuestionarios Tipo Test */}
          <QuizJsonImporter />
          {/* Generador de Flashcards desde PDF */}
          <QuizPdfPromptGenerator />
        </div>
      </section>
    </main>
   )



}