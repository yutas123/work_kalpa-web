'use client'

import { GlobalStyles } from '@mui/material'
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter'
import CssBaseline from '@mui/material/CssBaseline'
import type { Theme } from '@mui/material/styles'
import { ThemeProvider } from '@mui/material/styles'
import * as React from 'react'

interface ThemeRegistryProps {
  children: React.ReactNode
  theme: Theme
}

export default function ThemeRegistry({ children, theme }: ThemeRegistryProps) {
  return (
    <AppRouterCacheProvider options={{ key: 'mui' }}>
      <ThemeProvider theme={theme}>
        {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
        <CssBaseline />
        <GlobalStyles
          styles={{
            li: {
              display: 'block',
              textAlign: 'left',
            },
          }}
        />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  )
}
