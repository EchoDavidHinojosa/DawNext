import { createClient } from "@/lib/supabase/server";

export default async function ListaUsers() {
  const supabase = await createClient();

  // Consultar los perfiles directamente desde la base de datos de Supabase
  const { data: perfiles, error } = await supabase
    .from("perfiles")
    .select("*");

  if (error) {
    return <p className="text-red-500">Error al cargar los usuarios: {error.message}</p>;
  }

  return (
    <main className="p-8 font-sans">
      <h1 className="text-3xl font-bold text-red-600 mb-4">Gestión de Usuarios</h1>

      {perfiles && perfiles.length > 0 ? (
        // Importante poner el overflow-hidden para que se aplique el borde redondeado en la tabla
        <table className="text-xl border-collapse rounded-lg overflow-hidden border border-gray-400 w-auto">
          <thead>
            <tr className="bg-chart-4 text-white">
              <th className="border p-2 text-left">ID de Perfil</th>
              <th className="border p-2 text-left">Email</th>
              <th className="border p-2 text-left">Rol en el Sistema</th>
            </tr>
          </thead>
          <tbody>
            {perfiles.map((perfil, index) => (
              <tr 
                key={perfil.id} 
                style={{ backgroundColor: index % 2 === 0 ? "" : "var(--chart-1)" }} // Alternar colores
              >
                <td className="border p-2 font-mono text-sm">{perfil.id}</td>
                <td className="border p-2 font-semibold">{perfil.email}</td>
                <td className="border p-2 font-semibold">
                  <span className={`px-2 py-1 rounded text-sm ${perfil.rol === 'administrador' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                    {perfil.rol}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-700 text-lg">Oops! No hay usuarios registrados todavía.</p>
      )}
    </main>
  );
}