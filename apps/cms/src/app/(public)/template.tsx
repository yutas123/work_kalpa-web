'use client'

import theme from '@/libs/theme'
import Footer from '@kalpa-web/ui/cms/Footer'
import Loading from '@kalpa-web/ui/Loading'
import Logo from '@kalpa-web/ui/Logo'
import { Box, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'

const RootTemplate = ({ children }: { children: React.ReactNode }) => {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <>
      {!isLoaded && <Loading fullMode />}
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            width: '100%',
            height: '84px',
            position: 'fixed',
            top: 0,
            left: 0,
            padding: '24px 16px 16px 24px',
            backgroundColor: '#fff',
            zIndex: '100',
          }}
        >
          <Logo width={112} height={44} color={theme.palette.primary.main} />
          <Typography
            sx={{
              // TODO: h6のfontweightを確認
              fontWeight: 600,
              margin: '18px 0 0 12px',
            }}
            variant="h6"
            color={theme.palette.primary.main}
          >
            管理画面
          </Typography>
        </Box>
        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {children}
        </Box>
        <Footer isPublic />
      </Box>
    </>
  )
}

export default RootTemplate
