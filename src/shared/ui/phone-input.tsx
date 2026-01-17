"use client";

import * as React from "react";
import flags from "react-phone-number-input/flags";

import { cn } from "@/shared/lib/utils/cn";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

type Props = Omit<React.ComponentProps<"input">, "value" | "onChange"> & {
  value: string;
  onChange: (value: string) => void;
};

function toNationalDigits(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("992")) return digits.slice(3);
  return digits;
}

function toBackendPhone(nationalDigits: string): string {
  const digits = nationalDigits.replace(/\D/g, "").slice(0, 9);
  return `992${digits}`;
}

export function PhoneInput({ value, onChange, className, ...props }: Props) {
  const national = React.useMemo(() => toNationalDigits(value).slice(0, 9), [value]);
  const Flag = (flags as any)?.TJ as undefined | React.ComponentType<{ title?: string }>;

  return (
    <div className={cn("flex", className)}>
      <Button
        type="button"
        variant="outline"
        className="flex gap-2 rounded-e-none rounded-s-lg border-r-0 px-3 focus:z-10"
        disabled
        aria-label="Country code"
      >
        <span className="flex h-4 w-6 overflow-hidden rounded-sm bg-foreground/20 [&_svg:not([class*='size-'])]:size-full">
          {Flag ? <Flag title="Tajikistan" /> : null}
        </span>
        +992
      </Button>
      <Input
        {...props}
        value={national}
        onChange={(e) => onChange(toBackendPhone(e.target.value))}
        inputMode="numeric"
        pattern="\\d*"
        maxLength={9}
        className={cn("rounded-e-lg rounded-s-none")}
        placeholder={props.placeholder ?? "__ ___ __ __"}
      />
    </div>
  );
}
