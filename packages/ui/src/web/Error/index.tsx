'use client'
import { Link } from '@mui/material'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

export interface ErrorProps {
  errorCode: string
  reset: () => void
}
const Error: React.FC<ErrorProps> = ({ errorCode, reset }) => {
  return (
    <Container
      sx={{
        m: '0 auto',
        pt: '56px',
        pb: { md: '71px', xs: '40px' },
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
        エラーが発生しました
      </Typography>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          m: ['14px auto', '20px auto'],
        }}
      >
        <Typography
          variant="body1"
          component="p"
          sx={{
            mt: '14px',
            textAlign: 'center',
            fontWeight: '400',
          }}
        >
          エラーコード：{errorCode}
        </Typography>
        <Typography
          variant="subtitle2"
          component="p"
          sx={{
            mt: '10px',
            textAlign: { md: 'center', xs: 'left' },
            fontWeight: '500',
          }}
        >
          申し訳ございませんが、トップ画面からやり直してください。
        </Typography>
        <Box
          sx={{
            mt: { md: '40px', xs: '32px' },
            mb: { md: '40px', xs: '32px' },
          }}
        >
          <Link
            href="/"
            sx={{
              textDecorationColor: '#0091EA',
            }}
          >
            <Typography
              variant="body2"
              component="span"
              sx={{
                textAlign: 'center',
                color: '#0091EA',
                fontWeight: '400',
              }}
            >
              TOPへ戻る
            </Typography>
          </Link>
        </Box>
        <Box
          sx={{
            background: '#F8F8F8',
            padding: '16px 24px',
            borderRadius: '10px',
          }}
        >
          <Typography
            variant="body2"
            component="p"
            sx={{
              fontWeight: 400,
            }}
          >
            エラーが解消しない場合は、以下にお問い合わせください。
          </Typography>
          <Typography
            variant="body2"
            component="p"
            sx={{
              fontWeight: 400,
            }}
          >
            その際、表示されているエラーコードを合わせてご連絡ください。
          </Typography>
          <Typography
            variant="body2"
            component="p"
            sx={{
              mt: '10px',
              fontWeight: 400,
            }}
          >
            mail : inqury@xxx.xx.xx
          </Typography>
          <Typography
            variant="body2"
            component="p"
            sx={{
              fontWeight: 400,
            }}
          >
            Tel : 99-9999-9999 （営業時間 09:00 - 17:00）
          </Typography>
        </Box>
      </Box>
    </Container>
  )
}

export default Error
