import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isProtectedRoute = createRouteMatcher([
  "/onboarding(.*)",
  "/organization(.*)",
  "/project(.*)",
  "/issue(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId, orgId, redirectToSignIn } = await auth();
  const { pathname } = req.nextUrl;

  // 1. Protect routes for unauthenticated users
  if (!userId && isProtectedRoute(req)) {
    return redirectToSignIn();
  }

  // 2. Optimized Redirect Logic
  // Avoid redirecting if the user is on home, onboarding, or using Clerk APIs
  if (
    userId &&
    !orgId &&
    pathname !== "/onboarding" &&
    pathname !== "/" &&
    !pathname.startsWith("/api") // Crucial to let Clerk's internal sync finish
  ) {
    return NextResponse.redirect(new URL("/onboarding", req.url));
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|png|gif|svg|ico|woff2?|ttf)).*)",
    "/(api|trpc)(.*)",
  ],
};