'use client'

import Box from '@mui/material/Box'
import { styled } from '@mui/material/styles'

export interface ContainerProps {
  drawerwidth: number
  component?: string
  data?: any
  children?: React.ReactNode
}

export default function Container({ drawerwidth, children }: ContainerProps) {
  if (!children) {
    return null
  }

  return (
    <StyledContainer
      component="main"
      drawerwidth={drawerwidth}
      // sx={{
      //   flexGrow: 1,
      //   bgcolor: "background.default",
      //   ml: `${drawerwidth}px`,
      //   mt: ["48px", "56px", "64px"],
      //   p: 3
      // }}
    >
      {children}
    </StyledContainer>
  )
}

const StyledContainer = styled(Box)<ContainerProps>`
  flex-grow: 1;
  background-color: ${({ theme }) => theme.palette.background.default};
  margin-left: ${({ drawerwidth }) => `${drawerwidth}px`};
  margin-top: ${({ theme }) => theme.spacing(7)};
  padding: ${({ theme }) => theme.spacing(3)};
  ${({ theme }) => theme.breakpoints.up('sm')} {
    margin-top: ${({ theme }) => theme.spacing(8)};
  }
`
