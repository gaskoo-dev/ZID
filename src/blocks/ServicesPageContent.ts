import type { Block } from 'payload'
import { fullLexicalEditor } from '@/lib/fullLexicalEditor'

type Segment = { text: string; bold?: boolean }

const richText = (paragraphs: Segment[][]) => ({
  root: {
    type: 'root', format: '', indent: 0, version: 1, direction: null,
    children: paragraphs.map((segments) => ({
      type: 'paragraph', format: '', indent: 0, version: 1, direction: null, textFormat: 0, textStyle: '',
      children: segments.map(({ text, bold }) => ({
        type: 'text', detail: 0, format: bold ? 1 : 0, mode: 'normal', style: '', text, version: 1,
      })),
    })),
  },
})

const richList = (items: string[]) => ({
  root: {
    type: 'root', format: '', indent: 0, version: 1, direction: null,
    children: [{
      type: 'list', format: '', indent: 0, version: 1, direction: null, listType: 'bullet', start: 1, tag: 'ul',
      children: items.map((text, index) => ({
        type: 'listitem', format: '', indent: 0, version: 1, direction: null, value: index + 1,
        children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text, version: 1 }],
      })),
    }],
  },
})

const services = [
  {
    number: '01',
    title: 'Dizajn interijera i projektiranje po mjeri',
    subtitle: 'Cjelovit koncept prostora, razvijen do posljednjeg detalja.',
    description: richText([
      [{ text: 'Usluga dizajna interijera namijenjena je projektima koji traže cjelovito promišljanje prostora – bilo da je riječ o novom interijeru, renovaciji ili potpunoj transformaciji postojećeg prostora.' }],
      [{ text: 'Krećemo od funkcionalne organizacije i razvijamo vizualni koncept koji povezuje materijale, boje, rasvjetu, namještaj i detalje.' }],
      [{ text: 'Posebnu pažnju posvećujemo elementima izrađenima po mjeri kako bi svaki centimetar prostora bio iskorišten promišljeno i estetski usklađeno.' }],
    ]),
    includesHeading: richText([[{ text: 'Usluga može uključivati', bold: true }]]),
    includesTitle: 'Usluga može uključivati',
    includesContent: richList(['analizu prostora i potreba klijenta', 'tlocrtna i funkcionalna rješenja', 'definiranje stila i vizualnog smjera', 'moodboard i koloristički koncept', 'odabir materijala i završnih obrada', 'plan rasvjete', '3D vizualizacije', 'projektiranje namještaja i elemenata po mjeri', 'nacrte i detalje potrebne za realizaciju']),
    includes: ['analizu prostora i potreba klijenta', 'tlocrtna i funkcionalna rješenja', 'definiranje stila i vizualnog smjera', 'moodboard i koloristički koncept', 'odabir materijala i završnih obrada', 'plan rasvjete', '3D vizualizacije', 'projektiranje namještaja i elemenata po mjeri', 'nacrte i detalje potrebne za realizaciju'].map((item) => ({ item })),
    result: richText([[{ text: 'Rezultat: ', bold: true }, { text: 'jasno definirana vizija interijera i kvalitetna osnova za njegovu izvedbu.' }]]),
  },
  {
    number: '02',
    title: 'Savjetovanje i opremanje interijera',
    subtitle: 'Kada prostoru ne treba potpuna transformacija, već prava odluka.',
    description: richText([
      [{ text: 'Ponekad nije potreban cjelovit projekt.' }],
      [{ text: 'Dovoljno je pravilno odabrati namještaj, rasvjetu, materijale, boje i detalje koji će povezati postojeći prostor i dati mu novi karakter.' }],
      [{ text: 'Savjetovanje i opremanje namijenjeno je klijentima koji žele stručno vodstvo pri donošenju ključnih estetskih i funkcionalnih odluka ili pomoć u završnom oblikovanju interijera.' }],
    ]),
    includesHeading: richText([[{ text: 'Usluga može uključivati', bold: true }]]),
    includesTitle: 'Usluga može uključivati',
    includesContent: richList(['konzultacije i analizu postojećeg prostora', 'definiranje stila i atmosfere', 'odabir namještaja', 'odabir rasvjete', 'prijedlog boja i materijala', 'odabir tekstila, umjetnina i dekoracija', 'sourcing proizvoda i opreme', 'pomoć pri nabavi', 'završni styling prostora']),
    includes: ['konzultacije i analizu postojećeg prostora', 'definiranje stila i atmosfere', 'odabir namještaja', 'odabir rasvjete', 'prijedlog boja i materijala', 'odabir tekstila, umjetnina i dekoracija', 'sourcing proizvoda i opreme', 'pomoć pri nabavi', 'završni styling prostora'].map((item) => ({ item })),
    result: richText([[{ text: 'Rezultat: ', bold: true }, { text: 'skladan i zaokružen interijer bez nepotrebnih pogrešnih kupnji i kompromisa.' }]]),
  },
  {
    number: '03',
    title: 'Izvedba i koordinacija',
    subtitle: 'Dobra ideja vrijedi tek kada je kvalitetno izvedena.',
    description: richText([
      [{ text: 'Realizacija interijera uključuje velik broj odluka, izvođača, dobavljača i detalja koji se moraju dogoditi u pravom trenutku.' }],
      [{ text: 'Zato tijekom izvedbe pratimo projekt i koordiniramo ključne sudionike kako bi realizirani prostor ostao vjeran izvornom konceptu.' }],
      [{ text: 'Brinemo o tome da materijali, elementi po mjeri, rasvjeta, namještaj i završni detalji budu međusobno usklađeni te da se odluke tijekom izvedbe donose pravovremeno.' }],
    ]),
    includesHeading: richText([[{ text: 'Usluga može uključivati', bold: true }]]),
    includesTitle: 'Usluga može uključivati',
    includesContent: richList(['komunikaciju i koordinaciju s izvođačima', 'koordinaciju dobavljača i proizvođača', 'pomoć pri odabiru i naručivanju materijala', 'praćenje izrade namještaja po mjeri', 'provjeru usklađenosti izvedbe s projektom', 'rješavanje detalja tijekom realizacije', 'koordinaciju montaže i opremanja', 'završno stiliziranje prostora']),
    includes: ['komunikaciju i koordinaciju s izvođačima', 'koordinaciju dobavljača i proizvođača', 'pomoć pri odabiru i naručivanju materijala', 'praćenje izrade namještaja po mjeri', 'provjeru usklađenosti izvedbe s projektom', 'rješavanje detalja tijekom realizacije', 'koordinaciju montaže i opremanja', 'završno stiliziranje prostora'].map((item) => ({ item })),
    result: richText([[{ text: 'Napomena: ', bold: true }, { text: 'građevinski i konstrukcijski radovi nisu dio usluge studija ZID, ali tijekom realizacije surađujemo s izvođačima uključenima u projekt.' }]]),
  },
]

