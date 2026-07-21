import { useI18n } from '../i18n/context'
import { LOCALE_LABELS, SUPPORTED_LOCALES, isLocale } from '../i18n/config'

export function LocaleSwitcher() {
  const { locale, setLocale } = useI18n()

  return (
    <label className="locale-switcher">
      <span aria-hidden="true">🌐</span>
      <select
        value={locale}
        onChange={(event) => {
          if (isLocale(event.target.value)) {
            setLocale(event.target.value)
          }
        }}
      >
        {SUPPORTED_LOCALES.map((code) => (
          <option key={code} value={code}>
            {LOCALE_LABELS[code]}
          </option>
        ))}
      </select>
    </label>
  )
}
