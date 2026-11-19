"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface BotonCambiarRolesProps {
  userId: string;
  rol : string;
}

export default function BotonCambiarRoles({ userId , rol }: BotonCambiarRolesProps) {
  const [cambiandoRol, setCambiandoRol] = useState(false);

  return (
    <form 
      action={`/api/admin/cambiarRol/${userId}/${rol}`} 
      method="POST"
      onSubmit={() => setCambiandoRol(true)}
    >
      <Button 
        type="submit"
        {...cambiandoRol && { disabled: true }} 
        variant={rol === "administrador" ? "ghost" : "outline"} 
        size="sm" 
        disabled={cambiandoRol}
      >
        {cambiandoRol ? "Cambiando rol..." : rol === "administrador" ? "Descender" : "Ascender"}
      </Button>
    </form>
  );
}