"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "./site-footer";

export function ConditionalFooter() {
  const pathname = usePathname();
  
  // Hide footer on client pages
  if (pathname?.startsWith('/client')) {
    return null;
  }
  
  return <SiteFooter />;
}
