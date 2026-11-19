import { createClient } from "@/lib/supabase/server";
import BotonEliminarUser from "@/components/dashboard/admin/BotonEliminarUser"; // Importamos el componente cliente
import BotonCambiarRoles from "./BotonCambiarRoles";

export default async function ListaUsers() {
  const supabase = await createClient();
  
  // Consultar los perfiles directamente desde la base de datos de Supabase
  const { data: perfiles, error } = await supabase
    .from("perfiles")
    .select("*");

  if (error) {
    return (
      <p className="rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-sm text-destructive">
        Error al cargar los usuarios: {error.message}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">Usuarios registrados</p>
          <p className="text-xs text-muted-foreground">Gestiona los accesos y roles de la plataforma.</p>
        </div>
        <span className="badge-mint">{perfiles?.length ?? 0} cuentas</span>
      </div>

      {perfiles && perfiles.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="academy-table min-w-[620px] text-sm">
            <thead>
              <tr>
                <th>ID de perfil</th>
                <th>Email</th>
                <th>Rol en el sistema</th>
                <th>Eliminar</th>
                <th>Gestión roles</th>
              </tr>
            </thead>
            <tbody>
              {perfiles.map((perfil) => (
                <tr key={perfil.id}>
                  <td className="font-mono text-xs text-muted-foreground">{perfil.id}</td>
                  <td className="font-medium">{perfil.email}</td>
                  <td>
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${perfil.rol === "administrador" ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"}`}>
                      {perfil.rol}
                    </span>
                  </td>
                  <td>
                    {/* Usamos el componente cliente pasándole el ID */}
                    <BotonEliminarUser userId={perfil.id} />
                  </td>
                  <td>
                    <BotonCambiarRoles userId={perfil.id} rol={perfil.rol} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="rounded-xl bg-muted/60 p-4 text-sm text-muted-foreground">Todavía no hay usuarios registrados.</p>
      )}
    </div>
  );
}