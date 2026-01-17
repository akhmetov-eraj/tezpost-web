import { http } from "@/shared/api/http";

import type {
  AuthTokenResponse,
  LoginRequest,
  NumberCheckRequest,
  SendSmsRequest,
  UserProfile,
} from "./model";

function unwrapToken(payload: AuthTokenResponse): string | null {
  if (typeof payload.token === "string" && payload.token.length) return payload.token;
  if (typeof payload.access_token === "string" && payload.access_token.length) return payload.access_token;
  if (typeof payload.bearer_token === "string" && payload.bearer_token.length) return payload.bearer_token;
  return null;
}

async function ensureCsrfOnceOn419(err: any) {
  if (err?.status !== 419) throw err;
  await http.get("/sanctum/csrf-cookie");
}

async function postWithCsrfRetry<T>(url: string, body?: unknown): Promise<T> {
  try {
    const { data } = await http.post<T>(url, body);
    return data;
  } catch (e: any) {
    await ensureCsrfOnceOn419(e);
    const { data } = await http.post<T>(url, body);
    return data;
  }
}

export async function login(input: LoginRequest): Promise<{ token: string | null; raw: AuthTokenResponse }> {
  const data = await postWithCsrfRetry<AuthTokenResponse>("/auth/login", input);
  return { token: unwrapToken(data), raw: data };
}

export async function sendSms(input: SendSmsRequest): Promise<unknown> {
  return postWithCsrfRetry<unknown>("/auth/send-sms", input);
}

export async function numberCheck(input: NumberCheckRequest): Promise<{ token: string | null; raw: AuthTokenResponse }> {
  const data = await postWithCsrfRetry<AuthTokenResponse>("/auth/number-check", input);
  return { token: unwrapToken(data), raw: data };
}

export async function getUser(): Promise<UserProfile> {
  const { data } = await http.get<UserProfile>("/auth/user");
  return data;
}

export async function logout(): Promise<unknown> {
  return postWithCsrfRetry<unknown>("/auth/logout");
}
