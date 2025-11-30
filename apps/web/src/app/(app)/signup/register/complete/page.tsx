'use client'

import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { Box, Button, Container, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function SignupRegisterComplete() {
  const router = useRouter()
  const auth = useAuth()

  useEffect(() => {
    // カレントユーザーが存在しない場合はリダイレクト
    if (!auth.info.username) {
      router.replace('/signup')
    }
  }, [auth.info.username, router])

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
        sx={{ fontWeight: 700, textAlign: 'center' }}
      >
        メールアドレスの認証完了
      </Typography>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          margin: '0 auto',
        }}
      >
        <Typography
          variant="body1"
          component="p"
          sx={{ mt: ['32px', '40px'], textAlign: ['left', 'center'] }}
        >
          メールアドレスが認証されアカウント作成が完了しました。
          <br />
          メールアドレス又はユーザーIDでログインして下さい。
        </Typography>
        <Box
          sx={{
            px: '14px',
            mt: '48px',
            maxWidth: '298px',
            width: '100%',
          }}
        >
          <Button
            href="/login"
            fullWidth
            variant="contained"
            size="large"
            sx={{
              maxWidth: '298px',
            }}
          >
            ログイン画面へ
          </Button>
        </Box>
      </Box>
    </Container>
  )
}
