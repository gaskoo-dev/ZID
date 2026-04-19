import { getPayload } from 'payload'
import config from '@payload-config'

export const getPayloadClient = async () => {
  return await getPayload({ config })
}

const SAFE_URL_PREFIXES = ['https://', 'http://']
function isSafeAbsoluteUrl(url: string): boolean {
  const lower = url.toLowerCase()
  return SAFE_URL_PREFIXES.some((prefix) => lower.startsWith(prefix))
}

export const getMediaUrl = (mediaObj: string | number | { url?: string | null } | null | undefined): string => {
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'https://room.wpstudio.one' // keep inline for tree-shaking safety in this utility
  if (typeof mediaObj === 'string') {
    if (isSafeAbsoluteUrl(mediaObj)) return mediaObj
    if (mediaObj.startsWith('/')) return `${baseUrl}${mediaObj}`
    return ''
  }
  if (typeof mediaObj === 'object' && mediaObj?.url) {
    if (isSafeAbsoluteUrl(mediaObj.url)) return mediaObj.url
    if (mediaObj.url.startsWith('/')) return `${baseUrl}${mediaObj.url}`
    return ''
  }
  return ''
}

function extractLexicalText(node: unknown, depth = 0): string {
  if (depth > 50) return ''
  if (!node || typeof node !== 'object') return ''
  const n = node as Record<string, unknown>
  if (n.type === 'text' && typeof n.text === 'string') return n.text
  if (Array.isArray(n.children)) {
    return (n.children as unknown[]).map((c) => extractLexicalText(c, depth + 1)).join(' ')
  }
  if (n.root) return extractLexicalText(n.root, depth + 1)
  return ''
}

export const excerptFromLexical = (content: unknown, wordLimit = 20): string => {
  if (!content || typeof content !== 'object') return ''
  const text = extractLexicalText(content).replace(/\s+/g, ' ').trim()
  const words = text.split(' ').filter(Boolean)
  if (words.length <= wordLimit) return words.join(' ')
  return words.slice(0, wordLimit).join(' ') + '...'
}

export const calcReadTime = (content: unknown, wpm = 200): string => {
  if (!content || typeof content !== 'object') return '1 min'
  const text = JSON.stringify(content).replace(/"[^"]*":\s*/g, '').replace(/[{}\[\],"]/g, ' ')
  const words = text.trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.round(words / wpm))
  return `${minutes} min`
}
