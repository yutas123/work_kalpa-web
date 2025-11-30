import theme from '@/libs/theme'
import { SnackbarProvider } from '@kalpa-web/ui/cms/Provider/Snackbar'
import ReactQueryProvider from '@kalpa-web/ui/Provider/ReactQuery'
import ThemeRegistry from '@kalpa-web/ui/ThemeRegistry'
import 'modern-css-reset/dist/reset.min.css'
import * as React from 'react'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>
        <ThemeRegistry theme={theme}>
          <ReactQueryProvider>
            <SnackbarProvider>{children}</SnackbarProvider>
          </ReactQueryProvider>
        </ThemeRegistry>
      </body>
    </html>
  )
}
