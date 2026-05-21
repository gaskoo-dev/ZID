const replacements: Record<string, string> = {
  č: 'c',
  ć: 'c',
  đ: 'd',
  š: 's',
  ž: 'z',
  Č: 'c',
  Ć: 'c',
  Đ: 'd',
  Š: 's',
  Ž: 'z',
}

export function formatSlug(value: unknown) {
  return String(value ?? '')
    .trim()
    .replace(/[čćđšžČĆĐŠŽ]/g, (char) => replacements[char] ?? char)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
