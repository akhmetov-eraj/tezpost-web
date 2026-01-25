"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Suspense } from "react";

import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import type { TrackingStatusKey } from "@/shared/i18n";
import { useT } from "@/shared/i18n/react";

const statusOrder: TrackingStatusKey[] = [
  "accepted",
  "warehouse",
  "in_transit",
  "arrived",
  "door_delivery",
];

const STORAGE_KEY = "tezpost.lastTrackingCodes";

function upsertRecent(list: string[], code: string) {
  const normalized = code.trim();
  const next = [normalized, ...list.filter((x) => x !== normalized)];
  return next.slice(0, 5);
}

function TrackingPage() {
  const t = useT();
  const searchParams = useSearchParams();
  const initialCode = (searchParams.get("code") ?? "").trim();

  const [code, setCode] = React.useState(initialCode);
  const [recent, setRecent] = React.useState<string[]>([]);

  const [isLoading, setIsLoading] = React.useState(false);
  const [notFound, setNotFound] = React.useState(false);
  const [status, setStatus] = React.useState<TrackingStatusKey>("warehouse");

  const events = React.useMemo(
    () =>
      [
        {
          at: "2026-01-17 10:20",
          location: "Guangzhou",
          text: "Accepted at warehouse",
          status: "accepted" as const,
        },
        {
          at: "2026-01-18 15:05",
          location: "Guangzhou",
          text: "At warehouse, preparing for shipment",
          status: "warehouse" as const,
        },
        {
          at: "2026-01-20 09:40",
          location: "In transit",
          text: "Dispatched, in transit",
          status: "in_transit" as const,
        },
      ],
    [],
  );

  React.useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    try {
      const parsed = raw ? (JSON.parse(raw) as unknown) : [];
      if (Array.isArray(parsed)) {
        const list = parsed.filter((x) => typeof x === "string");
        setRecent(list.slice(0, 5));
      }
    } catch {
      setRecent([]);
    }
  }, []);

  React.useEffect(() => {
    if (!initialCode) return;
    void handleSearch(initialCode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSearch(nextCode?: string) {
    const value = (nextCode ?? code).trim();
    if (!value) return;

    setIsLoading(true);
    setNotFound(false);

    await new Promise((r) => setTimeout(r, 350));

    const isMissing = value.toLowerCase().includes("404");
    setNotFound(isMissing);
    setStatus(isMissing ? "accepted" : "in_transit");

    setIsLoading(false);

    const updated = upsertRecent(recent, value);
    setRecent(updated);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  const activeIndex = statusOrder.indexOf(status);

  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">{t.tracking.title}</h1>
          <p className="text-sm text-muted-foreground">{t.tracking.subtitle}</p>
        </div>

        <Card className="p-6">
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div className="space-y-2">
              <div className="text-sm font-medium">{t.tracking.trackCodeLabel}</div>
              <Input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={t.tracking.placeholder}
                autoComplete="off"
              />
            </div>
            <div className="flex gap-2">
              <Button type="button" onClick={() => void handleSearch()} disabled={isLoading}>
                {t.tracking.actionTrack}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  const url = `${window.location.origin}/tracking?code=${encodeURIComponent(code.trim())}`;
                  void navigator.clipboard.writeText(url);
                  toast(t.common.toastLinkCopied);
                }}
                disabled={!code.trim()}
              >
                {t.common.share}
              </Button>
            </div>
          </div>

          {recent.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {recent.map((c) => (
                <Button key={c} type="button" variant="secondary" size="sm" onClick={() => {
                  setCode(c);
                  void handleSearch(c);
                }}>
                  {c}
                </Button>
              ))}
            </div>
          ) : null}
        </Card>

        {isLoading ? (
          <Card className="p-6">
            <div className="text-sm text-muted-foreground">{t.common.loading}</div>
          </Card>
        ) : notFound ? (
          <Card className="p-6">
            <div className="text-base font-semibold">{t.tracking.notFoundTitle}</div>
            <div className="mt-2 text-sm text-muted-foreground">{t.tracking.notFoundHint}</div>
            <div className="mt-4">
              <Button asChild>
                <Link href="/operators">{t.common.help}</Link>
              </Button>
            </div>
          </Card>
        ) : code.trim() ? (
          <div className="grid gap-6">
            <Card className="p-6">
              <div className="flex flex-col gap-1">
                <div className="text-sm text-muted-foreground">{t.tracking.currentStatus}</div>
                <div className="text-xl font-semibold">{t.statuses[status]}</div>
              </div>

              <div className="mt-5 grid gap-2 md:grid-cols-5">
                {statusOrder.map((s, idx) => {
                  const state = idx < activeIndex ? "done" : idx === activeIndex ? "active" : "todo";
                  return (
                    <div
                      key={s}
                      className={
                        state === "active"
                          ? "rounded-lg border bg-accent px-3 py-2"
                          : state === "done"
                            ? "rounded-lg border px-3 py-2 opacity-80"
                            : "rounded-lg border px-3 py-2 opacity-50"
                      }
                    >
                      <div className="text-xs text-muted-foreground">{idx + 1}</div>
                      <div className="text-sm font-medium">{t.statuses[s]}</div>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6">
              <div className="text-base font-semibold">{t.tracking.history}</div>
              <div className="mt-4 grid gap-3">
                {events.map((e) => (
                  <div key={`${e.at}-${e.location}`} className="rounded-lg border p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-sm font-medium">{e.location}</div>
                      <div className="text-xs text-muted-foreground">{e.at}</div>
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">{e.text}</div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-muted-foreground">
                Если есть вопросы — операторы помогут онлайн.
              </div>
              <Button asChild>
                <Link href="/operators">{t.common.help}</Link>
              </Button>
            </div>
          </div>
        ) : null}

        <div className="md:hidden">
          <div className="sticky bottom-3">
            <Button className="w-full" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              {t.tracking.enterNewCode}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrackingPageWrapper() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white p-4">Загрузка...</div>}>
      <TrackingPage />
    </Suspense>
  );
}

export default TrackingPageWrapper;
