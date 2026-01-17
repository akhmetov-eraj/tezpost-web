"use client";

import * as React from "react";
import Link from "next/link";

import { Button } from "@/shared/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/shared/ui/tabs";

type Transport = "air" | "auto";

type CityTJ = "dushanbe" | "khujand";

type PricingRow = {
  cityCN: string;
  price: string;
  unit: string;
  min?: string;
};

const data: Record<Transport, Record<CityTJ, PricingRow[]>> = {
  air: {
    dushanbe: [
      { cityCN: "Гуанчжоу", price: "45", unit: "TJS / кг", min: "мин. 5 кг" },
      { cityCN: "Иу", price: "48", unit: "TJS / кг", min: "мин. 5 кг" },
      { cityCN: "Урумчи", price: "42", unit: "TJS / кг", min: "мин. 5 кг" },
    ],
    khujand: [
      { cityCN: "Гуанчжоу", price: "45", unit: "TJS / кг", min: "мин. 5 кг" },
      { cityCN: "Иу", price: "48", unit: "TJS / кг", min: "мин. 5 кг" },
      { cityCN: "Урумчи", price: "42", unit: "TJS / кг", min: "мин. 5 кг" },
    ],
  },
  auto: {
    dushanbe: [
      { cityCN: "Гуанчжоу", price: "28", unit: "TJS / кг", min: "мин. 10 кг" },
      { cityCN: "Иу", price: "30", unit: "TJS / кг", min: "мин. 10 кг" },
      { cityCN: "Урумчи", price: "25", unit: "TJS / кг", min: "мин. 10 кг" },
    ],
    khujand: [
      { cityCN: "Гуанчжоу", price: "28", unit: "TJS / кг", min: "мин. 10 кг" },
      { cityCN: "Иу", price: "30", unit: "TJS / кг", min: "мин. 10 кг" },
      { cityCN: "Урумчи", price: "25", unit: "TJS / кг", min: "мин. 10 кг" },
    ],
  },
};

export function HomePricingSection() {
  const [transport, setTransport] = React.useState<Transport>("air");
  const [cityTJ, setCityTJ] = React.useState<CityTJ>("dushanbe");

  const rows = data[transport][cityTJ];

  return (
    <section className="rounded-2xl border bg-card p-6 md:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-sm font-semibold">Цены</div>
          <div className="mt-1 text-sm text-muted-foreground">
            Выберите тип доставки и город получения в Таджикистане.
          </div>
        </div>
        <Button variant="outline" asChild>
          <Link href="/pricing">Все цены</Link>
        </Button>
      </div>

      <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Tabs value={transport} onValueChange={(v) => setTransport(v as Transport)}>
            <TabsList>
              <TabsTrigger value="air">Авиа</TabsTrigger>
              <TabsTrigger value="auto">Авто</TabsTrigger>
            </TabsList>
          </Tabs>

          <Tabs value={cityTJ} onValueChange={(v) => setCityTJ(v as CityTJ)}>
            <TabsList>
              <TabsTrigger value="dushanbe">Душанбе</TabsTrigger>
              <TabsTrigger value="khujand">Худжанд</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="text-sm text-muted-foreground">
          Валюта: TJS. Условия указаны в карточках.
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {rows.map((r) => (
          <div key={r.cityCN} className="rounded-xl border bg-background p-5">
            <div className="text-sm font-semibold">{r.cityCN}</div>
            <div className="mt-3 flex items-baseline gap-2">
              <div className="text-3xl font-semibold">{r.price}</div>
              <div className="text-sm text-muted-foreground">{r.unit}</div>
            </div>
            {r.min ? <div className="mt-2 text-sm text-muted-foreground">{r.min}</div> : null}
          </div>
        ))}
      </div>

      <div className="mt-5 text-sm text-muted-foreground">
        Примечание: итоговая стоимость может зависеть от типа груза и объёма (объёмный вес).
      </div>
    </section>
  );
}
