import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_PAGES = ['/login', '/register'];
const PUBLIC_API = ['/api/auth/login', '/api/auth/register'];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('auth_token')?.value;

  if (PUBLIC_API.some((p) => pathname.startsWith(p))) return NextResponse.next();

  if (pathname.startsWith('/api/')) {
    if (!token) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    return NextResponse.next();
  }

  if (PUBLIC_PAGES.includes(pathname)) {
    if (token) return NextResponse.redirect(new URL('/dashboard', request.url));
    return NextResponse.next();
  }

  if (!token) return NextResponse.redirect(new URL('/login', request.url));

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|public).*)'],
};
