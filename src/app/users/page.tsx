import Link from "next/link";
import { findAllUsers } from "@/models/user.model";




export const instant = false; // Se indica que la página no es instantánea, para que Next.js la renderice en el servidor y no en el cliente. Esto es importante para que la página de usuarios siempre muestre los datos más recientes de la base de datos.
export default async function UsersPage() {

 
  const users = await findAllUsers();//Solicitamos todos los usuarios a la capa Modelo 
  return (
    <main className="p-8 font-sans">
      <nav className="mb-4">
        | <Link href="/user/new" className="text-blue-600 underline">Crear Nuevo Usuario</Link> |
      </nav>

      <h1 className="text-3xl font-bold text-red-600 mb-4">Web App</h1>

      {users.length > 0 ? (
        //importante poner el overflow-hidden o las celdas sobresalen y no se aplicaría el borde redondeado
        <table className="text-xl border-collapse rounded-lg overflow-hidden border border-gray-400 w-auto">
          <thead>
            <tr className="bg-chart-4 text-white">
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
                style={{ backgroundColor: index % 2 === 0 ? "#E9967A" : "#A9A9A9" }} // Colores diferentes entre fila par e impar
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
