'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/web'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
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

const signUpRegisterCodeSchema = z.object({
  code: fields.code.validate,
})

type SignUpRegisterCodeSchemaType = z.infer<typeof signUpRegisterCodeSchema>

export default function SignupRegisterCode() {
  const router = useRouter()
  const auth = useAuth()
  const {
    register,
    formState: { errors, isValid },
    handleSubmit,
  } = useForm<SignUpRegisterCodeSchemaType>({
    resolver: zodResolver(signUpRegisterCodeSchema),
    defaultValues: {
      code: '',
    },
  })
  const { openSnackbar } = useSnackbar()

  const handleClickSignInRegisterCode: SubmitHandler<
    SignUpRegisterCodeSchemaType
  > = (data) => {
    confirmSignup(data)
  }

  const confirmSignup = async (data: SignUpRegisterCodeSchemaType) => {
    if (!auth.info.username) {
      return
    }
    const result = await auth.confirmSignUp({
      code: data.code,
      username: auth.info.username,
    })
    if (result.isSuccess) {
      // ログイン成功
      router.push('/signup/register/complete')
    } else {
      // ログイン失敗
      // TODO: エラーメッセージの表示
      openSnackbar('error sign-in : ' + result.message, 'error')
    }
  }

  useEffect(() => {
    if (!auth.info.username) {
      // 確認コードの再送
      router.push('/signup/register/code/resend')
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
        sx={{
          fontWeight: '700',
          textAlign: 'center',
        }}
      >
        メールアドレスの認証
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
          メールを確認して下さい。
        </Typography>
        <Typography
          variant="body2"
          component="p"
          sx={{ mt: ['16px', '24px'], textAlign: ['left', 'center'] }}
        >
          確認コードを含むメールを{auth.info.username}へ送信しました。
        </Typography>
      </Box>
      <Box
        component="form"
        noValidate
        autoComplete="on"
        maxWidth="sm"
        sx={{
          mt: ['32px', '40px'],
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '16px',
          margin: '0 auto',
          '& + .MuiBox-root': {
            mt: '16px',
          },
        }}
      >
        <TextField
          id="code"
          label={fields.code.label}
          fullWidth
          variant="outlined"
          placeholder="入力してください"
          error={errors.code ? true : false}
          helperText={errors.code?.message}
          {...register('code')}
        />
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            px: '14px',
            gap: '16px',
          }}
        >
          <Button
            fullWidth
            variant="contained"
            size="large"
            disabled={!isValid}
            onClick={handleSubmit(handleClickSignInRegisterCode)}
          >
            確認コードの入力
          </Button>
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
            <Link href="/signup/register/code/resend">
              <Typography variant="body1" component="span">
                確認コードを再送する
              </Typography>
            </Link>
          </Box>
        </Box>
      </Box>
    </Container>
  )
}
