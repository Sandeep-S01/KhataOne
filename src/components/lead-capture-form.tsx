"use client";

import { useActionState, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, LoaderCircle } from "lucide-react";

import {
  submitLeadRequest,
  type LeadRequestState,
} from "@/app/actions/lead-request";
import {
  Button,
  FieldError,
  FieldLabel,
  FormMessage,
  Input,
  panelTitleClassName,
  Select,
  Textarea,
  functionalIconClassName,
  functionalIconStrokeWidth,
} from "@/components/design-system";

const initialState: LeadRequestState = {
  status: "idle",
  message: "",
};

type LeadFieldName = "full_name" | "firm_name" | "email" | "phone" | "intent";

type LeadValues = {
  full_name: string;
  firm_name: string;
  email: string;
  phone: string;
  firm_size: string;
  intent: string;
  message: string;
};

const initialValues: LeadValues = {
  full_name: "",
  firm_name: "",
  email: "",
  phone: "",
  firm_size: "",
  intent: "demo",
  message: "",
};

function validateLeadField(field: LeadFieldName, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === "full_name" && trimmed.length < 2) {
    return "Enter your name.";
  }
  if (field === "firm_name" && trimmed.length < 2) {
    return "Enter your firm name.";
  }
  if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return "Enter a valid work email.";
  }
  if (field === "phone" && trimmed.length < 8) {
    return "Enter a valid phone or WhatsApp number.";
  }
  if (field === "intent" && !["demo", "waitlist", "signup"].includes(trimmed)) {
    return "Choose a valid request type.";
  }
  return undefined;
}

const submitLabels: Record<string, string> = {
  demo: "Request demo",
  waitlist: "Join waitlist",
  signup: "Request signup setup",
};

function SubmitButton({ intent }: { intent: string }) {
  const { pending } = useFormStatus();
  const label = submitLabels[intent] ?? "Request demo";

  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full"
    >
      {pending && (
        <LoaderCircle
          className={`mr-2 animate-spin ${functionalIconClassName}`}
          strokeWidth={functionalIconStrokeWidth}
          aria-hidden="true"
        />
      )}
      {pending ? "Sending request..." : label}
      {!pending && (
        <ArrowRight
          className={`ml-2 ${functionalIconClassName}`}
          strokeWidth={functionalIconStrokeWidth}
          aria-hidden="true"
        />
      )}
    </Button>
  );
}

