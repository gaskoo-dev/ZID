import fs from 'fs'
import Handlebars from 'handlebars'
import inlineCSS from 'inline-css'
import path from 'path'
import type { BasePayload } from 'payload'
import { getNotificationEmail, getTransport, getFromName, getFromAddress } from './emailTransport'

const emailsDir = path.join(process.cwd(), 'emails')

function compileTemplate(filename: string) {
  const source = fs.readFileSync(path.join(emailsDir, filename), 'utf8')
  return Handlebars.compile(source)
}

async function buildHTML(filename: string, data: Record<string, string>): Promise<string> {
  const getHTML = compileTemplate(filename)
  const preInlined = getHTML(data)
  return inlineCSS(preInlined, { url: ' ', removeStyleTags: false })
}

export async function sendContactEmails(
  payload: BasePayload,
  data: Record<string, string>,
): Promise<void> {
  const ownerEmail = getNotificationEmail()

  const [autoReplyHTML, ownerHTML] = await Promise.all([
    buildHTML('auto-reply.html', data),
    buildHTML('owner-notification.html', data),
  ])

  const results: Promise<{ type: string; result: PromiseSettledResult<unknown> }>[] = []

  if (data.email) {
    results.push(
      payload.sendEmail({
        to: data.email,
        subject: 'Potvrda upita — ZID Interijeri',
        html: autoReplyHTML,
      }).then((r) => ({ type: 'auto-reply', result: { status: 'fulfilled', value: r } as PromiseFulfilledResult<unknown> }))
        .catch((err: unknown) => ({ type: 'auto-reply', result: { status: 'rejected', reason: err } as PromiseRejectedResult }))
    )
  }

  let ownerEmailFailed = false
  if (ownerEmail) {
    const transport = getTransport()
    const subject = `Novi upit${data.predmet ? `: ${data.predmet}` : ''} — ${data.ime ?? ''} ${data.prezime ?? ''}`.trim()
    if (transport) {
      results.push(
        transport.sendMail({
          from: `"${getFromName()}" <${getFromAddress()}>`,
          to: ownerEmail,
          replyTo: data.email,
          subject,
          html: ownerHTML,
        }).then((r) => ({ type: 'owner', result: { status: 'fulfilled', value: r } as PromiseFulfilledResult<unknown> }))
          .catch((err: unknown) => {
            ownerEmailFailed = true
            return { type: 'owner', result: { status: 'rejected', reason: err } as PromiseRejectedResult }
          })
      )
    }
  }

  const settled = await Promise.all(results)

  for (const { type, result } of settled) {
    if (result.status === 'rejected') {
      console.error(`[Email] ${type} nije poslan:`, result.reason)
    }
  }

  if (ownerEmailFailed) {
    throw new Error('[Email] Kritična greška: obavijest vlasniku nije poslana')
  }
}
