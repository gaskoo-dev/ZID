import { NextRequest, NextResponse } from 'next/server'

// Simple in-memory rate limiter (suitable for single-instance deployments)
const rateMap = new Map<string, { count: number; resetAt: number }>()

const WINDOW_MS = 60_000 // 1 minute
const MAX_REQUESTS = 5   // max 5 form submissions per IP per minute

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown'
  )
}

export function middleware(req: NextRequest) {
  if (
    req.nextUrl.pathname === '/api/form-submissions' &&
    req.method === 'POST'
  ) {
    const ip = getClientIp(req)
    const now = Date.now()
    const entry = rateMap.get(ip)

    if (!entry || now > entry.resetAt) {
      rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    } else {
      entry.count++
      if (entry.count > MAX_REQUESTS) {
        return new NextResponse(
          JSON.stringify({ error: 'Previše zahtjeva. Molimo pričekajte minutu.' }),
          { status: 429, headers: { 'Content-Type': 'application/json', 'Retry-After': '60' } },
        )
      }
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/api/form-submissions',
}
