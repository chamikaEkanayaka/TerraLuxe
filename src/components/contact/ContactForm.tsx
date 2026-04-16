"use client";

import { useState, type FormEvent } from "react";
import { INQUIRY_TYPES } from "@/data/contact";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      inquiryType: String(data.get("inquiryType") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(json.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and retry.");
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-2xl border border-[#C1714F]/40 bg-white px-6 py-10 text-center shadow-sm shadow-zinc-900/5 sm:px-8"
        role="status"
      >
        <p className="font-serif text-xl font-semibold text-[#1C1C1E]">
          Thank you — we&apos;ve received your message.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600">
          A member of our team will reply within one business day. If your
          enquiry is urgent, call us on{" "}
          <a
            href="tel:+94112345678"
            className="font-medium text-[#C1714F] underline-offset-2 hover:underline"
          >
            +94 11 234 5678
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-zinc-300 px-6 text-sm font-semibold text-[#1C1C1E] transition hover:border-zinc-400 hover:bg-zinc-50"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm shadow-zinc-900/5 sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
        <div className="sm:col-span-1">
          <label
            htmlFor="contact-name"
            className="text-xs font-semibold uppercase tracking-wider text-zinc-500"
          >
            Full name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="mt-2 w-full rounded-xl border border-zinc-200 bg-[#F5F0EB]/40 px-4 py-3 text-sm text-[#1C1C1E] outline-none ring-[#C1714F]/0 transition placeholder:text-zinc-400 focus:border-[#C1714F]/60 focus:ring-2 focus:ring-[#C1714F]/20"
            placeholder="Your name"
          />
        </div>
        <div className="sm:col-span-1">
          <label
            htmlFor="contact-email"
            className="text-xs font-semibold uppercase tracking-wider text-zinc-500"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-2 w-full rounded-xl border border-zinc-200 bg-[#F5F0EB]/40 px-4 py-3 text-sm text-[#1C1C1E] outline-none transition placeholder:text-zinc-400 focus:border-[#C1714F]/60 focus:ring-2 focus:ring-[#C1714F]/20"
            placeholder="you@example.com"
          />
        </div>
        <div className="sm:col-span-1">
          <label
            htmlFor="contact-phone"
            className="text-xs font-semibold uppercase tracking-wider text-zinc-500"
          >
            Phone <span className="font-normal text-zinc-400">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-2 w-full rounded-xl border border-zinc-200 bg-[#F5F0EB]/40 px-4 py-3 text-sm text-[#1C1C1E] outline-none transition placeholder:text-zinc-400 focus:border-[#C1714F]/60 focus:ring-2 focus:ring-[#C1714F]/20"
            placeholder="+94 …"
          />
        </div>
        <div className="sm:col-span-1">
          <label
            htmlFor="contact-topic"
            className="text-xs font-semibold uppercase tracking-wider text-zinc-500"
          >
            Topic
          </label>
          <select
            id="contact-topic"
            name="inquiryType"
            defaultValue=""
            className="mt-2 w-full rounded-xl border border-zinc-200 bg-[#F5F0EB]/40 px-4 py-3 text-sm text-[#1C1C1E] outline-none transition focus:border-[#C1714F]/60 focus:ring-2 focus:ring-[#C1714F]/20"
          >
            {INQUIRY_TYPES.map((opt) => (
              <option key={opt.value || "empty"} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="text-xs font-semibold uppercase tracking-wider text-zinc-500"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full resize-y rounded-xl border border-zinc-200 bg-[#F5F0EB]/40 px-4 py-3 text-sm text-[#1C1C1E] outline-none transition placeholder:text-zinc-400 focus:border-[#C1714F]/60 focus:ring-2 focus:ring-[#C1714F]/20"
          placeholder="Tell us what you’re looking for—budget range, neighbourhoods, and timeline help us prepare."
        />
      </div>

      {status === "error" && errorMessage ? (
        <p className="mt-4 text-sm text-red-700" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#C1714F] px-8 text-sm font-semibold text-white transition hover:bg-[#a85d3f] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {status === "loading" ? "Sending…" : "Send message"}
        </button>
        <p className="text-xs text-zinc-500 sm:max-w-xs sm:text-right">
          By sending this form you agree to be contacted about your enquiry.
          We never share your details with third parties.
        </p>
      </div>
    </form>
  );
}
