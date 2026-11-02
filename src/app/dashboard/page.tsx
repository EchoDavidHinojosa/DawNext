// app/dashboard/page.tsx
import { Suspense } from "react";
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
      <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-50">
        <div className="max-w-md w-full p-6 bg-white rounded-xl shadow text-center space-y-4">
          <h1 className="text-xl font-bold text-red-600">Acceso Denegado</h1>
          <p className="text-sm text-gray-600">
            No tienes los permisos necesarios (rol de administrador) para ver este panel.
          </p>
          <div className="pt-2">
            <LogoutButton />
          </div>
        </div>
      </main>
    );
  }

  // 4. Si es administrador, renderizar el panel completo con gestión y herramientas
  return (
    <main className="p-8 max-w-7xl mx-auto space-y-10">
      {/* Cabecera del Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Panel de Administración</h1>
          <p className="text-sm text-muted-foreground mt-1">Bienvenido, {user.email}</p>
        </div>
        <LogoutButton />
      </div>

      {/* Sección 1: Gestión de Usuarios */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight">Gestión de Usuarios</h2>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <Suspense fallback={<p className="text-gray-500">Cargando usuarios...</p>}>
            <ListaUsers />
          </Suspense>
        </div>
      </section>

      {/* Sección 2: Creación y Carga de Contenido Educativo */}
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
  );
}