"use client";

import Link from "next/link";
import type { ChangeEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

import { BannersCarousel } from "@/features/banners";
import { HomePricingSection } from "@/features/pricing";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Card } from "@/shared/ui/card";
import { findOrderByTrackCode } from "@/entities/profile";
import { toast } from "sonner";

export default function Home() {
  const [trackingCode, setTrackingCode] = useState("");
  const [trackedProduct, setTrackedProduct] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const debounceTimerRef = useRef<number | null>(null);

  const normalizedTrackCode = useMemo(() => trackingCode.trim().toUpperCase(), [trackingCode]);

  async function runSearch(code: string) {
    const normalized = code.trim().toUpperCase();

    setSearchError(null);
    setNotFound(false);

    if (!normalized) {
      setTrackedProduct(null);
      setIsSearching(false);
      return;
    }

    // Allow searching for any track code format.
    // To avoid spam, require at least 2 characters.
    if (normalized.length < 2) {
      setTrackedProduct(null);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    try {
      const order = await findOrderByTrackCode(normalized);
      setTrackedProduct(order);
      setNotFound(!order);
    } catch (e: any) {
      setTrackedProduct(null);
      setNotFound(false);
      setSearchError(e?.message ?? "Ошибка поиска");
    } finally {
      setIsSearching(false);
    }
  }

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTrackingCode(e.target.value);
  };

  const handleManualSearch = () => {
    if (debounceTimerRef.current) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    void runSearch(trackingCode);
  };

  const steps = useMemo(
    () => ["Прием", "Упакован", "В Пути", "Заберите", "Оплачен"] as const,
    [],
  );

  const toText = (v: unknown, depth = 0): string => {
    if (depth > 2) return "";
    if (v == null) return "";
    if (typeof v === "string") return v;
    if (typeof v === "number" || typeof v === "boolean") return String(v);
    if (typeof v === "object") {
      const o = v as any;
      const candidate =
        o.display_name ??
        o.displayName ??
        o.name ??
        o.title ??
        o.value ??
        o.label ??
        o.text ??
        o.status ??
        o.type;
      if (typeof candidate === "string") return candidate;
      if (typeof candidate === "number") return String(candidate);
      if (candidate && typeof candidate === "object") {
        const nested = toText(candidate, depth + 1);
        if (nested) return nested;
      }
      if (o.id != null) return String(o.id);
      try {
        return JSON.stringify(o);
      } catch {
        return "";
      }
    }
    return String(v);
  };

  const statusMeta = useMemo(() => {
    const raw = trackedProduct?.status as any;
    const id =
      typeof raw === "number"
        ? raw
        : raw && typeof raw === "object" && raw.id != null
          ? Number(raw.id)
          : null;

    const text = toText(raw);
    return { id: Number.isFinite(id as number) ? (id as number) : null, text };
  }, [trackedProduct?.status]);

  const mapStatusTextToIndex = (text: string): number | null => {
    const raw = text.toLowerCase();
    if (!raw) return null;
    if (raw.includes("прием") || raw.includes("принят") || raw.includes("accept")) return 0;
    if (raw.includes("упак") || raw.includes("pack")) return 1;
    if (raw.includes("пути") || raw.includes("transit") || raw.includes("in_transit")) return 2;
    if (raw.includes("забер") || raw.includes("arriv") || raw.includes("pickup")) return 3;
    if (raw.includes("оплач") || raw.includes("paid") || raw.includes("pay")) return 4;
    return null;
  };

  const statusIndex = useMemo(() => {
    // Prefer text mapping over id, because APIs часто присылают объект {id: 1, name: 'Оплачен'}
    const byText = mapStatusTextToIndex(statusMeta.text);
    if (byText != null) return byText;

    if (statusMeta.id != null) {
      const idx = statusMeta.id - 1;
      return idx >= 0 && idx <= 4 ? idx : 0;
    }

    return 0;
  }, [statusMeta.id, statusMeta.text]);

  const displayTrackCode = useMemo(
    () => String(trackedProduct?.track_code ?? trackedProduct?.code ?? normalizedTrackCode ?? "—"),
    [normalizedTrackCode, trackedProduct?.code, trackedProduct?.track_code],
  );

  const approxSize = useMemo(() => {
    const d = trackedProduct?.dimensions;
    if (typeof d === "string" && d.trim()) return d;
    const l = trackedProduct?.length;
    const w = trackedProduct?.width;
    const h = trackedProduct?.height;
    if (l != null && w != null && h != null) return `${l}×${w}×${h}`;
    const volume = trackedProduct?.volume;
    if (volume != null) return String(volume);
    return "—";
  }, [trackedProduct?.dimensions, trackedProduct?.height, trackedProduct?.length, trackedProduct?.volume, trackedProduct?.width]);

  const approxWeight = useMemo(() => {
    const weight = trackedProduct?.weight;
    return weight != null && String(weight).trim() ? String(weight) : "—";
  }, [trackedProduct?.weight]);

  const origin = useMemo(() => {
    const o = trackedProduct?.origin ?? trackedProduct?.from ?? trackedProduct?.city ?? trackedProduct?.warehouse_city;
    const text = toText(o).trim();
    return text ? text : "Гуанджоу";
  }, [trackedProduct?.city, trackedProduct?.from, trackedProduct?.origin, trackedProduct?.warehouse_city]);

  const deliveryType = useMemo(() => {
    const v = trackedProduct?.delivery_type ?? trackedProduct?.shipping_type ?? trackedProduct?.shipping;
    const text = toText(v).trim();
    return text ? text : "—";
  }, [trackedProduct?.delivery_type, trackedProduct?.shipping, trackedProduct?.shipping_type]);

  const displayDate = useMemo(() => {
    const raw = trackedProduct?.created_at ?? trackedProduct?.date ?? trackedProduct?.createdAt;
    if (!raw) return "—";
    const d = new Date(String(raw));
    if (Number.isNaN(d.getTime())) return String(raw);
    return d.toLocaleString("ru-RU");
  }, [trackedProduct?.createdAt, trackedProduct?.created_at, trackedProduct?.date]);

  useEffect(() => {
    // debounce: avoid sending request for every keystroke
    if (debounceTimerRef.current) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    setSearchError(null);
    setNotFound(false);

    if (!normalizedTrackCode) {
      setTrackedProduct(null);
      setIsSearching(false);
      return;
    }

    // Don't auto-search too early
    if (normalizedTrackCode.length < 2) {
      setTrackedProduct(null);
      setIsSearching(false);
      return;
    }

    debounceTimerRef.current = window.setTimeout(() => {
      void runSearch(normalizedTrackCode);
    }, 500);

    return () => {
      if (debounceTimerRef.current) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [normalizedTrackCode]);

  return (
    <div className="space-y-10">
      <section className="pt-4">
        <div className="mx-auto w-full max-w-6xl space-y-10">
          <BannersCarousel />

          <div className="space-y-6">
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Введите трек код</h1>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div className="flex flex-col gap-2">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleManualSearch();
                    }}
                    className="flex max-w-md gap-2"
                  >
                    <Input
                      value={trackingCode}
                      onChange={handleInputChange}
                      placeholder="Введите трек-код"
                      className="flex-1"
                    />
                    <Button type="submit" disabled={isSearching}>
                      Поиск
                    </Button>
                  </form>
                  <div className="text-xs text-muted-foreground">Например: TZP-123456</div>
                  {isSearching ? (
                    <div className="text-xs text-muted-foreground">Поиск…</div>
                  ) : searchError ? (
                    <div className="text-xs text-destructive">{searchError}</div>
                  ) : notFound ? (
                    <div className="text-xs text-muted-foreground">Ничего не найдено</div>
                  ) : null}
                </div>
              </div>

              {trackedProduct && (
                <Card className="overflow-hidden p-0">
                  <div className="w-full border-b bg-muted">
                    <img
                      src="/icons/package.svg"
                      alt="package"
                      className="h-28 w-full object-contain py-4"
                    />
                  </div>

                  <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs text-muted-foreground">Трек-код</div>
                          <div className="truncate text-base font-semibold">{displayTrackCode}</div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              void navigator.clipboard.writeText(displayTrackCode);
                              toast("Скопировано");
                            }}
                            disabled={!displayTrackCode || displayTrackCode === "—"}
                          >
                            <span className="flex items-center gap-2">
                              <img src="/icons/copy-01-bulk-rounded.svg" alt="copy" width={16} height={16} />
                              Copy
                            </span>
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => {
                              toast("Скоро: привязка заказа");
                            }}
                          >
                            Привязаться заказ
                          </Button>
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="text-xs text-muted-foreground">Статус заказа</div>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          {steps.map((s, idx) => {
                            const state = idx < statusIndex ? "done" : idx === statusIndex ? "active" : "todo";
                            const circleClass =
                              state === "active"
                                ? "border-orange-500 bg-orange-500/10 shadow-sm shadow-orange-500/20"
                                : state === "done"
                                  ? "border-orange-500/50 bg-orange-500/5"
                                  : "border-border/50 bg-muted/30";

                            const labelClass =
                              state === "active"
                                ? "text-orange-600 font-semibold"
                                : state === "done"
                                  ? "text-foreground/80"
                                  : "text-muted-foreground";

                            return (
                              <div key={s} className="flex items-center">
                                <div className="flex flex-col items-center gap-2">
                                  <div className={`flex h-11 w-11 items-center justify-center rounded-full border ${circleClass}`}
                                  >
                                    <img
                                      src={`/icons/${idx + 1}.svg`}
                                      alt={s}
                                      width={22}
                                      height={22}
                                    />
                                  </div>
                                  <div className={`text-xs font-medium ${labelClass}`}>{s}</div>
                                </div>

                                {idx < steps.length - 1 ? (
                                  <div
                                    className={
                                      idx < statusIndex
                                        ? "mx-2 h-0.5 w-8 bg-orange-500/50"
                                        : "mx-2 h-0.5 w-8 bg-border/50"
                                    }
                                  />
                                ) : null}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-lg border p-3">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <img src="/icons/dimensions.svg" alt="size" width={16} height={16} />
                            Приблизительный размер
                          </div>
                          <div className="text-sm font-medium">{approxSize}</div>
                        </div>
                        <div className="rounded-lg border p-3">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <img src="/icons/weight-scale.svg" alt="weight" width={16} height={16} />
                            Приблизительный вес
                          </div>
                          <div className="text-sm font-medium">{approxWeight}</div>
                        </div>
                        <div className="rounded-lg border p-3">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <img src="/icons/package.svg" alt="status" width={16} height={16} />
                            Статус (текст)
                          </div>
                          <div className="text-sm font-medium">{statusMeta.text || "—"}</div>
                        </div>
                        <div className="rounded-lg border p-3">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <img src="/icons/where.svg" alt="from" width={16} height={16} />
                            Откуда
                          </div>
                          <div className="text-sm font-medium">{origin}</div>
                        </div>
                        <div className="rounded-lg border p-3">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <img src="/icons/delivery.svg" alt="delivery" width={16} height={16} />
                            Тип доставки
                          </div>
                          <div className="text-sm font-medium">{deliveryType}</div>
                        </div>
                        <div className="rounded-lg border p-3">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <img src="/icons/delivery-time.svg" alt="date" width={16} height={16} />
                            Дата
                          </div>
                          <div className="text-sm font-medium">{displayDate}</div>
                        </div>
                      </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="p-6 md:p-10">
        <div className="mx-auto w-full max-w-6xl">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Цены</h2>
            
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="p-6">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <span className="text-xl">⚖️</span>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Цена за 1 кг</div>
                    <div className="text-xl font-bold">$5.50</div>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center">
                    <span className="text-xl">📦</span>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Объемный вес</div>
                    <div className="text-xl font-bold">1:6</div>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center">
                    <span className="text-xl">💰</span>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Минимальная цена</div>
                    <div className="text-xl font-bold">$15.00</div>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center">
                    <span className="text-xl">💵</span>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Валюта</div>
                    <div className="text-xl font-bold">USD</div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="p-6 md:p-10">
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-6">
              <div className="text-sm font-semibold">Как это работает</div>
              <div className="mt-4 grid gap-3">
                <div className="rounded-xl border bg-background p-4">
                  <div className="text-xs text-muted-foreground">Шаг 1</div>
                  <div className="text-sm font-medium">Сдали на склад</div>
                </div>
                <div className="rounded-xl border bg-background p-4">
                  <div className="text-xs text-muted-foreground">Шаг 2</div>
                  <div className="text-sm font-medium">В пути</div>
                </div>
                <div className="rounded-xl border bg-background p-4">
                  <div className="text-xs text-muted-foreground">Шаг 3</div>
                  <div className="text-sm font-medium">Получили</div>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold">Склады</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    Адреса складов в Китае и Таджикистане + карта.
                  </div>
                </div>
                <a
                  className="inline-flex h-9 items-center justify-center rounded-md border bg-background px-4 text-sm font-medium hover:bg-accent"
                  href="/warehouses"
                >
                  Открыть
                </a>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border bg-background p-4">
                  <div className="text-sm font-medium">Китай</div>
                  <div className="mt-1 text-sm text-muted-foreground">Гуанчжоу / Иу / Урумчи</div>
                </div>
                <div className="rounded-xl border bg-background p-4">
                  <div className="text-sm font-medium">Таджикистан</div>
                  <div className="mt-1 text-sm text-muted-foreground">Душанбе / Худжанд</div>
                </div>
                <div className="rounded-xl border bg-background p-4 md:col-span-2">
                  <div className="text-sm font-medium">Мини-карта (placeholder)</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    Здесь будет карта с маркерами складов.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="p-6 md:p-10">
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid gap-4 md:grid-cols-3">
            <a className="rounded-xl border bg-card p-5 hover:bg-accent" href="/warehouses">
              <div className="text-sm font-semibold">Склады</div>
              <div className="mt-1 text-sm text-muted-foreground">Адреса + карта</div>
            </a>
            <a className="rounded-xl border bg-card p-5 hover:bg-accent" href="/pricing">
              <div className="text-sm font-semibold">Цены</div>
              <div className="mt-1 text-sm text-muted-foreground">Авиа / Авто</div>
            </a>
            <a className="rounded-xl border bg-card p-5 hover:bg-accent" href="/delivery-times">
              <div className="text-sm font-semibold">Сроки</div>
              <div className="mt-1 text-sm text-muted-foreground">По городам Китая</div>
            </a>
          </div>
        </div>
      </section>

      <section className="p-6 md:p-10">
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold">FAQ</div>
                  <div className="mt-1 text-sm text-muted-foreground">Частые вопросы по доставке и оплате.</div>
                </div>
                <a
                  className="inline-flex h-9 items-center justify-center rounded-md border bg-background px-4 text-sm font-medium hover:bg-accent"
                  href="/faq"
                >
                  Все вопросы
                </a>
              </div>
              <div className="mt-4 grid gap-3">
                <div className="rounded-xl border bg-background p-4">
                  <div className="text-sm font-medium">Как узнать статус доставки?</div>
                  <div className="mt-1 text-sm text-muted-foreground">Введите трек-код на странице отслеживания.</div>
                </div>
                <div className="rounded-xl border bg-background p-4">
                  <div className="text-sm font-medium">Какие сроки доставки?</div>
                  <div className="mt-1 text-sm text-muted-foreground">Посмотрите сроки по городам Китая.</div>
                </div>
                <div className="rounded-xl border bg-background p-4">
                  <div className="text-sm font-medium">Что нельзя отправлять?</div>
                  <div className="mt-1 text-sm text-muted-foreground">Список запрещённых товаров доступен на сайте.</div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="text-sm font-semibold">Быстрая связь</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Если нужна помощь — напишите оператору или уточните детали доставки.
              </div>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <a
                  className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
                  href="/operators"
                >
                  Операторы
                </a>
                <a
                  className="inline-flex h-10 items-center justify-center rounded-md border bg-background px-5 text-sm font-medium hover:bg-accent"
                  href="/tracking"
                >
                  Перейти к отслеживанию
                </a>
              </div>

              <div className="mt-4 rounded-xl border bg-background p-4 text-sm text-muted-foreground">
                Подсказка: переключайте язык в шапке сайта (RU / EN / TJ).
              </div>

              <div className="mt-4 text-sm">
                <Link className="text-muted-foreground hover:text-foreground" href="/prohibited-items">
                  Запрещённые товары →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
