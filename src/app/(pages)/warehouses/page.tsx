"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { useT } from "@/shared/i18n/react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";

type CityTJ = "dushanbe" | "khujand";

type Warehouse = {
  id: string;
  country: "CN" | "TJ";
  city: string;
  address: string;
  phone?: string;
  hours?: string;
  mapsUrl?: string;
};

const cnByTJ: Record<CityTJ, Warehouse[]> = {
  dushanbe: [
    {
      id: "gz",
      country: "CN",
      city: "Гуанчжоу",
      address: "Guangzhou, Baiyun District, ... (пример адреса)",
      phone: "+86 ___ ____ ____",
      hours: "Пн–Сб 09:00–18:00",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Guangzhou",
    },
    {
      id: "yiwu",
      country: "CN",
      city: "Иу",
      address: "Yiwu, ... (пример адреса)",
      phone: "+86 ___ ____ ____",
      hours: "Пн–Сб 09:00–18:00",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Yiwu",
    },
    {
      id: "urumqi",
      country: "CN",
      city: "Урумчи",
      address: "Urumqi, ... (пример адреса)",
      phone: "+86 ___ ____ ____",
      hours: "Пн–Сб 09:00–18:00",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Urumqi",
    },
  ],
  khujand: [
    {
      id: "gz",
      country: "CN",
      city: "Гуанчжоу",
      address: "Guangzhou (для Худжанда — другой склад/получатель)",
      phone: "+86 ___ ____ ____",
      hours: "Пн–Сб 09:00–18:00",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Guangzhou",
    },
    {
      id: "yiwu",
      country: "CN",
      city: "Иу",
      address: "Yiwu (для Худжанда — другой склад/получатель)",
      phone: "+86 ___ ____ ____",
      hours: "Пн–Сб 09:00–18:00",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Yiwu",
    },
    {
      id: "urumqi",
      country: "CN",
      city: "Урумчи",
      address: "Urumqi (для Худжанда — другой склад/получатель)",
      phone: "+86 ___ ____ ____",
      hours: "Пн–Сб 09:00–18:00",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Urumqi",
    },
  ],
};

const tjByCity: Record<CityTJ, Warehouse> = {
  dushanbe: {
    id: "tj-dushanbe",
    country: "TJ",
    city: "Душанбе",
    address: "Душанбе, ... (пример адреса склада)",
    phone: "+992 (__) ___-__-__",
    hours: "Пн–Сб 09:00–18:00",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dushanbe",
  },
  khujand: {
    id: "tj-khujand",
    country: "TJ",
    city: "Худжанд",
    address: "Худжанд, ... (пример адреса склада)",
    phone: "+992 (__) ___-__-__",
    hours: "Пн–Сб 09:00–18:00",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Khujand",
  },
};

export default function WarehousesPage() {
  const t = useT();
  const [cityTJ, setCityTJ] = React.useState<CityTJ>("dushanbe");
  const [tab, setTab] = React.useState("list");

  const cnWarehouses = cnByTJ[cityTJ];
  const tjWarehouse = tjByCity[cityTJ];

  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">Склады</h1>
          <p className="text-sm text-muted-foreground">
            Выберите город в Таджикистане — адреса складов в Китае автоматически изменятся.
          </p>
        </div>

        <Card className="p-6">
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div className="space-y-2">
              <div className="text-sm font-medium">Куда доставляем в Таджикистане?</div>
              <Select value={cityTJ} onValueChange={(v) => setCityTJ(v as CityTJ)}>
                <SelectTrigger className="w-full md:w-[260px]">
                  <SelectValue placeholder="Выберите город" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dushanbe">Душанбе</SelectItem>
                  <SelectItem value="khujand">Худжанд</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="text-sm text-muted-foreground">
              Показаны склады для: <span className="font-medium text-foreground">{tjWarehouse.city}</span>
            </div>
          </div>
        </Card>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="list">Список</TabsTrigger>
            <TabsTrigger value="map">Карта</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="mt-4">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-6">
                <div className="text-sm font-semibold">Склад в Таджикистане</div>
                <div className="mt-4 rounded-xl border p-4">
                  <div className="text-sm font-medium">{tjWarehouse.city}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{tjWarehouse.address}</div>
                  {tjWarehouse.phone ? (
                    <div className="mt-2 text-sm text-muted-foreground">{tjWarehouse.phone}</div>
                  ) : null}
                  {tjWarehouse.hours ? (
                    <div className="mt-1 text-sm text-muted-foreground">{tjWarehouse.hours}</div>
                  ) : null}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        void navigator.clipboard.writeText(tjWarehouse.address);
                        toast(t.common.toastAddressCopied);
                      }}
                    >
                      Скопировать
                    </Button>
                    {tjWarehouse.mapsUrl ? (
                      <Button type="button" variant="outline" asChild>
                        <a href={tjWarehouse.mapsUrl} target="_blank" rel="noreferrer">
                          Открыть на карте
                        </a>
                      </Button>
                    ) : null}
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="text-sm font-semibold">Склады в Китае</div>
                <div className="mt-4 grid gap-3">
                  {cnWarehouses.map((w) => (
                    <div key={w.id} className="rounded-xl border p-4">
                      <div className="text-sm font-medium">{w.city}</div>
                      <div className="mt-1 text-sm text-muted-foreground">{w.address}</div>
                      {w.phone ? (
                        <div className="mt-2 text-sm text-muted-foreground">{w.phone}</div>
                      ) : null}
                      {w.hours ? (
                        <div className="mt-1 text-sm text-muted-foreground">{w.hours}</div>
                      ) : null}

                      <div className="mt-4 flex flex-wrap gap-2">
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => {
                            void navigator.clipboard.writeText(w.address);
                            toast(t.common.toastAddressCopied);
                          }}
                        >
                          Скопировать
                        </Button>
                        {w.mapsUrl ? (
                          <Button type="button" variant="outline" asChild>
                            <a href={w.mapsUrl} target="_blank" rel="noreferrer">
                              Открыть на карте
                            </a>
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="map" className="mt-4">
            <Card className="p-6">
              <div className="text-sm font-semibold">Карта</div>
              <div className="mt-2 text-sm text-muted-foreground">
                Здесь подключается карта (Google/2GIS/Mapbox). Пока — placeholder.
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border bg-background p-4">
                  <div className="text-sm font-medium">Таджикистан: {tjWarehouse.city}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{tjWarehouse.address}</div>
                </div>
                <div className="rounded-xl border bg-background p-4">
                  <div className="text-sm font-medium">Китай: 3 города</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {cnWarehouses.map((x) => x.city).join(" / ")}
                  </div>
                </div>
                <div className="rounded-xl border bg-background p-6 md:col-span-2">
                  <div className="text-sm text-muted-foreground">Map placeholder</div>
                  <div className="mt-2 h-48 rounded-lg bg-muted" />
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
