"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface BotonEliminarUserProps {
  userId: string;
}

export default function BotonEliminarUser({ userId }: BotonEliminarUserProps) {
  const [eliminandoUser, setEliminandoUser] = useState(false);

  return (
    <form 
      action={`/api/admin/eliminarUser/${userId}`} 
      method="POST"
      onSubmit={() => setEliminandoUser(true)}
    >
      <Button 
        type="submit" 
        variant="destructive" 
        size="sm" 
        disabled={eliminandoUser}
      >
        {eliminandoUser ? "Eliminando..." : "Eliminar"}
      </Button>
    </form>
  );
}