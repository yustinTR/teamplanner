import { type NextRequest } from "next/server";
import { refreshSession } from "@/lib/supabase/session";

export async function proxy(request: NextRequest) {
  return refreshSession(request);
}

export const config = {
  matcher: [
    /*
     * Pages only. Skipped:
     * - api/ and auth/ (route handlers write their own session cookies)
     * - _next/ and _vercel/ (build output and platform scripts)
     * - anything with a file extension (public files, sw.js, sitemap.xml, agenda.ics)
     */
    "/((?!api/|auth/|_next/|_vercel/|.*\\.[^/]+$).*)",
  ],
};
