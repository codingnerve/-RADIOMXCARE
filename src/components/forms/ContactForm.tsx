"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema, type ContactInput, type ContactValues } from "@/lib/validation";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string; unavailable?: boolean };

type Field = "name" | "email" | "phone" | "subject" | "message";

const inputBase =
  "block w-full min-h-12 border bg-white px-4 py-3 text-base text-navy-950 placeholder:text-body/60 transition-[border-color,box-shadow] duration-150 focus:border-signal-500 focus:outline-none focus:ring-4 focus:ring-signal-500/15 disabled:cursor-not-allowed disabled:bg-mist";

function FieldShell({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-display text-sm font-bold text-navy-950">
        {label}
        {required ? (
          <span aria-hidden className="ml-0.5 text-signal-600">
            *
          </span>
        ) : (
          <span className="ml-2 text-xs font-medium text-body">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.8125rem] text-body">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] font-medium text-[#b42318]">
          <AlertCircle aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ defaultSubject = "" }: { defaultSubject?: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    control,
    formState: { errors },
  } = useForm<ContactInput, unknown, ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", phone: "", subject: defaultSubject, message: "", website: "" },
  });

  const messageLength = (useWatch({ control, name: "message" }) ?? "").length;
  const submitting = status.state === "submitting";

  const onSubmit = async (values: ContactValues) => {
    setStatus({ state: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        message?: string;
        fieldErrors?: Partial<Record<Field, string>>;
      } | null;

      if (res.ok && data?.ok) {
        setStatus({ state: "success", message: data.message ?? "Thank you. Your message has been sent." });
        reset();
        return;
      }

      if (data?.fieldErrors) {
        for (const [k, msg] of Object.entries(data.fieldErrors)) {
          if (msg) setError(k as Field, { type: "server", message: msg }, { shouldFocus: true });
        }
      }
      setStatus({
        state: "error",
        message:
          data?.message ?? "Something went wrong and your message was not sent. Please call or email us instead.",
        unavailable: data?.code === "not_configured",
      });
    } catch {
      setStatus({
        state: "error",
        message:
          "We could not reach the server, so your message was not sent. Please check your connection, or call or email us instead.",
      });
    }
  };

  if (status.state === "success") {
    return (
      <div role="status" className="border border-line bg-white p-8 sm:p-10">
        <CheckCircle2 aria-hidden className="h-10 w-10 text-signal-500" />
        <h3 className="mt-5 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy-950">Message sent</h3>
        <p className="mt-3 max-w-md">{status.message} We will get back to you by email or phone.</p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-7 inline-flex min-h-11 items-center border border-navy-950/25 px-5 font-display text-[0.9375rem] font-bold text-navy-950 transition-colors hover:bg-navy-950 hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  const describedBy = (id: Field, hint?: boolean) =>
    errors[id] ? `${id}-error` : hint ? `${id}-hint` : undefined;
  const invalid = (id: Field) => (errors[id] ? "border-[#b42318]" : "border-navy-950/20 hover:border-navy-950/45");

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-busy={submitting} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <FieldShell id="name" label="Name" required error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            disabled={submitting}
            className={cn(inputBase, invalid("name"))}
            {...register("name")}
          />
        </FieldShell>
        <FieldShell id="email" label="Email" required error={errors.email?.message}>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            disabled={submitting}
            className={cn(inputBase, invalid("email"))}
            {...register("email")}
          />
        </FieldShell>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FieldShell
          id="phone"
          label="Phone"
          error={errors.phone?.message}
          hint="If you would like a call back."
        >
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone", true)}
            disabled={submitting}
            className={cn(inputBase, invalid("phone"))}
            {...register("phone")}
          />
        </FieldShell>
        <FieldShell id="subject" label="Subject" required error={errors.subject?.message}>
          <input
            id="subject"
            type="text"
            autoComplete="off"
            aria-invalid={!!errors.subject}
            aria-describedby={describedBy("subject")}
            disabled={submitting}
            className={cn(inputBase, invalid("subject"))}
            {...register("subject")}
          />
        </FieldShell>
      </div>

      <FieldShell
        id="message"
        label="Message"
        required
        error={errors.message?.message}
        hint="Tell us what your radio is doing and any message shown on the display."
      >
        <textarea
          id="message"
          rows={6}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message", true)}
          disabled={submitting}
          className={cn(inputBase, "resize-y", invalid("message"))}
          {...register("message")}
        />
        <p className="tnum mt-1 text-right text-xs text-body" aria-hidden>
          {messageLength}/3000
        </p>
      </FieldShell>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {status.state === "error" && (
        <div role="alert" className="border border-[#b42318]/30 bg-[#fef3f2] p-5">
          <p className="flex items-start gap-2.5 font-semibold text-[#912018]">
            <AlertCircle aria-hidden className="mt-0.5 h-5 w-5 shrink-0" />
            <span>{status.message}</span>
          </p>
          <p className="mt-3 pl-7 text-[0.9375rem] text-navy-950">
            Call{" "}
            <a href={SITE.phone.href} className="tnum font-bold underline underline-offset-4">
              {SITE.phone.display}
            </a>{" "}
            or email{" "}
            <a href={SITE.email.href} className="font-bold underline underline-offset-4">
              {SITE.email.address}
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex min-h-14 items-center justify-center gap-2.5 bg-signal-500 px-8 py-3.5 font-display text-lg font-bold text-white shadow-[0_10px_24px_-12px_rgba(30,99,255,0.8)] transition-colors hover:bg-signal-600 disabled:cursor-wait disabled:opacity-80"
        >
          {submitting ? (
            <>
              <Loader2 aria-hidden className="h-5 w-5 animate-spin" />
              Sending&hellip;
            </>
          ) : (
            <>
              Send message
              <Send aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
        <p className="max-w-xs text-[0.8125rem] leading-snug text-body">
          For the fastest help, call us. By sending this form you agree to our handling of your details as described in
          the Privacy Policy.
        </p>
      </div>
    </form>
  );
}
