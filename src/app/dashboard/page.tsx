import { Suspense } from "react";
import  ListaUsers  from "@/components/dashboard/admin/listaUser";
import LogoutButton from "@/components/dashboard/unlogbutton";

export default function DashboardPage() {

  return (
    <main className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Panel de Administración</h1>
        <LogoutButton />
      </div>
      <Suspense fallback={<p className="text-gray-500">Cargando usuarios...</p>}>
        <ListaUsers />
      </Suspense>
    </main>
  );
}