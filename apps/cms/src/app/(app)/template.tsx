'use client'

import Footer from '@kalpa-web/ui/cms/Footer'
import Header from '@kalpa-web/ui/cms/Header'
import Main from '@kalpa-web/ui/cms/Main'
import KalpaDrawer from '@kalpa-web/ui/cms/Navigation'
import Loading from '@kalpa-web/ui/Loading'
import { Box } from '@mui/material'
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
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          minWidth: '960px',
        }}
      >
        <Header />
        <KalpaDrawer drawerwidth={256} />
        <Main>{children}</Main>
        <Footer />
      </Box>
    </>
  )
}

export default RootTemplate
