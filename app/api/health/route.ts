import { jsonPublic } from '@/lib/api/http'
import { createPublicClient } from '@/lib/supabase/public'

export async function GET() {
  const supabase = createPublicClient()
  const { error } = await supabase.from('profiles').select('id').limit(1)
  return jsonPublic({
    ok: !error,
    database: error ? 'uninitialized' : 'ready',
    time: new Date().toISOString(),
  }, 60)
}
