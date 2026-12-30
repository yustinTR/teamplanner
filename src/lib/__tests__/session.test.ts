import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { unstable_doesMiddlewareMatch as doesProxyMatch } from "next/experimental/testing/server";

// Next.js expects its server runtime to provide this global
vi.hoisted(async () => {
  const { AsyncLocalStorage } = await import("node:async_hooks");
  Object.assign(globalThis, { AsyncLocalStorage });
});

vi.mock("@/lib/env", () => ({
  env: {
    NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:54999",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: "test-anon-key",
  },
}));

import { refreshSession } from "../supabase/session";
import { config } from "../../proxy";

const COOKIE = "sb-127-auth-token";
const now = () => Math.floor(Date.now() / 1000);

function sessionValue(expiresAt: number, refreshToken: string) {
  const part = (value: object) =>
    Buffer.from(JSON.stringify(value)).toString("base64url");
  const session = {
    access_token: `${part({ alg: "HS256", typ: "JWT" })}.${part({ sub: "user-1", exp: expiresAt })}.c2ln`,
    refresh_token: refreshToken,
    expires_at: expiresAt,
    expires_in: 3600,
    token_type: "bearer",
    user: { id: "user-1" },
  };
  return `base64-${part(session)}`;
}

function request(
  cookies: Record<string, string>,
  { method = "GET", accept = "text/html" } = {}
) {
  const cookie = Object.entries(cookies)
    .map(([name, value]) => `${name}=${value}`)
    .join("; ");
  return new NextRequest("https://example.test/dashboard", {
    method,
    headers: { accept, cookie },
  });
}

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});

describe("refreshSession", () => {
  it("leaves visitors without a session alone", async () => {
    const response = await refreshSession(request({ "tp-last-team-id": "1" }));
    expect(response.cookies.getAll()).toEqual([]);
    expect(response.headers.get("cache-control")).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends a valid session again with a long lifetime, without calling Supabase", async () => {
    const value = sessionValue(now() + 3000, "r0");
    const response = await refreshSession(request({ [COOKIE]: value }));
    const cookie = response.cookies.get(COOKIE);
    expect(cookie?.value).toBe(value);
    expect(cookie?.maxAge).toBeGreaterThan(300 * 24 * 3600);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends every part of a split session cookie, and nothing else", async () => {
    const value = sessionValue(now() + 3000, "r0");
    const response = await refreshSession(
      request({
        [`${COOKIE}.0`]: value.slice(0, 100),
        [`${COOKIE}.1`]: value.slice(100),
        [`${COOKIE}-code-verifier`]: "abc",
        "tp-last-team-id": "1",
      })
    );
    expect(response.cookies.getAll().map(({ name }) => name)).toEqual([
      `${COOKIE}.0`,
      `${COOKIE}.1`,
    ]);
  });

  it("stores the new session when the old one has expired", async () => {
    const expiresAt = now() + 3600;
    fetchMock.mockResolvedValue(
      Response.json({
        access_token: "new.access.token",
        refresh_token: "r1",
        expires_at: expiresAt,
        expires_in: 3600,
        token_type: "bearer",
        user: { id: "user-1" },
      })
    );
    const req = request({ [COOKIE]: sessionValue(now() - 600, "r0") });
    const response = await refreshSession(req);
    const value = response.cookies.get(COOKIE)?.value ?? "";
    const stored = Buffer.from(value.replace("base64-", ""), "base64url").toString();
    expect(JSON.parse(stored).refresh_token).toBe("r1");
    // The page rendered by this request sees the new session as well
    expect(req.cookies.get(COOKIE)?.value).toBe(value);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("clears the cookie when Supabase rejects the session", async () => {
    fetchMock.mockResolvedValue(
      Response.json(
        { code: "refresh_token_already_used", message: "Already used" },
        { status: 400 }
      )
    );
    const response = await refreshSession(
      request({ [COOKIE]: sessionValue(now() - 600, "r0") })
    );
    expect(response.cookies.get(COOKIE)).toMatchObject({ value: "", maxAge: 0 });
  });

  it("does not put a valid cookie back on background requests", async () => {
    const response = await refreshSession(
      request({ [COOKIE]: sessionValue(now() + 3000, "r0") }, { accept: "*/*" })
    );
    expect(response.cookies.getAll()).toEqual([]);
  });

  it("never touches the cookie on a server action such as signing out", async () => {
    const response = await refreshSession(
      request({ [COOKIE]: sessionValue(now() - 600, "r0") }, { method: "POST" })
    );
    expect(response.cookies.getAll()).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("proxy matcher", () => {
  const matches = (url: string) => doesProxyMatch({ config, nextConfig: {}, url });

  it.each(["/", "/dashboard", "/matches/1/lineup", "/login", "/blog/artikel"])(
    "runs on %s",
    (url) => expect(matches(url)).toBe(true)
  );

  it.each([
    "/api/og",
    "/auth/callback",
    "/_next/static/chunk.js",
    "/_vercel/insights/script.js",
    "/sw.js",
    "/manifest.json",
    "/volg/abc/agenda.ics",
  ])("skips %s", (url) => expect(matches(url)).toBe(false));
});
