import { RichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import React from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { getHeroTextColor } from '@/lib/heroTextColors'

type Props = {
  content: SerializedEditorState
  className?: string
}

export default function LexicalContent({ content, className }: Props) {
  if (!content || !('root' in content)) return null

  return (
    <ErrorBoundary fallback={
      <p className="font-sans" style={{ color: 'var(--text-muted)', fontSize: '0.9375rem' }}>
        Sadržaj nije mogao biti prikazan.
      </p>
    }>
      <div className={`prose prose-invert max-w-none${className ? ` ${className}` : ''}`}>
        <RichText
          data={content}
          converters={({ defaultConverters }) => ({
            ...defaultConverters,
            text: (args) => {
              const defaultTextConverter = defaultConverters.text
              const convertedText = typeof defaultTextConverter === 'function'
                ? defaultTextConverter(args)
                : defaultTextConverter
              const color = getHeroTextColor(
                (args.node as typeof args.node & { $?: { color?: unknown } }).$?.color,
              )

              return color
                ? <span style={{ color }}>{convertedText}</span>
                : convertedText
            },
          })}
        />
      </div>
    </ErrorBoundary>
  )
}
