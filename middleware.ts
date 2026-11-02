import { type NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  // 1. Crear el cliente de Supabase optimizado para Middleware
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // 2. Obtener el usuario autenticado de forma segura
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  // 3. Definir rutas protegidas generales (ej. /dashboard)
  const protectedRoutes = ["/dashboard", "/users"];
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route));

  // Si intenta entrar a una ruta protegida sin sesión, redirigir al login
  if (isProtectedRoute && !user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 4. (Opcional avanzado) Proteger la ruta /users solo para administradores
  if (pathname.startsWith("/users") && user) {
    const { data: perfil } = await supabase
      .from("perfiles")
      .select("rol")
      .eq("id", user.id)
      .single();

    // Si el rol no es administrador, sacarlo de ahí y mandarlo al dashboard
    if (perfil?.rol !== "administrador") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  // IMPORTANTE: Devuelve supabaseResponse para mantener las cookies sincronizadas
  return supabaseResponse;
}

export const config = {
  matcher: [
    /*
     * Coincidir con todas las rutas excepto archivos estáticos, imágenes, favicon, etc.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};