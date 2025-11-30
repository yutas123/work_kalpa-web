import PrivateRoute from '@kalpa-web/ui/PrivateRoute'
import 'modern-css-reset/dist/reset.min.css'
import * as React from 'react'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <PrivateRoute>{children}</PrivateRoute>
}
