import { supabase } from './supabase'

// Pictures for articles live in the public "article-media" bucket
// (created by supabase/migrations/*_article_media.sql). Only admins can upload.
const BUCKET = 'article-media'
const MAX_BYTES = 5 * 1024 * 1024
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export async function uploadImage(file: File): Promise<string> {
  if (!supabase) throw new Error('The blog database is not connected.')
  if (!TYPES.includes(file.type)) throw new Error('Use a JPG, PNG, WebP or GIF picture.')
  if (file.size > MAX_BYTES) throw new Error('That picture is over 5 MB. Please use a smaller one.')

  const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg'
  const path = `${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${ext}`
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { cacheControl: '31536000', contentType: file.type })
  if (error) {
    if (/bucket not found/i.test(error.message)) {
      throw new Error('Picture uploads are not set up yet. Run the database migrations (see the README).')
    }
    throw new Error(error.message)
  }
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
}
