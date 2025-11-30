import * as React from 'react'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

export default function CmnTerms() {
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
        プライバシーポリシー改定のお知らせ
      </Typography>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          m: ['24px auto', '40px auto'],
        }}
      >
        <Typography
          variant="subtitle2"
          component="p"
          sx={{
            mt: '14px',
            textAlign: 'left',
          }}
        >
          この利用規約（以下，「本規約」といいます。）は，＿＿＿＿＿（以下，「当社」といいます。）がこのウェブサイト上で提供するサービス（以下，「本サービス」といいます。）の利用条件を定めるものです。登録ユーザーの皆さま（以下，「ユーザー」といいます。）には，本規約に従って，本サービスをご利用いただきます。
        </Typography>
        <Box
          sx={{
            mt: ['24px', '32px'],
          }}
        >
          <Typography
            variant="body1"
            component="p"
            sx={{
              mt: '0',
              textAlign: 'left',
            }}
          >
            第1条（適用）
          </Typography>
          <Typography
            variant="subtitle2"
            component="p"
            sx={{
              mt: '14px',
              textAlign: 'left',
            }}
          >
            この利用規約（以下，「本規約」といいます。）は，＿＿＿＿＿（以下，「当社」といいます。）がこのウェブサイト上で提供するサービス（以下，「本サービス」といいます。）の利用条件を定めるものです。登録ユーザーの皆さま（以下，「ユーザー」といいます。）には，本規約に従って，本サービスをご利用いただきます。
          </Typography>
        </Box>
        <Box
          sx={{
            mt: ['24px', '32px'],
          }}
        >
          <Typography
            variant="body1"
            component="p"
            sx={{
              mt: '0',
              textAlign: 'left',
            }}
          >
            第1条（適用）
          </Typography>
          <Typography
            variant="subtitle2"
            component="p"
            sx={{
              mt: '14px',
              textAlign: 'left',
            }}
          >
            この利用規約（以下，「本規約」といいます。）は，＿＿＿＿＿（以下，「当社」といいます。）がこのウェブサイト上で提供するサービス（以下，「本サービス」といいます。）の利用条件を定めるものです。登録ユーザーの皆さま（以下，「ユーザー」といいます。）には，本規約に従って，本サービスをご利用いただきます。
          </Typography>
        </Box>
        <Typography
          variant="body1"
          component="p"
          sx={{
            mt: ['24px', '32px'],
            width: '100%',
            textAlign: 'right',
          }}
        >
          以上
        </Typography>
      </Box>
    </Container>
  )
}
