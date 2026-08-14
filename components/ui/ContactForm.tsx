'use client';

import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';

import { AUDIENCE_SEGMENTS, CONTACT, SITE } from '@/content/site';
import { cn } from '@/lib/cn';

/**
 * Contact form for a fully static site.
 *
 * Two submission paths, chosen at build time by whether an access key exists:
 *
 *  1. NEXT_PUBLIC_WEB3FORMS_KEY set — the form POSTs to web3forms.com from the
 *     browser and shows a real in-page success state. This is one outbound
 *     request to a third party we don't host; it is the only external call the
 *     site makes, and it happens solely on submit.
 *
 *  2. No key — the form degrades to a prefilled mailto:. No third party is
 *     contacted and no data leaves the browser until the visitor sends the mail
 *     themselves, but there is no in-page confirmation.
 *
 * Either way the same fields, validation and markup are used, so the form is
 * never broken or half-built.
 */

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

type Status = 'idle' | 'submitting' | 'success' | 'error';

type Fields = {
  name: string;
  business: string;
  email: string;
  phone: string;
  website: string;
  segment: string;
  message: string;
};

const EMPTY: Fields = {
  name: '',
  business: '',
  email: '',
  phone: '',
  website: '',
  segment: '',
  message: '',
};

const fieldClass =
  'mt-2 block min-h-11 w-full rounded-node border border-navy/18 bg-paper px-4 py-3 ' +
  'text-[0.98rem] text-navy transition-colors duration-300 placeholder:text-navy/35 ' +
  'hover:border-navy/30 focus:border-emerald focus:outline-none';

const labelClass = 'block font-display text-[0.9rem] font-semibold text-navy';

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const usesWeb3Forms = WEB3FORMS_KEY.length > 0;

  const set = <K extends keyof Fields>(key: K) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setFields((f) => ({ ...f, [key]: e.target.value }));

  /** Human-readable body shared by both submission paths. */
  const composeBody = useMemo(
    () => () =>
      [
        `Name: ${fields.name}`,
        `Business: ${fields.business}`,
        `Email: ${fields.email}`,
        `Phone: ${fields.phone}`,
        fields.website ? `Website: ${fields.website}` : 'Website: (not provided)',
        `Best describes them: ${fields.segment}`,
        '',
        "What's not working right now:",
        fields.message,
      ].join('\n'),
    [fields],
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current?.reportValidity()) return;

    setError(null);

    if (!usesWeb3Forms) {
      // Fallback path — hand off to the visitor's mail client.
      const subject = `Growth Leak Audit enquiry — ${fields.business || fields.name}`;
      const href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(composeBody())}`;
      window.location.href = href;
      return;
    }

    setStatus('submitting');

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Growth Leak Audit enquiry — ${fields.business || fields.name}`,
          from_name: `${SITE.name} website`,
          name: fields.name,
          business: fields.business,
          email: fields.email,
          phone: fields.phone,
          website: fields.website || '(not provided)',
          segment: fields.segment,
          message: fields.message,
        }),
      });

      const data: unknown = await res.json().catch(() => null);
      const ok =
        res.ok &&
        typeof data === 'object' &&
        data !== null &&
        (data as { success?: boolean }).success === true;

      if (!ok) throw new Error('Submission was not accepted.');

      setStatus('success');
      setFields(EMPTY);
    } catch {
      setStatus('error');
      setError(
        `We couldn't send that from the browser. Please email ${CONTACT.email} or call ${CONTACT.phone} instead.`,
      );
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-panel border border-emerald bg-emerald/[0.08] p-8 sm:p-10"
      >
        <CheckCircle2 className="h-7 w-7 text-emerald-600" aria-hidden="true" strokeWidth={1.7} />
        <h2 className="mt-5 font-display text-h3">Thanks — that reached us.</h2>
        <p className="mt-4 max-w-[48ch] text-body text-navy/75">
          We read every enquiry personally and will get back to you shortly. If it’s urgent,
          call{' '}
          <a
            href={`tel:${CONTACT.phoneHref}`}
            className="font-semibold text-emerald-600 underline underline-offset-4"
          >
            {CONTACT.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-7 inline-flex min-h-11 items-center rounded-full border border-navy/20 px-5 text-[0.95rem] font-semibold text-navy transition-colors duration-300 hover:border-navy/45"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            Name <span className="text-emerald-600">*</span>
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            value={fields.name}
            onChange={set('name')}
            className={fieldClass}
            placeholder="Your full name"
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="business">
            Business name <span className="text-emerald-600">*</span>
          </label>
          <input
            id="business"
            name="business"
            required
            autoComplete="organization"
            value={fields.business}
            onChange={set('business')}
            className={fieldClass}
            placeholder="Your company"
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="email">
            Email <span className="text-emerald-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={fields.email}
            onChange={set('email')}
            className={fieldClass}
            placeholder="you@company.com"
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">
            Phone <span className="text-emerald-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={fields.phone}
            onChange={set('phone')}
            className={fieldClass}
            placeholder="+91 …"
          />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="website">
          Website URL <span className="font-normal text-navy/65">(optional)</span>
        </label>
        <input
          id="website"
          name="website"
          type="url"
          autoComplete="url"
          value={fields.website}
          onChange={set('website')}
          className={fieldClass}
          placeholder="https://"
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="segment">
          Which best describes you? <span className="text-emerald-600">*</span>
        </label>
        <select
          id="segment"
          name="segment"
          required
          value={fields.segment}
          onChange={set('segment')}
          className={cn(fieldClass, 'appearance-none bg-[length:0]')}
        >
          <option value="" disabled>
            Select one…
          </option>
          {AUDIENCE_SEGMENTS.map((segment) => (
            <option key={segment.value} value={segment.label}>
              {segment.label}
            </option>
          ))}
          <option value="Something else">Something else</option>
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="message">
          What’s not working right now? <span className="text-emerald-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={fields.message}
          onChange={set('message')}
          className={cn(fieldClass, 'min-h-[8rem] resize-y')}
          placeholder="Where growth feels stuck — enquiries, website, visibility, follow-up…"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="flex gap-3 rounded-node border border-navy/20 bg-navy/[0.03] p-4 text-[0.95rem] text-navy/80"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          {error}
        </p>
      )}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-emerald-600 px-7 font-display text-[1.02rem] font-semibold text-paper transition-colors duration-300 hover:bg-emerald-700 disabled:pointer-events-none disabled:opacity-60"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send to GrowSpot
            </>
          )}
        </button>

        {!usesWeb3Forms && (
          <p className="max-w-[34ch] text-micro text-navy/65">
            This opens your email app with the details filled in, ready to send.
          </p>
        )}
      </div>

      {/* Announced to assistive tech without stealing focus. */}
      <p aria-live="polite" className="sr-only">
        {status === 'submitting' ? 'Sending your enquiry.' : ''}
      </p>
    </form>
  );
}
