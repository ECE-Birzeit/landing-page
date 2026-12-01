// English and Arabic. Every page builds twice: at its own path in English and under /ar/ in Arabic
// (src/pages/ar/ holds one-line pages that render the English page file with the Arabic strings).
// The words themselves live in strings.ts, each English line next to its Arabic one.

export type Lang = 'en' | 'ar';

// Dates and numbers: Arabic uses the Levantine month names (كانون الأول) and Latin digits, like Ritaj
export const LOCALE: Record<Lang, string> = { en: 'en-GB', ar: 'ar-PS-u-nu-latn' };

export function langOf(url: URL): Lang {
  return url.pathname === '/ar' || url.pathname.startsWith('/ar/') ? 'ar' : 'en';
}

// '/schedules/' -> '/ar/schedules/' in Arabic; external links and anchors stay as they are
export function localPath(lang: Lang, path: string): string {
  if (lang !== 'ar' || !path.startsWith('/') || path.startsWith('//')) return path;
  return '/ar' + path;
}
export function basePath(path: string): string {
  return path.replace(/^\/ar(?=\/|$)/, '') || '/';
}

// Site-relative links inside a translated line of HTML point to the same language
export function localizeLinks(html: string, lang: Lang): string {
  return lang === 'ar' ? html.replace(/href="\/(?!\/)/g, 'href="/ar/') : html;
}

// A leaf in strings.ts is a pair [English, Arabic]; anything else is a group of leaves
type Leaf<T> = readonly [T, T];
export type Picked<T> = T extends Leaf<infer U> ? U : T extends object ? { [K in keyof T]: Picked<T[K]> } : T;
export function pick<T>(tree: T, lang: Lang): Picked<T> {
  if (Array.isArray(tree)) return tree[lang === 'ar' ? 1 : 0];
  if (tree && typeof tree === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(tree)) out[k] = pick(v, lang);
    return out as Picked<T>;
  }
  return tree as Picked<T>;
}

// Plural forms: English has one and other; Arabic also has zero, two, few and many. {n} is the number.
export type Forms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };
export function plural(lang: Lang, forms: Forms, n: number): string {
  const f = forms[new Intl.PluralRules(LOCALE[lang]).select(n)] ?? forms.other;
  return f.replace('{n}', n.toLocaleString(LOCALE[lang]));
}
