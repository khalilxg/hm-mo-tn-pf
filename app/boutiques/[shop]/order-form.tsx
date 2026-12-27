"use client"

import { useState } from "react"
import { useFormStatus } from "react-dom"

function Submit({ hasCode }: { hasCode: boolean }) {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending} className="btn btn-primary">
      {pending ? "Un instant…" : hasCode ? "Activer sans payer" : "Payer avec Flouci"}
    </button>
  )
}

/** Days, administrators' code and total. `prices` holds the price in millimes of 1 to 365 days. */
export function OrderForm({ action, prices, initialDays }: { action: (form: FormData) => void; prices: number[]; initialDays: number }) {
  const [days, setDays] = useState(String(initialDays))
  const [code, setCode] = useState("")
  const price = prices[Math.max(1, Math.min(365, parseInt(days || "1", 10) || 1)) - 1]
  const hasCode = code.trim() !== ""

  return (
    <form action={action}>
      <label htmlFor="days">Nombre de jours</label>
      <input id="days" name="days" type="number" inputMode="numeric" min={1} max={365} required value={days} onChange={(e) => setDays(e.target.value)} />

      <label htmlFor="code">
        Code administrateur <small>(réservé aux administrateurs)</small>
      </label>
      <input id="code" name="code" type="password" inputMode="numeric" autoComplete="off" maxLength={40} aria-describedby="code-hint" value={code} onChange={(e) => setCode(e.target.value)} />
      <p className="hint" id="code-hint">Pas de code ? Laissez vide et payez.</p>

      <p className="total" aria-live="polite">
        {hasCode ? "Sans paiement, avec le code" : <>Total : <strong>{(price / 1000).toFixed(3).replace(".", ",")}</strong> DT</>}
      </p>
      <Submit hasCode={hasCode} />
    </form>
  )
}
