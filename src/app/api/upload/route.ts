import { NextRequest, NextResponse } from 'next/server'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { createClient as createSessionClient } from '@/lib/supabase/server'

const BUCKET = 'articles'
const IMAGE_FOLDER = 'temario'
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_FILE_SIZE = 5 * 1024 * 1024
const STORAGE_PAGE_SIZE = 1000

function createStorageAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !serviceRoleKey) throw new Error('La configuración privada de Supabase no está disponible.')

  return createSupabaseClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
}

async function getAdminSupabase() {
  const sessionClient = await createSessionClient()
  const { data: { user }, error: authError } = await sessionClient.auth.getUser()
  if (authError || !user) return { error: 'No autorizado.', supabase: null }

  const { data: profile, error: profileError } = await sessionClient
    .from('perfiles')
    .select('rol')
    .eq('id', user.id)
    .single()

  if (profileError || profile?.rol !== 'administrador') {
    return { error: 'Solo administradores pueden gestionar imágenes.', supabase: null }
  }

  return { error: null, supabase: createStorageAdminClient() }
}

async function listStoredImages(supabase: ReturnType<typeof createStorageAdminClient>) {
  const images: Array<{ name: string; path: string; url: string }> = []
  const pendingFolders = ['']

  while (pendingFolders.length > 0) {
    const folder = pendingFolders.pop()!
    let offset = 0

    while (true) {
      const { data, error } = await supabase.storage.from(BUCKET).list(folder, {
        limit: STORAGE_PAGE_SIZE,
        offset,
        sortBy: { column: 'name', order: 'asc' },
      })
      if (error) throw error
      if (!data?.length) break

      for (const entry of data) {
        const path = folder ? `${folder}/${entry.name}` : entry.name
        if (!entry.id) {
          if (!entry.name.startsWith('.')) pendingFolders.push(path)
          continue
        }

        const contentType = entry.metadata?.mimetype ?? entry.metadata?.contentType
        if (typeof contentType === 'string' && !contentType.startsWith('image/')) continue
        const { data: publicUrl } = supabase.storage.from(BUCKET).getPublicUrl(path)
        images.push({ name: entry.name, path, url: publicUrl.publicUrl })
      }

      if (data.length < STORAGE_PAGE_SIZE) break
      offset += data.length
    }
  }

  return images.sort((a, b) => a.name.localeCompare(b.name))
}

export async function GET() {
  try {
    const { supabase, error: accessError } = await getAdminSupabase()
    if (!supabase) return NextResponse.json({ error: accessError }, { status: 403 })

    const images = await listStoredImages(supabase)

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

    if (error) {//Este sería un error en la confuguración con los permisos de supabase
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
  } catch (error) {//Este es un error general del servidor a nivel de next.js
    console.error('Error en POST /api/articles/upload:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor al subir la imagen.' },
      { status: 500 }
    )
  }
}
