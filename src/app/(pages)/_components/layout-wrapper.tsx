"use client";

import { SiteHeader } from "./site-header";
import { ConditionalFooter } from "./conditional-footer";
import { Toaster } from "@/shared/ui/sonner";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="w-full">
        {children}
      </main>
      <ConditionalFooter />
      <Toaster />
    </div>
  );
}
