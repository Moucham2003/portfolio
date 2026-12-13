"use client";

import { useActionState, useEffect, useRef } from "react";
import { Check, LoaderCircle } from "lucide-react";
import { sendMessage, type ContactState } from "@/app/actions";

const initial: ContactState = { status: "idle" };

const inputClass =
  "mt-2 block w-full rounded-2xl border-[1.5px] bg-white px-4 py-3 text-base text-text placeholder:text-text-muted/60 transition-colors duration-150 focus:border-sky focus:outline-none focus-visible:outline-none aria-invalid:border-[#c62828]";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const formRef = useRef<HTMLFormElement>(null);

  // After a failed submit, move focus to the first field that needs fixing.
  useEffect(() => {
    if (state.status !== "error" || !state.errors) return;
    const first = (["name", "email", "message"] as const).find((f) => state.errors?.[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div role="status" className="flex items-start gap-3 rounded-3xl border-[1.5px] border-text bg-white p-6 shadow-[0_3px_0_#111]">
        <Check className="mt-0.5 shrink-0 text-sky" size={20} aria-hidden />
        <p className="text-text">{state.message}</p>
      </div>
    );
  }

  const err = state.errors ?? {};

  return (
    <form ref={formRef} action={action} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-text">
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            defaultValue={state.values?.name}
            aria-invalid={err.name ? true : undefined}
            aria-describedby={err.name ? "name-error" : undefined}
            className={`${inputClass} border-[#cfd0d8]`}
          />
          {err.name && (
            <p id="name-error" className="mt-2 text-sm text-[#c62828]">
              {err.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-text">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            defaultValue={state.values?.email}
            aria-invalid={err.email ? true : undefined}
            aria-describedby={err.email ? "email-error" : undefined}
            className={`${inputClass} border-[#cfd0d8]`}
          />
          {err.email && (
            <p id="email-error" className="mt-2 text-sm text-[#c62828]">
              {err.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-text">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          defaultValue={state.values?.message}
          aria-invalid={err.message ? true : undefined}
          aria-describedby={err.message ? "message-error message-help" : "message-help"}
          className={`${inputClass} resize-y border-[#cfd0d8]`}
        />
        <p id="message-help" className="mt-2 text-sm text-text-muted">
          A role, a project or a question. I reply to every message.
        </p>
        {err.message && (
          <p id="message-error" className="mt-1 text-sm text-[#c62828]">
            {err.message}
          </p>
        )}
      </div>

      {/* Honeypot for bots, hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="btn shrink-0 whitespace-nowrap disabled:cursor-wait disabled:opacity-70"
        >
          {pending && <LoaderCircle className="animate-spin" size={18} aria-hidden />}
          {pending ? "Sending message" : "Send message"}
        </button>
        <p aria-live="polite" className="text-sm text-text-muted">
          {state.status === "error" ? state.message : ""}
        </p>
      </div>
    </form>
  );
}
