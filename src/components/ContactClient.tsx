'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { Instagram, Facebook, Send, CheckCircle, Mail, Phone } from 'lucide-react'
import type { ContactInfoBlock, Form } from '../../payload-types'
import LexicalContent from '@/components/LexicalContent'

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

export default function ContactClient({ form, confirmationMessage, contactInfo }: { form: Form | null; confirmationMessage?: React.ReactNode; contactInfo?: ContactInfoBlock }) {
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
      {/* Main content */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-zid">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

            {/* Left: info */}
            <div className="lg:col-span-4">
              {contactInfo && <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease }}
              >
                <div className="section-badge mb-6">{contactInfo.eyebrow}</div>
                <h2 className="heading-lg mb-4">
                  {contactInfo.heading} <em>{contactInfo.accentHeading}</em>
                </h2>
                <LexicalContent content={contactInfo.description} className="contact-info-description body-md mb-8" />

                <div className="flex flex-col gap-4">
                  {contactInfo.cards.map((card) => {
                    const icons = { send: Send, mail: Mail, phone: Phone, instagram: Instagram, facebook: Facebook }
                    const Icon = icons[card.icon]
                    const isDark = card.appearance === 'dark'
                    const isExternal = card.href?.startsWith('http')
                    const cardContent = (
                      <>
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{
                            background: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(105,82,72,0.09)',
                            color: isDark ? 'white' : 'var(--brand-dark)',
                          }}
                        >
                          <Icon size={16} />
                        </div>
                        <div>
                          <div className="font-sans font-medium mb-0.5" style={{ fontSize: '0.9375rem', color: isDark ? 'white' : 'var(--text)' }}>
                            {card.label}
                          </div>
                          <div className="font-sans" style={{ fontSize: '0.8125rem', color: isDark ? 'rgba(255,255,255,0.65)' : 'var(--text-muted)' }}>
                            {card.value}
                          </div>
                        </div>
                      </>
                    )
                    const cardStyle = {
                      background: isDark ? 'var(--cta)' : 'var(--bg-alt)',
                      border: isDark ? '1px solid transparent' : '1px solid var(--border)',
                      boxShadow: isDark ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                    }

                    return card.href ? (
                      <a
                        key={card.id || `${card.label}-${card.value}`}
                        href={card.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="flex items-start gap-4 p-4 rounded-xl transition-all"
                        style={cardStyle}
                      >
                        {cardContent}
                      </a>
                    ) : (
                      <div
                        key={card.id || `${card.label}-${card.value}`}
                        className="flex items-start gap-4 p-4 rounded-xl"
                        style={cardStyle}
                      >
                        {cardContent}
                      </div>
                    )
                  })}
                </div>
              </motion.div>}
            </div>

            {/* Right: form */}
            <div id="kontakt-form" className="lg:col-span-8 scroll-mt-28">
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
