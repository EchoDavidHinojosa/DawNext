"use server";

import { findUserByEmail } from "@/models/user.model"; // o donde tengas tus funciones de prisma
import { compare } from "bcrypt"; // para comparar contraseñas encriptadas
import { encrypt } from "@/lib/jwt";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // 1. Buscar el usuario en la base de datos usando tu función de Prisma
 const user = await findUserByEmail(email);
  if (!user || !(await compare(password, user.password))) {
    throw new Error("Credenciales inválidas");
  }

const sessionToken = await encrypt({ 
    userId: user.id, 
    email: user.email 
  });

  // 2. Guardar el token en una cookie HTTP-only (segura contra ataques XSS)
  const cookieStore = await cookies();
  cookieStore.set("session", sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 días
  });

  redirect("/dashboard");
}