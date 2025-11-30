'use client'

import PageHeading from '@kalpa-web/ui/cms/PageHeading'
import Box from '@mui/material/Box'

export default function HomePage() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <PageHeading>ログイントップ</PageHeading>
    </Box>
  )
}
