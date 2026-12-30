import { createServerClient, DEFAULT_COOKIE_OPTIONS } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { env } from "@/lib/env";
import type { Database } from "./types";

// Large sessions are split over several cookies: sb-<ref>-auth-token.0, .1, ...
const SESSION_COOKIE = /^sb-.+-auth-token(\.\d+)?$/;

/**
 * Keep the session cookie alive. This never decides who may see a page: the
 * layouts and API routes check the user themselves.
 *
 * Safari caps cookies written by JavaScript at 7 days, and the browser client
 * rewrites the session cookie on every token refresh. Sending the cookie again
 * from the server on each page load lifts that cap.
 */
export async function refreshSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  // Server actions (POST) write their own cookies. Touching the cookie there
  // could bring back a session that the action is signing out.
  if (request.method !== "GET") return response;

  const sessionCookies = request.cookies
    .getAll()
    .filter(({ name }) => SESSION_COOKIE.test(name));
  if (sessionCookies.length === 0) return response;

  let changed = false;
  const supabase = createServerClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          changed = true;
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Only calls Supabase when the access token has expired
  await supabase.auth.getSession();

  // Full page loads only: a background request could finish after the browser
  // has refreshed the session, and would put the older cookie back.
  const isPageLoad = request.headers.get("accept")?.includes("text/html");
  if (!changed && isPageLoad) {
    changed = true;
    sessionCookies.forEach(({ name, value }) =>
      response.cookies.set(name, value, DEFAULT_COOKIE_OPTIONS)
    );
  }

  if (changed) response.headers.set("Cache-Control", "private, no-store");
  return response;
}
