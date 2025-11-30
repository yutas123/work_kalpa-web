'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/web'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
import { ArrowBackIosNew } from '@mui/icons-material'
import {
  Box,
  Button,
  Container,
  Link,
  TextField,
  Typography,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const mailAddressResetInputSchema = z.object({
  code: fields.code.validate,
})

type MailAddressResetInputSchemaType = z.infer<
  typeof mailAddressResetInputSchema
>

export default function UserUpdateMailAddressReset() {
  const router = useRouter()
  const auth = useAuth()
  const { openSnackbar } = useSnackbar()
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<MailAddressResetInputSchemaType>({
    resolver: zodResolver(mailAddressResetInputSchema),
    defaultValues: {
      code: '',
    },
  })
  const handleClickMailAddressResetRegisterCode: SubmitHandler<
    MailAddressResetInputSchemaType
  > = (data) => {
    mailAddressReset(data)
  }
  const mailAddressReset = async (data: MailAddressResetInputSchemaType) => {
    if (!auth.info.username) {
      return
    }
    const result = await auth.updataMailaddressSubmit({ code: data.code })
    if (result.isSuccess) {
      const param = {
        mailaddress: auth.info.username,
      }
      // TODO: メールアドレス変更APIの実装
      // Api.put<ProfileMailaddressUpdateApiParams, ApiResponse<Profile>>(
      //   '/api/service/v1/me/mailaddress',
      //   param,
      //   { withCredentials: true }
      // )
      openSnackbar('メールアドレス変更が完了しました', 'success')
      auth.resetInfo()
    } else {
      openSnackbar('error password-reset : ' + result.message, 'error')
    }
  }

  const handleClickMailAddressResetResend = () => {
    mailAddressResend()
  }
  const mailAddressResend = async () => {
    if (!auth.info.username) {
      return
    }
    const result = await auth.updataMailaddressSubmitResend()
    if (result.isSuccess) {
      openSnackbar('メールアドレスに認証コードを再送しました', 'success')
    } else {
      openSnackbar('error sign-in : ' + result.message, 'error')
    }
  }

  // ログイン判定
  useEffect(() => {
    if (!auth.isLoading && !auth.isLogin) {
      router.push('/')
    }
  }, [auth.isLoading, auth.isLogin, router])

  useEffect(() => {
    if (!auth.info.username) {
      router.push('/mypage/mailaddress')
    }
  }, [auth.info.username, router])

  return (
    <Container
      sx={{
        m: '0 auto',
        pt: { xs: '36px', sm: '56px' },
        pb: '71px',
        position: 'relative',
      }}
    >
      <Link
        href="/mypage"
        color="text.secondary"
        underline="hover"
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          position: 'absolute',
          left: '24px',
          top: '16px',
          'font-size': '15px',
          fontWeight: '700',
          cursor: 'pointer',
        }}
      >
        <ArrowBackIosNew
          sx={{
            width: '15px',
            height: '15px',
          }}
        />
        戻る
      </Link>
      <Typography
        variant="h5"
        component="h1"
        sx={{
          fontWeight: '700',
          textAlign: 'center',
        }}
      >
        認証コードの確認
      </Typography>
      <Box
        component="form"
        noValidate
        autoComplete="on"
        maxWidth="md"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '24px',
          margin: '0 auto',
          '& + .MuiBox-root': {
            mt: '16px',
          },
        }}
      >
        <Typography
          variant="body1"
          component={'p'}
          align="center"
          sx={{
            mt: '32px',
          }}
        >
          {auth.info.username}にメールを送信しました。
          <br />
          メールに記載されている認証コードを入力してください。
        </Typography>
        <TextField
          id="code"
          label={fields.code.label}
          variant="outlined"
          placeholder="入力してください"
          error={errors.code ? true : false}
          helperText={errors.code?.message}
          {...register('code')}
          sx={{
            width: { sm: '100%', md: '328px' },
          }}
        />
        <Box
          sx={{
            width: { sm: '100%', md: '298px' },
            px: { sm: 0, md: '14px' },
            gap: '24px',
          }}
        >
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSubmit(handleClickMailAddressResetRegisterCode)}
          >
            認証して登録
          </Button>
        </Box>
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            px: '14px',
            gap: '24px',
          }}
        >
          <Button onClick={handleClickMailAddressResetResend}>
            <Typography variant="body2" component={'span'}>
              確認コードを再送する
            </Typography>
          </Button>
        </Box>
      </Box>
    </Container>
  )
}
