import { RichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import React from 'react'
import { ErrorBoundary } from './ErrorBoundary'

type Props = {
  content: SerializedEditorState
}

export default function LexicalContent({ content }: Props) {
  if (!content || !('root' in content)) return null

  return (
    <ErrorBoundary fallback={
      <p className="font-sans" style={{ color: 'var(--text-muted)', fontSize: '0.9375rem' }}>
        Sadržaj nije mogao biti prikazan.
      </p>
    }>
      <div className="prose prose-invert max-w-none">
        <RichText data={content} />
      </div>
    </ErrorBoundary>
  )
}
