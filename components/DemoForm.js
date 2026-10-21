"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { site } from "@/lib/site";

const businessTypes = [
  "Retail / Store",
  "Distribution / Wholesale",
  "Medical / Pharmacy",
  "Utility / Services",
  "Other",
];

export default function DemoForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `New demo request from ${data.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="card flex flex-col items-center gap-4 py-16 text-center">
        <CheckCircle2 size={56} className="text-[var(--teal-2)]" />
        <h3 className="font-display text-2xl font-bold">Request received!</h3>
        <p className="max-w-sm text-[var(--muted)]">
          Thank you. Our team will contact you shortly to confirm your demo.
        </p>
        <button className="btn btn-ghost" onClick={() => setStatus("idle")}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="name">Full name</label>
        <input id="name" name="name" required className="field" placeholder="Your name" />
      </div>
      <div>
        <label className="label" htmlFor="phone">Phone / WhatsApp</label>
        <input id="phone" name="phone" required className="field" placeholder="+92 / +44 ..." />
      </div>
      <div>
        <label className="label" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required className="field" placeholder="you@company.com" />
      </div>
      <div>
        <label className="label" htmlFor="business">Business type</label>
        <select id="business" name="business_type" className="field" defaultValue={businessTypes[0]}>
          {businessTypes.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="country">Location</label>
        <select id="country" name="location" className="field" defaultValue="Pakistan">
          <option>Pakistan</option>
          <option>United Kingdom</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label className="label" htmlFor="date">Preferred date</label>
        <input id="date" name="preferred_date" type="date" className="field" />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="message">What do you want to manage?</label>
        <textarea id="message" name="message" rows={4} className="field" placeholder="e.g. POS + inventory for 3 shops" />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Book my demo"} <Send size={16} />
        </button>
        {status === "error" && (
          <span className="text-sm text-[var(--pink)]">
            Something went wrong. Please email us at{" "}
            <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
          </span>
        )}
      </div>
    </form>
  );
}
