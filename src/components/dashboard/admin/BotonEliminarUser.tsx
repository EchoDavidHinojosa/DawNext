"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface BotonEliminarUserProps {
  userId: string;
}

export default function BotonEliminarUser({ userId }: BotonEliminarUserProps) {
  const [eliminandoUser, setEliminandoUser] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleEliminar() {
    setEliminandoUser(true);
    setError(null);

    try {
      const response = await fetch(`/api/admin/eliminarUser/${userId}`, {
        method: "DELETE", 
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message || "No se pudo eliminar el usuario");
      }

      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado");
      setEliminandoUser(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <Button
        type="button"
        variant="destructive"
        size="sm"
        disabled={eliminandoUser}
        onClick={handleEliminar}
      >
        {eliminandoUser ? "Eliminando..." : "Eliminar"}
      </Button>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}