import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = request.headers.get('host') || '';
  const { pathname } = request.nextUrl;
  
  // Resolve subdomain
  let subdomain = '';
  if (hostname.includes('localhost') || hostname.includes('lvh.me')) {
    const hostParts = hostname.split(':');
    const domainParts = hostParts[0].split('.');
    if (domainParts.length > 1) {
      subdomain = domainParts[0];
    }
  } else {
    const hostParts = hostname.split('.');
    if (hostParts.length > 2) {
      subdomain = hostParts[0];
    }
  }

  // Rewrite for seller subdomains
  const reservedSubdomains = ['www', 'creator', 'hub', 'admin', 'api'];
  if (subdomain && !reservedSubdomains.includes(subdomain.toLowerCase())) {
    // If accessing the store root, rewrite internally to /store/[subdomain]
    if (pathname === '/') {
      url.pathname = `/store/${subdomain.toLowerCase()}`;
      return NextResponse.rewrite(url);
    }
  }

  // Mock auth token from cookies
  const userToken = request.cookies.get('auth_token')?.value;
  const userRole = request.cookies.get('user_role')?.value; // MASTER_ADMIN, SELLER, CUSTOMER, GUEST

  // Define route protections based on new structure
  const isAdminRoute = pathname.startsWith('/dashboard/admin');
  const isSellerRoute = pathname.startsWith('/dashboard/seller');
  const isCustomerRoute = pathname.startsWith('/dashboard/customer');
  const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/register');

  // If user is logged in and tries to access login/register, redirect to their dashboard,
  // EXCEPT when they are explicitly trying to switch to a different role/portal (e.g., going from Buyer to Seller/Admin).
  if (userToken && isAuthRoute) {
    const targetRoleParam = request.nextUrl.searchParams.get('role')?.toUpperCase();
    const currentRole = userRole?.toUpperCase();

    // Map query param aliases
    const targetRole = targetRoleParam === 'ADMIN' ? 'MASTER_ADMIN' : targetRoleParam;

    // If no target role is specified, or if their current role matches the target role, redirect to active dashboard
    if (!targetRole || currentRole === targetRole) {
      if (currentRole === 'MASTER_ADMIN') return NextResponse.redirect(new URL('/dashboard/admin', request.url));
      if (currentRole === 'SELLER') return NextResponse.redirect(new URL('/dashboard/seller', request.url));
      return NextResponse.redirect(new URL('/dashboard/customer', request.url));
    }
    // Otherwise, let them see the login/register screen for the other portal so they can switch roles!
  }

  // Protect Admin Dashboard
  if (isAdminRoute) {
    if (!userToken) return NextResponse.redirect(new URL('/login', request.url));
    if (userRole !== 'MASTER_ADMIN') return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  // Protect Seller Dashboard
  if (isSellerRoute) {
    if (!userToken) return NextResponse.redirect(new URL('/login', request.url));
    if (userRole !== 'SELLER' && userRole !== 'MASTER_ADMIN') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
    
    // Block seller dashboard access if onboarding is not completed
    const onboardingCompleted = request.cookies.get('onboarding_completed')?.value === 'true';
    if (userRole === 'SELLER' && !onboardingCompleted) {
      return NextResponse.redirect(new URL('/onboarding', request.url));
    }
  }

  // Protect Customer Dashboard
  if (isCustomerRoute) {
    if (!userToken) return NextResponse.redirect(new URL('/login', request.url));
  }

  // Protect Onboarding Route
  const isOnboardingRoute = pathname.startsWith('/onboarding');
  if (isOnboardingRoute) {
    if (!userToken) return NextResponse.redirect(new URL('/login', request.url));
    if (userRole !== 'SELLER') return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  // Redirect legacy /dashboard to /dashboard/customer
  if (pathname === '/dashboard') {
    return NextResponse.redirect(new URL('/dashboard/customer', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
