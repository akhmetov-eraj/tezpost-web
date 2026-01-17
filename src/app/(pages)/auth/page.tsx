"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { numberCheck, sendSms } from "@/entities/auth";
import { setClientToken } from "@/shared/auth/token";
import { Button } from "@/shared/ui/button";
import { PhoneInput } from "@/shared/ui/phone-input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/shared/ui/input-otp";

function getNextPath(): string {
  if (typeof window === "undefined") return "/client/profile";
  const params = new URLSearchParams(window.location.search);
  const next = params.get("next");
  return next && next.startsWith("/") ? next : "/client/profile";
}

export default function AuthPage() {
  const router = useRouter();
  const [step, setStep] = React.useState<"phone" | "otp">("phone");
  const [phone, setPhone] = React.useState("");
  const [otp, setOtp] = React.useState("");

  const isValidPhone = React.useMemo(() => {
    const digits = phone.replace(/\D/g, "");
    return digits.startsWith("992") && digits.length === 12;
  }, [phone]);

  const sendSmsMutation = useMutation({
    mutationFn: sendSms,
    onSuccess: () => {
      setStep("otp");
      toast("SMS sent");
    },
    onError: (e: any) => {
      toast(e?.message ?? "Failed to send SMS");
    },
  });

  const numberCheckMutation = useMutation({
    mutationFn: numberCheck,
    onSuccess: ({ token }) => {
      if (!token) {
        toast("Token not found in response");
        return;
      }
      setClientToken(token);
      router.push(getNextPath());
    },
    onError: (e: any) => {
      toast(e?.message ?? "Invalid code");
    },
  });

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Вход</h1>
        <p className="text-sm text-muted-foreground">
          Войдите по номеру телефона с OTP подтверждением.
        </p>
      </div>

      {step === "phone" ? (
        <div className="space-y-3">
          <div className="space-y-2">
            <div className="text-sm font-medium">Номер телефона</div>
            <PhoneInput value={phone} onChange={setPhone} placeholder="__ ___ __ __" />
          </div>
          <Button
            type="button"
            className="w-full"
            onClick={() => sendSmsMutation.mutate({ phone: phone.trim() })}
            disabled={!isValidPhone || sendSmsMutation.isPending}
          >
            Получить SMS-код
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="space-y-2">
            <div className="text-sm font-medium">SMS-код</div>
            <InputOTP maxLength={4} value={otp} onChange={setOtp}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
              </InputOTPGroup>
            </InputOTP>
          </div>

          <Button
            type="button"
            className="w-full"
            onClick={() => numberCheckMutation.mutate({ phone: phone.trim(), confirm_code: otp })}
            disabled={otp.length !== 4 || numberCheckMutation.isPending}
          >
            Подтвердить
          </Button>

          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={() => {
              setStep("phone");
              setOtp("");
            }}
          >
            Изменить номер
          </Button>
        </div>
      )}
    </div>
  );
}
