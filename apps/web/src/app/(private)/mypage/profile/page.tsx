'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/web'
import useProfile from '@kalpa-web/core/hooks/service/useProfile'
import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import Avatar from '@kalpa-web/ui/Avatar'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
import { ArrowBackIosNew, Check, Collections } from '@mui/icons-material'
import {
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Link,
  TextField,
  Typography,
} from '@mui/material'
import { styled } from '@mui/material/styles'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const profileInputSchema = z.object({
  nickName: fields.nickName.validate,
})
type profileInputSchemaType = z.infer<typeof profileInputSchema>

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
})

export default function ProfileEdit() {
  //  ログインユーザー情報
  const { $api } = useApiClient()
  const { profile } = useProfile()
  const router = useRouter()
  const auth = useAuth()
  const { openSnackbar } = useSnackbar()
  //  ログインユーザー情報の取得
  const [loginUserNickName, setLoginUserNickName] = useState('')
  const loginUserImageUrl = profile?.imageUrl ? profile?.imageUrl : ''
  // プロフィール更新
  const { mutateAsync: updateUserProfile } = $api.useMutation(
    'put',
    '/api/service/v1/me/profile'
  )
  //  フォーム設定
  //  非同期で初期値を取得する
  const defaultValues = useMemo(() => {
    return {
      nickName: loginUserNickName,
    }
  }, [loginUserNickName])
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<profileInputSchemaType>({
    resolver: zodResolver(profileInputSchema),
    defaultValues,
  })
  const handleClickProfileInput: SubmitHandler<profileInputSchemaType> = (
    data
  ) => {
    profileInput(data)
  }
  const profileInput = (data: profileInputSchemaType) => {
    //  API処理
    const profileUpdate = (img: string | null) => {
      const param = {
        image: img ? img : null,
        nickName: data.nickName,
      }
      updateUserProfile({
        body: param,
      })
    }
    if (postFileData.imageUrl) {
      //  新規画像の場合、new FileReaderを利用してbase64に変換
      const reader = new FileReader()
      reader.readAsDataURL(postFileData.imageUrl)
      reader.onload = () => {
        const str = String(reader.result).split(',')[1] || null
        profileUpdate(str)
        openSnackbar('プロフィール変更が完了しました', 'success')
      }
    } else if (loginUserImageUrl) {
      //  既存画像の場合
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.src = loginUserImageUrl
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height
        const ctx = canvas.getContext('2d')
        ctx?.drawImage(img, 0, 0)
        const result = canvas.toDataURL()
        const str = String(result).split(',')[1] || null
        profileUpdate(str)
        openSnackbar('プロフィール変更が完了しました', 'success')
      }
    } else {
      //  画像の登録が無い場合は、nullを返す
      profileUpdate(null)
      openSnackbar('プロフィール変更が完了しました', 'success')
    }
  }
  //  ファイルアップロード
  const [postFileData, setPostFileData] = useState<any>({})
  const [kariFileUpload, setKariFileUpload] = useState('')
  //  ファイル許可形式
  const checkFileType = ['image/png', 'image/jpeg', 'image/gif']
  //  ファイル許可容量（3MB）
  const checkFileSize = 3145728
  //  ファイルチェック
  const changeUploadImage = async (event: any) => {
    const { name, files } = event.target
    if (!checkFileType.includes(files[0].type)) {
      openSnackbar('ファイル形式はpng、jpg、gifで登録してください。', 'error')
    } else if (files[0].size > checkFileSize) {
      openSnackbar('ファイル容量は3MB以下で登録してください。', 'error')
    } else {
      setPostFileData({ ...postFileData, [name]: files[0] })
    }
    event.target.value = ''
  }
  //  ダイアログ設定
  const [openDialog, setDialogOpen] = useState(false)
  const handleClickDialogOpen = () => {
    setDialogOpen(true)
  }
  const handleDialogClose = () => {
    setDialogOpen(false)
  }
  //  ログイン判定
  useEffect(() => {
    if (!auth.isLoading && !auth.isLogin) {
      router.push('/')
    }
  }, [auth.isLoading, auth.isLogin, router])
  //  画像アップロード判定
  useEffect(() => {
    if (postFileData.imageUrl) {
      setKariFileUpload(window.URL.createObjectURL(postFileData.imageUrl))
    } else if (loginUserImageUrl) {
      setKariFileUpload(loginUserImageUrl)
    }
  }, [postFileData, loginUserImageUrl])
  //  ニックネーム取得
  useEffect(() => {
    if (profile?.nickName) {
      setLoginUserNickName(profile.nickName)
      reset(defaultValues)
    }
  }, [reset, profile?.nickName, defaultValues])

  return (
    <Container
      sx={{
        m: '0 auto',
        pt: '56px',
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
          gap: '8px',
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
        マイページ
      </Typography>
      <Box
        maxWidth="md"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          m: '0 auto',
          gap: '32px',
          mt: { xs: '30px', sm: '40px' },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            gap: '24px',
            alignItems: 'center',
          }}
        >
          <Avatar imageUrl={kariFileUpload} width={80} height={80} />
          <Button
            component="label"
            role={undefined}
            variant="outlined"
            tabIndex={-1}
            startIcon={<Collections />}
            sx={{
              width: '100%',
              color: '#000000',
              border: '1px solid #000000',
              '&:hover': { border: '1px solid #000000', background: '#F6F6F6' },
            }}
          >
            画像を選択
            <VisuallyHiddenInput
              type="file"
              name="imageUrl"
              onChange={changeUploadImage}
            />
          </Button>
        </Box>
        <TextField
          label={fields.nickName.label}
          fullWidth
          variant="outlined"
          placeholder="入力してください"
          error={errors.nickName ? true : false}
          helperText={errors.nickName?.message}
          sx={{
            width: { sm: '100%', md: '328px' },
          }}
          {...register('nickName')}
        />
        <Box
          sx={{
            width: { sm: '100%', md: '472px' },
            display: 'flex',
            flexDirection: { sm: 'column', md: 'row' },
            justifyContent: 'center',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <Button
            fullWidth
            variant="outlined"
            size="large"
            sx={{
              order: { sm: '1', md: '0' },
            }}
            onClick={handleClickDialogOpen}
          >
            キャンセル
          </Button>
          <Button
            fullWidth
            variant="contained"
            size="large"
            startIcon={<Check />}
            sx={{
              order: { sm: '0', md: '1' },
            }}
            onClick={handleSubmit(handleClickProfileInput)}
          >
            完了
          </Button>
        </Box>
      </Box>
      <Dialog
        open={openDialog}
        onClose={handleDialogClose}
        aria-labelledby="dialogTitle"
        aria-describedby="dialogDescription"
      >
        <DialogTitle
          id="dialogTitle"
          sx={{
            fontWeight: 'bold',
          }}
        >
          {'このページから移動しますか？'}
        </DialogTitle>
        <DialogContent>
          <DialogContentText
            id="dialogDescription"
            sx={{
              color: '#333333',
            }}
          >
            このページから移動すると、これまで入力した内容が保存されません。
            <br />
            保存する場合はマイページの完了ボタンを押してください。
          </DialogContentText>
        </DialogContent>
        <DialogActions
          sx={{
            justifyContent: { sm: 'center', md: 'end' },
          }}
        >
          <Button
            sx={{
              color: '#333333',
            }}
            onClick={handleDialogClose}
          >
            このページから移動
          </Button>
          <Button href="/mypage">マイページに戻る</Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}
