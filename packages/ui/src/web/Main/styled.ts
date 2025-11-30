import Box from '@mui/material/Box'
import { styled } from '@mui/material/styles'

export const StyledMain = styled(Box)<{ pt: string }>`
  padding-top: ${(props) => props.pt};
  width: 100%;
  height: auto;
  min-height: calc(100vh - 84px);
`
