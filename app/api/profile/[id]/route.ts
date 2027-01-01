import { createPublicClient } from '@/lib/supabase/public'
import { dbError, jsonError, jsonPublic } from '@/lib/api/http'

type Params = { params: Promise<{ id: string }> }

export async function GET(_request: Request, { params }: Params) {
  const { id } = await params
  const supabase = createPublicClient()
  const { data, error } = await supabase.from('profiles').select('id, display_name, university, campus, bio, avatar_url, verified, created_at').eq('id', id).maybeSingle()
  if (error) return dbError(error, 'Unable to load profile.')
  if (!data) return jsonError('Profile not found.', 404)
  const { data: listings } = await supabase.from('listings').select('*, listing_media(*)').eq('owner_id', id).eq('status', 'active').order('featured_until', { ascending: false, nullsFirst: false }).order('created_at', { ascending: false })
  return jsonPublic({ data, listings: listings ?? [] }, 30)
}
