import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
        <div className="space-y-2">
          <div className="text-sm font-semibold">Контакты</div>
          <div className="text-sm text-muted-foreground">Телефон: +992 (__) ___-__-__</div>
          <div className="text-sm text-muted-foreground">WhatsApp / Telegram: @tezpost</div>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold">Рабочее время</div>
          <div className="text-sm text-muted-foreground">Пн–Сб: 09:00–18:00</div>
          <div className="text-sm text-muted-foreground">Вс: выходной</div>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold">Документы</div>
          <div className="flex flex-col gap-2">
            <Link className="text-sm text-muted-foreground hover:text-foreground" href="/terms">
              Terms
            </Link>
            <Link className="text-sm text-muted-foreground hover:text-foreground" href="/privacy">
              Privacy
            </Link>
            <Link className="text-sm text-muted-foreground hover:text-foreground" href="/support">
              Support
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} TezPost</div>
          <div>RU / EN / TJ</div>
        </div>
      </div>
    </footer>
  );
}
