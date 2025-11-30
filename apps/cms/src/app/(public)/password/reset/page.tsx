'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/cms'
//import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { useSnackbar } from '@kalpa-web/ui/cms/Provider/Snackbar'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import {
  FormControl,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  TextField,
} from '@mui/material'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import FormHelperText from '@mui/material/FormHelperText'
import IconButton from '@mui/material/IconButton'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const passwordResetResetSchema = z
  .object({
    code: fields.code.validate,
    newPassword: fields.newpassword.validate,
    newPasswordConfirm: fields.newpasswordConfirm.validate,
  })
  .superRefine(({ code, newPassword, newPasswordConfirm }, ctx) => {
    if (newPassword !== newPasswordConfirm) {
      ctx.addIssue({
        path: ['newPasswordConfirm'],
        code: 'custom',
        fatal: true,
        message: fields.newpasswordConfirm.message.doesNotMatchError,
      })
    }
  })

type PasswordResetResetSchemaType = z.infer<typeof passwordResetResetSchema>

export default function PasswordReset() {
  const router = useRouter()
  //const auth = useAuth()
  const {
    register,
    formState: { errors },
    control,
    watch,
    handleSubmit,
  } = useForm<PasswordResetResetSchemaType>({
    resolver: zodResolver(passwordResetResetSchema),
    defaultValues: {
      code: '',
      newPassword: '',
      newPasswordConfirm: '',
    },
  })
  const { openSnackbar } = useSnackbar()
  const [isDisabledSubmitButton, setIsDisabledSubmitButton] = useState(true)

  // TODO: 送信先のメールを取得
  const currentEmail = 'yamada@example.com'
  // TODO: メールが存在しない場合、メール送信画面/ログイン画面へ遷移
  if (!currentEmail) {
    router.push('/password')
  }

  // TODO: コードを再送する処理

  const passwordReset = async (data: PasswordResetResetSchemaType) => {
    console.log(data)
    router.push('/password/reset/complete')
    // TODO: 送信先メールのコードと入力コードを比べる
    // 一致する場合、pw更新、code削除/設定済のステータス保存
    // TODO: エラー処理
    //

    // if (!auth.info.username) {
    //   return
    // }
    // const result = await auth.forgotPasswordConfirm({
    //   username: auth.info.username,
    //   code: data.code,
    //   newPassword: data.newPassword,
    // })
    // if (result.isSuccess) {
    //   router.push('/password/reset/complete')
    // } else {
    //   // ログイン失敗
    //   // TODO: エラーメッセージの表示
    //   openSnackbar('error password reset : ' + result.message, 'error')
    // }
  }

  const [showPassword, setShowPassword] = useState(false)
  const handleClickShowPassword = () => setShowPassword((show) => !show)
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
  }

  const handleClickPasswordReset: SubmitHandler<
    PasswordResetResetSchemaType
  > = (data) => {
    passwordReset(data)
  }
  // 入力がないところがある場合、ボタン非活性
  useEffect(() => {
    const subscription = watch((values) => {
      const hasEmptyValue = Object.values(values).some((value) => value === '')
      setIsDisabledSubmitButton(hasEmptyValue)
    })
    return () => subscription.unsubscribe()
  }, [watch])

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
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            mt: { xs: '30px', sm: '40px' },
            gap: '20px',
          }}
        >
          <Typography
            component="small"
            // textAlign="center"
            sx={{
              fontSize: '12px',
              textAlign: { xs: 'left', sm: 'center' },
            }}
          >
            {currentEmail}にメールを送信しました。
            メールに記載されている認証コードと、新しく設定するパスワードを入力して下さい。
            メールが届かない方は、
            <Link href="/password">
              <Typography
                component="span"
                sx={{
                  fontSize: '12px',
                }}
              >
                確認コードを再送する
              </Typography>
            </Link>
          </Typography>
        </Box>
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
        <FormControl fullWidth={true} variant="outlined">
          <InputLabel
            htmlFor="password"
            error={errors.newPassword ? true : false}
          >
            {fields.newpassword.label}
          </InputLabel>
          <Controller
            control={control}
            name="newPassword"
            rules={{ required: true }}
            render={({ field }) => (
              <>
                <OutlinedInput
                  id="password"
                  label={fields.newpassword.label}
                  type={showPassword ? 'text' : 'password'}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  {...field}
                  error={errors.newPassword ? true : false}
                />
                <FormHelperText error={errors.newPassword ? true : false}>
                  {errors.newPassword?.message ||
                    '1つ以上の数字、特殊文字、大文字、小文字を含む'}
                </FormHelperText>
              </>
            )}
          />
        </FormControl>
        <FormControl fullWidth={true} variant="outlined">
          <InputLabel
            htmlFor="password"
            error={errors.newPasswordConfirm ? true : false}
          >
            {fields.newpasswordConfirm.label}
          </InputLabel>
          <Controller
            control={control}
            name="newPasswordConfirm"
            rules={{ required: true }}
            render={({ field }) => (
              <>
                <OutlinedInput
                  id="passwordConfirm"
                  label={fields.newpasswordConfirm.label}
                  type={showPassword ? 'text' : 'password'}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  {...field}
                  error={errors.newPasswordConfirm ? true : false}
                />
                <FormHelperText
                  error={errors.newPasswordConfirm ? true : false}
                >
                  {errors.newPasswordConfirm?.message}
                </FormHelperText>
              </>
            )}
          />
        </FormControl>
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
          <Button
            fullWidth
            variant="contained"
            color="kalpa"
            size="large"
            sx={{
              borderRadius: '24px',
              fontWeight: '700',
            }}
            disabled={isDisabledSubmitButton}
            onClick={handleSubmit(handleClickPasswordReset)}
          >
            パスワードを再設定
          </Button>
          <Link href="/login">
            <Typography variant="body2" component="p">
              ログイン画面へ
            </Typography>
          </Link>
        </Box>
      </Box>
    </Container>
  )
}
