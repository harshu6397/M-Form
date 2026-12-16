import { NextResponse, type NextRequest } from 'next/server';

/**
 * Admin on its own subdomain (e.g. admin.mformindia.org).
 * Active only when ADMIN_HOST is set (production); local development is unchanged.
 *
 *   admin.mformindia.org/          -> /admin
 *   admin.mformindia.org/<page>    -> https://mformindia.org/<page>  (public pages live on the main domain)
 *   mformindia.org/admin/...       -> https://admin.mformindia.org/admin/...
 */
const ADMIN_PATHS = ['/admin', '/api', '/_next'];

export function proxy(request: NextRequest) {
  const adminHost = process.env.ADMIN_HOST;
  if (!adminHost) return NextResponse.next();

  const host = (request.headers.get('host') || '').split(':')[0];
  const { pathname, search } = request.nextUrl;
  const siteUrl = process.env.SITE_URL || 'https://mformindia.org';

  if (host === adminHost) {
    if (pathname === '/') {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    if (!ADMIN_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
      return NextResponse.redirect(new URL(`${pathname}${search}`, siteUrl));
    }
    // Keep the admin out of search results.
    const response = NextResponse.next();
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return response;
  }

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return NextResponse.redirect(`https://${adminHost}${pathname}${search}`);
  }

  return NextResponse.next();
}

export const config = {
  // Skip static files and the image optimizer.
  matcher: ['/((?!_next/static|_next/image|favicon\\.png|.*\\.(?:png|jpe?g|webp|svg|ico|txt|xml)$).*)'],
};
