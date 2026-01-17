"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";

import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { Checkbox } from "@/shared/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/ui/tabs";

type CityTJ = "dushanbe" | "khujand";
type DeliveryType = "air" | "auto" | "vip";

const districts: Record<CityTJ, { value: string; label: string }[]> = {
  dushanbe: [
    { value: "sino", label: "Сино" },
    { value: "firdavsi", label: "Фирдавси" },
    { value: "shohmansur", label: "Шохмансур" },
  ],
  khujand: [
    { value: "center", label: "Центр" },
    { value: "micro", label: "Микрорайон" },
    { value: "other", label: "Другой" },
  ],
};

export default function DeliveryPage() {
  const [city, setCity] = React.useState<CityTJ>("dushanbe");
  const [district, setDistrict] = React.useState<string>(districts.dushanbe[0]?.value ?? "");
  const [deliveryType, setDeliveryType] = React.useState<DeliveryType>("air");

  const [address, setAddress] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [comment, setComment] = React.useState("");
  const [accepted, setAccepted] = React.useState(false);

  const [submittedId, setSubmittedId] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    const first = districts[city][0]?.value ?? "";
    setDistrict(first);
  }, [city]);

  async function submit() {
    if (!accepted) {
      toast("Подтвердите ознакомление со списком запрещённых товаров");
      return;
    }
    if (!address.trim() || !phone.trim()) {
      toast("Заполните адрес и телефон");
      return;
    }

    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 350));
    const id = `REQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedId(id);
    setIsSubmitting(false);
    toast("Заявка отправлена");
  }

  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">Доставка до двери</h1>
          <p className="text-sm text-muted-foreground">
            Выберите город и район, тип доставки и оставьте адрес. Оператор свяжется с вами.
          </p>
        </div>

        {submittedId ? (
          <Card className="p-6">
            <div className="text-base font-semibold">Заявка принята</div>
            <div className="mt-2 text-sm text-muted-foreground">Номер заявки: {submittedId}</div>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Button asChild>
                <Link href="/profile">Перейти в профиль</Link>
              </Button>
              <Button variant="outline" type="button" onClick={() => setSubmittedId(null)}>
                Создать ещё одну заявку
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="p-6">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <div className="text-sm font-medium">Город (Таджикистан)</div>
                <Select value={city} onValueChange={(v) => setCity(v as CityTJ)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите город" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dushanbe">Душанбе</SelectItem>
                    <SelectItem value="khujand">Худжанд</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium">Район</div>
                <Select value={district} onValueChange={setDistrict}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите район" />
                  </SelectTrigger>
                  <SelectContent>
                    {districts[city].map((d) => (
                      <SelectItem key={d.value} value={d.value}>
                        {d.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-6">
              <Tabs value={deliveryType} onValueChange={(v) => setDeliveryType(v as DeliveryType)}>
                <TabsList>
                  <TabsTrigger value="air">Авиа</TabsTrigger>
                  <TabsTrigger value="auto">Авто</TabsTrigger>
                  <TabsTrigger value="vip">VIP (багаж)</TabsTrigger>
                </TabsList>
                <TabsContent value={deliveryType} className="mt-3 text-sm text-muted-foreground">
                  {deliveryType === "air"
                    ? "Быстрее, подходит для срочных отправок."
                    : deliveryType === "auto"
                      ? "Оптимально по цене."
                      : "VIP формат (багаж): индивидуальные условия и сопровождение."}
                </TabsContent>
              </Tabs>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <div className="text-sm font-medium">Адрес + ориентир</div>
                <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Улица, дом, ориентир" />
              </div>
              <div className="space-y-2">
                <div className="text-sm font-medium">Телефон получателя</div>
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+992 __ ___ __ __" inputMode="tel" />
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <div className="text-sm font-medium">Комментарий</div>
              <Textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Например: доставить после 18:00" />
            </div>

            <div className="mt-6 rounded-xl border bg-background p-4">
              <div className="flex items-start gap-3">
                <Checkbox checked={accepted} onCheckedChange={(v) => setAccepted(Boolean(v))} />
                <div className="space-y-1">
                  <div className="text-sm font-medium">Юридический блок</div>
                  <div className="text-sm text-muted-foreground">
                    Я ознакомлен(а) со списком запрещённых товаров.
                  </div>
                  <div className="text-sm">
                    <Link className="text-muted-foreground hover:text-foreground" href="/prohibited-items">
                      Открыть список →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Button type="button" onClick={() => void submit()} disabled={isSubmitting}>
                Оформить заявку
              </Button>
              <div className="text-sm text-muted-foreground">Ответим в рабочее время.</div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
