"use client";

import { useState } from "react";

export default function PeeringForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // No backend wired up yet — swap this for a real API route or form
    // service (e.g. Formspree, Resend, a Next.js Route Handler) when ready.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl2 border border-surface-border bg-surface-light p-8 text-center">
        <h3 className="text-lg font-bold text-navy-900">Thanks — request received</h3>
        <p className="mt-2 text-sm text-ink-600">
          Our team will reach out to {siteEmailPlaceholder} shortly to walk
          you through peering at TIX.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Field label="Organization name" name="org" required />
      <Field label="ASN (if known)" name="asn" />
      <Field label="Contact name" name="name" required />
      <Field label="Email" name="email" type="email" required />
      <div className="sm:col-span-2">
        <label className="mb-1.5 block text-xs font-semibold text-ink-600">
          Preferred location(s)
        </label>
        <select
          name="location"
          className="w-full rounded-lg border border-surface-border px-4 py-2.5 text-sm text-ink-900 focus:border-brand-blue focus:outline-none"
        >
          <option>Dar es Salaam</option>
          <option>Arusha</option>
          <option>Dodoma</option>
          <option>Zanzibar</option>
          <option>Mwanza</option>
          <option>Mbeya</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1.5 block text-xs font-semibold text-ink-600">
          Message
        </label>
        <textarea
          name="message"
          rows={4}
          className="w-full rounded-lg border border-surface-border px-4 py-2.5 text-sm text-ink-900 focus:border-brand-blue focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="w-fit rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white hover:bg-navy-700 sm:col-span-2"
      >
        Submit peering request
      </button>
    </form>
  );
}

const siteEmailPlaceholder = "info@tix.or.tz";

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-ink-600">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-lg border border-surface-border px-4 py-2.5 text-sm text-ink-900 focus:border-brand-blue focus:outline-none"
      />
    </div>
  );
}
