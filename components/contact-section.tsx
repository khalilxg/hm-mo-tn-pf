"use client"

import { SocialLinks } from "./social-links"

import { useState } from "react"
import { arrow, dict, type Dict, type Lang } from "@/lib/i18n"

interface FormState {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: FormState, t: Dict["contact"]): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) errors.name = t.errName
  if (!values.email.trim()) {
    errors.email = t.errEmail
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = t.errEmailBad
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = t.errMessage
  }
  return errors
}

export function ContactSection({ lang = "ar" }: { lang?: Lang }) {
  const t = dict[lang].contact
  const [values, setValues] = useState<FormState>({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle")

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate(values, t)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus("submitting")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })

      if (!res.ok) throw new Error("request-failed")

      setStatus("sent")
      setValues({ name: "", email: "", message: "" })
    } catch {
      // Fallback so the message is never lost even if the backend mailer
      // isn't configured: open the user's email client pre-filled.
      const subject = encodeURIComponent(`${t.mailSubject}${values.name}`)
      const body = encodeURIComponent(
        `${t.mailName}${values.name}\n${t.mailEmail}${values.email}\n\n${values.message}`,
      )
      window.location.href = `mailto:contact@aibc.tn?subject=${subject}&body=${body}`
      setStatus("sent")
      setValues({ name: "", email: "", message: "" })
    }
  }

  return (
    <section>
      <div className="wrap contact" id="contact">
        <div className="rv">
          <h2>{t.title}</h2>
          <p style={{ color: "var(--ink-2)" }}>{t.intro}</p>
          <div className="mail">
            <a href="mailto:contact@aibc.tn" className="ltr">
              contact@aibc.tn
            </a>
          </div>
          <p style={{ color: "var(--ink-2)", fontSize: 15, marginTop: 8 }}>{t.address}</p>
          <SocialLinks light lang={lang} />
        </div>
        <form onSubmit={handleSubmit} className="rv" noValidate>
          <label htmlFor="contact-name">
            {t.name}
            <input id="contact-name" name="name" value={values.name} onChange={handleChange("name")} placeholder={t.namePh} autoComplete="name" aria-invalid={!!errors.name} />
          </label>
          {errors.name && <p className="err">{errors.name}</p>}
          <label htmlFor="contact-email">
            {t.email}
            <input id="contact-email" name="email" type="email" dir="ltr" style={{ textAlign: lang === "ar" ? "right" : "left" }} value={values.email} onChange={handleChange("email")} placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} />
          </label>
          {errors.email && <p className="err">{errors.email}</p>}
          <label htmlFor="contact-message">
            {t.message}
            <textarea id="contact-message" name="message" value={values.message} onChange={handleChange("message")} placeholder={t.messagePh} rows={5} aria-invalid={!!errors.message} />
          </label>
          {errors.message && <p className="err">{errors.message}</p>}
          <button type="submit" disabled={status === "submitting"} className="btn btn-primary">
            {status === "submitting" ? t.sending : <>{t.send} <span className="arrow">{arrow(lang)}</span></>}
          </button>
          {status === "sent" && <p className="sent">{t.sent}</p>}
          {status === "error" && <p className="err">{t.error}</p>}
        </form>
      </div>
    </section>
  )
}
