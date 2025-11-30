'use client'
import IsApp from '@kalpa-web/core/utils/IsApp'
import React, { useEffect } from 'react'
import { StyledMain } from './styled'

const Main = ({ children }: { children: React.ReactNode }) => {
  const [pt, setPt] = React.useState('84px')
  useEffect(() => {
    if (IsApp()) {
      setPt('0')
    }
  }, [])
  return <StyledMain pt={pt}>{children}</StyledMain>
}

export default Main
