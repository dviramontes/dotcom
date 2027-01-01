import Document, { Html, Head, Main, NextScript } from 'next/document'

const themeScript = `
  (function () {
    try {
      var storedTheme = localStorage.getItem('theme')
      var theme =
        storedTheme === 'light' || storedTheme === 'dark'
          ? storedTheme
          : window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'

      document.documentElement.classList.toggle('dark', theme === 'dark')
      document.documentElement.style.colorScheme = theme
    } catch (error) {}
  })()
`

// Set only for deployments approved to send pageviews.
const analyticsEnabled = process.env.PLAUSIBLE_ENABLED === 'true'

const plausibleScript = `
  window.plausible = window.plausible || function () {
    (window.plausible.q = window.plausible.q || []).push(arguments)
  }
  window.plausible.init = window.plausible.init || function (options) {
    window.plausible.o = options || {}
  }
  window.plausible.init()
`

export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <link
            rel="preload"
            href="/fonts/ServerMono-Regular.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
          <script dangerouslySetInnerHTML={{ __html: themeScript }} />
          {analyticsEnabled && (
            <>
              <script
                async
                src="https://dotcom-traffic.exe.xyz/js/pa-RHp0hBz45o-1REw1HUgWp.js"
              />
              <script dangerouslySetInnerHTML={{ __html: plausibleScript }} />
            </>
          )}
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
