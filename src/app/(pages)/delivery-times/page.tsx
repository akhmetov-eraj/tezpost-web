"use client";

import * as React from "react";

import { Card } from "@/shared/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/shared/ui/tabs";

type CityCN = "guangzhou" | "yiwu" | "urumqi";
type Transport = "air" | "auto";

const cityLabels: Record<CityCN, string> = {
  guangzhou: "Гуанчжоу",
  yiwu: "Иу",
  urumqi: "Урумчи",
};

const times: Record<CityCN, Record<Transport, { typical: string; note?: string }>> = {
  guangzhou: {
    air: { typical: "5–8 дней" },
    auto: { typical: "12–18 дней" },
  },
  yiwu: {
    air: { typical: "6–9 дней" },
    auto: { typical: "13–20 дней" },
  },
  urumqi: {
    air: { typical: "4–7 дней" },
    auto: { typical: "10–16 дней" },
  },
};

export default function DeliveryTimesPage() {
  const [city, setCity] = React.useState<CityCN>("guangzhou");
  const [transport, setTransport] = React.useState<Transport>("air");

  const data = times[city][transport];

  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">Сроки доставки</h1>
          <p className="text-sm text-muted-foreground">
            Сроки по городам Китая отдельно для Авиа и Авто.
          </p>
        </div>

        <Card className="p-6">
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div className="space-y-2">
              <div className="text-sm font-medium">Город (Китай)</div>
              <Select value={city} onValueChange={(v) => setCity(v as CityCN)}>
                <SelectTrigger className="w-full md:w-[260px]">
                  <SelectValue placeholder="Выберите город" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="guangzhou">Гуанчжоу</SelectItem>
                  <SelectItem value="yiwu">Иу</SelectItem>
                  <SelectItem value="urumqi">Урумчи</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Tabs value={transport} onValueChange={(v) => setTransport(v as Transport)}>
              <TabsList>
                <TabsTrigger value="air">Авиа</TabsTrigger>
                <TabsTrigger value="auto">Авто</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border bg-background p-4">
              <div className="text-xs text-muted-foreground">Город</div>
              <div className="text-sm font-medium">{cityLabels[city]}</div>
            </div>
            <div className="rounded-xl border bg-background p-4">
              <div className="text-xs text-muted-foreground">Тип</div>
              <div className="text-sm font-medium">{transport === "air" ? "Авиа" : "Авто"}</div>
            </div>
            <div className="rounded-xl border bg-background p-4">
              <div className="text-xs text-muted-foreground">Обычно</div>
              <div className="text-sm font-medium">{data.typical}</div>
            </div>
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            Сроки ориентировочные и зависят от таможни, погодных условий и загруженности.
          </div>
        </Card>
      </div>
    </div>
  );
}
