import { NextResponse, type NextRequest } from "next/server";

export const runtime = "nodejs";

function getUpstreamBaseUrl(): string {
  const base = process.env.TEZPOST_UPSTREAM_URL;
  if (!base) {
    throw new Error("TEZPOST_UPSTREAM_URL is not set");
  }
  return base.replace(/\/$/, "");
}

const HOP_BY_HOP_HEADERS = new Set([
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "host",
]);

function rewriteSetCookieForDev(request: NextRequest, value: string): string {
  const host = request.headers.get("host") ?? "";
  const proto = request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", "");

  const isLocalhost = host.startsWith("localhost") || host.startsWith("127.0.0.1");
  const isHttp = proto === "http";

  if (!isLocalhost) return value;

  let out = value;
  out = out.replace(/;\s*Domain=[^;]+/gi, "");

  if (isHttp) {
    out = out.replace(/;\s*Secure/gi, "");
    out = out.replace(/;\s*SameSite=None/gi, "; SameSite=Lax");
  }

  return out;
}

function buildUpstreamHeaders(req: NextRequest): Headers {
  const headers = new Headers();

  req.headers.forEach((value, key) => {
    const lower = key.toLowerCase();
    if (HOP_BY_HOP_HEADERS.has(lower)) return;
    headers.set(key, value);
  });

  return headers;
}

async function handler(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;

  const upstream = `${getUpstreamBaseUrl()}/${path.map(encodeURIComponent).join("/")}${req.nextUrl.search}`;

  const method = req.method.toUpperCase();
  const headers = buildUpstreamHeaders(req);

  const init: RequestInit = {
    method,
    headers,
    redirect: "manual",
  };

  if (method !== "GET" && method !== "HEAD") {
    const body = await req.arrayBuffer();
    init.body = body;
  }

  const res = await fetch(upstream, init);

  const outHeaders = new Headers();
  res.headers.forEach((value, key) => {
    const lower = key.toLowerCase();
    if (HOP_BY_HOP_HEADERS.has(lower)) return;

    // Let Next handle content-encoding automatically.
    if (lower === "content-encoding") return;

    // Preserve multiple Set-Cookie headers.
    if (lower === "set-cookie") {
      outHeaders.append(key, rewriteSetCookieForDev(req, value));
      return;
    }

    outHeaders.set(key, value);
  });

  return new NextResponse(res.body, {
    status: res.status,
    headers: outHeaders,
  });
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
export const OPTIONS = handler;
