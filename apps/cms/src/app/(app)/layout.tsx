import XDatePickersLocalizationProvider from '@kalpa-web/ui/cms/Provider/XDatePickersLocalization'
import PrivateRoute from '@kalpa-web/ui/PrivateRoute'
import 'modern-css-reset/dist/reset.min.css'
import * as React from 'react'

export const metadata = {
  title: 'APP | KALPA WEB CMS',
  description: 'KALPA WEB CMS with Next.js App Router + Material UI v5',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <XDatePickersLocalizationProvider>
      <PrivateRoute>{children}</PrivateRoute>
    </XDatePickersLocalizationProvider>
  )
}
