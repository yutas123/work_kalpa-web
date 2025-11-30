'use client'

import { StyledContainer, StyledReadme } from './styled'

export interface LoadingContentProps {
  drawerwidth: number
  component?: string
  data?: any
  children?: React.ReactNode
}

export default function LoadingContent({
  data,
  drawerwidth,
}: LoadingContentProps) {
  console.log('ReadmeContent data', data)
  return (
    <StyledContainer component="main" drawerwidth={drawerwidth}>
      <StyledReadme>
        <h2></h2>Readme
        <h3>API Test</h3>
        <pre>data: {JSON.stringify(data, null, 2)}</pre>
      </StyledReadme>
    </StyledContainer>
  )
}
