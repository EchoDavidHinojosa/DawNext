import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const BUCKET = 'articles'
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export async function POST(req: NextRequest) {
  try {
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

  
    const supabase = await createClient()

    const rawFolder = formData.get('folder')
    const folder =
      typeof rawFolder === 'string' && rawFolder.trim()
        ? rawFolder.trim().replace(/[^a-zA-Z0-9/_-]/g, '').replace(/^\/+|\/+$/g, '')
        : 'temario'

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