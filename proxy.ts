import { updateSession } from '@/lib/supabase/proxy'
import { type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  return await updateSession(request)
}

export const config = {
  matcher: [
    /*
     * Match page navigations only. API routes, workers, and static assets
     * skip session refresh so Hobby Active CPU is not spent on every request.
     */
    '/((?!_next/static|_next/image|favicon.ico|api/|push-worker|firebase-messaging-sw\\.js|.*opengraph-image|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|webmanifest|js)$).*)',
  ],
}
