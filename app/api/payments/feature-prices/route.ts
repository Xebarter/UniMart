import { dbError, jsonPublic } from '@/lib/api/http'
import { FEATURE_DURATION_DAYS, loadFeaturePrices } from '@/lib/payments/feature-prices'
import { createPublicClient } from '@/lib/supabase/public'

export async function GET() {
  const supabase = createPublicClient()
  try {
    const { map } = await loadFeaturePrices(supabase)
    return jsonPublic({ data: map, duration_days: FEATURE_DURATION_DAYS }, 60)
  } catch (error) {
    return dbError(error as { message?: string }, 'Unable to load feature prices.')
  }
}
