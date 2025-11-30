import Button from '@mui/material/Button'
import { Box, styled } from '@mui/material'
import Link from 'next/link'

export const StyledCookieDialog = styled(Box)`
  max-width: 600px;
  min-height: 192px;
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 0 0 10px 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  background-color: #ffffff;
  z-index: 100;
  display: flex;
  flex-direction: column;
  ${({ theme }) => theme.breakpoints.down('md')} {
    left: unset;
    transform: unset;
  }
`

export const StyledCookieDialogTitle = styled(Box)`
  flex: 1 0 auto;
  padding: 16px 24px 8px 24px;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  letter-spacing: 0.15px;
  text-align: left;
`

export const StyledCookieDialogContent = styled(Box)`
  flex: 1 0 auto;
  padding: 0px 24px 24px 24px;
  font-size: 12px;
  font-weight: 400;
  line-height: 19.92px;
  letter-spacing: 0.4px;
  text-align: left;
`

export const StyledCookieDialogActions = styled(Box)`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 8px 8px 16px 8px;
`

export const StyledActionsAccept = styled(Button)`
  width: 90px;
  height: 36px;
  padding: 6px 16px 6px 16px;
  gap: 0px;
  border-radius: 30px;
  border: none;
  font-size: 14px;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: 0.4px;
  cursor: pointer;
  background-color: #db0032;
  color: #ffffff;

  &:hover {
    opacity: 0.8;
  }
`

export const StyledActionsDecline = styled(Button)`
  width: 100px;
  height: 36px;
  padding: 6px 8px 6px 8px;
  gap: 0px;
  border-radius: 30px;
  border: none;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: 0.4px;
  cursor: pointer;
  color: #db0032;
  background-color: white;

  &:hover {
    opacity: 1.1;
  }
`

export const StyledActionsLink = styled(Link)`
  color: #0091ea;
  text-decoration: underline;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
`
