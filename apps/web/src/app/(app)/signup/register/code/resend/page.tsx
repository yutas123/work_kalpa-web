'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/web'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
import {
  Box,
  Button,
  Container,
  Divider,
  Link,
  TextField,
  Typography,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const signUpResendCodeSchema = z.object({
  username: fields.username.validate,
})

type SignUpResendCodeSchemaType = z.infer<typeof signUpResendCodeSchema>

export default function SignupRegisterCodeResend() {
  const router = useRouter()
  const auth = useAuth()
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<SignUpResendCodeSchemaType>({
    resolver: zodResolver(signUpResendCodeSchema),
    defaultValues: {
      username: '',
    },
  })
  const { openSnackbar } = useSnackbar()

  const handleClickSignUpResendCode: SubmitHandler<
    SignUpResendCodeSchemaType
  > = (data) => {
    resendCode(data)
  }

  const resendCode = async (data: SignUpResendCodeSchemaType) => {
    const result = await auth.resendConfirmationCode({
      username: data.username,
    })
    if (result.isSuccess) {
      // 確認コードの入力
      auth.setInfo({ username: data.username })
      router.push('/signup/register/code')
    } else {
      // ログイン失敗
      // TODO: エラーメッセージの表示
      openSnackbar('error sign-in : ' + result.message, 'error')
    }
  }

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
        確認コードの再送信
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
          variant="body2"
          component="p"
          sx={{ mt: ['16px', '24px'], textAlign: ['left', 'center'] }}
        >
          確認コードを含むメールを再送信します。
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
          id="username"
          label={fields.username.label}
          fullWidth
          variant="outlined"
          placeholder="入力してください"
          error={errors.username ? true : false}
          helperText={errors.username?.message}
          {...register('username')}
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
            onClick={handleSubmit(handleClickSignUpResendCode)}
          >
            確認コードの再送信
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
            <Divider sx={{ width: '100%' }}>
              <Typography variant="body2" component="p">
                または
              </Typography>
            </Divider>
            <Link href="/signup/">
              <Typography variant="body1" component="span">
                新規アカウント作成
              </Typography>
            </Link>
          </Box>
        </Box>
      </Box>
    </Container>
  )
}
