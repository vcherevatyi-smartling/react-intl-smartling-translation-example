import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { IntlProvider } from 'react-intl'
import { DEFAULT_LOCALE, loadMessages, type Locale } from './config'
import { I18nContext } from './context'

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE)
  const [messages, setMessages] = useState<Record<string, string>>()

  useEffect(() => {
    let active = true
    loadMessages(locale).then((next) => {
      if (active) {
        setMessages(next)
      }
    })
    return () => {
      active = false
    }
  }, [locale])

  // Hold the first render until the initial catalog is in memory. On later
  // locale switches we keep the previous catalog on screen until the new one
  // arrives, which avoids a flash of empty content.
  if (!messages) {
    return null
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale }}>
      <IntlProvider
        locale={locale}
        defaultLocale={DEFAULT_LOCALE}
        messages={messages}
      >
        {children}
      </IntlProvider>
    </I18nContext.Provider>
  )
}
