import { errorMap } from '@kalpa-web/core/consts/error'
import { Link } from '@mui/material'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

export interface HttpErrorProps {
  status: string
}
const HttpError: React.FC<HttpErrorProps> = ({ status }) => {
  return (
    <Container
      sx={{
        m: '0 auto',
        pt: '56px',
        pb: { md: '71px', xs: '40px' },
        mb: '243px',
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
        {status} エラー
      </Typography>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          m: ['32px auto', '40px auto'],
        }}
      >
        <Typography
          variant="subtitle2"
          component="p"
          sx={{
            textAlign: { md: 'center', xs: 'left' },
            fontWeight: '500',
            width: '100%',
          }}
        >
          {errorMap[status] || 'お探しのページが見つかりません。'}
        </Typography>
        <Typography
          variant="subtitle2"
          component="p"
          sx={{
            textAlign: { md: 'center', xs: 'left' },
            fontWeight: '500',
          }}
        >
          一時的にアクセスできない状況にあるか、移動または削除された可能性がございます。
        </Typography>
        <Box
          sx={{
            mt: { md: '40px', xs: '32px' },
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
      </Box>
    </Container>
  )
}
export default HttpError
