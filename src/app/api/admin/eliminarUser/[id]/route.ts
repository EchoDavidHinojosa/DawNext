import { createClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js"; // Importante para usar la service role
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  // 1. Cliente normal para verificar sesión/permisos si lo deseas
  const supabase = await createClient();

  // 2. Cliente Admin de Supabase (necesita la SUPABASE_SERVICE_ROLE_KEY en tu .env.local)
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

  // Intentamos borrar al usuario directamente de Supabase Auth (esto borrará también el perfil si tienes configurado ON DELETE CASCADE en la base de datos)
  const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(id);

  if (authError) {
    console.error(":", authError.message);
    
    // Plan B: Si falla auth, intentamos borrar directamente de la tabla perfiles por si acaso
    const { error: perfilError } = await supabase
      .from("perfiles")
      .delete()
      .eq("id", id);

    if (perfilError) {
      return NextResponse.redirect(
        new URL(`/dashboard?error=${encodeURIComponent(perfilError.message)}`, request.url),
        { status: 303 }
      );
    }
  }

  console.log(" Usuario eliminado correctamente con Admin Auth:", id);

  revalidatePath("/dashboard");

  return NextResponse.redirect(new URL("/dashboard?success=Usuario+eliminado", request.url), {
    status: 303,
  });
}