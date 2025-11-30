import Box from '@mui/material/Box'
import { styled } from '@mui/material/styles'

export const StyledFooter = styled(Box)`
  width: 100%;
  min-height: 84px;
  background: rgba(248, 248, 248, 1);
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
  justify-content: center;
  align-items: center;
  align-content: center;
  ${({ theme }) => theme.breakpoints.down('md')} {
    padding: 16px;
  }
`
export const StyledLinks = styled('ul')`
  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  width: fit-content;
  margin: 0 auto;
  padding: 0;
  ${({ theme }) => theme.breakpoints.down('md')} {
    width: 100%;
    flex-direction: column;
    justify-content: space-between;
    align-content: flex-start;
    align-items: flex-start;
    gap: 2px;
  }
`

export const StyledCopy = styled(Box)(({ theme }) => ({
  ...theme.typography.caption,
  color: theme.palette.text.secondary,
  textAlign: 'center',
  padding: '9.5px',
  fontWeight: 400,
  lineHeight: '17px',
  [theme.breakpoints.down('md')]: {
    fontSize: '11px',
    Padding: '0px',
  },
}))
