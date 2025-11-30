'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/web'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
import { ArrowBackIosNew, Visibility, VisibilityOff } from '@mui/icons-material'
import {
  Box,
  Button,
  Container,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  InputLabel,
  Link,
  OutlinedInput,
  Typography,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const passwordInputSchema = z
  .object({
    password: fields.password.validate,
    newPassword: fields.newpassword.validate,
    newPasswordConfirm: fields.newpasswordConfirm.validate,
  })
  .superRefine(({ password, newPassword, newPasswordConfirm }, ctx) => {
    if (newPassword !== newPasswordConfirm) {
      ctx.addIssue({
        path: ['newPasswordConfirm'],
        code: 'custom',
        message: 'パスワードが一致しません',
      })
    }
    if (password === newPassword) {
      ctx.addIssue({
        path: ['newPassword'],
        code: 'custom',
        message: '現在のパスワードと同じです',
      })
    }
  })
type PasswordInputSchemaType = z.infer<typeof passwordInputSchema>

export default function UserUpdatePassword() {
  const [showNowPassword, setShowNowPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showNewPasswordConfirm, setShowNewPasswordConfirm] = useState(false)

  const router = useRouter()
  const auth = useAuth()
  const { openSnackbar } = useSnackbar()
  //  現在のパスワード
  const handleClickShowNowPassword = () => setShowNowPassword((show) => !show)
  const handleMouseDownNowPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
  }
  //  新しいパスワード
  const handleClickShowNewPassword = () => setShowNewPassword((show) => !show)
  const handleMouseDownNewPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
  }
  //  新しいパスワード（確認）
  const handleClickShowNewPasswordConfirm = () =>
    setShowNewPasswordConfirm((show) => !show)
  const handleMouseDownNewPasswordConfirm = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
  }

  const {
    register,
    formState: { errors },
    control,
    handleSubmit,
  } = useForm<PasswordInputSchemaType>({
    resolver: zodResolver(passwordInputSchema),
    defaultValues: {
      password: '',
      newPassword: '',
      newPasswordConfirm: '',
    },
  })
  const handleClickUpDateMailAddress: SubmitHandler<PasswordInputSchemaType> = (
    data
  ) => {
    upDateMailAddress(data)
  }
  const upDateMailAddress = async (data: PasswordInputSchemaType) => {
    const result = await auth.changePassword({
      oldPassword: data.password,
      newPassword: data.newPassword,
    })
    if (result.isSuccess) {
      openSnackbar('パスワード変更が完了しました', 'success')
      router.push('/mypage')
    } else {
      openSnackbar('error password reset : ' + result.message, 'error')
    }
  }

  // ログイン判定
  useEffect(() => {
    if (!auth.isLoading && !auth.isLogin) {
      router.push('/')
    }
  }, [auth.isLoading, auth.isLogin, router])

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
          fontSize: '15px',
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
        パスワード変更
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
          新しいパスワードを設定してください。
        </Typography>
        <FormControl fullWidth={true} variant="outlined">
          <InputLabel htmlFor="password" error={errors.password ? true : false}>
            {fields.password.label}
          </InputLabel>
          <Controller
            control={control}
            name="password"
            rules={{ required: true }}
            render={({ field }) => (
              <>
                <OutlinedInput
                  id="password"
                  label={fields.password.label}
                  type={showNowPassword ? 'text' : 'password'}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowNowPassword}
                        onMouseDown={handleMouseDownNowPassword}
                        edge="end"
                      >
                        {showNowPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  {...field}
                  {...register('password')}
                  error={errors.password ? true : false}
                />
                <FormHelperText error={errors.password ? true : false}>
                  {errors.password
                    ? errors.password?.message
                    : '現在のパスワードを入力してください。'}
                </FormHelperText>
              </>
            )}
          />
        </FormControl>
        <FormControl fullWidth={true} variant="outlined">
          <InputLabel
            htmlFor="newPassword"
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
                  id="newPassword"
                  label={fields.newpassword.label}
                  type={showNewPassword ? 'text' : 'password'}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowNewPassword}
                        onMouseDown={handleMouseDownNewPassword}
                        edge="end"
                      >
                        {showNewPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  {...field}
                  {...register('newPassword')}
                  error={errors.newPassword ? true : false}
                />
                <FormHelperText error={errors.newPassword ? true : false}>
                  {errors.newPassword
                    ? errors.newPassword?.message
                    : '8〜24文字の大文字小文字を含む半角英数字'}
                </FormHelperText>
              </>
            )}
          />
        </FormControl>
        <FormControl fullWidth={true} variant="outlined">
          <InputLabel
            htmlFor="newPasswordConfirm"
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
                  id="newPasswordConfirm"
                  label={fields.newpasswordConfirm.label}
                  type={showNewPasswordConfirm ? 'text' : 'password'}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowNewPasswordConfirm}
                        onMouseDown={handleMouseDownNewPasswordConfirm}
                        edge="end"
                      >
                        {showNewPasswordConfirm ? (
                          <VisibilityOff />
                        ) : (
                          <Visibility />
                        )}
                      </IconButton>
                    </InputAdornment>
                  }
                  {...field}
                  {...register('newPasswordConfirm')}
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
            onClick={handleSubmit(handleClickUpDateMailAddress)}
          >
            パスワードを変更
          </Button>
        </Box>
      </Box>
    </Container>
  )
}
