// src/app/flashcards/page.tsx
import { Suspense } from 'react'
import FlashcardTest from '@/components/FlashCard/FlashcardTest'


const flashcardFiles = ["flashcard.json","direcciónF1.json","MineriaDatosCard.json"] // En un futuro lo cambiarás por una API

export default function FlashCardPage() {
  return (
    <main className="flex flex-1 flex-col items-center bg-background px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-10 w-full max-w-3xl text-center">
      
        <p className="mx-auto mb-4 inline-flex rounded-full bg-chart-2 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-accent-foreground">
          Tarjetas de Memoria
        </p>
        <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
          Repasa conceptos clave mediante el volteo de tarjetas y mejora tu retención activa a largo plazo.
        </p>
      </div>
      
      <Suspense fallback={<div>Cargando flashcards...</div>}>
        <FlashcardTest fileNames={flashcardFiles} />
      </Suspense>
    </main>
  )
}