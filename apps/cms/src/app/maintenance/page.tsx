'use client'

import Footer from '@kalpa-web/ui/cms/Footer'
import Header from '@kalpa-web/ui/cms/Header'
import Main from '@kalpa-web/ui/cms/Main'
import KalpaDrawer from '@kalpa-web/ui/cms/Navigation'
import { Box, Button, Container, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'

export default function MaintenancePage() {
  const router = useRouter()

  const returnToHome = () => {
    router.push('/')
  }

  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        minWidth: '960px',
      }}
    >
      <Header />
      <KalpaDrawer drawerwidth={256} />
      <Main>
        <Container maxWidth="md" sx={{ pt: 8, pb: 8 }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
              メンテナンス中
            </Typography>
            <Typography variant="body1" sx={{ mb: 4 }}>
              システムは現在メンテナンス中です。ご不便をおかけして申し訳ありません。
              <br />
              しばらく時間をおいてから再度アクセスしてください。
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={returnToHome}
              sx={{ mt: 2 }}
            >
              トップページに戻る
            </Button>
          </Box>
        </Container>
      </Main>
      <Footer />
    </Box>
  )
}
