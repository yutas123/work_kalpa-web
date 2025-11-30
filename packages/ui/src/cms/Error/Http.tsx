import { errorMap } from '@kalpa-web/core/consts/error'
import { Button } from '@mui/material'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'

export interface HttpErrorProps {
  status: string
}
const HttpError: React.FC<HttpErrorProps> = ({ status }) => {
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
        {status} エラー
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
            textAlign: 'center',
            fontWeight: '400',
          }}
        >
          {errorMap[status] || 'お探しのページが見つかりません。'}
        </Typography>
        <Typography
          variant="body1"
          component="p"
          sx={{
            textAlign: 'center',
            fontWeight: '400',
            mb: '48px',
          }}
        >
          一時的にアクセスできない状況にあるか、移動または削除された可能性がございます。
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
          <Link href="/">
            <Button
              fullWidth
              variant="outlined"
              size="large"
              sx={{
                fontWeight: '500',
                width: '137px',
                height: '42px',
              }}
            >
              トップ画面へ
            </Button>
          </Link>
        </Box>
      </Box>
    </Box>
  )
}

export default HttpError
