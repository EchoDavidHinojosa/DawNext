// app/dashboard/page.tsx
import {  ShieldCheck } from "lucide-react";
import LogoutButton from "@/components/dashboard/unlogbutton";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import AdminDashboardPage from "@/components/dashboard/admin/adminmain";
import UserDashboardPage from "@/components/dashboard/user/usermain";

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
       <UserDashboardPage user={user} />
      </main>
    );
  }

  // 4. Si es administrador, renderizar el panel completo con gestión y herramientas
  return (
    <main className="min-h-screen bg-background">
      <AdminDashboardPage user={user} />   
    </main>
  );
}
