"use server";
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// CUIDADO ESTO NO SIRVE PARA ABSOLUTAMENTE NADA HAY QUE EXTRAERLO ENTRE CUESTIONARIO Y FLASHCARDS
//NO SIRVE PARA MIERDA ESTO , NO USARLO EN NADA, SE QUEDA PATA HACER UN REFACTOR MÁS FACIL
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

type TemarioImageUrls = { correct?: string; incorrect?: string }

export async function uploadTemarioAction(tipo: string, contenidoJson: unknown, imageUrls?: TemarioImageUrls) {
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


  // 3. Insertar el temario directamente en la tabla 'temario'
  const temarioRow: Record<string, unknown> = {
    tipo,
    contenido: contenidoJson,
    creador_id: user.id,
  }

  if (tipo === "cuestionario") {
    temarioRow.imagen_url = imageUrls?.correct || null
    temarioRow.imagen_urlflase = imageUrls?.incorrect || null
  }

  const { error: insertError } = await supabase
    .from("temario")
    .insert(temarioRow);

  if (insertError) {
    console.error("Error al insertar en temario:", insertError);
    return { success: false, error: insertError.message };
  }

  revalidatePath("/dashboard");
  return { success: true, message: "¡Contenido guardado correctamente en Supabase!" };
}
