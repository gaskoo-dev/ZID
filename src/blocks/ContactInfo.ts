import type { Block } from 'payload'
import { fullLexicalEditor } from '@/lib/fullLexicalEditor'

const defaultDescription = {
  root: {
    type: 'root', format: '', indent: 0, version: 1, direction: null,
    children: [{
      type: 'paragraph', format: '', indent: 0, version: 1, direction: null, textFormat: 0, textStyle: '',
      children: [{
        type: 'text', detail: 0, format: 0, mode: 'normal', style: '',
        text: 'Javite nam se i zajedno ćemo pronaći optimalno rješenje za vaš dom. Početne konzultacije su besplatne — bez obaveza.', version: 1,
      }],
    }],
  },
}

export const ContactInfo: Block = {
  slug: 'contactInfo',
  interfaceName: 'ContactInfoBlock',
  labels: {
    singular: 'Kontakt informacije',
    plural: 'Kontakt informacije',
  },
  fields: [
    { name: 'eyebrow', type: 'text', label: 'Oznaka', defaultValue: 'STUDIO ZID', required: true },
    {
      type: 'row',
      fields: [
        { name: 'heading', type: 'text', label: 'Naslov', defaultValue: 'Razgovarajmo o', required: true },
        { name: 'accentHeading', type: 'text', label: 'Istaknuti dio naslova', defaultValue: 'vašem prostoru', required: true },
      ],
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Opis',
      editor: fullLexicalEditor(),
      defaultValue: defaultDescription,
      required: true,
    },
    {
      name: 'cards',
      type: 'array',
      label: 'Kontaktne kartice',
      required: true,
      minRows: 1,
      defaultValue: [
        { icon: 'send', label: 'Pošaljite upit', value: 'Odgovaramo unutar 24 sata', href: '#kontakt-form', appearance: 'light' },
        { icon: 'mail', label: 'Email', value: 'info@zidinterijeri.hr', href: 'mailto:info@zidinterijeri.hr', appearance: 'dark' },
        { icon: 'phone', label: 'Telefon', value: '+385 91 197 1815', href: 'tel:+385911971815', appearance: 'light' },
        { icon: 'instagram', label: 'Instagram', value: '@zidinterijeri', href: 'https://www.instagram.com/zidinterijeri/', appearance: 'dark' },
        { icon: 'facebook', label: 'Facebook', value: 'ZID Interijeri', href: 'https://web.facebook.com/profile.php?id=61570621446222', appearance: 'light' },
      ],
      fields: [
        {
          name: 'icon',
          type: 'select',
          label: 'Ikona',
          required: true,
          options: [
            { label: 'Pošalji', value: 'send' },
            { label: 'Email', value: 'mail' },
            { label: 'Telefon', value: 'phone' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'Facebook', value: 'facebook' },
          ],
        },
        { name: 'label', type: 'text', label: 'Naslov kartice', required: true },
        { name: 'value', type: 'text', label: 'Vrijednost / opis', required: true },
        { name: 'href', type: 'text', label: 'Poveznica' },
        {
          name: 'appearance',
          type: 'select',
          label: 'Izgled',
          defaultValue: 'light',
          required: true,
          options: [
            { label: 'Svijetla', value: 'light' },
            { label: 'Tamna', value: 'dark' },
          ],
        },
      ],
    },
  ],
}
