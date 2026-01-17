"use client";

import * as React from "react";

import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";

const items = [
  "Легковоспламеняющиеся жидкости и газы",
  "Оружие и боеприпасы",
  "Наркотические вещества",
  "Аккумуляторы (литиевые) без согласования",
  "Аэрозоли под давлением",
  "Токсичные и радиоактивные материалы",
  "Поддельные бренды (контрафакт)",
  "Животные и растения (без документов)",
];

export default function ProhibitedItemsPage() {
  const [query, setQuery] = React.useState("");
  const filtered = items.filter((x) => x.toLowerCase().includes(query.toLowerCase().trim()));

  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">Запрещённые товары</h1>
          <p className="text-sm text-muted-foreground">
            Полный список. Клиент несёт ответственность за содержимое отправления.
          </p>
        </div>

        <Card className="p-6">
          <div className="rounded-xl border bg-background p-4">
            <div className="text-sm font-semibold">Важно</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Если в посылке обнаружатся запрещённые товары, отправление может быть задержано/изъято.
            </div>
          </div>

          <div className="mt-5">
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск по списку" />
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {filtered.map((x) => (
              <div key={x} className="rounded-xl border bg-background p-4">
                <div className="text-sm font-medium">{x}</div>
              </div>
            ))}
          </div>

          {!filtered.length ? (
            <div className="mt-4 text-sm text-muted-foreground">Ничего не найдено.</div>
          ) : null}
        </Card>
      </div>
    </div>
  );
}
