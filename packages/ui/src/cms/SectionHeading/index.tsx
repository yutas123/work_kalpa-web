'use client'

import { CardHeader, Typography } from '@mui/material'

export default function PageHeading({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <CardHeader
      title={
        <Typography
          gutterBottom
          variant="h6"
          component="h6"
          sx={{ fontSize: '20px', fontWeight: 'bold' }}
        >
          {children}
        </Typography>
      }
    />
  )
}
