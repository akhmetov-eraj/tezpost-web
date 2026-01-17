export const AUTH_COOKIE_NAME = "tezpost_token";

function getTokenKey() {
  return process.env.NEXT_PUBLIC_AUTH_TOKEN_KEY ?? "token";
}

export function getClientToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(getTokenKey());
}

export function setClientToken(token: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(getTokenKey(), token);

  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${AUTH_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; SameSite=Lax${secure}`;
}

export function clearClientToken() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(getTokenKey());

  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${AUTH_COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
}
