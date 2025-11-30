'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/web'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { SocialSignInProvider } from '@kalpa-web/core/libs/Cognito/auth'
import Apple from '@kalpa-web/ui/Svg/Apple'
import Google from '@kalpa-web/ui/Svg/Google'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import {
  Box,
  Button,
  Container,
  Divider,
  FormControl,
  FormHelperText,
  Icon,
  IconButton,
  InputAdornment,
  InputLabel,
  Link,
  OutlinedInput,
  TextField,
  Typography,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const signUpInputSchema = z.object({
  username: fields.username.validate,
  password: fields.newpassword.validate,
})

type SignUpInpurSchemaType = z.infer<typeof signUpInputSchema>

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false)
  const [isDisabledSubmitButton, setIsDisabledSubmitButton] = useState(true)
  const router = useRouter()
  const auth = useAuth()
  const {
    register,
    formState: { errors },
    control,
    handleSubmit,
    watch,
    setError,
  } = useForm<SignUpInpurSchemaType>({
    resolver: zodResolver(signUpInputSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  })
  const { openSnackbar } = useSnackbar()

  const handleClickShowPassword = () => setShowPassword((show) => !show)
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
  }
  const handleClickSignIn: SubmitHandler<SignUpInpurSchemaType> = (data) => {
    // サインイン処理
    signIn(data)
  }
  const handleClickSocialAppleLogIn = () => {
    // ソーシャルログイン処理
    socialLogIn(SocialSignInProvider.APPLE)
  }
  const handleClickSocialGoogleLogIn = () => {
    // ソーシャルログイン処理
    socialLogIn(SocialSignInProvider.GOOGLE)
  }

  const signIn = async (data: SignUpInpurSchemaType) => {
    const result = await auth.signUp(data)
    if (result.isSuccess) {
      // サインアップ成功
      auth.setInfo({ username: data.username })
      router.push('/signup/register/code')
    } else {
      // サインイン失敗
      switch (result.name) {
        // TODO: エラーメッセージの管理
        // ユーザープール内に既に同じ username が存在する場合に起こる。
        case 'UsernameExistsException':
          /* setError("username", {
            type: "manual",
            message: "このメールアドレスはすでに使用されています"
          })*/
          //  ログイン画面に遷移して、トーストを表示させる
          auth.checkUsernameExist(true)
          router.push('/login')
          break
        // ユーザープールのポリシーで設定したパスワードの強度を満たさない場合に起こる。
        case 'InvalidPasswordException':
          setError('password', {
            type: 'manual',
            message:
              '入力規則に従って入力してください (パスワードには、少なくとも1つ以上の数字、特殊文字、大文字、小文字を含む必要があります)',
          })
          break
        // 入力された username や password が Cognito 側で正しくパースできないとき（バリデーションエラー）に起こる。
        case 'InvalidParameterException':
          if (result.message?.includes('username')) {
            setError('username', {
              type: 'manual',
              message: '入力フォーマットが無効です',
            })
          } else {
            // TODO: 汎用的なエラーメッセージ
            openSnackbar('error sign-in : ' + result.message, 'error')
          }
          break
        default:
          // TODO: 汎用的なエラーメッセージ
          openSnackbar('error sign-in : ' + result.message, 'error')
          break
      }
    }
  }

  // ソーシャルログイン処理
  const socialLogIn = async (provider: SocialSignInProvider) => {
    const result = await auth.socialSignIn({ provider })
    if (result.isSuccess) {
      // nop (SNSログイン画面へのリダイレクトが実行され、ログイン後はProvideAuth内で処理される)
    } else {
      // ソーシャルログイン失敗
      // TODO: エラーメッセージの表示
      openSnackbar('error sign-in : ' + result.message, 'error')
    }
  }

  useEffect(() => {
    // カレントユーザーのリセット
    auth.resetInfo()
  }, [])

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
        新規アカウント作成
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
          gap: '24px',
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
          type="email"
          variant="outlined"
          placeholder="入力してください"
          error={errors.username ? true : false}
          helperText={errors.username?.message}
          {...register('username')}
          sx={{
            mt: '32px',
          }}
        />
        <FormControl fullWidth={true} variant="outlined">
          <InputLabel htmlFor="password" error={errors.password ? true : false}>
            {fields.newpassword.label}
          </InputLabel>
          <Controller
            control={control}
            name="password"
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
                  error={errors.password ? true : false}
                />
                <FormHelperText error={errors.password ? true : false}>
                  {errors.password?.message ||
                    '1つ以上の数字、特殊文字、大文字、小文字を含む'}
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
          <Typography
            variant="subtitle2"
            component={'p'}
            textAlign={'center'}
            color={'#00000099'}
          >
            アカウントを作成する事により
            <Link href="">
              <Typography variant="body2" component="span" color={'#00000099'}>
                利用規約
              </Typography>
            </Link>
            と<br></br>
            <Link href="">
              <Typography variant="body2" component="span" color={'#00000099'}>
                個人情報保護方針
              </Typography>
            </Link>
            に同意いたします
          </Typography>
          <Button
            fullWidth
            variant="contained"
            size="large"
            disabled={isDisabledSubmitButton}
            onClick={handleSubmit(handleClickSignIn)}
          >
            認証メールを送信
          </Button>
        </Box>
      </Box>
      <Box
        component="div"
        maxWidth="sm"
        sx={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '16px',
          margin: '0 auto',
          '&.MuiBox-root': {
            mt: '24px',
          },
          '& + .MuiTypography-root': {
            mt: '16px',
          },
        }}
      >
        <Divider sx={{ width: '100%', py: '10px' }}>
          <Typography variant="body2" component="p">
            または
          </Typography>
        </Divider>
        <Box
          component="div"
          sx={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <Button
            fullWidth
            variant="outlined"
            size="large"
            startIcon={<Apple />}
            endIcon={
              <Icon
                sx={{
                  maxWidth: '24px',
                  maxHeight: '24px',
                  width: '24px',
                  height: '24px',
                }}
              />
            }
            sx={{
              border: '1px solid #9A9A9A',
              color: 'text.primary',
              p: '12px 24px',
              borderColor: '#0000003B',
              justifyContent: 'space-between',
              textTransform: 'none',
            }}
            onClick={handleClickSocialAppleLogIn}
          >
            Appleでログイン
          </Button>
          <Button
            fullWidth
            variant="outlined"
            size="large"
            startIcon={<Google />}
            endIcon={
              <Icon
                sx={{
                  maxWidth: '24px',
                  maxHeight: '24px',
                  width: '24px',
                  height: '24px',
                }}
              />
            }
            sx={{
              border: '1px solid #9A9A9A',
              color: 'text.primary',
              p: '12px 24px',
              borderColor: '#0000003B',
              justifyContent: 'space-between',
              textTransform: 'none',
            }}
            onClick={handleClickSocialGoogleLogIn}
          >
            Googleでログイン
          </Button>
        </Box>
        <Link href="/login" sx={{ mt: '8px' }}>
          <Typography variant="body1" component="span">
            ログイン画面へ
          </Typography>
        </Link>
      </Box>
    </Container>
  )
}
