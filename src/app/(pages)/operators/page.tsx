import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

const operators = [
  {
    id: "op-1",
    name: "Оператор 1",
    languages: "RU / TJ",
    whatsapp: "https://wa.me/992000000000",
    telegram: "https://t.me/tezpost",
  },
  {
    id: "op-2",
    name: "Оператор 2",
    languages: "RU / EN",
    whatsapp: "https://wa.me/992000000001",
    telegram: "https://t.me/tezpost",
  },
];

export default function OperatorsPage() {
  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold">Операторы</h1>
          <p className="text-sm text-muted-foreground">
            Онлайн-поддержка и контакты операторов.
          </p>
        </div>

        <Card className="p-6">
          <div className="grid gap-4 md:grid-cols-2">
            {operators.map((op) => (
              <div key={op.id} className="rounded-2xl border bg-background p-5">
                <div className="text-sm font-semibold">{op.name}</div>
                <div className="mt-1 text-sm text-muted-foreground">Языки: {op.languages}</div>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <Button asChild>
                    <a href={op.whatsapp} target="_blank" rel="noreferrer">
                      WhatsApp
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href={op.telegram} target="_blank" rel="noreferrer">
                      Telegram
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border bg-background p-4">
            <div className="text-sm font-semibold">Рабочее время</div>
            <div className="mt-1 text-sm text-muted-foreground">Пн–Сб: 09:00–18:00</div>
            <div className="text-sm text-muted-foreground">Вс: выходной</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