export const ServicesPageContent: Block = {
  slug: 'servicesPageContent',
  interfaceName: 'ServicesPageContentBlock',
  labels: { singular: 'SADRŽAJ USLUGA', plural: 'SADRŽAJ USLUGA' },
  fields: [
    { name: 'introImage', type: 'upload', relationTo: 'media', label: 'Uvodna slika', required: true },
    { name: 'introHeading', type: 'text', label: 'Uvodni naslov', defaultValue: 'Od ideje do prostora koji ima smisla.', required: true },
    {
      name: 'introDescription', type: 'richText', label: 'Uvodni opis', editor: fullLexicalEditor(), required: true,
      defaultValue: richText([
        [{ text: 'Dobar interijer nije rezultat niza lijepih pojedinačnih odluka.' }],
        [{ text: 'On nastaje kada su raspored, proporcije, materijali, rasvjeta, namještaj i detalji promišljeni kao jedna cjelina.' }],
        [{ text: 'U studiju ZID svakom projektu pristupamo individualno – od prvog razgovora i razvoja koncepta do opremanja i završne realizacije.' }],
      ]),
    },
    {
      name: 'approach', type: 'group', label: 'Naš pristup',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', label: 'Slika uz Naš pristup' },
        { name: 'eyebrow', type: 'text', label: 'Oznaka', defaultValue: 'NAŠ PRISTUP', required: true },
        { name: 'heading', type: 'text', label: 'Naslov', defaultValue: 'Svaki projekt počinje slušanjem.', required: true },
        {
          name: 'description', type: 'richText', label: 'Opis', editor: fullLexicalEditor(), required: true,
          defaultValue: richText([
            [{ text: 'Prije nego što predložimo rješenje, želimo razumjeti vas.' }],
            [{ text: 'Kako živite.' }],
            [{ text: 'Kako koristite prostor.' }],
            [{ text: 'Što vam nedostaje.' }],
            [{ text: 'Što želite zadržati.' }],
            [{ text: 'I kakav osjećaj želite imati kada u njega uđete.' }],
            [{ text: 'Tek tada prostor počinjemo oblikovati.', bold: true }],
            [{ text: 'Ne prema unaprijed zadanoj formuli, već prema njegovoj arhitekturi, vašim potrebama i načinu života.' }],
          ]),
        },
      ],
    },
    {
      name: 'services', type: 'array', label: 'Usluge', required: true, minRows: 1, defaultValue: services,
      fields: [
        { name: 'number', type: 'text', label: 'Broj', required: true },
        { name: 'title', type: 'text', label: 'Naslov', required: true },
        { name: 'subtitle', type: 'text', label: 'Podnaslov', required: true },
        { name: 'description', type: 'richText', label: 'Opis', editor: fullLexicalEditor(), required: true },
        {
          name: 'includesHeading', type: 'richText', label: 'Stari naslov popisa', editor: fullLexicalEditor(),
          defaultValue: richText([[{ text: 'Usluga može uključivati', bold: true }]]),
          admin: { hidden: true },
        },
        { name: 'includesTitle', type: 'text', label: 'Naslov popisa', defaultValue: 'Usluga može uključivati', required: true },
        { name: 'includesContent', type: 'richText', label: 'Sadržaj popisa', editor: fullLexicalEditor() },
        {
          name: 'includes', type: 'array', label: 'Usluga može uključivati', required: true,
          admin: { hidden: true },
          fields: [{ name: 'item', type: 'text', label: 'Stavka', required: true }],
        },
        { name: 'result', type: 'richText', label: 'Rezultat / napomena', editor: fullLexicalEditor(), required: true },
      ],
    },
    {
      name: 'process', type: 'group', label: 'Kako izgleda suradnja',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', label: 'Pozadinska slika procesa', required: true },
        { name: 'eyebrow', type: 'text', label: 'Oznaka', defaultValue: 'KAKO IZGLEDA SURADNJA', required: true },
        { name: 'heading', type: 'text', label: 'Naslov', defaultValue: 'Jasan proces. Manje nepoznanica.', required: true },
        {
          name: 'steps', type: 'array', label: 'Koraci', required: true, minRows: 1,
          defaultValue: [
            { number: '01', title: 'Upoznavanje', description: 'Razgovaramo o prostoru, potrebama, željama, rokovima i okvirnom budžetu.' },
            { number: '02', title: 'Koncept', description: 'Definiramo funkcionalni raspored, estetiku i smjer projekta.' },
            { number: '03', title: 'Razrada', description: 'Koncept pretvaramo u konkretna rješenja, materijale, elemente po mjeri i potrebnu dokumentaciju.' },
            { number: '04', title: 'Realizacija', description: 'Pratimo projekt kroz izvedbu, opremanje i završne detalje.' },
          ],
          fields: [
            { name: 'image', type: 'upload', relationTo: 'media', label: 'Slika koraka' },
            { name: 'number', type: 'text', label: 'Broj', required: true },
            { name: 'title', type: 'text', label: 'Naslov', required: true },
            { name: 'description', type: 'textarea', label: 'Opis', required: true },
          ],
        },
      ],
    },
  ],
}
