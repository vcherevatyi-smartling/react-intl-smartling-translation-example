export const SUPPORTED_LOCALES = ['en', 'uk', 'es'] as const

export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  uk: 'Українська',
  es: 'Español',
}

export function isLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

/**
 * Loads the compiled message catalog for a locale.
 *
 * Catalogs live in ./compiled-lang and are produced by `pnpm i18n:compile`
 * from the translations in ./lang (where files pulled back from Smartling
 * land). The dynamic import lets Vite code-split each locale into its own
 * chunk, so a visitor only downloads the language they actually use.
 */
export async function loadMessages(
  locale: Locale,
): Promise<Record<string, string>> {
  const catalog = await import(`./compiled-lang/${locale}.json`)
  return catalog.default
}
