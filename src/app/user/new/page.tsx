import Link from "next/link";
import UserForm from "@/components/UserForm";

export default function NewUserPage() {
  return (
    <main className="p-8 font-sans">
      <h1 className="text-3xl font-bold text-red-600 mb-2">Web App</h1>
      <h3 className="text-xl font-semibold mb-4">Añadir Usuario</h3>

      <UserForm  />

      <div className="mt-4">
        <Link href="/users" className="text-blue-600 underline hover:text-blue-800">
          Inicio
        </Link>
      </div>
    </main>
  );
}