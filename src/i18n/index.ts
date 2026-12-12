// The site is in English. Its words live in strings.ts; dates and numbers are formatted as en-GB.

export const LOCALE = 'en-GB';

// Plural forms: one and other. {n} is the number.
export type Forms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };
export function plural(forms: Forms, n: number): string {
  const f = forms[new Intl.PluralRules(LOCALE).select(n)] ?? forms.other;
  return f.replace('{n}', n.toLocaleString(LOCALE));
}
