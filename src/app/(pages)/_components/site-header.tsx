"use client";

import Link from "next/link";
import Flag from "react-world-flags";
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

const LANGUAGE_FLAG_CODE = {
  ru: "RU",
  en: "GB",
  tj: "TJ",
} as const;

const LANGUAGE_LABEL: Record<keyof typeof LANGUAGE_FLAG_CODE, string> = {
  ru: "Русский",
  en: "English",
  tj: "Тоҷикӣ",
} as const;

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
          <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-primary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 128 71"
              className="h-6 w-auto text-primary/80"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M44.3582 65.8656C40.6296 70.6618 34.1915 71.8948 29.9784 68.6195C25.7652 65.3442 25.3725 58.8009 29.1012 54.0046C32.8299 49.2083 39.2679 47.9754 43.4811 51.2507C47.6942 54.526 48.0869 61.0693 44.3582 65.8656Z"
                fill="currentColor"
              />
              <path
                d="M111.119 65.856C107.356 70.6965 100.905 71.9765 96.7094 68.715C92.514 65.4535 92.1636 58.8855 95.9266 54.045C99.6897 49.2045 106.141 47.9245 110.337 51.186C114.532 54.4475 114.882 61.0155 111.119 65.856Z"
                fill="currentColor"
              />
              <path
                d="M50.4993 59H77.4993C77.4993 59 79.0842 58.7295 80.001 58C80.9381 57.2543 81.1349 56 81.1349 56L92.3637 3C92.3637 3 92.7678 1.91989 92.001 1C91.2512 0.10058 90.001 0 90.001 0H24.501C22.8169 0 21.9897 1.55535 21.6941 3L20.1924 12.5H63.4993C63.4993 12.5 64.001 13.6948 64.001 14.5C64.001 15.3052 63.4993 16.5 63.4993 16.5H1.49933C1.49933 16.5 0.000977266 18 4.75828e-07 19.5C-0.000975362 21 1.49933 22 1.49933 22H45.9993C45.9993 22 46.501 23.1948 46.501 24C46.501 24.8052 45.9993 26 45.9993 26H14.4993C14.4993 26 12.912 28.0155 12.9993 29.5C13.0762 30.8076 14.4993 32.5 14.4993 32.5H37.9993C37.9993 32.5 38.4993 34.0237 38.4993 35C38.4993 35.9763 37.9993 37.5 37.9993 37.5H5.49933C5.49933 37.5 3.99933 39.0919 3.99933 40.5C3.99933 41.9081 5.49933 43.5 5.49933 43.5H12.9993L11.001 54.5C11.001 54.5 10.4392 56.6851 11.001 57.5C11.6663 58.4651 14.501 58.5 14.501 58.5H22.9993C24.9993 44 50.9358 40.8114 50.4993 59Z"
                fill="currentColor"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M84.5972 58.5003L93.9993 10.5H110.999L127.499 33V52.5C127.499 52.5 126.812 55.1876 125.499 56.5C124.187 57.8124 121.499 58.5 121.499 58.5H117.501V56.0003C111.501 41 94.6415 44.6707 89.501 58.5003H84.5972ZM116.197 31.5H96.7059C96.0798 31.5 95.6076 30.9311 95.723 30.3157L98.348 16.3157C98.4367 15.8427 98.8497 15.5 99.3309 15.5H107.447C107.792 15.5 108.112 15.6776 108.295 15.97L117.045 29.97C117.461 30.636 116.982 31.5 116.197 31.5Z"
                fill="currentColor"
              />
            </svg>
            <span>Tezpost</span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-1 md:flex">
            {menu.map((item) => (
              <Button key={item.href} variant="ghost" size="sm" asChild>
                <Link href={item.href}>{t.nav[item.key]}</Link>
              </Button>
            ))}
          </nav>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Flag
                  code={LANGUAGE_FLAG_CODE[language]}
                  className="inline-block h-5 w-5 rounded-full object-cover"
                />
                <span className="text-sm font-medium leading-none">
                  {LANGUAGE_LABEL[language]}
                </span>
                <span className="sr-only">{language}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLanguage("ru")} className="flex items-center gap-2">
                <Flag code={LANGUAGE_FLAG_CODE.ru} className="inline-block h-5 w-5 rounded-full object-cover" />
                Русский
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage("en")} className="flex items-center gap-2">
                <Flag code={LANGUAGE_FLAG_CODE.en} className="inline-block h-5 w-5 rounded-full object-cover" />
                English
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage("tj")} className="flex items-center gap-2">
                <Flag code={LANGUAGE_FLAG_CODE.tj} className="inline-block h-5 w-5 rounded-full object-cover" />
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
