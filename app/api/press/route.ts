import { jsonPublic } from '@/lib/api/http'
import { DEFAULT_PRESS_PAGE, normalizePressPage, pressSchemaError } from '@/lib/press'
import { createPublicClient } from '@/lib/supabase/public'
import type { PressPage } from '@/lib/types'

export async function GET() {
  const supabase = createPublicClient()
  const { data, error } = await supabase.from('press_pages').select('*').eq('id', 1).maybeSingle()

  if (pressSchemaError(error) || error || !data) {
    return jsonPublic({ data: DEFAULT_PRESS_PAGE }, 60)
  }

  return jsonPublic({ data: normalizePressPage(data as PressPage) }, 60)
}
