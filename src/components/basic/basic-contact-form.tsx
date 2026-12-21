"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function BasicContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState("Neuromodulators & Balance");
  const [studio, setStudio] = useState("Scottsdale, AZ");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-[28px] border border-line bg-stone p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-coral text-pure">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-evergreen">
          Consultation request received (Demo Mode)
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-ink">
          Thank you, {name}. In a live studio build, our concierge would confirm
          your {studio} consultation window via SMS within minutes. No real
          message was sent.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setPhone("");
          }}
          className="mt-6 rounded-full border border-line-strong bg-pure px-5 py-2.5 text-sm font-medium text-evergreen transition-colors hover:bg-evergreen hover:text-pure"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[28px] border border-line bg-stone p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="basic-spa-name"
            className="mb-1.5 block text-xs font-medium text-evergreen"
          >
            Full name
          </label>
          <input
            id="basic-spa-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Elena Vance"
            className="w-full rounded-2xl border border-line bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-coral"
          />
        </div>
        <div>
          <label
            htmlFor="basic-spa-phone"
            className="mb-1.5 block text-xs font-medium text-evergreen"
          >
            Phone number
          </label>
          <input
            id="basic-spa-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(480) 555-0142"
            className="w-full rounded-2xl border border-line bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-coral"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="basic-spa-treatment"
            className="mb-1.5 block text-xs font-medium text-evergreen"
          >
            Area of interest
          </label>
          <select
            id="basic-spa-treatment"
            value={treatment}
            onChange={(e) => setTreatment(e.target.value)}
            className="w-full rounded-2xl border border-line bg-pure px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-coral"
          >
            <option>Neuromodulators &amp; Balance</option>
            <option>Skin &amp; Collagen Boosters</option>
            <option>Laser &amp; Light Therapy</option>
            <option>Signature Clinical Facials</option>
            <option>Cellular Wellness Rituals</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="basic-spa-studio"
            className="mb-1.5 block text-xs font-medium text-evergreen"
          >
            Preferred studio
          </label>
          <select
            id="basic-spa-studio"
            value={studio}
            onChange={(e) => setStudio(e.target.value)}
            className="w-full rounded-2xl border border-line bg-pure px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-coral"
          >
            <option>Scottsdale, AZ</option>
            <option>Austin, TX</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-evergreen px-6 py-3.5 text-sm font-semibold text-pure transition-colors hover:bg-evergreen-elevated sm:w-auto"
      >
        Request consultation
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-coral text-pure">
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </button>

      <p className="font-mono text-[12px] text-muted-ink">
        Static brochure demo form · No real appointment is booked.
      </p>
    </form>
  );
}
