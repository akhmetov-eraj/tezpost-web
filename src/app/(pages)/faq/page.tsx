"use client";

import * as React from "react";

import { Card } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/ui/accordion";
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/shared/ui/tabs";

type Category = "conditions" | "payment" | "tracking" | "delivery";

const items: { id: string; category: Category; q: string; a: string }[] = [
  {
    id: "t1",
    category: "tracking",
    q: "Как отследить груз?",
    a: "Перейдите в раздел Отслеживание и введите трек-код. Вы увидите статус и историю перемещений.",
  },
  {
    id: "t2",
    category: "tracking",
    q: "Трек-код не найден. Что делать?",
    a: "Проверьте правильность кода и попробуйте позже. Если проблема сохраняется — напишите оператору.",
  },
  {
    id: "c1",
    category: "conditions",
    q: "Какие условия доставки?",
    a: "Условия зависят от типа доставки (авиа/авто/vip) и города сдачи в Китае. Подробности уточняйте у операторов.",
  },
  {
    id: "p1",
    category: "payment",
    q: "Какие способы оплаты доступны?",
    a: "Оплата может зависеть от города и типа доставки. Мы можем добавить подробные способы после интеграции с вашей системой.",
  },
  {
    id: "d1",
    category: "delivery",
    q: "Есть ли доставка до двери?",
    a: "Да. Выберите город/район и оформите заявку на доставку до двери.",
  },
];

export default function FaqPage() {
  const [category, setCategory] = React.useState<Category>("tracking");
  const [query, setQuery] = React.useState("");

  const filtered = items.filter((x) => {
    if (x.category !== category) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return x.q.toLowerCase().includes(q) || x.a.toLowerCase().includes(q);
  });

  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">FAQ</h1>
          <p className="text-sm text-muted-foreground">
            Часто задаваемые вопросы: условия, оплата, отслеживание, доставка.
          </p>
        </div>

        <Card className="p-6">
          <div className="grid gap-4 md:grid-cols-[auto_1fr] md:items-center">
            <Tabs value={category} onValueChange={(v) => setCategory(v as Category)}>
              <TabsList>
                <TabsTrigger value="conditions">Условия</TabsTrigger>
                <TabsTrigger value="payment">Оплата</TabsTrigger>
                <TabsTrigger value="tracking">Отслеживание</TabsTrigger>
                <TabsTrigger value="delivery">Доставка</TabsTrigger>
              </TabsList>
            </Tabs>
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск по вопросам" />
          </div>

          <div className="mt-6">
            <Accordion type="single" collapsible>
              {filtered.map((x) => (
                <AccordionItem key={x.id} value={x.id}>
                  <AccordionTrigger>{x.q}</AccordionTrigger>
                  <AccordionContent>{x.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {!filtered.length ? (
            <div className="mt-4 text-sm text-muted-foreground">Ничего не найдено.</div>
          ) : null}
        </Card>
      </div>
    </div>
  );
}