export function LeadCaptureForm() {
  const [state, formAction] = useActionState(submitLeadRequest, initialState);
  const [values, setValues] = useState<LeadValues>(initialValues);
  const [dirtyFields, setDirtyFields] = useState<Partial<Record<LeadFieldName, boolean>>>({});

  const requiredFields: LeadFieldName[] = [
    "full_name",
    "firm_name",
    "email",
    "phone",
    "intent",
  ];

  const fieldError = (field: LeadFieldName) =>
    dirtyFields[field]
      ? validateLeadField(field, values[field])
      : state.fieldErrors?.[field];

  const fullNameError = fieldError("full_name");
  const firmNameError = fieldError("firm_name");
  const emailError = fieldError("email");
  const phoneError = fieldError("phone");
  const intentError = fieldError("intent");

  const updateField =
    (field: keyof LeadValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      if (requiredFields.includes(field as LeadFieldName)) {
        setDirtyFields((current) => ({ ...current, [field]: true }));
      }
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    setDirtyFields((current) => ({
      ...current,
      ...Object.fromEntries(requiredFields.map((field) => [field, true])),
    }));

    if (requiredFields.some((field) => validateLeadField(field, values[field]))) {
      event.preventDefault();
    }
  };

  return (
    <form
      action={formAction}
      noValidate
      onSubmit={handleSubmit}
      className="k-card p-5"
    >
      <div className="mb-5">
        <p className={panelTitleClassName}>
          Book a KhataOne demo
        </p>
        <p className="mt-2 text-sm leading-6 text-khata-muted">
          Share your firm details and the team will configure the right starting
          workflow for your intake and review process.
        </p>
      </div>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <FieldLabel>
            Name <span className="text-destructive-foreground" aria-hidden="true">*</span>
          </FieldLabel>
          <Input
            name="full_name"
            type="text"
            autoComplete="name"
            required
            value={values.full_name}
            onChange={updateField("full_name")}
            aria-invalid={Boolean(fullNameError)}
            aria-describedby={fullNameError ? "full-name-error" : undefined}
            className="mt-1.5"
          />
          <FieldError id="full-name-error" message={fullNameError} />
        </label>

        <label className="block">
          <FieldLabel>
            Firm <span className="text-destructive-foreground" aria-hidden="true">*</span>
          </FieldLabel>
          <Input
            name="firm_name"
            type="text"
            autoComplete="organization"
            required
            value={values.firm_name}
            onChange={updateField("firm_name")}
            aria-invalid={Boolean(firmNameError)}
            aria-describedby={firmNameError ? "firm-name-error" : undefined}
            className="mt-1.5"
          />
          <FieldError id="firm-name-error" message={firmNameError} />
        </label>

        <label className="block">
          <FieldLabel>
            Work email <span className="text-destructive-foreground" aria-hidden="true">*</span>
          </FieldLabel>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={updateField("email")}
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? "lead-email-error" : undefined}
            className="mt-1.5"
          />
          <FieldError id="lead-email-error" message={emailError} />
        </label>

        <label className="block">
          <FieldLabel>
            WhatsApp / phone <span className="text-destructive-foreground" aria-hidden="true">*</span>
          </FieldLabel>
          <Input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={updateField("phone")}
            aria-invalid={Boolean(phoneError)}
            aria-describedby={phoneError ? "lead-phone-error" : undefined}
            className="mt-1.5"
          />
          <FieldError id="lead-phone-error" message={phoneError} />
        </label>

        <label className="block">
          <FieldLabel>
            Firm size{" "}
            <span className="font-normal normal-case tracking-normal text-khata-muted">
              (optional)
            </span>
          </FieldLabel>
          <Select
            name="firm_size"
            className="mt-1.5"
            value={values.firm_size}
            onChange={updateField("firm_size")}
          >
            <option value="">Select</option>
            <option value="solo">Solo practice</option>
            <option value="2-5">2-5 team members</option>
            <option value="6-20">6-20 team members</option>
            <option value="20+">20+ team members</option>
          </Select>
        </label>

        <label className="block">
          <FieldLabel>
            Request type <span className="text-destructive-foreground" aria-hidden="true">*</span>
          </FieldLabel>
          <Select
            name="intent"
            aria-invalid={Boolean(intentError)}
            aria-describedby={intentError ? "lead-intent-error" : undefined}
            className="mt-1.5"
            value={values.intent}
            onChange={updateField("intent")}
            required
          >
            <option value="demo">Book demo</option>
            <option value="waitlist">Join waitlist</option>
            <option value="signup">Start signup</option>
          </Select>
          <FieldError id="lead-intent-error" message={intentError} />
        </label>
      </div>

      <label className="mt-3 block">
        <FieldLabel>
          Current workflow{" "}
          <span className="font-normal normal-case tracking-normal text-khata-muted">
            (optional)
          </span>
        </FieldLabel>
        <Textarea
          name="message"
          rows={4}
          value={values.message}
          onChange={updateField("message")}
          className="mt-1.5"
          placeholder="Example: 80 clients, GST monthly, clients send bills on WhatsApp."
        />
      </label>

      {state.message && (
        <FormMessage
          message={state.message}
          tone={state.status === "success" ? "success" : "danger"}
          className="mt-4"
        />
      )}

      <div className="mt-4">
        <SubmitButton intent={values.intent} />
      </div>
      <p className="mt-3 text-xs leading-5 text-khata-muted">
        We will use these details only to respond to your KhataOne demo request.
      </p>
    </form>
  );
}
