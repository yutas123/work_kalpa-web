'use client'

import { Box, Typography } from '@mui/material'

export default function PageHeading({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Box
      sx={{
        mt: '24px',
        mb: '8px',
        pb: '8px',
        borderBottom: '1px solid rgba(0,0,0,.12)',
      }}
    >
      <Typography
        variant="h5"
        component="h1"
        fontWeight={700}
        textAlign="center"
      >
        {children}
      </Typography>
    </Box>
  )
}
