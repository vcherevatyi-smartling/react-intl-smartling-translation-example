import { useState } from 'react'
import {
  FormattedDate,
  FormattedMessage,
  defineMessages,
  useIntl,
} from 'react-intl'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { LocaleSwitcher } from './components/LocaleSwitcher'
import './App.css'

// Messages used through the imperative API (intl.formatMessage). Inline
// <FormattedMessage> tags below are extracted too — both are picked up by
// `pnpm i18n:extract`.
const messages = defineMessages({
  counter: {
    id: 'app.counter.label',
    defaultMessage:
      '{count, plural, =0 {No clicks yet} one {# click} other {# clicks}}',
    description:
      'Counter button label. An ICU plural so each language supplies its own plural forms.',
  },
})

function App() {
  const [count, setCount] = useState(0)
  const intl = useIntl()

  return (
    <>
      <header className="topbar">
        <LocaleSwitcher />
      </header>

      <main id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        <div>
          <h1>
            <FormattedMessage
              id="app.title"
              defaultMessage="Get started"
              description="Main landing-page heading"
            />
          </h1>
          <p>
            <FormattedMessage
              id="app.editPrompt"
              defaultMessage="Edit <code>src/App.tsx</code> and save to test HMR"
              description="Explains how to trigger hot module replacement"
              values={{ code: (chunks) => <code>{chunks}</code> }}
            />
          </p>
        </div>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((current) => current + 1)}
        >
          {intl.formatMessage(messages.counter, { count })}
        </button>
      </main>

      <footer className="footer">
        <FormattedMessage
          id="app.footer.today"
          defaultMessage="Today is {today}"
          description="Footer line showing today's date in the active locale"
          values={{
            today: (
              <FormattedDate
                value={new Date()}
                year="numeric"
                month="long"
                day="numeric"
              />
            ),
          }}
        />
      </footer>
    </>
  )
}

export default App
