import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protect subscriber routes
  if (pathname.startsWith('/subscriber')) {
    const token = request.cookies.get('token')?.value

    if (!token) {
      return NextResponse.redirect(new URL('/signin', request.url))
    }

    try {
      // Verify JWT token
      const secret = new TextEncoder().encode(process.env.JWT_SECRET)
      jwtVerify(token, secret)
    } catch (error) {
      return NextResponse.redirect(new URL('/signin', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/subscriber/:path*']
}