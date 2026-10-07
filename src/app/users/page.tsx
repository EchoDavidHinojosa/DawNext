import Link from "next/link";
import { findAllUsers } from "@/models/user.model";
import { connection } from "next/server";



export const instant = false;
export default async function UsersPage() {
  // Consulta a la BD mediante el Modelo
 
  const users = await findAllUsers();
  return (
    <main className="p-8 font-sans">
      <nav className="mb-4">
        | <Link href="/user/new" className="text-blue-600 underline">Crear Nuevo Usuario</Link> |
      </nav>

      <h1 className="text-3xl font-bold text-red-600 mb-4">Web App</h1>

      {users.length > 0 ? (
        <table className="text-xl border-collapse border border-gray-400 min-w-[500px]">
          <thead>
            <tr className="bg-black text-white">
              <th className="border p-2 text-left">ID</th>
              <th className="border p-2 text-left">Nombre</th>
              <th className="border p-2 text-left">Correo</th>
              <th className="border p-2 text-left">Clave</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr 
                key={user.id} 
                style={{ backgroundColor: index % 2 === 0 ? "#E9967A" : "#A9A9A9" }} // Estilos darksalmon / darkgray del main.css
              >
                <td className="border p-2">{user.id}</td>
                <td className="border p-2">{user.name}</td>
                <td className="border p-2">{user.email}</td>
                <td className="border p-2 text-right font-mono text-xs max-w-xs truncate" title={user.password}>
                  {user.password}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-700 text-lg">Oops! No hay Usuarios todavía!</p>
      )}
    </main>
  );
}
