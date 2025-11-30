'use client'

import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { Box, Button, Container, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function ContactComplete() {
  const router = useRouter()
  const auth = useAuth()

  useEffect(() => {
    if (!Object.values(auth.contactInput).length) {
      router.push('/contact')
    }
  }, [auth, router])

  return (
    <Container
      sx={{
        m: '0 auto',
        pt: '56px',
        pb: '71px',
      }}
    >
      <Typography
        variant="h5"
        component="h1"
        sx={{
          fontWeight: '700',
          textAlign: 'center',
        }}
      >
        お問い合わせ・完了
      </Typography>
      <Box
        maxWidth="md"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '32px',
          m: '0 auto',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            mt: { xs: '30px', sm: '40px' },
            gap: '20px',
          }}
        >
          <Typography
            variant="body1"
            sx={{
              width: 1,
              fontWeight: '400',
              textAlign: { xs: 'left', sm: 'center' },
            }}
          >
            お問い合わせを受付けました。
            <br />
            メールをご確認ください。
          </Typography>
        </Box>
        <Box
          sx={{
            width: { sm: 1, md: '50%' },
          }}
        >
          <Button href="/" fullWidth variant="contained" size="large">
            TOPへ
          </Button>
        </Box>
      </Box>
    </Container>
  )
}
