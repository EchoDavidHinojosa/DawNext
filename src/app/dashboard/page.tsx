// app/dashboard/page.tsx
import { Suspense } from "react";
import ListaUsers from "@/components/dashboard/admin/listaUser";
import LogoutButton from "@/components/dashboard/unlogbutton";
import QuizJsonImporter from "@/components/dashboard/admin/QuizJsonImporter";
import FlashcardJsonImporter from "@/components/dashboard/admin/FlashcardJsonImporter";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";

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

  // 4. Si es administrador, renderizar el panel normalmente
  return (
    <main className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Panel de Administración</h1>
          <p className="text-sm text-muted-foreground">Bienvenido, {user.email}</p>
        </div>
        <LogoutButton />
      </div>

      <div className="flex flex-col gap-6">
        <Suspense fallback={<p className="text-gray-500">Cargando usuarios...</p>}>
          <ListaUsers />
        </Suspense>
        <section className="flex flex-col gap-2">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">Carga de contenido</p>
          <p className="max-w-2xl text-sm text-muted-foreground">Valida el JSON generado por IA y descárgalo o cópialo para insertarlo en las tablas correspondientes de Supabase.</p>
        </section>
        <QuizJsonImporter />
        <FlashcardJsonImporter />
      </div>
    </main>
  );
}
