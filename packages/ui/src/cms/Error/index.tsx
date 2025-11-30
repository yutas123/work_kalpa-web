'use client'
import { Button } from '@mui/material'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useRouter } from 'next/navigation'

export interface ErrorProps {
  errorCode: string
  reset: () => void
}

const Error: React.FC<ErrorProps> = ({ errorCode, reset }) => {
  const router = useRouter()

  const goToTop = () => {
    router.push('/')
  }

  return (
    <Box
      sx={{
        m: '0 auto',
        pt: '24px',
      }}
    >
      <Typography
        variant="h5"
        component="h1"
        sx={{
          fontWeight: '700',
          textAlign: 'center',
          pb: '8px',
          borderBottom: '1px solid rgba(0,0,0,.12)',
        }}
      >
        エラーが発生しました
      </Typography>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          m: ['14px auto', '24px auto'],
        }}
      >
        <Typography
          variant="body1"
          component="p"
          sx={{
            mt: '112px',
            mb: '48px',
            textAlign: 'center',
            fontWeight: '400',
          }}
        >
          エラーコード：{errorCode || 500}
        </Typography>
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            px: '14px',
            m: '0 auto',
          }}
          maxWidth="sm"
        >
          <Button
            fullWidth
            variant="outlined"
            size="large"
            sx={{
              fontWeight: '500',
              width: '137px',
              height: '42px',
            }}
            onClick={() => goToTop()}
          >
            <Typography variant="buttonLarge">トップ画面へ</Typography>
          </Button>
        </Box>
      </Box>
    </Box>
  )
}

export default Error
