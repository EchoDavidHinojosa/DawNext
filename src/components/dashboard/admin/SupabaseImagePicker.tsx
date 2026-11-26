"use client";

import { useState } from "react";
import Image from "next/image";
import { ImagePlus, RefreshCw, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";

type StoredImage = { name: string; url: string };

type SupabaseImagePickerProps = {
  label: string;
  selectedUrl: string;
  onSelect: (url: string) => void;
};
//####################################################################################################
// Componente para seleccionar imágenes desde Supabase hay que modificarlo para para las flashcard
//####################################################################################################

export default function SupabaseImagePicker({ label, selectedUrl, onSelect }: SupabaseImagePickerProps) {
  const [images, setImages] = useState<StoredImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadImages() {
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch("/api/upload", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No se pudo cargar la galería.");
      setImages(result.images);
      setMessage(result.images.length ? "" : "No hay imágenes guardadas en el bucket articles.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo cargar la galería.");
    } finally {
      setLoading(false);
    }
  }

  async function uploadImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploading(true);
    setMessage("");
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("folder", "temario");
      const response = await fetch("/api/upload", { method: "POST", body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No se pudo subir la imagen.");
      onSelect(result.url);
      setImages((current) => [{ name: result.path.split("/").pop() || "Imagen nueva", url: result.url }, ...current]);
      setMessage("Imagen subida y seleccionada. No se puede eliminar desde este panel.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo subir la imagen.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <fieldset className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
      <legend className="px-1 text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="outline" onClick={loadImages} disabled={loading || uploading}>
          <RefreshCw data-icon="inline-start" className={loading ? "animate-spin" : ""} />
          {loading ? "Cargando imágenes…" : "Ver imágenes guardadas"}
        </Button>
        <label className="inline-flex h-8 cursor-pointer items-center justify-center gap-2 rounded-md border border-input bg-background px-3 text-xs font-medium shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground has-[:disabled]:pointer-events-none has-[:disabled]:opacity-50">
          <UploadCloud className="size-4" aria-hidden="true" />
          {uploading ? "Subiendo…" : "Subir imagen"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="sr-only"
            aria-label={`Subir imagen para ${label}`}
            disabled={uploading || loading}
            onChange={uploadImage}
          />
        </label>
      </div>
      {selectedUrl ? (
        <div className="flex items-center gap-3 rounded-lg bg-muted/60 p-2">
          <Image src={selectedUrl} alt="Vista previa de la imagen seleccionada" width={56} height={56} unoptimized className="size-14 rounded-md object-cover" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">Imagen seleccionada</p>
            <p className="truncate text-xs text-muted-foreground">{selectedUrl}</p>
          </div>
          <Button type="button" variant="ghost" size="sm" onClick={() => onSelect("")}>Quitar selección</Button>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">Aún no hay una imagen seleccionada.</p>
      )}
      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Imágenes disponibles">
          {images.map((image) => (
            <button
              type="button"
              key={image.url}
              onClick={() => {
                onSelect(image.url);
                setMessage("");
              }}
              aria-pressed={selectedUrl === image.url}
              className={`overflow-hidden rounded-lg border text-left transition hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selectedUrl === image.url ? "border-primary ring-2 ring-primary/30" : "border-border"}`}
            >
              <Image src={image.url} alt={image.name} width={240} height={96} unoptimized className="h-24 w-full object-cover" loading="lazy" />
              <span className="block truncate px-2 py-1.5 text-xs">{image.name}</span>
            </button>
          ))}
        </div>
      )}

      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <ImagePlus className="size-3.5" aria-hidden="true" /> Se muestran imágenes de todas las carpetas del almacenamiento; no se pueden eliminar desde aquí.
      </p>
      {message && <p className="text-xs text-muted-foreground" role="status">{message}</p>}
    </fieldset>
  );
}
