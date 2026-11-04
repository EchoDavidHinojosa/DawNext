"use client";

import type { ReactNode } from "react";
import { BookOpen, ClipboardList, Library, Layers3 } from "lucide-react";
import { useState } from "react";

type Section = "flashcards" | "quiz" | "myFlashcards" | "myQuizzes";

type DashboardSectionSelectorProps = {
  flashcards: ReactNode;
  quiz: ReactNode;
  myFlashcards: ReactNode;
  myQuizzes: ReactNode;
};

const options: Array<{ id: Section; label: string; description: string; icon: typeof BookOpen }> = [
  { id: "flashcards", label: "Flashcards", description: "Crear y preparar tarjetas", icon: BookOpen },
  { id: "quiz", label: "Cuestionarios", description: "Crear y preparar preguntas", icon: ClipboardList },
  { id: "myFlashcards", label: "Mis flashcards", description: "Ver mis tarjetas creadas", icon: Layers3 },
  { id: "myQuizzes", label: "Mis cuestionarios", description: "Ver mis cuestionarios creados", icon: Library },
];

export default function DashboardSectionSelector({ flashcards, quiz, myFlashcards, myQuizzes }: DashboardSectionSelectorProps) {
  const [activeSection, setActiveSection] = useState<Section>("flashcards");
  const sections = { flashcards, quiz, myFlashcards, myQuizzes };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Secciones del panel">
        {options.map(({ id, label, description, icon: Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${id}`}
              id={`tab-${id}`}
              onClick={() => setActiveSection(id)}
              className={`group flex min-h-20 items-center gap-3 rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                isActive
                  ? "border-primary bg-chart-5 text-primary-foreground shadow-md"
                  : "border-border/70 bg-card text-foreground hover:border-primary/40 hover:bg-muted/40"
              }`}
            >
              <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${isActive ? "bg-chart-3 text-white" : "bg-secondary text-secondary-foreground"}`}>
                <Icon aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className={`font-semibold ${isActive ? "text-primary-foreground" : "text-foreground"}`}>
                  {label}
                </span>
                <span className={`text-xs ${isActive ? "text-primary-foreground/75" : "text-muted-foreground"}`}>
                  {description}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div 
        role="tabpanel" 
        id={`panel-${activeSection}`}
        aria-labelledby={`tab-${activeSection}`}
      >
        {sections[activeSection]}
      </div>
    </div>
  );
}
