import axios, { AxiosError, AxiosHeaders } from "axios";

export type ApiError = {
  message: string;
  status?: number;
  code?: string;
  details?: unknown;
};

function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  const key = process.env.NEXT_PUBLIC_AUTH_TOKEN_KEY ?? "token";
  return window.localStorage.getItem(key);
}

function getApiKey(): string | null {
  return process.env.NEXT_PUBLIC_TEZPOST_API_KEY ?? null;
}

function makeRequestId(): string {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 30_000,
  withCredentials: true,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

http.interceptors.request.use((config) => {
  const headers = (config.headers ?? new AxiosHeaders()) as AxiosHeaders;

  if (!headers.has("x-request-id")) {
    headers.set("x-request-id", makeRequestId());
  }

  const token = getAuthToken();
  if (token && !headers.has("authorization")) {
    headers.set("authorization", `Bearer ${token}`);
  }

  const apiKey = getApiKey();
  if (apiKey && !headers.has("api-key")) {
    headers.set("Api-Key", apiKey);
  }

  config.headers = headers;
  return config;
});

function normalizeAxiosError(error: AxiosError): ApiError {
  const status = error.response?.status;

  if (typeof error.response?.data === "object" && error.response?.data) {
    const data = error.response.data as any;
    return {
      message: data.message ?? error.message,
      status,
      code: data.code,
      details: data,
    };
  }

  return {
    message: error.message,
    status,
    code: error.code,
    details: error.response?.data,
  };
}

http.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => Promise.reject(normalizeAxiosError(error)),
);
