"use client";

import { useMemo, useState } from "react";
import { 
  CheckCircle2, 
  Clipboard, 
  ListChecks, 
  RotateCcw, 
  Sparkles, 
  TriangleAlert, 
  UploadCloud 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadTemarioAction } from "@/actions/temario/temario";

type QuizTopic = Array<{
  id: number;
  enunciado: string;
  opciones: string[];
  respuestaCorrecta: number;
}>;

type QuizPayload = Record<string, Record<string, QuizTopic>>;

const QUIZ_PROMPT_TEMPLATE = `Actúa como un docente especializado en evaluación académica.
A partir del siguiente texto proporcionado, crea un conjunto de preguntas de tipo test basadas estrictamente en su contenido.

Reglas estrictas:
1. Basa las preguntas ÚNICAMENTE en la información contenida en el texto. No incluyas información externa.
2. Cada pregunta debe contener un enunciado, al menos 2 opciones de respuesta y la propiedad "respuestaCorrecta".
3. La propiedad "respuestaCorrecta" DEBE ser un número entero correspondiente al índice de la opción correcta empezando en 0 (ej: 0 para la primera opción, 1 para la segunda, etc.).
4. Devuelve ÚNICAMENTE un JSON válido, sin bloques de código markdown (\`\`\`json), notas ni explicaciones.

Estructura del JSON esperada:
{
  "Nombre de la Asignatura": {
    "Tema 1": [
      {
        "id": 1,
        "enunciado": "¿Cuál es la afirmación correcta según el texto?",
        "opciones": [
          "Primera opción",
          "Segunda opción",
          "Tercera opción"
        ],
        "respuestaCorrecta": 0
      }
    ]
  }
}

Texto a procesar:`;

function validateQuiz(value: unknown): value is QuizPayload {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;

  const subjects = Object.values(value as Record<string, unknown>);
  if (subjects.length === 0) return false;

  return subjects.every((subject) => {
    if (!subject || typeof subject !== "object" || Array.isArray(subject)) return false;

    const topics = Object.values(subject as Record<string, unknown>);
    if (topics.length === 0) return false;

    return topics.every((questions) => {
      if (!Array.isArray(questions) || questions.length === 0) return false;

      return questions.every((question) => {
        if (!question || typeof question !== "object") return false;
        const item = question as Record<string, unknown>;

        return (
          typeof item.enunciado === "string" &&
          Array.isArray(item.opciones) &&
          item.opciones.length >= 2 &&
          item.opciones.every((op) => typeof op === "string") &&
          typeof item.respuestaCorrecta === "number" &&
          item.respuestaCorrecta >= 0 &&
          item.respuestaCorrecta < item.opciones.length
        );
      });
    });
  });
}

export default function QuizPromptGenerator() {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [jsonValue, setJsonValue] = useState("");
  const [message, setMessage] = useState<string | null | undefined>(null);
  const [uploading, setUploading] = useState(false);

  const parsed = useMemo(() => {
    if (!jsonValue.trim()) return null;
    try {
      const data: unknown = JSON.parse(jsonValue);
      return validateQuiz(data) ? data : null;
    } catch {
      return null;
    }
  }, [jsonValue]);

  const questionCount = parsed
    ? Object.values(parsed).reduce(
        (acc, subject) =>
          acc + Object.values(subject).reduce((topicAcc, questions) => topicAcc + questions.length, 0),
        0
      )
    : 0;

  const isValid = Boolean(parsed);

  async function copyPrompt() {
    await navigator.clipboard.writeText(QUIZ_PROMPT_TEMPLATE);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  }

  async function handleUploadToSupabase() {
    if (!parsed) return;
    setUploading(true);
    setMessage(null);

    const res = await uploadTemarioAction("cuestionario", parsed);
    setUploading(false);

    if (res.success) {
      setMessage(res.message);
      setJsonValue("");
    } else {
      setMessage(`Error: ${res.error}`);
    }
  }

  return (
    <section className="academy-card overflow-hidden border rounded-2xl bg-card shadow-sm" aria-labelledby="quiz-prompt-title">
      <div className="flex flex-col gap-4 border-b border-border bg-secondary/35 p-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-chart-2/20 text-primary-text">
            <ListChecks aria-hidden="true" />
          </div>
          <div>
            <h2 id="quiz-prompt-title" className="text-lg font-semibold">
              Generador de Prompt para Cuestionarios
            </h2>
            <p className="text-sm text-muted-foreground">
              Copia el prompt estructurado, añade tu texto y valida el JSON generado[cite: 2].
            </p>
          </div>
        </div>
        <span className="badge-mint shrink-0">Tipo test</span>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-2">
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
            value={QUIZ_PROMPT_TEMPLATE}
            className="h-72 w-full resize-none rounded-xl border border-input bg-muted/50 p-3 font-mono text-xs leading-5 text-muted-foreground focus:outline-none"
          />
          <p className="text-xs text-muted-foreground">
            Recuerda pegar tu texto al final del prompt antes de enviárselo a la IA.
          </p>
        </div>

        {/* Columna Derecha: Pegar y Validar JSON */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="quiz-json-input" className="text-sm font-semibold">
              Pega aquí el JSON generado
            </label>
            <textarea
              id="quiz-json-input"
              value={jsonValue}
              onChange={(e) => {
                setJsonValue(e.target.value);
                setMessage(null);
              }}
              placeholder="Pega el resultado JSON de la IA..."
              className="h-44 w-full resize-y rounded-xl border border-input bg-background p-3 font-mono text-xs leading-5 outline-none focus:border-ring focus:ring-3 focus:ring-ring/20"
            />
          </div>

          <div className="flex items-center justify-between rounded-xl bg-muted/60 p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Preguntas</p>
              <p className="text-xl font-bold">{questionCount}</p>
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setJsonValue("");
                  setMessage(null);
                }}
                disabled={!jsonValue.trim()}
              >
                <RotateCcw className="size-4" />
                Limpiar
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleUploadToSupabase}
                disabled={!isValid || uploading}
              >
                <UploadCloud className="size-4" />
                {uploading ? "Subiendo..." : "Subir a Supabase"}
              </Button>
            </div>
          </div>

          {message && (
            <p
              className={`flex items-center gap-2 text-sm ${
                isValid && !message.startsWith("Error")
                  ? "text-green-600 dark:text-green-400"
                  : "text-destructive"
              }`}
              role="status"
            >
              {isValid && !message.startsWith("Error") ? (
                <CheckCircle2 className="size-4" />
              ) : (
                <TriangleAlert className="size-4" />
              )}
              {message}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}