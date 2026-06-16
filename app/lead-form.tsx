"use client";

import { Loader2, Send, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

import { COUNTRY_OPTIONS } from "@/lib/countries";

const IM_OPTIONS = ["WhatsApp", "WeChat", "Telegram", "Line", "Other"];

type FormStatus = {
  type: "idle" | "error";
  message: string;
};

export function LeadForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus>({
    type: "idle",
    message: "",
  });

  const defaultCountry = useMemo(
    () =>
      COUNTRY_OPTIONS.find((country) => country.dialCode === "+86")?.value ??
      "United States +1",
    [],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setStatus({
          type: "error",
          message: result.error ?? "Submission failed. Please check your details.",
        });
        return;
      }

      router.push("/success");
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="rounded-lg border border-black bg-white p-4 sm:p-6 lg:p-8">
      <div className="mb-5 flex items-start justify-between gap-4 sm:mb-7">
        <div>
          <h2 className="mt-1 text-2xl font-semibold tracking-normal text-black">
            Get the case materials
          </h2>
          <p className="mt-2 text-sm leading-6 text-black">
            Please enter valid contact details so our team can follow up.
          </p>
        </div>
        <div className="rounded-md border border-black bg-white p-2 text-black">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </div>
      </div>

      <form
        action="/api/leads"
        className="space-y-5"
        method="post"
        onSubmit={handleSubmit}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" htmlFor="name" required>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={80}
              className="input-control"
              placeholder="Your name"
            />
          </Field>

          <Field label="Company" htmlFor="company" required>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              required
              maxLength={120}
              className="input-control"
              placeholder="Company name"
            />
          </Field>
        </div>

        <Field label="Email" htmlFor="email" required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={160}
            className="input-control"
            placeholder="name@company.com"
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-[11rem_1fr]">
          <Field label="Country / Region" htmlFor="phoneCountry" required>
            <select
              id="phoneCountry"
              name="phoneCountry"
              required
              defaultValue={defaultCountry}
              className="input-control"
            >
              {COUNTRY_OPTIONS.map((country) => (
                <option key={country.value} value={country.value}>
                  {country.label} {country.dialCode}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Mobile number" htmlFor="phoneNumber" required>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              autoComplete="tel-national"
              required
              maxLength={32}
              className="input-control"
              placeholder="Mobile number"
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-[11rem_1fr]">
          <Field label="IM type" htmlFor="imType" required>
            <select
              id="imType"
              name="imType"
              required
              defaultValue="WhatsApp"
              className="input-control"
            >
              {IM_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>

          <Field label="WhatsApp / other IM" htmlFor="imContact">
            <input
              id="imContact"
              name="imContact"
              type="text"
              maxLength={120}
              className="input-control"
              placeholder="Optional number, handle, or account ID"
            />
          </Field>
        </div>

        {status.type === "error" ? (
          <div className="rounded-md border border-black bg-white px-3 py-2 text-sm text-black">
            {status.message}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-black bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60"
        >
          {isSubmitting ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          {isSubmitting ? "Submitting" : "Submit and watch the case video"}
        </button>
      </form>
    </section>
  );
}

function Field({
  children,
  htmlFor,
  label,
  required = false,
}: {
  children: React.ReactNode;
  htmlFor: string;
  label: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-black">
        {label}
        {required ? <span className="ml-1 text-black">*</span> : null}
      </label>
      {children}
    </div>
  );
}
