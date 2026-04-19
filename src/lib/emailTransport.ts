import nodemailer, { type Transporter } from 'nodemailer'

let _transport: Transporter | null = null
let _fromName = 'ZID Interijeri'
let _fromAddress = 'kontakt@zidinterijeri.hr'
let _notificationEmail = ''

export function getTransport() {
  return _transport
}

export function getFromName() {
  return _fromName
}

export function getFromAddress() {
  return _fromAddress
}

export function getNotificationEmail() {
  return _notificationEmail || _fromAddress
}

export function updateTransport(settings: {
  host?: string | null
  port?: number | null
  secure?: boolean | null
  user?: string | null
  password?: string | null
  fromName?: string | null
  fromAddress?: string | null
  notificationEmail?: string | null
}) {
  _fromName = settings.fromName || 'ZID Interijeri'
  _fromAddress = settings.fromAddress || settings.user || 'kontakt@zidinterijeri.hr'
  _notificationEmail = settings.notificationEmail || ''

  if (!settings.host) {
    _transport = null
    return
  }

  _transport = nodemailer.createTransport({
    host: settings.host,
    port: settings.port ?? 587,
    secure: settings.secure ?? false,
    auth: settings.user
      ? { user: settings.user, pass: settings.password ?? '' }
      : undefined,
  })
}
