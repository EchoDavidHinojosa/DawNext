import { createClient as createAdminClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string; rol: string }> }
) {
 
  const { id, rol } = await params;
  
 
  if (rol !== "administrador" && rol !== "usuario") {
    return NextResponse.redirect(
      new URL(`/dashboard?error=${encodeURIComponent("Rol no válido")}`, request.url),
      { status: 305 }
    );
  }
  let rolupdate = rol;
      if(rolupdate == "administrador"){
        rolupdate="usuario"
      } else {
        rolupdate="administrador"
      }
      
  const supabaseAdmin = createAdminClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );

  // 4. Actualizamos el rol del usuario directamente en la tabla perfiles
  const { error: perfilError } = await supabaseAdmin
    .from("perfiles")
    .update({ rol: rolupdate })
    .eq("id", id);

  if (perfilError) {
    console.error("Error al cambiar el rol:", perfilError.message);
    return NextResponse.redirect(
      new URL(`/dashboard?error=${encodeURIComponent(perfilError.message)}`, request.url),
      { status: 304 }
    );
  }

  console.log(`Rol cambiado correctamente a '${rolupdate}' para el usuario:`,id);

  revalidatePath("/dashboard");

  return NextResponse.redirect(
    new URL(`/dashboard?success=${encodeURIComponent("Rol actualizado correctamente")}`, request.url),
    { status: 303 }
  );
}