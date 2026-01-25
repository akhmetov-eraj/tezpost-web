"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/ui/breadcrumb";
import { Separator } from "@/shared/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/shared/ui/sidebar";

import { ClientAppSidebar } from "@/components/client-app-sidebar";
import { useT } from "@/shared/i18n/react";

function ClientLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const t = useT();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const getBreadcrumbItems = () => {
    const segments = pathname.split("/").filter(Boolean);
    const items = [];

    if (segments[0] === "client" && segments[1]) {
      const pageKey = segments[1] as keyof typeof t.nav;
      items.push({
        label: t.nav[pageKey] || segments[1].charAt(0).toUpperCase() + segments[1].slice(1),
        href: `/${segments.slice(0, 2).join("/")}`,
        isPage: true,
      });
    }

    return items;
  };

  const breadcrumbItems = getBreadcrumbItems();

  return (
    <SidebarProvider defaultOpen={sidebarOpen}>
      <ClientAppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbItems.map((item, index) => (
                  <React.Fragment key={item.href}>
                    <BreadcrumbItem className={index === breadcrumbItems.length - 2 ? "hidden md:block" : ""}>
                      {item.isPage ? (
                        <BreadcrumbPage>{item.label}</BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink asChild>
                          <Link href={item.href}>{item.label}</Link>
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                    {index < breadcrumbItems.length - 1 && (
                      <BreadcrumbSeparator className={index === breadcrumbItems.length - 2 ? "hidden md:block" : ""} />
                    )}
                  </React.Fragment>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex-1 p-4 pt-0">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return <ClientLayoutContent>{children}</ClientLayoutContent>;
}
