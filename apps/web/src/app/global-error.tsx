'use client'

import theme from '@/libs/theme'
import ReactQueryProvider from '@kalpa-web/ui/Provider/ReactQuery'
import ThemeRegistry from '@kalpa-web/ui/ThemeRegistry'
import ErrorPage from '@kalpa-web/ui/web/Error'
import Footer from '@kalpa-web/ui/web/Footer'
import Header from '@kalpa-web/ui/web/Header'
import Main from '@kalpa-web/ui/web/Main'
import { SnackbarProvider } from '@kalpa-web/ui/web/Provider/Snackbar'
import 'modern-css-reset/dist/reset.min.css'
import * as React from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  React.useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <html lang="ja">
      <body>
        <ThemeRegistry theme={theme}>
          <ReactQueryProvider>
            <SnackbarProvider>
              <Header />
              <Main>
                <ErrorPage errorCode={error.message} reset={reset} />
              </Main>
              <Footer />
            </SnackbarProvider>
          </ReactQueryProvider>
        </ThemeRegistry>
      </body>
    </html>
  )
}
