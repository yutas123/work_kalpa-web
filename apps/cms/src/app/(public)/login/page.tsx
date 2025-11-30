'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/cms'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import {
  Box,
  Button,
  Checkbox,
  Container,
  FormControl,
  FormControlLabel,
  FormHelperText,
  IconButton,
  InputAdornment,
  InputLabel,
  Link,
  OutlinedInput,
  TextField,
  Typography,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const signInInputSchema = z.object({
  username: fields.email.validate,
  password: fields.password.validate,
})

type SignInInputSchemaType = z.infer<typeof signInInputSchema>

export default function Login() {
  const [showPassword, setShowPassword] = React.useState(false)
  const [isSuccessLogin, setIsSuccessLogin] = React.useState(false)
  const router = useRouter()
  const auth = useAuth()
  const {
    register,
    formState: { errors },
    control,
    handleSubmit,
  } = useForm<SignInInputSchemaType>({
    resolver: zodResolver(signInInputSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  })

  //TODO :ログインされている場合、TOP画面へリダイレクト

  const handleClickShowPassword = () => setShowPassword((show) => !show)
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
  }
  const handleClickLogIn: SubmitHandler<SignInInputSchemaType> = (data) => {
    // ログイン処理
    logIn(data)
  }

  // ログイン処理(仮：一般ユーザー)
  // TODO: 管理ログイン処理
  const logIn = async (data: SignInInputSchemaType) => {
    const result = await auth.signIn(data)
    //TODO : 招待済、未登録の場合、登録を促すエラーメッセージを表示
    if (result.isSuccess) {
      // ログイン成功
      setIsSuccessLogin(true)
    } else {
      // ログイン失敗
      // TODO: エラーメッセージの表示
      alert('error sign-in : ' + result.message)
    }
  }

  useEffect(() => {
    if (!auth.isLoading && auth.isLogin && isSuccessLogin) {
      router.push('/')
    }
  }, [auth.isLoading, auth.isLogin, router, isSuccessLogin])

  useEffect(() => {
    auth.resetInfo()
  }, [])

  return (
    <Container
      sx={{
        m: '0 auto',
        pt: '56px',
        pb: '71px',
      }}
    >
      <Box
        component="form"
        noValidate
        autoComplete="on"
        maxWidth="sm"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          margin: '49px auto 0',
        }}
      >
        {/* 入力欄新デザイン */}
        {/* <TextField
            id="user-id" 
            label="新デザイン"
            placeholder="入力してください"
            variant="outlined"
            fullWidth
            slotProps={{
              inputLabel: { shrink: true }, 
            }}
            sx={{
              mb: '32px',
            }}
          /> */}
        <TextField
          id="username"
          label={fields.email.label}
          fullWidth
          type="email"
          variant="outlined"
          placeholder="入力してください"
          error={errors.username ? true : false}
          helperText={errors.username?.message}
          {...register('username')}
        />
        <FormControl
          fullWidth={true}
          variant="outlined"
          sx={{
            mt: '32px',
          }}
        >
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
                  error={errors.password ? true : false}
                />
                <FormHelperText error={errors.password ? true : false}>
                  {errors.password?.message}
                </FormHelperText>
              </>
            )}
          />
        </FormControl>
        <FormControlLabel
          control={<Checkbox />}
          label="ログイン状態を保持する"
          sx={{
            mt: '16px',
            ml: '12px',
          }}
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
            boxSizing: 'border-box',
          }}
        >
          <Button
            variant="contained"
            size="large"
            sx={{
              mt: '16px',
              fontWeight: '700',
            }}
            onClick={handleSubmit(handleClickLogIn)}
          >
            ログイン
          </Button>
          <Link href="/password">
            <Typography variant="body2" component="p">
              パスワードを忘れた方
            </Typography>
          </Link>
        </Box>
      </Box>
      <Box
        sx={{
          marginTop: ['32px', '32px', '40px'],
        }}
      >
        <Typography
          variant="subtitle2"
          component={'p'}
          textAlign={'center'}
          fontSize={[12, 12, 14]}
          color={'#00000099'}
        >
          <Link href="">
            <Typography
              variant="body2"
              component="span"
              fontSize={[12, 12, 14]}
              color={'#00000099'}
            >
              利用規約
            </Typography>
          </Link>
          と
          <Link href="">
            <Typography
              variant="body2"
              component="span"
              fontSize={[12, 12, 14]}
              color={'#00000099'}
            >
              個人情報保護方針
            </Typography>
          </Link>
          に同意の上ご利用下さい
        </Typography>
      </Box>
    </Container>
  )
}
