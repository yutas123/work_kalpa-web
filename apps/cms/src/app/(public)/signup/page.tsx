'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/cms'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { useSnackbar } from '@kalpa-web/ui/cms/Provider/Snackbar'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import {
  Box,
  Button,
  Container,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  Link,
  TextField,
  Typography,
} from '@mui/material'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const signUpInputSchema = z.object({
  name: fields.name.validate,
  email: fields.email.validate,
  password: fields.newpassword.validate,
})

type SignUpInpurSchemaType = z.infer<typeof signUpInputSchema>

export default function Signup() {
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')

  // テスト用：/signup?name=%E5%B1%B1%E7%94%B0%E5%A4%AA%E9%83%8E&email=yamada@example.com
  const params = useSearchParams()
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
    setValue,
  } = useForm<SignUpInpurSchemaType>({
    resolver: zodResolver(signUpInputSchema),
    defaultValues: { name: '', email: '', password: '' },
  })

  useEffect(() => {
    const urlName = params.get('name')
    const urlEmail = params.get('email')

    if (urlName) {
      setValue('name', urlName)
    }
    if (urlEmail) {
      setValue('email', urlEmail)
    }
  }, [params, setValue])

  //TODO: サインアップエラー用
  const { openSnackbar } = useSnackbar()

  const handleClickShowPassword = () => setShowPassword((show) => !show)
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
  }
  const handleClickSignUp: SubmitHandler<SignUpInpurSchemaType> = (data) => {
    // サインアップ処理
    signUp(data)
  }

  const signUp = async (data: SignUpInpurSchemaType) => {
    // TODO: サインアップ処理,エラー処理
    console.log(data)
    router.push('/signup/complete')
  }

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
          id="name"
          label={fields.name.label}
          fullWidth
          type="text"
          variant="outlined"
          slotProps={{
            inputLabel: { shrink: true },
            input: {
              readOnly: true,
            },
          }}
          {...register('name')}
          sx={{
            mt: '32px',
          }}
        />
        <TextField
          id="email"
          label={fields.email.label}
          fullWidth
          type="email"
          variant="outlined"
          slotProps={{
            inputLabel: { shrink: true },
            input: {
              readOnly: true,
            },
          }}
          {...register('email')}
        />
        <FormControl fullWidth={true} variant="outlined">
          <Controller
            control={control}
            name="password"
            render={({ field }) => (
              <>
                <TextField
                  id="password"
                  label={fields.password.label}
                  type={showPassword ? 'text' : 'password'}
                  slotProps={{
                    inputLabel: { shrink: true },
                    input: {
                      endAdornment: (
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
                      ),
                    },
                  }}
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
            color="kalpa"
            size="large"
            sx={{
              borderRadius: '24px',
              fontWeight: '700',
            }}
            disabled={isDisabledSubmitButton}
            onClick={handleSubmit(handleClickSignUp)}
          >
            アカウントを作成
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
        <Link href="/login" sx={{ mt: '8px' }}>
          <Typography variant="body1" component="span">
            ログイン画面へ
          </Typography>
        </Link>
      </Box>
    </Container>
  )
}
