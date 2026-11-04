"use client";

import { useMemo, useState } from "react";
import { 
  CheckCircle2, 
  Clipboard, 
  Layers3, 
  RotateCcw, 
  Sparkles, 
  TriangleAlert, 
  UploadCloud 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadTemarioAction } from "@/actions/temario/temario";

type FlashcardPayload = Array<{
  name: string;
  topics: Array<{
    id: string;
    title: string;
    cards: Array<{
      id: number;
      pregunta: string;
      respuesta: string;
    }>;
  }>;
}>;

const FLASHCARD_PROMPT_TEMPLATE = `Actúa como un profesor experto y generador de material educativo.
A partir del siguiente texto proporcionado, extrae toda la información relevante para crear tarjetas de estudio (flashcards).

Reglas estrictas:
1. Basa la generación ÚNICAMENTE en el texto proporcionado a continuación. No inventes ni agregues información externa.
2. Devuelve ÚNICAMENTE un objeto/array JSON válido, sin bloques de código markdown (\`\`\`json), sin texto explicativo ni introducciones.
3. Respeta exactamente la estructura JSON especificada.

Estructura del JSON esperada:
[
  {
    "name": "Nombre de la Asignatura / Materia",
    "topics": [
      {
        "id": "identificador-tema-slug",
        "title": "Título del Tema o Capítulo",
        "cards": [
          {
            "id": 1,
            "pregunta": "¿Pregunta concisa sobre un concepto clave?",
            "respuesta": "Respuesta clara y precisa basada directamente en el texto."
          }
        ]
      }
    ]
  }
]

Texto a procesar:`;

function validateFlashcards(value: unknown): value is FlashcardPayload {
  if (!Array.isArray(value) || value.length === 0) return false;

  return value.every((subject) => {
    if (!subject || typeof subject !== "object") return false;
    const s = subject as Record<string, unknown>;

    if (typeof s.name !== "string" || !Array.isArray(s.topics) || s.topics.length === 0) {
      return false;
    }

    return s.topics.every((topic) => {
      if (!topic || typeof topic !== "object") return false;
      const t = topic as Record<string, unknown>;

      if (typeof t.title !== "string" || !Array.isArray(t.cards) || t.cards.length === 0) {
        return false;
      }

      return t.cards.every((card) => {
        if (!card || typeof card !== "object") return false;
        const c = card as Record<string, unknown>;

        return typeof c.pregunta === "string" && typeof c.respuesta === "string";
      });
    });
  });
}

export default function FlashcardPromptGenerator() {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [jsonValue, setJsonValue] = useState("");
  const [message, setMessage] = useState<string | null|undefined>(null);
  const [uploading, setUploading] = useState(false);

  const parsed = useMemo(() => {
    if (!jsonValue.trim()) return null;
    try {
      const data: unknown = JSON.parse(jsonValue);
      return validateFlashcards(data) ? data : null;
    } catch {
      return null;
    }
  }, [jsonValue]);

  const cardCount = parsed?.reduce(
    (total, subject) =>
      total + subject.topics.reduce((topicTotal, topic) => topicTotal + topic.cards.length, 0),
    0
  ) ?? 0;

  const isValid = Boolean(parsed);

  async function copyPrompt() {
    await navigator.clipboard.writeText(FLASHCARD_PROMPT_TEMPLATE);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  }

  async function handleUploadToSupabase() {
    if (!parsed) return;
    setUploading(true);
    setMessage(null);

    const res = await uploadTemarioAction("flashcard", parsed);
    setUploading(false);

    if (res.success) {
      setMessage(res.message);
      setJsonValue("");
    } else {
      setMessage(`Error: ${res.error}`);
    }
  }

  return (
    <section className="academy-card overflow-hidden border rounded-2xl bg-card shadow-sm" aria-labelledby="flashcard-prompt-title">
      <div className="flex flex-col gap-4 border-b border-border bg-accent/20 p-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Layers3 aria-hidden="true" />
          </div>
          <div>
            <h2 id="flashcard-prompt-title" className="text-lg font-semibold">
              Generador de Prompt para Flashcards
            </h2>
            <p className="text-sm text-muted-foreground">
              Copia el prompt optimizado, añade tu texto y procesa el JSON resultante[cite: 1].
            </p>
          </div>
        </div>
        <span className="badge-mint shrink-0">Flashcards</span>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,.8fr)]">
        {/* Columna Izquierda: Prompt copiable */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold flex items-center gap-1.5">
              <Sparkles className="size-4 text-amber-500" /> Prompt listo para copiar
            </label>
            <Button type="button" size="sm" variant="secondary" onClick={copyPrompt}>
              {copiedPrompt ? <CheckCircle2 className="size-4" /> : <Clipboard className="size-4" />}
              {copiedPrompt ? "Copiado" : "Copiar Prompt"}
            </Button>
          </div>
          <textarea
            readOnly
            value={FLASHCARD_PROMPT_TEMPLATE}
            className="h-72 w-full resize-none rounded-xl border border-input bg-muted/50 p-3 font-mono text-xs leading-5 text-muted-foreground focus:outline-none"
          />

        </div>

        <div className="flex flex-col gap-4 rounded-xl bg-muted/60 p-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Preparación</p>
            <p className="mt-1 text-2xl font-bold">{cardCount}</p>
            <p className="text-sm text-muted-foreground">flashcards detectadas</p>
          </div>
          <p className="rounded-lg border border-border bg-card p-3 text-xs leading-5 text-muted-foreground">
            Copia el prompt, genera el JSON y usa el importador de arriba para publicarlo en la plataforma.
          </p>
          <div className="mt-auto flex items-center gap-2 text-xs font-medium text-secondary-foreground">
            <CheckCircle2 aria-hidden="true" /> Formato listo para revisar
          </div>
        </div>
      </div>
    </section>
  );
}
