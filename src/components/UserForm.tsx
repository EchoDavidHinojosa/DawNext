"use client";

import { saveUserAction } from "@/actions/user.actions";

export default function UserForm() {
  const handleSubmit = (evt: React.FormEvent<HTMLFormElement>) => {
    const form = evt.currentTarget;
    const nameInput = form.elements.namedItem("name") as HTMLInputElement;

    // Equivalente exacto al código JavaScript functions.js del PDF (página 15)
    if (!nameInput || nameInput.value.trim() === "") {
      alert("El nombre es obligatorio");
      evt.preventDefault();
      return;
    }
  };

  return (
    <form id="formulario" action={saveUserAction} onSubmit={handleSubmit} className="space-y-4 max-w-md bg-white p-6 border rounded shadow-sm">
      <div>
        <label htmlFor="name" className="inline-block w-24 font-semibold">Nombre:</label>
        <input id="name" type="text" name="name" className="border px-3 py-1 rounded w-64" />
      </div>

      <div>
        <label htmlFor="email" className="inline-block w-24 font-semibold">Correo:</label>
        <input id="email" type="text" name="email" className="border px-3 py-1 rounded w-64" />
      </div>

      <div>
        <label htmlFor="pwd" className="inline-block w-24 font-semibold">Clave:</label>
        <input id="pwd" type="password" name="password" className="border px-3 py-1 rounded w-64" />
      </div>

      <div>
        <input type="submit" value="Guardar" className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-700 font-medium" />
      </div>
    </form>
  );
}