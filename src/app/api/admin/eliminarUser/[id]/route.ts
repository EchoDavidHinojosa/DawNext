import { createClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js"; // Importante para usar la service role
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  
  const supabase = await createClient();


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

  
  const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(id);

  if (authError) {
    console.error(":", authError.message);
    
   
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
    status: 200,
  });
}