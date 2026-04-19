'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { Instagram, Facebook, Send, CheckCircle, Mail, Phone } from 'lucide-react'
import type { Form } from '../../payload-types'
import { badgeStyle, badgeDotStyle } from '../lib/styleConstants'

const ease = [0.16, 1, 0.3, 1] as const

type Field = NonNullable<Form['fields']>[number]

function widthToSpan(width?: number | null) {
  if (!width) return 12
  return Math.round((width / 100) * 12) || 12
}

function renderField(
  field: Field,
  values: Record<string, string>,
  onChange: (name: string, value: string) => void,
) {
  if (field.blockType === 'message') return null

  const { name, label, required, width } = field as Extract<Field, { name: string; width?: number | null }>
  const fieldWithPlaceholder = field as { placeholder?: string | null; defaultValue?: string | null }
  const placeholder = fieldWithPlaceholder.placeholder ?? fieldWithPlaceholder.defaultValue ?? label ?? undefined
  const value = values[name] ?? ''
  const set = (v: string) => onChange(name, v)
  const span = widthToSpan(width)

  const labelEl = (
    <label className="label" htmlFor={name}>
      {label || name}
    </label>
  )

  const wrapStyle = { gridColumn: `span ${span}` }

  if (field.blockType === 'textarea') {
    return (
      <div key={name} style={wrapStyle}>
        {labelEl}
        <textarea
          id={name}
          name={name}
          required={required ?? false}
          rows={6}
          placeholder={placeholder}
          className="input-field resize-none"
          value={value}
          onChange={(e) => set(e.target.value)}
        />
      </div>
    )
  }

  if (field.blockType === 'select') {
    const selectField = field as Extract<Field, { blockType: 'select' }>
    const options = selectField.options ?? []
    const selectPlaceholder = selectField.placeholder || label || '—'
    return (
      <div key={name} style={wrapStyle}>
        {labelEl}
        <select
          id={name}
          name={name}
          required={required ?? false}
          className="input-field"
          value={value}
          onChange={(e) => set(e.target.value)}
        >
          <option value="">{selectPlaceholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    )
  }

  if (field.blockType === 'checkbox') {
    const isGdpr = name === 'gdpr'
    return (
      <div key={name} className="flex items-center gap-3" style={wrapStyle}>
        <input
          id={name}
          name={name}
          type="checkbox"
          required={required ?? false}
          checked={value === 'true'}
          onChange={(e) => set(e.target.checked ? 'true' : 'false')}
          className="w-4 h-4"
          style={{ accentColor: 'var(--brand-dark)' }}
        />
        <label htmlFor={name} className="label" style={{ marginBottom: 0 }}>
          {isGdpr ? (
            <>
              Prihvaćam obradu osobnih podataka u skladu s{' '}
              <a href="/pravila-privatnosti" target="_blank" style={{ color: 'var(--brand-dark)', textDecoration: 'underline' }}>
                Pravilima privatnosti
              </a>
              .
            </>
          ) : (
            label || name
          )}
        </label>
      </div>
    )
  }

  const typeMap: Record<string, string> = {
    email: 'email',
    number: 'number',
    text: 'text',
    state: 'text',
    country: 'text',
  }

  return (
    <div key={name} style={wrapStyle}>
      {labelEl}
      <input
        id={name}
        name={name}
        type={typeMap[field.blockType] ?? 'text'}
        required={required ?? false}
        placeholder={placeholder}
        className="input-field"
        value={value}
        onChange={(e) => set(e.target.value)}
      />
    </div>
  )
}

export default function ContactClient({ form, confirmationMessage, phoneNumber = '+385 21 000 000', email = 'info@zidinterijeri.hr' }: { form: Form | null; confirmationMessage?: React.ReactNode; phoneNumber?: string; email?: string }) {
  const [values, setValues] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => { mountedRef.current = false }
  }, [])

  const handleChange = (name: string, value: string) =>
    setValues((prev) => ({ ...prev, [name]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form?.id) {
      setError('Konfiguracija forme nije dostupna.')
      return
    }

    const emailValue = values['email'] ?? values['e-mail'] ?? ''
    if (emailValue && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      setError('Unesite valjanu email adresu.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const submissionData = Object.entries(values).map(([field, value]) => ({ field, value }))
      const res = await fetch('/api/form-submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: form?.id, submissionData }),
      })
      if (!res.ok) {
        if (res.status === 429) {
          throw new Error('Previše zahtjeva. Molimo pričekajte minutu.')
        }
        throw new Error('Submission failed')
      }
      if (mountedRef.current) setSent(true)
    } catch (err) {
      if (mountedRef.current) {
        setError(err instanceof Error ? err.message : 'Došlo je do greške. Molimo pokušajte ponovo.')
      }
    } finally {
      if (mountedRef.current) setLoading(false)
    }
  }

  const fields = form?.fields ?? []

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-16 md:pt-44 md:pb-20"
        style={{ background: 'var(--bg-dark)' }}
      >
        <div className="container-zid">
          <div className="max-w-2xl">
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <span
                className="inline-flex items-center gap-2 font-sans"
                style={badgeStyle}
              >
                <span style={badgeDotStyle} />
                Besplatne konzultacije
              </span>
            </motion.div>
            <motion.h1
              className="font-display font-light text-white mb-6"
              style={{ fontSize: 'clamp(2.75rem, 6vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.025em' }}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease, delay: 0.1 }}
            >
              <em style={{ color: 'var(--brand-light)' }}>Kontakt</em>
            </motion.h1>
            <motion.p
              className="font-sans font-light"
              style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Pošaljite nam upit u vezi usluge koja vas zanima — potrudit ćemo se odgovoriti u što kraćem roku.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-zid">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

            {/* Left: info */}
            <div className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease }}
              >
                <div className="section-badge mb-6">Studio ZID</div>
                <h2 className="heading-lg mb-4">
                  Razgovarajmo o <em>vašem prostoru</em>
                </h2>
                <p className="body-md mb-8 text-justify" style={{ lineHeight: 1.8 }}>
                  Javite nam se i zajedno ćemo pronaći optimalno rješenje za vaš dom.
                  Početne konzultacije su besplatne — bez obaveza.
                </p>

                {/* Info cards */}
                <div className="flex flex-col gap-4">
                  {/* 1 — light */}
                  <div
                    className="flex items-start gap-4 p-4 rounded-xl"
                    style={{ background: 'var(--bg-alt)', border: '1px solid var(--border)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(105,82,72,0.09)', color: 'var(--brand-dark)' }}
                    >
                      <Send size={16} />
                    </div>
                    <div>
                      <div className="font-sans font-medium mb-0.5" style={{ fontSize: '0.9375rem', color: 'var(--text)' }}>
                        Pošaljite upit
                      </div>
                      <div className="font-sans" style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                        Odgovaramo unutar 24 sata
                      </div>
                    </div>
                  </div>

                  {/* 2 — cta */}
                  <a
                    href={`mailto:${email}`}
                    className="flex items-start gap-4 p-4 rounded-xl transition-all"
                    style={{ background: 'var(--cta)', border: '1px solid transparent', boxShadow: '0 1px 2px rgba(0,0,0,0.08)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(255,255,255,0.12)', color: 'white' }}
                    >
                      <Mail size={16} />
                    </div>
                    <div>
                      <div className="font-sans font-medium mb-0.5" style={{ fontSize: '0.9375rem', color: 'white' }}>
                        Email
                      </div>
                      <div className="font-sans" style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.65)' }}>
                        {email}
                      </div>
                    </div>
                  </a>

                  {/* 3 — light */}
                  <a
                    href={`tel:${phoneNumber.replace(/[^\d+]/g, '')}`}
                    className="flex items-start gap-4 p-4 rounded-xl transition-colors"
                    style={{ background: 'var(--bg-alt)', border: '1px solid var(--border)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(105,82,72,0.09)', color: 'var(--brand-dark)' }}
                    >
                      <Phone size={16} />
                    </div>
                    <div>
                      <div className="font-sans font-medium mb-0.5" style={{ fontSize: '0.9375rem', color: 'var(--text)' }}>
                        Telefon
                      </div>
                      <div className="font-sans" style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                        {phoneNumber}
                      </div>
                    </div>
                  </a>

                  {/* 4 — cta */}
                  <a
                    href="https://www.instagram.com/zidinterijeri/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-xl transition-all"
                    style={{ background: 'var(--cta)', border: '1px solid transparent', boxShadow: '0 1px 2px rgba(0,0,0,0.08)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(255,255,255,0.12)', color: 'white' }}
                    >
                      <Instagram size={16} />
                    </div>
                    <div>
                      <div className="font-sans font-medium mb-0.5" style={{ fontSize: '0.9375rem', color: 'white' }}>
                        Instagram
                      </div>
                      <div className="font-sans" style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.65)' }}>
                        @zidinterijeri
                      </div>
                    </div>
                  </a>

                  {/* 5 — light */}
                  <a
                    href="https://web.facebook.com/profile.php?id=61570621446222"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-xl transition-colors"
                    style={{ background: 'var(--bg-alt)', border: '1px solid var(--border)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(105,82,72,0.09)', color: 'var(--brand-dark)' }}
                    >
                      <Facebook size={16} />
                    </div>
                    <div>
                      <div className="font-sans font-medium mb-0.5" style={{ fontSize: '0.9375rem', color: 'var(--text)' }}>
                        Facebook
                      </div>
                      <div className="font-sans" style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                        ZID Interijeri
                      </div>
                    </div>
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease, delay: 0.15 }}
              >
                <div
                  className="p-8 md:p-10 rounded-3xl"
                  style={{ background: 'white', border: '1px solid var(--border)', boxShadow: '0 4px 24px rgba(0,0,0,0.05)' }}
                >
                  {sent ? (
                    <motion.div
                      className="flex flex-col items-center justify-center text-center py-12"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, ease }}
                    >
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                        style={{ background: 'rgba(105,82,72,0.09)', color: 'var(--brand-dark)' }}
                      >
                        <CheckCircle size={32} strokeWidth={1.5} />
                      </div>
                      <h3 className="heading-md mb-3">Hvala na upitu!</h3>
                      <div className="body-md max-w-sm">
                        {confirmationMessage ?? 'Primili smo vašu poruku i javit ćemo vam se uskoro.'}
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <h3 className="heading-md mb-8" style={{ color: 'var(--text)' }}>
                        Pošaljite upit
                      </h3>

                      <div className="grid grid-cols-12 gap-5 mb-5">
                        {fields.map((field) => renderField(field, values, handleChange))}
                      </div>

                      {error && (
                        <p className="font-sans mb-4" style={{ fontSize: '0.875rem', color: '#c0392b' }}>
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full justify-center"
                        style={{
                          padding: '0.875rem 2rem',
                          fontSize: '1rem',
                          fontWeight: 500,
                          borderRadius: '0.75rem',
                          opacity: loading ? 0.7 : 1,
                          cursor: loading ? 'wait' : 'pointer',
                        }}
                      >
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                            </svg>
                            Šalje se...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Send size={16} />
                            {form?.submitButtonLabel || 'Pošalji poruku'}
                          </span>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
