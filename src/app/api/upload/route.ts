import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const BUCKET = 'articles'
const IMAGE_FOLDER = 'temario'
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_FILE_SIZE = 5 * 1024 * 1024

async function getAdminSupabase() {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) return { error: 'No autorizado.', supabase: null }

  const { data: profile, error: profileError } = await supabase
    .from('perfiles')
    .select('rol')
    .eq('id', user.id)
    .single()

  if (profileError || profile?.rol !== 'administrador') {
    return { error: 'Solo administradores pueden gestionar imágenes.', supabase: null }
  }

  return { error: null, supabase }
}

export async function GET() {
  try {
    const { supabase, error: accessError } = await getAdminSupabase()
    if (!supabase) return NextResponse.json({ error: accessError }, { status: 403 })

    const { data, error } = await supabase.storage.from(BUCKET).list(IMAGE_FOLDER, {
      limit: 100,
      sortBy: { column: 'created_at', order: 'desc' },
    })
    if (error) {
      console.error('Supabase Storage list error:', error.message)
      return NextResponse.json({ error: 'No se pudo cargar la galería de imágenes.' }, { status: 500 })
    }

    const images = (data ?? [])
      .filter((file) => file.id && file.name && !file.name.startsWith('.'))
      .map((file) => {
        const path = `${IMAGE_FOLDER}/${file.name}`
        const { data: publicUrl } = supabase.storage.from(BUCKET).getPublicUrl(path)
        return { name: file.name, path, url: publicUrl.publicUrl }
      })

    return NextResponse.json({ images }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Error en GET /api/upload:', error)
    return NextResponse.json({ error: 'Error interno al cargar las imágenes.' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { supabase, error: accessError } = await getAdminSupabase()
    if (!supabase) return NextResponse.json({ error: accessError }, { status: 403 })

    const formData = await req.formData()
    const file = formData.get('file')

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: 'Debes enviar un archivo en el campo "file".' },
        { status: 400 }
      )
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: 'Tipo de archivo no permitido. Usa JPG, PNG, WEBP o GIF.' },
        { status: 400 }
      )
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'La imagen debe pesar menos de 5 MB.' },
        { status: 400 }
      )
    }

    const folder = IMAGE_FOLDER

    const extension = file.name.split('.').pop()?.toLowerCase() || 'png'
    const baseName = file.name
      .replace(/\.[^/.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '-')
      .slice(0, 40)

    const filePath = `${folder}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${baseName}.${extension}`

    const buffer = Buffer.from(await file.arrayBuffer())

    const { data, error } = await supabase.storage
      .from(BUCKET)
      .upload(filePath, buffer, {
        contentType: file.type,
        upsert: false,
      })

    if (error) {
      console.error('Supabase Storage upload error:', error.message)
      return NextResponse.json(
        { error: `No se pudo subir la imagen: ${error.message}` },
        { status: 500 }
      )
    }

    const { data: publicUrlData } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(data.path)

    return NextResponse.json(
      {
        path: data.path,
        url: publicUrlData.publicUrl,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error en POST /api/articles/upload:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor al subir la imagen.' },
      { status: 500 }
    )
  }
}
