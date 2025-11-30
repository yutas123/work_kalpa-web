import Box from '@mui/material/Box'
import { styled } from '@mui/material/styles'

export const StyledHeader = styled(Box)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 84px;
  position: fixed;
  top: 0;
  left: 0;
  padding: 0 32px 0 24px;
  box-shadow:
    0px 2px 16px 0px rgba(0, 0, 0, 0.03),
    0px 2px 1px 0px rgba(0, 0, 0, 0.03);
`
