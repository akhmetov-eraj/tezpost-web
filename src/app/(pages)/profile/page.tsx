"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

import { getUser, logout } from "@/entities/auth";
import { clearClientToken, getClientToken } from "@/shared/auth/token";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

export default function ProfilePage() {
  const router = useRouter();
  const token = getClientToken();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["auth", "user"],
    queryFn: getUser,
    enabled: Boolean(token),
  });

  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold">Профиль</h1>
            <p className="text-sm text-muted-foreground">Данные профиля из API.</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button variant="outline" asChild>
              <Link href="/orders">Мои заказы</Link>
            </Button>
            <Button
              variant="destructive"
              type="button"
              onClick={async () => {
                try {
                  await logout();
                } catch {
                  // ignore
                }
                clearClientToken();
                toast("Вы вышли");
                router.push("/auth");
              }}
              disabled={!token}
            >
              Выйти
            </Button>
          </div>
        </div>

        {!token ? (
          <Card className="p-6">
            <div className="text-sm text-muted-foreground">Вы не авторизованы.</div>
            <div className="mt-4">
              <Button asChild>
                <Link href="/auth">Войти</Link>
              </Button>
            </div>
          </Card>
        ) : isLoading ? (
          <Card className="p-6">
            <div className="text-sm text-muted-foreground">Загрузка…</div>
          </Card>
        ) : isError ? (
          <Card className="p-6">
            <div className="text-sm text-muted-foreground">Не удалось загрузить профиль.</div>
          </Card>
        ) : (
          <Card className="p-6">
            <div className="grid gap-3">
              <div className="grid gap-1">
                <div className="text-xs text-muted-foreground">Имя</div>
                <div className="text-sm font-medium">{String(data?.name ?? "—")}</div>
              </div>
              <div className="grid gap-1">
                <div className="text-xs text-muted-foreground">Телефон</div>
                <div className="text-sm font-medium">{String(data?.phone ?? "—")}</div>
              </div>
              <div className="grid gap-1">
                <div className="text-xs text-muted-foreground">ID</div>
                <div className="text-sm font-medium">{String(data?.id ?? "—")}</div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
