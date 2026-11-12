"use client";

import { useMemo, useState } from "react";
import { BookOpen, ClipboardList, Search } from "lucide-react";

// Estructura de un material de usuario
export type UserMaterial = {
  id: string;
  tipo: string;
  contenido: unknown; // El contenido es dinámico/desconocido de antemano
};

type Props = {
  materials: UserMaterial[];
  tipo: "cuestionario" | "flashcard";
};

type Subject = { name?: string; topics?: unknown[] };

// Función auxiliar para asegurar que 'contenido' es un array de asignaturas válido
function getSubjects(content: unknown): Subject[] {
  return Array.isArray(content) ? content.filter((item): item is Subject => Boolean(item && typeof item === "object")) : [];
}

// Extrae y normaliza el texto de búsqueda a partir de las asignaturas y temas
function getSearchText(material: UserMaterial) {
  return getSubjects(material.contenido)
    .map((subject) => `${subject.name ?? ""} ${(subject.topics ?? []).map(String).join(" ")}`)
    .join(" ")
    .toLowerCase();
}

export default function UserMaterialsBrowser({ materials, tipo }: Props) {
  // Estado local para almacenar el texto que introduce el usuario en el buscador
  const [query, setQuery] = useState("");
  
  const isQuiz = tipo === "cuestionario";
  const Icon = isQuiz ? ClipboardList : BookOpen; // Cambia el icono según el tipo

  // useMemo optimiza el rendimiento para no recalcular el filtrado en cada renderizado innecesario
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return normalized 
      ? materials.filter((material) => getSearchText(material).includes(normalized)) 
      : materials;
  }, [materials, query]);

  return (
    <section className="flex flex-col gap-5" aria-labelledby={`${tipo}-propios-title`}>
      {/* Encabezado de la sección */}
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-chart-5">Tu biblioteca</p>
        <h3 id={`${tipo}-propios-title`} className="text-xl font-bold tracking-tight">
          Mis {isQuiz ? "cuestionarios" : "flashcards"}
        </h3>
        <p className="text-sm leading-6 text-muted-foreground">Solo aparecen los materiales creados con tu cuenta.</p>
      </div>

      {/* Barra de búsqueda interactiva */}
      <label className="relative block" htmlFor={`${tipo}-search`}>
        <span className="sr-only">Buscar por tema</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <input 
          id={`${tipo}-search`} 
          type="search" 
          value={query} 
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)} 
          placeholder="Buscar por tema..." 
          className="h-11 w-full rounded-md border border-input bg-background px-3 pl-10 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" 
        />
      </label>

      {/* Renderizado condicional: Si hay elementos filtrados o estado vacío */}
      {filtered.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((material) => {
            const subjects = getSubjects(material.contenido);
            // Calcula el total de temas sumando los elementos de cada asignatura
            const topicCount = subjects.reduce((total, subject) => total + (Array.isArray(subject.topics) ? subject.topics.length : 0), 0);
            
            return (
              <article key={material.id} className="flex min-h-36 flex-col justify-between rounded-2xl border border-border/70 bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-chart-5">
                    <Icon aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h4 className="truncate font-bold text-foreground">{subjects[0]?.name || `Material ${material.id}`}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{subjects.length} asignaturas · {topicCount} temas</p>
                  </div>
                </div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{isQuiz ? "Cuestionario" : "Flashcards"}</p>
              </article>
            );
          })}
        </div>
      ) : (
        /* Estado vacío si no hay coincidencias o la biblioteca está vacía */
        <div className="rounded-2xl border border-dashed border-border p-8 text-center">
          <p className="font-semibold text-foreground">{materials.length ? "No hay resultados" : "Todavía no has creado contenido"}</p>
          <p className="mt-1 text-sm text-muted-foreground">{materials.length ? "Prueba con otro tema." : "Tus materiales aparecerán aquí cuando los guardes."}</p>
        </div>
      )}
    </section>
  );
}