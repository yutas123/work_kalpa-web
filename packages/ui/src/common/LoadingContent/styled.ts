import type { LoadingContentProps } from '@kalpa-web/ui/LoadingContent'
import Box from '@mui/material/Box'
import { styled } from '@mui/material/styles'

export const StyledContainer = styled(Box)<LoadingContentProps>`
  flex-grow: 1;
  background-color: ${({ theme }) => theme.palette.background.default};
  margin-left: ${({ drawerwidth }) => `${drawerwidth}px`};
  margin-top: ${({ theme }) => theme.spacing(7)};
  padding: ${({ theme }) => theme.spacing(3)};
  ${({ theme }) => theme.breakpoints.up('sm')} {
    margin-top: ${({ theme }) => theme.spacing(8)};
  }
`

export const StyledReadme = styled(Box)`
  text-align: 'center';
`
