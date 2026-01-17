"use client";

import { Package } from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { useT } from "@/shared/i18n/react";

export function ClientNavMain() {
  const t = useT();
  
  const navMainData = [
    {
      title: t.nav.orders,
      url: "/client/orders",
      icon: Package,
      isActive: false,
    },
  ];

  return <NavMain items={navMainData} />;
}
