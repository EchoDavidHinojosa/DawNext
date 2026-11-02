"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Clipboard, Download, FileJson, Layers3, RotateCcw, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

type FlashcardPayload = Array<{ name: string; topics: Array<{ id: string; title: string; cards: Array<{ id: number; pregunta: string; respuesta: string }> }> }>;

const example = `[
  {
    "name": "Minería de Datos",
    "topics": [
      {
        "id": "mineria-datos-t3",
        "title": "Tema 3",
        "cards": [{ "id": 1, "pregunta": "Pregunta", "respuesta": "Respuesta" }]
      }
    ]
  }
]`;

function validateFlashcards(value: unknown): value is FlashcardPayload {
  if (!Array.isArray(value) || value.length === 0) return false;
  return value.every((subject) => subject && typeof subject === "object" && typeof subject.name === "string" && Array.isArray(subject.topics) && subject.topics.length > 0 && subject.topics.every((topic) => topic && typeof topic.title === "string" && Array.isArray(topic.cards) && topic.cards.length > 0 && topic.cards.every((card) => card && typeof card.pregunta === "string" && typeof card.respuesta === "string")));
}

export default function FlashcardJsonImporter() {
  const [value, setValue] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const parsed = useMemo(() => { if (!value.trim()) return null; try { const data: unknown = JSON.parse(value); return validateFlashcards(data) ? data : null; } catch { return null; } }, [value]);
  const cardCount = parsed?.reduce((total, subject) => total + subject.topics.reduce((topicTotal, topic) => topicTotal + topic.cards.length, 0), 0) ?? 0;
  const hasInput = Boolean(value.trim());
  const isValid = Boolean(parsed);

  function validate() { setMessage(isValid ? "JSON válido y listo para revisar." : "Revisa la estructura: debe ser un array con topics y cards de pregunta/respuesta."); }
  async function copyJson() { if (!isValid) return; await navigator.clipboard.writeText(JSON.stringify(parsed, null, 2)); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
  function downloadJson() { if (!isValid) return; const blob = new Blob([JSON.stringify(parsed, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = "flashcards-supabase.json"; link.click(); URL.revokeObjectURL(url); }

  return (
    <section className="academy-card overflow-hidden" aria-labelledby="flashcard-importer-title">
      <div className="flex flex-col gap-4 border-b border-border bg-accent/20 p-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3"><div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground"><Layers3 aria-hidden="true" /></div><div><h2 id="flashcard-importer-title" className="text-lg font-semibold">Importar flashcards</h2><p className="text-sm text-muted-foreground">Pega el JSON generado por IA con el formato de <code>MineriaDatosCard.json</code>.</p></div></div>
        <span className="badge-mint shrink-0">Flashcards</span>
      </div>
      <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(260px,.7fr)]">
        <div className="flex flex-col gap-3"><label htmlFor="flashcard-json" className="text-sm font-semibold">Contenido JSON</label><textarea id="flashcard-json" value={value} onChange={(event) => { setValue(event.target.value); setMessage(null); }} placeholder={example} spellCheck={false} className="min-h-64 w-full resize-y rounded-xl border border-input bg-background p-4 font-mono text-xs leading-6 outline-none transition focus:border-ring focus:ring-3 focus:ring-ring/20" aria-describedby="flashcard-json-help" /><p id="flashcard-json-help" className="text-xs text-muted-foreground">Cada tarjeta necesita una <code>pregunta</code> y una <code>respuesta</code>.</p><div className="flex flex-wrap gap-2"><Button type="button" onClick={validate} disabled={!hasInput}><CheckCircle2 data-icon="inline-start" />Validar JSON</Button><Button type="button" variant="outline" onClick={() => { setValue(""); setMessage(null); }} disabled={!hasInput}><RotateCcw data-icon="inline-start" />Limpiar</Button></div>{message && <p className={`flex items-center gap-2 text-sm ${isValid ? "text-secondary-foreground" : "text-destructive"}`} role="status">{isValid ? <CheckCircle2 aria-hidden="true" /> : <TriangleAlert aria-hidden="true" />}{message}</p>}</div>
        <div className="flex flex-col gap-4 rounded-xl bg-muted/60 p-4"><div><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Resumen</p><p className="mt-1 text-2xl font-bold">{cardCount}</p><p className="text-sm text-muted-foreground">flashcards detectadas</p></div><div className="rounded-lg border border-border bg-card p-3 text-sm"><div className="flex items-center gap-2 font-medium"><FileJson aria-hidden="true" />Preparado para Supabase</div><p className="mt-1 text-xs leading-5 text-muted-foreground">La estructura conserva asignatura, tema y tarjetas para tu carga posterior.</p></div><div className="mt-auto flex flex-wrap gap-2"><Button type="button" size="sm" variant="secondary" onClick={copyJson} disabled={!isValid}>{copied ? <CheckCircle2 data-icon="inline-start" /> : <Clipboard data-icon="inline-start" />}{copied ? "Copiado" : "Copiar JSON"}</Button><Button type="button" size="sm" variant="outline" onClick={downloadJson} disabled={!isValid}><Download data-icon="inline-start" />Descargar</Button></div></div>
      </div>
    </section>
  );
}
