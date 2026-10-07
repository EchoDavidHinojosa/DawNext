"use server";

import bcrypt from "bcrypt";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { saveUser } from "@/models/user.model";

export async function saveUserAction(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // Validación en servidor (Página 13: check if empty)
  if (!name || !email || !password || name.trim() === "" || email.trim() === "" || password.trim() === "") {
    redirect("/user/error?msg=Error:%20datos%20no%20validos");
  }

  try {
    // Encriptación de contraseña con bcrypt (Equivalente a PasswordUtils.hashPassword en pág. 17-18)
    const passwordHash = await bcrypt.hash(password, 10);

    // Guardar en base de datos llamando a la capa Modelo
    await saveUser({ name, email, passwordHash });

    // Revalidar la vista de usuarios
    revalidatePath("/users");
  } catch (error) {
    redirect("/user/error?msg=Error:%20no%20se%20pudo%20guardar%20el%20usuario");
  }

  // Redirección POST-Redirect-GET a /users (Página 13 del PDF)
  redirect("/users");
}
