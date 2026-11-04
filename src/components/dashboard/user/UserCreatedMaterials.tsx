import { createClient } from "@/lib/supabase/server";
import UserMaterialsBrowser, { type UserMaterial } from "./UserMaterialsBrowser";

export default async function UserCreatedMaterials({ tipo }: { tipo: "cuestionario" | "flashcard" }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return <p className="rounded-2xl border border-border bg-card p-6 text-sm text-muted-foreground">Inicia sesión para consultar tu biblioteca.</p>;
  }

  const { data, error } = await supabase
    .from("temario")
    .select("id, tipo, contenido, creador_id")
    .eq("creador_id", user.id)
    .eq("tipo", tipo)
    .order("id", { ascending: false });

  if (error) {
    console.error("[v0] Error cargando temarios propios:", error);
    return <p className="rounded-2xl border border-destructive/30 bg-destructive/10 p-6 text-sm text-destructive">No se pudo cargar tu biblioteca.</p>;
  }

  const materials: UserMaterial[] = (data ?? []).map((item) => ({
    id: String(item.id),
    tipo: item.tipo,
    contenido: item.contenido,
  }));

  return <UserMaterialsBrowser materials={materials} tipo={tipo} />;
}
