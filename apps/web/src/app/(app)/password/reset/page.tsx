'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/web'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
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

export default function LgnPswResetReset() {
  const router = useRouter()
  const auth = useAuth()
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

  const passwordReset = async (data: PasswordResetResetSchemaType) => {
    if (!auth.info.username) {
      return
    }
    const result = await auth.forgotPasswordConfirm({
      username: auth.info.username,
      code: data.code,
      newPassword: data.newPassword,
    })
    if (result.isSuccess) {
      // ログイン成功
      router.push('/password/reset/complete')
    } else {
      // ログイン失敗
      // TODO: エラーメッセージの表示
      openSnackbar('error password reset : ' + result.message, 'error')
    }
  }

  const [showPassword, setShowPassword] = React.useState(false)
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

  useEffect(() => {
    const subscription = watch((values) => {
      const hasEmptyValue = Object.values(values).some((value) => value === '')
      setIsDisabledSubmitButton(hasEmptyValue)
    })
    return () => subscription.unsubscribe()
  }, [watch])

  useEffect(() => {
    if (!auth.info.username) {
      // 確認コードの再送(パスワード再設定)
      router.push('/password')
    }
  }, [auth.info.username, router])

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
            variant="body1"
            component="span"
            sx={{
              fontWeight: '400',
              textAlign: 'center',
            }}
          >
            新しく設定するパスワードを
            <Box
              sx={{
                height: '0px',
                display: { xs: 'block', sm: 'none' },
              }}
            >
              <br />
            </Box>
            入力して下さい。
          </Typography>
          <Typography
            component="small"
            // textAlign="center"
            sx={{
              fontSize: '12px',
              textAlign: { xs: 'left', sm: 'center' },
            }}
          >
            パスワードには半角英数字、
            <Box
              sx={{
                height: '0px',
                display: { xs: 'none', sm: 'block' },
              }}
            >
              <br />
            </Box>
            ハイフン、アンダースコアが使用可能です。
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
            size="large"
            disabled={isDisabledSubmitButton}
            onClick={handleSubmit(handleClickPasswordReset)}
          >
            パスワードを再設定
          </Button>
          <Link href="/login">
            <Typography variant="body2" component="p">
              確認コードを再送する
            </Typography>
          </Link>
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
