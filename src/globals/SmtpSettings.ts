import type { GlobalConfig } from 'payload'
import { updateTransport } from '../lib/emailTransport'

export const SmtpSettings: GlobalConfig = {
  slug: 'smtp-settings',
  label: 'SMTP Postavke',
  access: {
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
  },
  hooks: {
    afterChange: [
      async ({ doc }) => {
        try {
          updateTransport(doc)
        } catch (err) {
          console.error('[SMTP] Konfiguracija transporta nije ažurirana:', err)
        }
      },
    ],
  },
  fields: [
    {
      name: 'fromName',
      type: 'text',
      label: 'Ime pošiljatelja',
      defaultValue: 'ZID Interijeri',
    },
    {
      name: 'fromAddress',
      type: 'email',
      label: 'Email pošiljatelja',
      defaultValue: 'info@zidinterijeri.hr',
    },
    {
      name: 'host',
      type: 'text',
      label: 'SMTP Host',
      admin: {
        description: 'npr. smtp.gmail.com, mail.privateemail.com, smtp.mailgun.org',
      },
    },
    {
      name: 'port',
      type: 'number',
      label: 'Port',
      defaultValue: 587,
      admin: {
        description: '587 (STARTTLS) · 465 (SSL) · 25 (bez enkripcije)',
      },
    },
    {
      name: 'secure',
      type: 'checkbox',
      label: 'Koristi SSL (port 465)',
      defaultValue: false,
      admin: {
        description: 'Uključi samo ako koristiš port 465',
      },
    },
    {
      name: 'user',
      type: 'text',
      label: 'Korisničko ime',
      admin: {
        description: 'Obično isti kao email adresa',
      },
    },
    {
      name: 'password',
      type: 'text',
      label: 'Lozinka / App Password',
      admin: {
        type: 'password',
      },
    },
    {
      name: 'notificationEmail',
      type: 'email',
      label: 'Email za primanje upita',
      admin: {
        description: 'Na ovaj email stižu obavijesti kada netko pošalje upit s web stranice.',
      },
    },
  ],
}
