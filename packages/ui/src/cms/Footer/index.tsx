'use client'

import { Box, Typography } from '@mui/material'

export type FooterProps = {
  isPublic?: boolean
}

const Footer = ({ isPublic = false }: FooterProps) => {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '40px',
        backgroundColor: isPublic ? 'none' : '#eaeaea',
        padding: '0 24px',
        display: 'flex',
        flexWrap: 'nowrap',
        justifyContent: isPublic ? 'center' : 'flex-end',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      <Box
        sx={(theme) => ({
          color: theme.palette.text.secondary,
          fontSize: '12px',
          textAlign: 'center',
          fontWeight: 400,
          lineHeight: '17px',
        })}
      >
        <Typography component="p" variant="caption">
          XXXXXXX © Copyright
        </Typography>
      </Box>
    </Box>
  )
}

export default Footer
