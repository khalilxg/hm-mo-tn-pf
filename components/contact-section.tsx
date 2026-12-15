"use client"

import { SocialLinks } from "./social-links"

import { useState } from "react"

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

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) errors.name = "الاسم مطلوب"
  if (!values.email.trim()) {
    errors.email = "البريد الإلكتروني مطلوب"
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "الرجاء إدخال بريد إلكتروني صالح"
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "الرجاء كتابة رسالة لا تقل عن 10 أحرف"
  }
  return errors
}

export function ContactSection() {
  const [values, setValues] = useState<FormState>({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle")

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate(values)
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
      const subject = encodeURIComponent(`رسالة من الموقع - ${values.name}`)
      const body = encodeURIComponent(
        `الاسم: ${values.name}\nالبريد الإلكتروني: ${values.email}\n\n${values.message}`,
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
          <h2>اتصل بنا</h2>
          <p style={{ color: "var(--ink-2)" }}>لديك سؤال أو تحتاج مساعدة؟ راسلنا عبر النموذج أو مباشرة عبر البريد الإلكتروني.</p>
          <div className="mail">
            <a href="mailto:contact@aibc.tn" className="ltr">
              contact@aibc.tn
            </a>
          </div>
          <p style={{ color: "var(--ink-2)", fontSize: 15, marginTop: 8 }}>AIBC SARL — Pépinière de l&apos;ISTC، برج السدرية 8020، تونس</p>
          <SocialLinks light />
        </div>
        <form onSubmit={handleSubmit} className="rv" noValidate>
          <label htmlFor="contact-name">
            الاسم الكامل
            <input id="contact-name" name="name" value={values.name} onChange={handleChange("name")} placeholder="اسمك" autoComplete="name" aria-invalid={!!errors.name} />
          </label>
          {errors.name && <p className="err">{errors.name}</p>}
          <label htmlFor="contact-email">
            البريد الإلكتروني
            <input id="contact-email" name="email" type="email" dir="ltr" style={{ textAlign: "right" }} value={values.email} onChange={handleChange("email")} placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} />
          </label>
          {errors.email && <p className="err">{errors.email}</p>}
          <label htmlFor="contact-message">
            رسالتك
            <textarea id="contact-message" name="message" value={values.message} onChange={handleChange("message")} placeholder="اكتب رسالتك هنا..." rows={5} aria-invalid={!!errors.message} />
          </label>
          {errors.message && <p className="err">{errors.message}</p>}
          <button type="submit" disabled={status === "submitting"} className="btn btn-primary">
            {status === "submitting" ? "جاري الإرسال..." : <>إرسال الرسالة <span className="arrow">←</span></>}
          </button>
          {status === "sent" && <p className="sent">تم إرسال رسالتك بنجاح، سنتواصل معك قريباً.</p>}
          {status === "error" && <p className="err">حدث خطأ أثناء الإرسال، يرجى المحاولة لاحقاً.</p>}
        </form>
      </div>
    </section>
  )
}
