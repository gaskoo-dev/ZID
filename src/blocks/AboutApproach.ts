import type { Block } from 'payload'
import { fullLexicalEditor } from '@/lib/fullLexicalEditor'

type TextSegment = { text: string; bold?: boolean }

function richTextDefault(paragraphs: TextSegment[][]) {
  return {
    root: {
      type: 'root', format: '', indent: 0, version: 1, direction: null,
      children: paragraphs.map((segments) => ({
        type: 'paragraph', format: '', indent: 0, version: 1, direction: null, textFormat: 0, textStyle: '',
        children: segments.map(({ text, bold }) => ({
          type: 'text', detail: 0, format: bold ? 1 : 0, mode: 'normal', style: '', text, version: 1,
        })),
      })),
    },
  }
}

const imageField = (name: string, label: string) => ({
  name,
  type: 'upload' as const,
  relationTo: 'media' as const,
  label,
  required: true,
})

export const AboutApproach: Block = {
  slug: 'aboutApproach',
  interfaceName: 'AboutApproachBlock',
  labels: {
    singular: 'MOJ PRISTUP - O nama',
    plural: 'MOJ PRISTUP - O nama',
  },
  fields: [
    { name: 'eyebrow', type: 'text', label: 'Oznaka', defaultValue: 'MOJ PRISTUP', required: true },
    { name: 'heading', type: 'text', label: 'Naslov', defaultValue: 'Ne dizajniram prema formuli.', required: true },
    {
      name: 'subtitle', type: 'richText', label: 'Podnaslov', editor: fullLexicalEditor(), required: true,
      defaultValue: richTextDefault([
        [{ text: 'Svaki prostor ima svoju arhitekturu.' }],
        [{ text: 'Svaki klijent svoje navike.' }],
        [{ text: 'Svaki projekt svoju priču.' }],
      ]),
    },
    { name: 'introEyebrow', type: 'text', label: 'Oznaka uz prvu sliku', defaultValue: 'FILOZOFIJA DIZAJNA', required: true },
    { name: 'introHeading', type: 'text', label: 'Naslov uz prvu sliku', defaultValue: 'On je cjelina.', required: true },
    {
      name: 'introDescription', type: 'richText', label: 'Opis', editor: fullLexicalEditor(), required: true,
      defaultValue: richTextDefault([
        [{ text: 'Zato ne vjerujem u interijere koji izgledaju kao preslikani iz kataloga.' }],
        [{ text: 'Volim čiste linije, toplinu prirodnih materijala, dobru rasvjetu i dizajnerske komade koji prostoru daju osobnost. Volim interijere koji su pročišćeni, ali ne hladni; elegantni, ali ne pretenciozni; skladni, ali dovoljno razigrani da budu živi.' }],
        [{ text: 'Posebno mi je važan odnos interijera i njegovog okruženja – prirodno svjetlo, pogledi, terasa, vrt ili krajolik koji ulazi u prostor i postaje dio njega.' }],
        [{ text: 'Jer interijer za mene nikada nije skup lijepih stvari.' }],
      ]),
    },
    imageField('introImage', 'Slika uz Moj pristup'),
    {
      name: 'philosophy', type: 'group', label: 'ZID filozofija',
      fields: [
        imageField('image', 'Slika'),
        { name: 'eyebrow', type: 'text', label: 'Oznaka', defaultValue: 'ZID FILOZOFIJA', required: true },
        { name: 'heading', type: 'text', label: 'Naslov', defaultValue: 'Manje trendova. Više karaktera.', required: true },
        {
          name: 'description', type: 'richText', label: 'Opis', editor: fullLexicalEditor(), required: true,
          defaultValue: richTextDefault([
            [{ text: 'Trend može biti inspiracija, ali nikada polazište.' }],
            [{ text: 'Polazište ste vi.', bold: true }],
            [{ text: 'Kako koristite prostor. Što vam je važno. Što želite osjećati kada otvorite vrata svog doma.' }],
            [{ text: 'Tek nakon toga dolaze boje, materijali, namještaj, rasvjeta i detalji.' }],
            [{ text: 'Cilj svakog ZID projekta je prostor koji danas izgleda suvremeno, ali će vam jednako prirodno pripadati i godinama kasnije.' }],
            [{ text: 'Funkcionalan. Topao. Promišljen. Vaš.', bold: true }],
          ]),
        },
      ],
    },
    {
      name: 'process', type: 'group', label: 'Kako radimo',
      fields: [
        imageField('image', 'Slika'),
        { name: 'eyebrow', type: 'text', label: 'Oznaka', defaultValue: 'KAKO RADIMO', required: true },
        { name: 'heading', type: 'text', label: 'Naslov', defaultValue: 'Od prve ideje do posljednjeg detalja', required: true },
        {
          name: 'description', type: 'richText', label: 'Opis', editor: fullLexicalEditor(), required: true,
          defaultValue: richTextDefault([
            [{ text: 'Dobar rezultat nastaje kada su estetika i izvedba dio iste priče.' }],
            [{ text: 'Zato projekt promatram cjelovito – od organizacije prostora i oblikovanja koncepta, preko projektiranja namještaja po mjeri i odabira materijala, rasvjete i opreme, do koordinacije realizacije.' }],
            [{ text: 'Svaka odluka ima svoje mjesto i razlog.' }],
            [{ text: 'A krajnji rezultat treba djelovati upravo suprotno od kompliciranog – ' }, { text: 'prirodno, lako i skladno.', bold: true }],
          ]),
        },
      ],
    },
  ],
}
