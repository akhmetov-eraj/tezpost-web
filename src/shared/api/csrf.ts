import { http } from "./http";

let csrfReady = false;
let csrfPromise: Promise<void> | null = null;

function isCsrfEnabled(): boolean {
  return (process.env.NEXT_PUBLIC_USE_CSRF ?? "false").toLowerCase() === "true";
}

function getCsrfUrl(): string | null {
  const explicit = process.env.NEXT_PUBLIC_CSRF_URL;
  if (explicit) return explicit;

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) return null;

  // When using Next.js proxy (e.g. NEXT_PUBLIC_API_URL=/api/proxy),
  // csrf-cookie should be fetched from the same origin via the proxy.
  if (apiUrl.startsWith("/")) {
    const base = apiUrl.replace(/\/$/, "");
    return `${base}/sanctum/csrf-cookie`;
  }

  try {
    const url = new URL(apiUrl);
    const origin = url.origin;
    return `${origin}/sanctum/csrf-cookie`;
  } catch {
    return null;
  }
}

export async function ensureCsrfCookie(): Promise<void> {
  if (typeof window === "undefined") return;
  if (!isCsrfEnabled()) return;
  if (csrfReady) return;

  if (!csrfPromise) {
    csrfPromise = (async () => {
      const csrfUrl = getCsrfUrl();
      if (!csrfUrl) return;
      await http.get(csrfUrl);
      csrfReady = true;
    })().finally(() => {
      csrfPromise = null;
    });
  }

  await csrfPromise;
}
