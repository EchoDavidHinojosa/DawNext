"use server";
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// CUIDADO ESTO NO SIRVE PARA ABSOLUTAMENTE NADA HAY QUE EXTRAERLO ENTRE CUESTIONARIO Y FLASHCARDS
//NO SIRVE PARA MIERDA ESTO , NO USARLO EN NADA, SE QUEDA PATA HACER UN REFACTOR MÁS FACIL
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function uploadTemarioAction(tipo: string, contenidoJson: unknown) {
  const supabase = await createClient();

  // 1. Obtener el usuario autenticado
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { success: false, error: "No autorizado" };
  }

  // 2. Verificar que sea administrador consultando la tabla 'perfiles'
  const { data: perfil } = await supabase
    .from("perfiles")
    .select("rol")
    .eq("id", user.id)
    .single();

  if (perfil?.rol !== "administrador") {
    return { success: false, error: "Se requieren permisos de administrador." };
  }

  // 3. Insertar el temario directamente en la tabla 'temario'
  const { error: insertError } = await supabase
    .from("temario")
    .insert({
      tipo: tipo,             // Ej: 'flashcards' o 'test'
      contenido: contenidoJson, // El objeto JSON validado completo
      creador_id: user.id,     // ID del administrador que lo sube
    });

  if (insertError) {
    console.error("Error al insertar en temario:", insertError);
    return { success: false, error: insertError.message };
  }

  revalidatePath("/dashboard");
  return { success: true, message: "¡Contenido guardado correctamente en Supabase!" };
}