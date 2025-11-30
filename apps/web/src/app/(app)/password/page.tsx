'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/web'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
import { TextField } from '@mui/material'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const passwordResetSchema = z.object({
  username: fields.username.validate,
})

type PasswordResetSchemaType = z.infer<typeof passwordResetSchema>

export default function LgnPswReset() {
  const router = useRouter()
  const auth = useAuth()
  const {
    register,
    formState: { errors },
    handleSubmit,
    setError,
  } = useForm<PasswordResetSchemaType>({
    resolver: zodResolver(passwordResetSchema),
    defaultValues: {
      username: '',
    },
  })
  const { openSnackbar } = useSnackbar()

  const handleClickPasswordReset: SubmitHandler<PasswordResetSchemaType> = (
    data
  ) => {
    passwordReset(data)
  }

  const passwordReset = async (data: PasswordResetSchemaType) => {
    const result = await auth.forgotPassword({ username: data.username })
    if (result.isSuccess) {
      auth.setInfo({ username: data.username })
      router.push('/password/reset')
    } else {
      switch (result.name) {
        // 入力された username や password が Cognito 側で正しくパースできないとき（バリデーションエラー）に起こる。
        case 'InvalidParameterException':
          setError('username', {
            type: 'manual',
            message: '入力フォーマットが無効です',
          })
          break
        default:
          // TODO: 汎用的なエラーメッセージ
          openSnackbar('error sign-in : ' + result.message, 'error')
          break
      }
    }
  }

  useEffect(() => {
    // カレントユーザーのリセット
    auth.resetInfo()
  }, [])

  return (
    <Container
      sx={{
        m: '0 auto',
        pt: { xs: '36px', sm: '56px' },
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
        パスワードの再設定
      </Typography>
      <Box
        component="form"
        noValidate
        autoComplete="on"
        maxWidth="sm"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '32px',
          margin: '0 auto',
          '& + .MuiBox-root': {
            mt: '16px',
          },
        }}
      >
        <Box
          sx={{
            width: 1,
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
            component="span"
            sx={{
              width: 1,
              fontWeight: '400',
              textAlign: { xs: 'left', sm: 'center' },
            }}
          >
            ご登録されているメールアドレスに
            <Box
              sx={{
                height: '0px',
                display: { xs: 'block', sm: 'none' },
              }}
            >
              <br />
            </Box>
            再設定リンクを送信します。
          </Typography>
        </Box>
        <TextField
          id="email"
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
            gap: '36px',
          }}
        >
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSubmit(handleClickPasswordReset)}
          >
            メールを送信
          </Button>
          <Link href="/login">
            <Typography variant="body2" component="p">
              ログイン画面へ戻る
            </Typography>
          </Link>
        </Box>
      </Box>
    </Container>
  )
}
