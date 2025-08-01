import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from './lib/auth';

/**
 * This middleware protects specific routes by checking for a valid JWT token.
 * If the token is missing or invalid, the user is redirected to the login page.
 */
export function middleware(req: NextRequest) {
  const protectedRoutes = ['/profile']; // You can add more routes here
  const authPaths = ['/login', '/register'];

  const isProtected = protectedRoutes.some((route) =>
    req.nextUrl.pathname.startsWith(route)
  );

  // Only check token if route is protected
  if (isProtected) {
    const token = req.cookies.get('token')?.value;

    // If no token, redirect to login
    if (!token) {
      return NextResponse.redirect(new URL('/login', req.url));
    }

    try {
      // Try verifying token
      verifyToken(token);
    } catch (err) {
      // If token is invalid or expired, redirect to login
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  // Continue to the requested page
  return NextResponse.next();
}

// Match all routes under /profile or any protected page you define
export const config = {
  matcher: ['/profile', '/dashboard/:path*'], // Add other protected routes as needed
};

































// import { verifyToken } from '@/lib/auth';
// import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';

// /**
//  * This middleware protects specific routes by checking for a valid JWT token.
//  * If the token is missing or invalid, the user is redirected to the login page.
// */
// const protectedPaths = [
//   '/profile', 
//   '/dashboard'
// ]; // You can add more routes here

// const authPaths = [
//   '/login'
// ];

// export function middleware(req: NextRequest) {
//   const { pathname } = req.nextUrl;

//   const authToken = req.cookies.get("token")?.value;

//   const isProtectedPath = protectedPaths.some(path => 
//     pathname === path || pathname.startsWith(`${path}/`)
//   );

//   const isAuthPath = authPaths.some(path => 
//     pathname === path || pathname.startsWith(`${path}/`)
//   );

//   if (isProtectedPath && !authToken) {
//     const url = new URL('/login', req.url);
//     url.searchParams.set('callbackUrl', encodeURI(pathname));
//     return NextResponse.redirect(url);
//   }

//   if (isAuthPath && authToken) {
//     return NextResponse.redirect(new URL('/dashboard', req.url));
//   }

//   return NextResponse.next();
// }

// // Match all routes under /profile or any protected page you define
// export const config = {
//   matcher: ['/dashboard/:path*', '/profile', '/api/:path*'],
// };
