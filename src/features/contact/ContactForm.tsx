'use client'

import { useRef, useState, type FormEvent } from 'react'
import { profile } from '@/content/profile'
import { cx } from '@/shared/lib/cx'
import { ArrowRight, Check } from '@/shared/ui/icons'
import { validateEnquiry, type Enquiry, type FieldErrors } from './validateEnquiry'

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'failed'; message: string }

const ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`
const TIMEOUT_MS = 10_000

const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'subject', label: 'What are you building?', type: 'text', autoComplete: 'off', required: false },
] as const

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status.kind === 'sending') return
    const data = new FormData(e.currentTarget)
    if (String(data.get('_honey') ?? '') !== '') return

    const enquiry: Enquiry = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      subject: String(data.get('subject') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    }
    const found = validateEnquiry(enquiry)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setStatus({ kind: 'sending' })
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS)
    const subject = enquiry.subject || `Portfolio enquiry from ${enquiry.name}`
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...enquiry, _subject: subject, _replyto: enquiry.email, _template: 'table', _captcha: 'false' }),
        signal: controller.signal,
      })
      const body: unknown = await res.json().catch(() => null)
      const ok = res.ok && typeof body === 'object' && body !== null && String((body as { success?: unknown }).success) === 'true'
      if (!ok) throw new Error('rejected')
      formRef.current?.reset()
      setStatus({ kind: 'sent' })
    } catch (err) {
      const timedOut = err instanceof DOMException && err.name === 'AbortError'
      setStatus({
        kind: 'failed',
        message: timedOut ? 'That took too long — your message may not have gone through.' : 'Your message could not be sent.',
      })
    } finally {
      window.clearTimeout(timer)
    }
  }

  if (status.kind === 'sent') {
    return (
      <div role="status" className="flex min-h-[26rem] flex-col items-start justify-center rounded-[1.75rem] bg-ink p-8 text-paper sm:p-10">
        <span className="grid size-14 place-items-center rounded-full bg-paper text-ink">
          <Check size={26} />
        </span>
        <p className="mt-6 text-3xl font-semibold tracking-[-0.03em]">Message received.</p>
        <p className="mt-2 max-w-sm text-night-muted">Thanks — I reply to every enquiry, usually within a day.</p>
        <button type="button" onClick={() => setStatus({ kind: 'idle' })} className="btn btn-paper mt-8">
          Send another
        </button>
      </div>
    )
  }

  const inputClass = (invalid: boolean) =>
    cx(
      'mt-2 w-full rounded-xl border bg-paper px-4 py-3.5 text-base outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-ink focus:shadow-[0_0_0_3px_rgba(10,10,10,0.08)]',
      invalid ? 'border-[#c4321c]' : 'border-line',
    )

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-[1.75rem] bg-paper-2 p-6 sm:p-8" aria-describedby="form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.name === 'subject' ? 'sm:col-span-2' : undefined}>
            <label htmlFor={`c-${f.name}`} className="text-sm font-semibold">
              {f.label} {f.required ? <span className="text-muted">*</span> : <span className="font-normal text-muted">(optional)</span>}
            </label>
            <input
              id={`c-${f.name}`}
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              required={f.required}
              maxLength={f.name === 'email' ? 254 : 120}
              aria-invalid={errors[f.name] ? true : undefined}
              aria-describedby={errors[f.name] ? `c-${f.name}-error` : undefined}
              className={inputClass(Boolean(errors[f.name]))}
            />
            {errors[f.name] ? (
              <p id={`c-${f.name}-error`} className="mt-1.5 text-sm text-[#c4321c]">
                {errors[f.name]}
              </p>
            ) : null}
          </div>
        ))}
        <div className="sm:col-span-2">
          <label htmlFor="c-message" className="text-sm font-semibold">
            Tell me about it <span className="text-muted">*</span>
          </label>
          <textarea
            id="c-message"
            name="message"
            rows={5}
            required
            maxLength={4000}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? 'c-message-error' : undefined}
            className={cx(inputClass(Boolean(errors.message)), 'resize-y')}
          />
          {errors.message ? (
            <p id="c-message-error" className="mt-1.5 text-sm text-[#c4321c]">
              {errors.message}
            </p>
          ) : null}
        </div>
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      </div>

      {status.kind === 'failed' ? (
        <p role="alert" className="mt-5 rounded-2xl bg-[#fde8e4] px-4 py-3 text-sm text-[#8a2414]">
          {status.message} Email me directly at{' '}
          <a href={`mailto:${profile.email}`} className="font-semibold underline">
            {profile.email}
          </a>
          .
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p id="form-note" className="text-sm text-muted">
          Goes straight to my inbox. No newsletters.
        </p>
        <button type="submit" disabled={status.kind === 'sending'} className="btn btn-ink disabled:cursor-wait disabled:opacity-70">
          {status.kind === 'sending' ? 'Sending…' : 'Send message'} <ArrowRight size={16} className="btn-arrow" />
        </button>
      </div>
    </form>
  )
}
