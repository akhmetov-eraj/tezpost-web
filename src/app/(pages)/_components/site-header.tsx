"use client";

import Link from "next/link";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import * as React from "react";

import { useLanguage } from "../../providers/language-provider";
import { useT } from "@/shared/i18n/react";
import { clearClientToken, getClientToken } from "@/shared/auth/token";
import { logout } from "@/entities/auth";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

const menu = [
  { href: "/about", key: "about" },
  { href: "/contacts", key: "contacts" },
  { href: "/pricing", key: "pricing" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  if (pathname.startsWith("/client")) return null;

  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const t = useT();
  const router = useRouter();

  const [isAuthed, setIsAuthed] = React.useState(false);
  React.useEffect(() => {
    setIsAuthed(Boolean(getClientToken()));
  }, []);

  const isDark = theme === "dark";

  return (
    <header className="border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-base font-semibold tracking-tight">
            TezPost
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {menu.map((item) => (
              <Button key={item.href} variant="ghost" size="sm" asChild>
                <Link href={item.href}>{t.nav[item.key]}</Link>
              </Button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <span className="text-lg leading-none">
                  {language === "ru" && "🇷🇺"}
                  {language === "en" && "🇬🇧"}
                  {language === "tj" && "🇹🇯"}
                </span>
                {language.toUpperCase()}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLanguage("ru")} className="flex items-center gap-2">
                <span className="text-lg leading-none">🇷🇺</span>
                Русский
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage("en")} className="flex items-center gap-2">
                <span className="text-lg leading-none">🇬🇧</span>
                English
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage("tj")} className="flex items-center gap-2">
                <span className="text-lg leading-none">🇹🇯</span>
                Тоҷикӣ
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="outline"
            size="icon-sm"
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </Button>

          {isAuthed ? (
            <Button
              variant="default"
              size="sm"
              type="button"
              onClick={async () => {
                try {
                  await logout();
                } catch {
                  // ignore
                }
                clearClientToken();
                setIsAuthed(false);
                router.push("/auth");
              }}
            >
              Logout
            </Button>
          ) : (
            <Button variant="default" size="sm" asChild>
              <Link href="/auth">{t.common.signIn}</Link>
            </Button>
          )}
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 pb-3 md:hidden">
        <div className="flex flex-wrap gap-2">
          {menu.map((item) => (
            <Button key={item.href} variant="outline" size="sm" asChild>
              <Link href={item.href}>{t.nav[item.key]}</Link>
            </Button>
          ))}
        </div>
      </div>
    </header>
  );
}
