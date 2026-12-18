import { NextResponse, type NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const headers = new Headers(request.headers)
  headers.set('x-site-locale', request.nextUrl.pathname.split('/')[1] || 'pt')
  return NextResponse.next({ request: { headers } })
}

export const config = { matcher: ['/', '/en', '/es', '/pesquisas', '/en/research', '/es/investigacion'] }
