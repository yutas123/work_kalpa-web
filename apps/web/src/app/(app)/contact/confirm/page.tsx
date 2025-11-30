'use client'

import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
import { Box, Button, Container, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo } from 'react'

export default function ContactConfirm() {
  const { $api } = useApiClient()
  const router = useRouter()
  const auth = useAuth()
  const { openSnackbar, closeSnackbar } = useSnackbar()
  // 問い合わせ送信
  const { mutateAsync: sumbitInquiryForm } = $api.useMutation(
    'post',
    '/api/service/v1/inquiryform'
  )
  // 入力された値を取得
  const title = auth.contactInput.contactTitle
  const name = auth.contactInput.contactName
  const mailaddress = auth.contactInput.contactMailaddress
  const body = auth.contactInput.contactBody
  const param = useMemo(() => {
    return {
      title,
      name,
      mailaddress,
      body,
    }
  }, [title, name, mailaddress, body])

  const contactBack = () => {
    auth.checkContactInput(auth.contactInput)
    router.push('/contact')
  }

  const contactInput = async () => {
    // API処理
    try {
      // TODO: 疎通確認
      await sumbitInquiryForm({
        body: {
          title: param.title || '',
          name: param.name || '',
          mailAddress: param.mailaddress || '',
          body: param.body || '',
        },
      })
    } catch (_e) {
      openSnackbar('error 送信に失敗しました', 'error')
      return false
    }
    closeSnackbar()
    auth.checkContactInput(auth.contactInput)
    router.push('/contact/complete')
  }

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
        お問い合わせ・確認
      </Typography>
      <Box
        component="form"
        noValidate
        autoComplete="on"
        maxWidth="md"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '32px',
          m: '0 auto',
          '& + .MuiBox-root': {
            mt: '16px',
          },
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
              textAlign: { sm: 'left', md: 'center' },
            }}
          >
            こちらで送信してよろしいですか？
          </Typography>
        </Box>
        <Box
          sx={{
            width: 1,
            display: 'flex',
            flexDirection: { sm: 'column', md: 'row' },
            gap: { sm: '4px', md: '32px' },
          }}
        >
          <Typography
            variant="body1"
            component="label"
            color="text.secondary"
            sx={{
              width: { sm: 1, md: '8rem' },
              textAlign: { sm: 'left', md: 'right' },
            }}
          >
            件名
          </Typography>
          <Typography variant="body1">{title}</Typography>
        </Box>
        <Box
          sx={{
            width: 1,
            display: 'flex',
            flexDirection: { sm: 'column', md: 'row' },
            gap: { sm: '4px', md: '32px' },
          }}
        >
          <Typography
            variant="body1"
            component="label"
            color="text.secondary"
            sx={{
              width: { sm: 1, md: '8rem' },
              textAlign: { sm: 'left', md: 'right' },
            }}
          >
            お名前
          </Typography>
          <Typography variant="body1">{name}</Typography>
        </Box>
        <Box
          sx={{
            width: 1,
            display: 'flex',
            flexDirection: { sm: 'column', md: 'row' },
            gap: { sm: '4px', md: '32px' },
          }}
        >
          <Typography
            variant="body1"
            component="label"
            color="text.secondary"
            sx={{
              width: { sm: 1, md: '8rem' },
              textAlign: { sm: 'left', md: 'right' },
            }}
          >
            メールアドレス
          </Typography>
          <Typography variant="body1">{mailaddress}</Typography>
        </Box>
        <Box
          sx={{
            width: 1,
            display: 'flex',
            flexDirection: { sm: 'column', md: 'row' },
            gap: { sm: '4px', md: '32px' },
          }}
        >
          <Typography
            variant="body1"
            component="label"
            color="text.secondary"
            sx={{
              width: { sm: 1, md: '8rem' },
              textAlign: { sm: 'left', md: 'right' },
            }}
          >
            お問い合せ内容
          </Typography>
          <Typography
            variant="body1"
            sx={{
              flex: '1 1 0%',
              whiteSpace: 'pre-wrap',
            }}
          >
            {body}
          </Typography>
        </Box>
        <Box
          sx={{
            width: 1,
            display: 'flex',
            flexDirection: { sm: 'column', md: 'row' },
            justifyContent: 'center',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <Button
            fullWidth
            variant="outlined"
            size="large"
            sx={{
              order: { sm: '1', md: '0' },
            }}
            onClick={contactBack}
          >
            戻る
          </Button>
          <Button
            fullWidth
            variant="contained"
            size="large"
            sx={{
              order: { sm: '0', md: '1' },
            }}
            onClick={contactInput}
          >
            次へ
          </Button>
        </Box>
      </Box>
    </Container>
  )
}
