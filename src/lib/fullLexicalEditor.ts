import {
  FixedToolbarFeature,
  TextStateFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { heroTextColorOptions } from '@/lib/heroTextColors'

export function fullLexicalEditor() {
  return lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      TextStateFeature({
        state: {
          color: heroTextColorOptions,
        },
      }),
      FixedToolbarFeature(),
    ],
  })
}
