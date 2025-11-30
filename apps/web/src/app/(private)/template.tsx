'use client'

import { constants } from '@/utils/constants'
import Loading from '@kalpa-web/ui/Loading'
import CookieDialog from '@kalpa-web/ui/web/CookieDialog'
import Footer from '@kalpa-web/ui/web/Footer'
import Header from '@kalpa-web/ui/web/Header'
import Main from '@kalpa-web/ui/web/Main'
import React, { useEffect, useState } from 'react'

const RootTemplate = ({ children }: { children: React.ReactNode }) => {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <>
      {!isLoaded && <Loading fullMode />}
      <Header />
      <Main>
        <CookieDialog constants={constants} />
        {children}
      </Main>
      <Footer />
    </>
  )
}

export default RootTemplate
