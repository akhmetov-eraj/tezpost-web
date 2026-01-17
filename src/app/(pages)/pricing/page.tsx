"use client";

import * as React from "react";
import Link from "next/link";

import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/shared/ui/tabs";

type Transport = "air" | "auto";

type PricingRow = {
  city: string;
  price: string;
  unit: string;
  min?: string;
  note?: string;
};

const data: Record<Transport, PricingRow[]> = {
  air: [
    { city: "Гуанчжоу", price: "45", unit: "TJS / кг", min: "мин. 5 кг" },
    { city: "Иу", price: "48", unit: "TJS / кг", min: "мин. 5 кг" },
    { city: "Урумчи", price: "42", unit: "TJS / кг", min: "мин. 5 кг" },
  ],
  auto: [
    { city: "Гуанчжоу", price: "28", unit: "TJS / кг", min: "мин. 10 кг" },
    { city: "Иу", price: "30", unit: "TJS / кг", min: "мин. 10 кг" },
    { city: "Урумчи", price: "25", unit: "TJS / кг", min: "мин. 10 кг" },
  ],
};

export default function PricingPage() {
  const [transport, setTransport] = React.useState<Transport>("air");
  const rows = data[transport];

  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">Цены</h1>
          <p className="text-sm text-muted-foreground">
            Прайс для Авиа и Авто по 3 городам Китая. Валюта: TJS.
          </p>
        </div>

        <Card className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Tabs value={transport} onValueChange={(v) => setTransport(v as Transport)}>
              <TabsList>
                <TabsTrigger value="air">Авиа</TabsTrigger>
                <TabsTrigger value="auto">Авто</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="text-sm text-muted-foreground">
              Единицы и минимальные условия указаны в карточках.
            </div>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {rows.map((r) => (
              <div key={r.city} className="rounded-xl border bg-background p-5">
                <div className="text-sm font-semibold">{r.city}</div>
                <div className="mt-3 flex items-baseline gap-2">
                  <div className="text-3xl font-semibold">{r.price}</div>
                  <div className="text-sm text-muted-foreground">{r.unit}</div>
                </div>
                {r.min ? (
                  <div className="mt-2 text-sm text-muted-foreground">{r.min}</div>
                ) : null}
                {r.note ? (
                  <div className="mt-2 text-sm text-muted-foreground">{r.note}</div>
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Button asChild>
              <Link href="/delivery">Оформить доставку</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/operators">Написать оператору</Link>
            </Button>
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            Примечание: цены могут зависеть от типа груза и объёма (объёмный вес).
          </div>
        </Card>
      </div>
    </div>
  );
}
