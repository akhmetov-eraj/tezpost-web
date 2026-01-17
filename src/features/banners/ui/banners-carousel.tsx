"use client";

import * as React from "react";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";

import { getBanners } from "@/entities/banners/api";
import type { Banner } from "@/entities/banners/model";
import { Button } from "@/shared/ui/button";

function clampIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  const m = index % length;
  return m < 0 ? m + length : m;
}

function resolveBannerUrl(url: string): string {
  if (!url) return url;
  if (/^https?:\/\//i.test(url)) return url;

  const origin = process.env.NEXT_PUBLIC_ASSETS_ORIGIN ?? "https://api.tezpost.ru";
  if (url.startsWith("/")) return `${origin}${url}`;
  return `${origin}/${url}`;
}

function Skeleton() {
  return (
    <div className="relative overflow-hidden rounded-2xl border bg-card">
      <div className="h-[220px] w-full animate-pulse bg-muted sm:h-[300px] md:h-[380px]" />
    </div>
  );
}

function Dots({
  count,
  active,
  onSelect,
}: {
  count: number;
  active: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`Go to banner ${i + 1}`}
          className={
            i === active
              ? "h-1.5 w-5 rounded-full bg-white/90"
              : "h-1.5 w-1.5 rounded-full bg-white/60 hover:bg-white/80"
          }
        />
      ))}
    </div>
  );
}

export function BannersCarousel({ className }: { className?: string }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["banners"],
    queryFn: getBanners,
    staleTime: 60_000,
  });

  const banners = React.useMemo<Banner[]>(
    () => (data ?? []).filter((b) => b.hide === 0 && Boolean(b.url)),
    [data],
  );

  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    setIndex(0);
  }, [banners.length]);

  const active = clampIndex(index, banners.length);
  const banner = banners[active];

  if (isLoading) return <Skeleton />;
  if (isError) return null;
  if (!banner) return null;

  return (
    <section className={className} aria-label="Banners">
      <div className="relative overflow-hidden rounded-2xl border bg-card">
        <div className="relative h-[220px] w-full sm:h-[300px] md:h-[380px]">
          <Image
            src={resolveBannerUrl(banner.url)}
            alt={banner.name || "Banner"}
            fill
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
            priority
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />

          <div className="absolute bottom-4 left-4 flex items-center gap-3">
            <Dots count={banners.length} active={active} onSelect={(i) => setIndex(i)} />
          </div>

          {banners.length > 1 ? (
            <>
              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur hover:bg-background"
                onClick={() => setIndex((v) => v - 1)}
                aria-label="Previous banner"
              >
                ‹
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur hover:bg-background"
                onClick={() => setIndex((v) => v + 1)}
                aria-label="Next banner"
              >
                ›
              </Button>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
