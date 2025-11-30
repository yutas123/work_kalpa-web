'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/web'
import useUserList from '@kalpa-web/core/hooks/admin/useUserList'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
import { ArrowBackIosNew } from '@mui/icons-material'
import {
  Box,
  Button,
  Container,
  Link,
  TextField,
  Typography,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const mailAddressInputSchema = z.object({
  username: fields.username.validate,
})

type MailAddressInputSchemaType = z.infer<typeof mailAddressInputSchema>

export default function UserUpdateMailAddress() {
  const router = useRouter()
  const auth = useAuth()
  const userMaiAddress = useMemo(
    () => auth.profile.mailaddress,
    [auth.profile.mailaddress]
  )
  //  登録済ユーザー情報取得（ログインユーザー以外）
  const { userList } = useUserList()
  const userMaiAddressList = userList
    .map((user) => {
      if (userMaiAddress != user.mailaddress) return user.mailaddress
    })
    .filter(Boolean)

  const { openSnackbar } = useSnackbar()
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<MailAddressInputSchemaType>({
    resolver: zodResolver(mailAddressInputSchema),
    defaultValues: {
      username: '',
    },
  })
  const handleClickUpDateMailAddress: SubmitHandler<
    MailAddressInputSchemaType
  > = (data) => {
    upDateMailAddress(data)
  }
  const upDateMailAddress = async (data: MailAddressInputSchemaType) => {
    if (data.username == userMaiAddress) {
      openSnackbar(
        '入力された新しいメールアドレスは、現在ご利用中のメールアドレスと同じです。',
        'error'
      )
      return
    }
    if (userMaiAddressList.includes(data.username)) {
      openSnackbar(
        '入力された新しいメールアドレスは、すでに登録されています。',
        'error'
      )
      return
    }
    const result = await auth.updataMailaddress({ username: data.username })
    if (result.isSuccess) {
      auth.setInfo({ username: data.username })
      router.push('/mypage/mailaddress/reset')
    } else {
      openSnackbar('error password-reset : ' + result.message, 'error')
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
        メールアドレス変更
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
          新しいメールアドレスを設定してください。
        </Typography>
        <Typography variant="body2" component={'p'}>
          現在のメールアドレス
          <br />
          {userMaiAddress}
        </Typography>

        <TextField
          id="mainaddress"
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
            gap: '24px',
          }}
        >
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSubmit(handleClickUpDateMailAddress)}
          >
            メールを送信
          </Button>
        </Box>
      </Box>
    </Container>
  )
}
