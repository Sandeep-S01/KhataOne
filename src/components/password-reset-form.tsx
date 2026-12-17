"use client";

import { useActionState, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";

import {
  requestPasswordReset,
  type AuthActionState,
} from "@/app/actions/auth";
import {
  Button,
  FieldError,
  FormMessage,
  authControlClassName,
  functionalIconClassName,
  functionalIconStrokeWidth,
} from "@/components/design-system";
import { validateAuthField } from "@/lib/auth-validation";
import { cn } from "@/lib/utils";

const initialState: AuthActionState = {
  status: "idle",
  message: "",
};

export function PasswordResetForm() {
  const [email, setEmail] = useState("");
  const [dirty, setDirty] = useState(false);
  const [state, formAction, pending] = useActionState(
    requestPasswordReset,
    initialState,
  );

  const emailError = dirty
    ? validateAuthField("email", email)
    : state.fieldErrors?.email;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    setDirty(true);
    if (validateAuthField("email", email)) {
      event.preventDefault();
    }
  }

  return (
    <form
      action={formAction}
      noValidate
      onSubmit={handleSubmit}
      className="mt-6 grid gap-4"
    >
      <label className="block">
        <span className="text-sm font-medium leading-none text-khata-ink">
          Work email
        </span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setDirty(true);
          }}
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? "password-reset-email-error" : undefined}
          className={cn(authControlClassName, "mt-1.5")}
        />
        <FieldError
          id="password-reset-email-error"
          message={emailError}
        />
      </label>

      <FormMessage
        message={state.message}
        tone={state.status === "success" ? "success" : "danger"}
      />

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? (
          <LoaderCircle
            className={`animate-spin ${functionalIconClassName}`}
            strokeWidth={functionalIconStrokeWidth}
            aria-hidden="true"
          />
        ) : (
          <ArrowRight
            className={functionalIconClassName}
            strokeWidth={functionalIconStrokeWidth}
            aria-hidden="true"
          />
        )}
        {pending ? "Sending reset link..." : "Send reset link"}
      </Button>
    </form>
  );
}
