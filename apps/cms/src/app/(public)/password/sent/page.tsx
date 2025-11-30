'use client'

//import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { Box, Button, Container, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'

export default function SignupComplete() {
  const router = useRouter()
  // const auth = useAuth()
  //TOD0: カレント管理者が存在しない場合はリダイレクト

  // useEffect(() => {
  //   if (!auth.info.username) {
  //     router.replace('/signup')
  //   }
  // }, [auth.info.username, router])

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
        アカウントを作成しました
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
          パスワードの設定が完了し、アカウント作成が完了しました。
          <br />
          こちらからログインして下さい。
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
            color="kalpa"
            size="large"
            sx={{
              borderRadius: '24px',
              fontWeight: '700',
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
