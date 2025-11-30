'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/cms'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { useSnackbar } from '@kalpa-web/ui/cms/Provider/Snackbar'
import { TextField } from '@mui/material'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { useRouter } from 'next/navigation'
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const passwordResetSchema = z.object({
  email: fields.email.validate,
})

type PasswordResetSchemaType = z.infer<typeof passwordResetSchema>

export default function PasswordForgot() {
  const router = useRouter()
  const auth = useAuth()
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<PasswordResetSchemaType>({
    resolver: zodResolver(passwordResetSchema),
    defaultValues: {
      email: '',
    },
  })
  const { openSnackbar } = useSnackbar()

  const handleClickSend: SubmitHandler<PasswordResetSchemaType> = (data) => {
    sendPasswordResetEmail(data)
  }

  const sendPasswordResetEmail = async (data: PasswordResetSchemaType) => {
    console.log(data)
    router.push('/password/reset')
    // TODO: メール送信処理
    // TODO:送信済ステータスの保存
    // TODO:エラー処理（snackbar）
  }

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
          label={fields.email.label}
          fullWidth
          variant="outlined"
          placeholder="入力してください"
          error={errors.email ? true : false}
          helperText={errors.email?.message}
          {...register('email')}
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
            color="kalpa"
            size="large"
            sx={{
              borderRadius: '24px',
              fontWeight: '700',
            }}
            onClick={handleSubmit(handleClickSend)}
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
