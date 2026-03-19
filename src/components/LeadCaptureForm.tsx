'use client'

import { useState, FormEvent } from 'react'

interface FormState {
  name: string
  email: string
  phone: string
}

interface FormErrors {
  name: string
  email: string
}

export default function LeadCaptureForm() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '' })
  const [errors, setErrors] = useState<FormErrors>({ name: '', email: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function validate(): boolean {
    const newErrors: FormErrors = { name: '', email: '' }
    let valid = true

    if (!form.name.trim()) {
      newErrors.name = 'Please enter your name so we know who to contact.'
      valid = false
    }

    if (!form.email.trim()) {
      newErrors.email = "An email address is required. We'll use this to reach out about your delivery."
      valid = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "That doesn't look quite right. Please enter a valid email address (e.g. you@example.com)."
      valid = false
    }

    setErrors(newErrors)
    return valid
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    setSubmitError('')

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone }),
      })

      if (response.ok) {
        setSubmitted(true)
      } else {
        setSubmitting(false)
        setSubmitError(
          'Something went wrong on our end. Please try again, or email us directly at hello@getsaltease.com.'
        )
      }
    } catch {
      setSubmitting(false)
      setSubmitError(
        'Something went wrong on our end. Please try again, or email us directly at hello@getsaltease.com.'
      )
    }
  }

  return (
    <section id="get-started" className="bg-primary-500 py-16 md:py-24">
      <div className="max-w-[70rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-2">
          <h2 className="text-[2.25rem] leading-[1.2] font-bold text-white">
            Ready to never haul salt again?
          </h2>
          <p className="text-[1.125rem] leading-[1.65] text-primary-100 mt-4 max-w-[40rem] mx-auto">
            Fill out the form below and we&rsquo;ll reach out within 24 hours to
            schedule your first delivery.
          </p>
        </div>

        <div className="bg-white rounded-lg p-6 md:p-8 shadow-[0_2px_8px_0_rgba(0,0,0,0.08)] max-w-[30rem] mx-auto mt-8">
          {submitted ? (
            <div className="text-center py-4">
              <p className="text-[1.75rem] leading-[1.2] font-bold text-neutral-900 mb-3">
                You&rsquo;re on the list.
              </p>
              <p className="text-[1rem] leading-[1.65] text-neutral-600">
                Thanks — we got your info and we&rsquo;ll reach out within 24 hours
                to schedule your first delivery. We&rsquo;re glad to have you.
              </p>
              <p className="text-[0.875rem] leading-[1.65] text-neutral-500 mt-3">
                Questions in the meantime? Email hello@getsaltease.com.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Name field */}
              <div className="mb-5">
                <label htmlFor="name" className="block text-[0.875rem] leading-[1.4] font-medium text-neutral-800 mb-1.5">
                  Name <span className="text-error-500">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2.5 rounded border border-neutral-200 text-[1rem] text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                  placeholder="Your full name"
                />
                {errors.name && (
                  <p id="name-error" role="alert" className="mt-1.5 text-[0.875rem] text-error-500">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email field */}
              <div className="mb-5">
                <label htmlFor="email" className="block text-[0.875rem] leading-[1.4] font-medium text-neutral-800 mb-1.5">
                  Email <span className="text-error-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3 py-2.5 rounded border border-neutral-200 text-[1rem] text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                  placeholder="you@email.com"
                />
                {errors.email && (
                  <p id="email-error" role="alert" className="mt-1.5 text-[0.875rem] text-error-500">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone field */}
              <div className="mb-6">
                <label htmlFor="phone" className="block text-[0.875rem] leading-[1.4] font-medium text-neutral-800 mb-1.5">
                  Phone <span className="text-neutral-400 font-normal">(optional)</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3 py-2.5 rounded border border-neutral-200 text-[1rem] text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                  placeholder="(801) 555-0100"
                />
              </div>

              {/* Submission error */}
              {submitError && (
                <p role="alert" className="mb-4 text-[0.875rem] text-error-500">
                  {submitError}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary-500 text-white font-semibold text-base transition-all duration-200 hover:bg-primary-600 hover:shadow-[0_6px_20px_0_rgba(43,108,176,0.45)] active:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 shadow-[0_4px_14px_0_rgba(43,108,176,0.35)] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? 'Sending...' : 'Schedule My First Delivery'}
              </button>

              <p className="mt-4 text-center text-[0.875rem] leading-[1.5] text-neutral-500">
                We never share your information. No spam — just your delivery confirmation.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
