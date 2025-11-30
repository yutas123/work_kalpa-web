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
  Alert,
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
import React, { useEffect } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const signInInputSchema = z.object({
  username: fields.username.validate,
  password: fields.password.validate,
})

type SignInInputSchemaType = z.infer<typeof signInInputSchema>

export default function Login() {
  const [showPassword, setShowPassword] = React.useState(false)
  const [isSuccessLogin, setIsSuccessLogin] = React.useState<
    boolean | undefined
  >(undefined)
  const router = useRouter()
  const auth = useAuth()
  const { openSnackbar } = useSnackbar()
  const {
    register,
    formState: { errors, isValid },
    control,
    handleSubmit,
  } = useForm<SignInInputSchemaType>({
    resolver: zodResolver(signInInputSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  })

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
  const handleClickSocialAppleLogIn = () => {
    // ソーシャルログイン処理
    socialLogIn(SocialSignInProvider.APPLE)
  }
  const handleClickSocialGoogleLogIn = () => {
    // ソーシャルログイン処理
    socialLogIn(SocialSignInProvider.GOOGLE)
  }

  // ログイン処理
  const logIn = async (data: SignInInputSchemaType) => {
    setIsSuccessLogin(undefined)
    const result = await auth.signIn(data)
    //  メール認証を行っていなかったら認証コードメールの再送信を実行し、メールアドレスの認証画面へ遷移
    if (result.name === 'UserNotConfirmedException') {
      const resend = await auth.resendConfirmationCode({
        username: data.username,
      })
      auth.setInfo({ username: data.username })
      if (resend.isSuccess) {
        router.push('/signup/register/code')
      } else {
        // ログイン失敗
        // TODO: エラーメッセージの表示
        openSnackbar('error sign-in : ' + resend.message, 'error')
      }
      return
    }
    if (result.isSuccess) {
      // ログイン成功
      setIsSuccessLogin(true)
    } else {
      // ログイン失敗
      setIsSuccessLogin(false)
      // TODO: ログインエラーメッセージの表示わけ・エラーハンドリングを共通ロジックにする
      // via: https://qiita.com/kugyo/items/b3c1d706a85d5c772670
      // switch (result.name) {
      //   case "UserNotConfirmedException":
      //     // ユーザのステータスが UNCONFIRMED の場合に起こる。
      //   case "PasswordResetRequiredException":
      //     // Cognito コンソールでパスワードをリセット（ユーザープールにユーザをインポートする場合も含む）した場合に起こる。
      //   case "NotAuthorizedException":
      //     // 誤ったパスワードを入力した場合に起こる。
      //   case "UserNotFoundException":
      //     // PASSWORD_VERIFIER は通るものの username が Cognito ユーザープールに存在しない場合に起こる。
      //   case "InvalidParameterException":
      //     // 入力された username や password が Cognito 側で正しくパースできないとき（バリデーションエラー）に起こる。
      //   default:
      //     break
      // }
    }
  }

  // ソーシャルログイン処理
  const socialLogIn = async (provider: SocialSignInProvider) => {
    const result = await auth.socialSignIn({ provider })
    if (result.isSuccess) {
      // nop (SNSログイン画面へのリダイレクトが実行され、ログイン後はProvideAuth内で処理される)
    } else {
      // ソーシャルログイン失敗
      // TODO: ログインエラーメッセージの表示わけ
      setIsSuccessLogin(false)
      // openSnackbar("error sign-in : " + result.message, "error")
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

  //  サインアップ時に既に登録済のメールアドレスを入力された際に表示させるトースト
  useEffect(() => {
    if (auth.isUsernameExist) {
      openSnackbar(
        'error sign-up : 入力されたメールアドレスはすでに使用されています。ログイン画面に移動しました。',
        'error'
      )
      auth.checkUsernameExist(false)
    }
  }, [auth.isUsernameExist, openSnackbar, auth])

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
        アカウントへログイン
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
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            mt: '16px',
            gap: '8px',
          }}
        >
          <Typography
            variant="body1"
            component="span"
            sx={{
              fontWeight: '700',
            }}
          >
            又は
          </Typography>
          <Link href="/signup">
            <Typography variant="body1" component="span">
              新規アカウントを作成
            </Typography>
          </Link>
        </Box>
        {isSuccessLogin === false && (
          <Alert
            severity="error"
            sx={{
              width: '100%',
              color: '#DB0032',
            }}
          >
            パスワード又はメールアドレスが一致しません
          </Alert>
        )}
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
        />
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
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            px: '14px',
            gap: ['32px', '32px', '24px'],
          }}
        >
          <Button
            fullWidth
            variant="contained"
            size="large"
            disabled={!isValid}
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
            mt: ['32px', '32px', '24px'],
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
