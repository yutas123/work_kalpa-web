'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/cms'
import useUserDetail from '@kalpa-web/core/hooks/admin/useUserDetail'
import useUserList from '@kalpa-web/core/hooks/admin/useUserList'
import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'
import Avatar from '@kalpa-web/ui/Avatar'
import PageHeading from '@kalpa-web/ui/cms/PageHeading'
import { useSnackbar } from '@kalpa-web/ui/cms/Provider/Snackbar'
import SectionHeading from '@kalpa-web/ui/cms/SectionHeading'
import { Edit, Visibility, VisibilityOff } from '@mui/icons-material'
import ChevronLeft from '@mui/icons-material/ChevronLeft'
import DeleteIcon from '@mui/icons-material/Delete'
import {
  Box,
  Button,
  Card,
  FormHelperText,
  IconButton,
  Input,
  InputAdornment,
  Modal,
  OutlinedInput,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { useEffect, useMemo, useState } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const userEditMailAddressSchema = z.object({
  mailaddress: fields.email.validate,
})
type UserEditMailAddressSchemaType = z.infer<typeof userEditMailAddressSchema>

const userEditPasswordSchema = z.object({
  password: fields.newpassword.validate,
})
type UserEditPasswordSchemaType = z.infer<typeof userEditPasswordSchema>

export default function UserEditPage() {
  const { $api } = useApiClient()
  const router = useRouter()
  const { openSnackbar } = useSnackbar()
  const [userMailaddress, setUserMailaddress] = useState<string>('')
  const searchParams = useSearchParams()
  const id = searchParams.get('id')
  const { userList } = useUserList()
  const { user, error } = useUserDetail(userMailaddress)

  if (error) {
    throw {
      message: error.status.toString(),
    }
  }

  // フォーム要素のuseSate
  const [mailaddress, setMailaddress] = useState('')
  const [password, setPassword] = useState('')
  const [userMemo, setUserMemo] = useState('')

  // 各項目の表示切り替え
  const [editMailAddress, setEditMailAddress] = useState<boolean>(false)
  const [editPassword, setEditPassword] = useState<boolean>(false)
  const [editUserMemo, setEditUserMemo] = useState<boolean>(false)
  const switchMailAddress = () => {
    setEditPassword(false)
    setEditUserMemo(false)
    setEditMailAddress(!editMailAddress)
  }
  const switchPassword = () => {
    setEditMailAddress(false)
    setEditUserMemo(false)
    setEditPassword(!editPassword)
  }
  const switchUserMemo = () => {
    setEditMailAddress(false)
    setEditPassword(false)
    setEditUserMemo(!editUserMemo)
  }

  // const { mutateAsync: updateUserMemo } = $api.useMutation(
  //   'put',
  //   '/api/service/v1/me/mailaddress'
  // )
  // アカウント削除
  const { mutateAsync: deleteUser } = $api.useMutation(
    'post',
    '/api/admin/v1/userdelete'
  )

  //  ダイアログ表示のuseState
  const [openMailAddressDialog, setOpenMailAddressDialog] =
    React.useState(false)
  const handleCloseMailAddressDialog = () => setOpenMailAddressDialog(false)
  const [openPasswordDialog, setOpenPasswordDialog] = React.useState(false)
  const handleClosePasswordDialog = () => setOpenPasswordDialog(false)
  const [openUserMemoDialog, setOpenUserMemoDialog] = React.useState(false)
  const handleCloseUserMemoDialog = () => setOpenUserMemoDialog(false)

  //  各要素の編集をクリック
  //    メールアドレス
  const {
    register,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm<UserEditMailAddressSchemaType>({
    resolver: zodResolver(userEditMailAddressSchema),
    defaultValues: useMemo(() => {
      return {
        mailaddress: user?.mailaddress || '',
      }
    }, [user]),
  })
  const handleClickUserMailAddress: SubmitHandler<
    UserEditMailAddressSchemaType
  > = (data) => {
    setMailaddress(data.mailaddress)
    // ダイアログ表示
    setOpenMailAddressDialog(true)
  }
  //    パスワード
  const {
    register: registerPassword,
    formState: { errors: errorPassword },
    control: controlPassword,
    handleSubmit: handleSubmitPassword,
  } = useForm<UserEditPasswordSchemaType>({
    resolver: zodResolver(userEditPasswordSchema),
    defaultValues: useMemo(() => {
      return {
        // FIXME
        password: '',
        // password: user?.password || '',
      }
    }, [user]),
  })
  const handleClickUserPassword: SubmitHandler<UserEditPasswordSchemaType> = (
    data
  ) => {
    setPassword(data.password)
    // ダイアログ表示
    setOpenPasswordDialog(true)
  }
  //  メモ
  const handleClickUserMemo = () => {
    setOpenUserMemoDialog(true)
  }

  //  データ送信
  const [isUpdatingUserDetail, setIsUpdatingUserDetail] = React.useState(false)
  //    メールアドレス
  const handleClickUserMailAddressUpdate = () => {
    sendMailAddress()
  }
  const sendMailAddress = async () => {
    if (isUpdatingUserDetail) {
      return
    }
    const param = {
      userId: id,
      mailaddress: mailaddress,
    }
    setOpenMailAddressDialog(false)
    try {
      setIsUpdatingUserDetail(true)
      // TODO APIの実装ができたらコメントアウトを外す
      // await Api.post<
      //   UserMailAddressUpdateApiParams,
      //   ApiResponse<UserMailAddressUpdateApiData>
      // >('/api/admin/v1/usermailaddressupdate', param, { withCredentials: true })
      router.push('/user')
      openSnackbar('ユーザーのメールアドレス保存が完了しました', 'success')
    } catch (e) {
      // TODO: エラー表示
      openSnackbar(
        'error update : ユーザーのメールアドレス保存が失敗しました',
        'error'
      )
      // API失敗時のみ画面遷移しないため、ここでローディングステータスをOFFにする
      setIsUpdatingUserDetail(false)
    }
  }
  //    パスワード
  const handleClickUserPasswordUpdate = () => {
    sendPassword()
  }
  const sendPassword = async () => {
    if (isUpdatingUserDetail) {
      return
    }
    const param = {
      userId: id,
      password: password,
    }
    setOpenPasswordDialog(false)
    try {
      setIsUpdatingUserDetail(true)
      // TODO APIの実装ができたらコメントアウトを外す
      // await Api.post<
      //   UserPasswordUpdateApiParams,
      //   ApiResponse<UserPasswordUpdateApiData>
      // >('/api/admin/v1/userpasswordupdate', param, { withCredentials: true })
      router.push('/user')
      openSnackbar('ユーザーのパスワード保存が完了しました', 'success')
    } catch (e) {
      // TODO: エラー表示
      openSnackbar(
        'error update : ユーザーのパスワード保存が失敗しました',
        'error'
      )
      // API失敗時のみ画面遷移しないため、ここでローディングステータスをOFFにする
      setIsUpdatingUserDetail(false)
    }
  }
  //    メモ
  const handleClickUserMemoUpdate = () => {
    sendUserMemo()
  }
  const sendUserMemo = async () => {
    if (isUpdatingUserDetail) {
      return
    }
    const param = {
      userId: id,
      memo: userMemo,
    }
    setOpenUserMemoDialog(false)
    try {
      setIsUpdatingUserDetail(true)
      // TODO APIの実装ができたらコメントアウトを外す
      // await Api.post<
      //   UserMemoUpdateApiParams,
      //   ApiResponse<UserMemoUpdateApiData>
      // >('/api/admin/v1/usermemoupdate', param, { withCredentials: true })
      router.push('/user')
      openSnackbar('ユーザーのメモ保存が完了しました', 'success')
    } catch (e) {
      // TODO: エラー表示
      openSnackbar('error update : ユーザーのメモ保存が失敗しました', 'error')
      // API失敗時のみ画面遷移しないため、ここでローディングステータスをOFFにする
      setIsUpdatingUserDetail(false)
    }
  }

  useEffect(() => {
    const currentMailaddress =
      userList?.find((item) => item.userid === id)?.mailaddress || ''
    if (currentMailaddress) {
      setUserMailaddress(currentMailaddress)
    }
  }, [userList, id])

  // FIXME
  // useEffect(() => {
  //   reset(user)
  // }, [reset, user])

  const handleClickUserUpdate = () => {
    sendUserUpdate()
  }

  const sendUserUpdate = async () => {
    if (isUpdatingUserDetail) {
      return
    }
    const param = {
      userId: user?.mailaddress || '',
      mailaddress,
      password,
    }
    try {
      setIsUpdatingUserDetail(true)
      // TODO APIの実装ができたらコメントアウトを外す
      // await Api.post<UserUpdateApiParams, ApiResponse<UserUpdateApiData>>(
      //   '/api/admin/v1/userupdate',
      //   param,
      //   { withCredentials: true }
      // )
      router.push('/user')
      openSnackbar('ユーザーの編集保存が完了しました', 'success')
    } catch (e) {
      // TODO: エラー表示
      // API失敗時のみ画面遷移しないため、ここでローディングステータスをOFFにする
      setIsUpdatingUserDetail(false)
    }
  }

  const handleClickUserDelete = () => {
    sendUserDelete()
  }

  const sendUserDelete = async () => {
    const param = {
      mailaddress: user?.mailaddress || '',
    }
    try {
      await deleteUser({
        body: {
          ...param,
        },
      })
      router.push('/user')
      openSnackbar('ユーザーの削除が完了しました', 'success')
    } catch (e) {
      // NOP
    }
  }

  const [showPassword, setShowPassword] = React.useState(false)
  const handleClickShowPassword = () => setShowPassword((show) => !show)
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
  }

  const [open, setOpen] = React.useState(false)
  const handleOpenDeteleModal = () => setOpen(true)
  const handleCloseDeleteModal = () => setOpen(false)

  const [openSaveModal, setOpenSaveModal] = React.useState(false)
  const handleCloseSaveModal = () => setOpenSaveModal(false)

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <PageHeading>ユーザー管理</PageHeading>
      <Button
        variant="text"
        size="small"
        startIcon={<ChevronLeft />}
        href="/user"
        color="tertiary"
        sx={{
          alignSelf: 'flex-start',
          pl: '24px',
        }}
      >
        戻る
      </Button>
      <Card
        sx={{
          mx: '24px',
          mb: '24px',
          flexGrow: 1,
          background: '#fff',
          boxShadow: 'none',
        }}
      >
        <SectionHeading>ユーザー編集</SectionHeading>
        <Box
          sx={{
            alignItems: 'center',
            padding: '16px 32px',
          }}
        >
          <TableContainer
            component={Paper}
            sx={{
              borderRadius: 0,
              boxShadow: 'none',
            }}
          >
            <Table sx={{}} aria-label="user information table">
              <TableHead
                sx={{
                  backgroundColor: 'rgba(0, 0, 0, 0.04)',
                }}
              >
                <TableRow>
                  <TableCell
                    sx={{
                      p: '6px 16px',
                      width: '288px',
                    }}
                  >
                    アカウント情報
                  </TableCell>
                  <TableCell
                    sx={{
                      p: '6px 16px',
                      width: '380px',
                    }}
                  ></TableCell>
                  <TableCell
                    sx={{
                      p: '6px 16px',
                    }}
                  ></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell component="th" scope="row">
                    ID
                  </TableCell>
                  <TableCell colSpan={2}>
                    {id || '登録されていません'}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" scope="row">
                    メールアドレス
                  </TableCell>
                  <TableCell>
                    <>
                      {editMailAddress ? (
                        <TextField
                          fullWidth
                          id="userid"
                          type="text"
                          variant="outlined"
                          placeholder="john@gmail.com"
                          error={errors.mailaddress ? true : false}
                          helperText={errors.mailaddress?.message}
                          {...register('mailaddress')}
                        />
                      ) : (
                        <span>{user?.mailaddress || ''}</span>
                      )}
                    </>
                  </TableCell>
                  <TableCell
                    sx={{
                      textAlign: 'right',
                    }}
                  >
                    <>
                      {editMailAddress ? (
                        <Box
                          sx={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            gap: '8px',
                          }}
                        >
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={switchMailAddress}
                          >
                            キャンセル
                          </Button>
                          <Button
                            variant="contained"
                            size="small"
                            onClick={handleSubmit(handleClickUserMailAddress)}
                          >
                            変更する
                          </Button>
                        </Box>
                      ) : (
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<Edit />}
                          onClick={switchMailAddress}
                        >
                          変更
                        </Button>
                      )}
                    </>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" scope="row">
                    パスワード
                  </TableCell>
                  <TableCell>
                    <>
                      {editPassword ? (
                        <Controller
                          control={controlPassword}
                          name="password"
                          rules={{ required: true }}
                          render={({ field }) => (
                            <>
                              <OutlinedInput
                                fullWidth
                                id="password"
                                label=""
                                type={showPassword ? 'text' : 'password'}
                                endAdornment={
                                  <InputAdornment position="end">
                                    <IconButton
                                      aria-label="toggle password visibility"
                                      onClick={handleClickShowPassword}
                                      onMouseDown={handleMouseDownPassword}
                                      edge="end"
                                    >
                                      {showPassword ? (
                                        <VisibilityOff />
                                      ) : (
                                        <Visibility />
                                      )}
                                    </IconButton>
                                  </InputAdornment>
                                }
                                {...registerPassword('password')}
                                error={errorPassword.password ? true : false}
                              />
                              <FormHelperText
                                error={errorPassword.password ? true : false}
                              >
                                {errorPassword.password?.message}
                              </FormHelperText>
                              <Typography
                                variant="body2"
                                component="span"
                                sx={{}}
                              >
                                変更する場合のみ入力してください
                                <br />
                                8〜24文字の大文字小文字を含む半角英数字
                              </Typography>
                            </>
                          )}
                        />
                      ) : (
                        '＊＊＊＊＊'
                      )}
                    </>
                  </TableCell>
                  <TableCell
                    sx={{
                      textAlign: 'right',
                    }}
                  >
                    <>
                      {editPassword ? (
                        <Box
                          sx={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            gap: '8px',
                          }}
                        >
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={switchPassword}
                          >
                            キャンセル
                          </Button>
                          <Button
                            variant="contained"
                            size="small"
                            onClick={handleSubmitPassword(
                              handleClickUserPassword
                            )}
                          >
                            変更する
                          </Button>
                        </Box>
                      ) : (
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<Edit />}
                          onClick={switchPassword}
                        >
                          変更
                        </Button>
                      )}
                    </>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" scope="row">
                    ユーザーメモ
                  </TableCell>
                  <TableCell>
                    <>
                      {editUserMemo ? (
                        <TextField
                          fullWidth
                          id="userMemo"
                          multiline
                          rows={2}
                          label=""
                          variant="outlined"
                          placeholder="入力してください"
                          value={userMemo}
                          onChange={(event) => setUserMemo(event.target.value)}
                        />
                      ) : (
                        <span>{user?.memo || '登録されていません'}</span>
                      )}
                    </>
                  </TableCell>
                  <TableCell
                    sx={{
                      textAlign: 'right',
                    }}
                  >
                    <>
                      {editUserMemo ? (
                        <Box
                          sx={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            gap: '8px',
                          }}
                        >
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={switchUserMemo}
                          >
                            キャンセル
                          </Button>
                          <Button
                            variant="contained"
                            size="small"
                            onClick={handleClickUserMemo}
                          >
                            変更する
                          </Button>
                        </Box>
                      ) : (
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<Edit />}
                          onClick={switchUserMemo}
                        >
                          変更
                        </Button>
                      )}
                    </>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
        <Box
          sx={{
            alignItems: 'center',
            padding: '16px 32px',
          }}
        >
          <TableContainer
            component={Paper}
            sx={{
              borderRadius: 0,
              boxShadow: 'none',
            }}
          >
            <Table sx={{}} aria-label="user profile table">
              <TableHead
                sx={{
                  backgroundColor: 'rgba(0, 0, 0, 0.04)',
                }}
              >
                <TableRow>
                  <TableCell
                    sx={{
                      p: '6px 16px',
                      width: '288px',
                    }}
                  >
                    プロフィール情報
                  </TableCell>
                  <TableCell
                    sx={{
                      p: '6px 16px',
                    }}
                  ></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell component="th" scope="row">
                    プロフィール画像
                  </TableCell>
                  <TableCell>
                    {/* TODO: imageUrl設定 */}
                    <Avatar width={40} height={40} />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell component="th" scope="row">
                    ニックネーム
                  </TableCell>
                  <TableCell>にっくねーむ</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            padding: '16px 32px 32px',
          }}
        >
          <Button
            onClick={handleOpenDeteleModal}
            color="warning"
            variant="text"
            startIcon={<DeleteIcon />}
            sx={{
              alignSelf: 'flex-start',
              marginTop: '72px',
            }}
          >
            削除
          </Button>
        </Box>
      </Card>
      {/* メールアドレス編集 */}
      <Modal
        open={openMailAddressDialog}
        onClose={handleCloseMailAddressDialog}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            bgcolor: '#fff',
            borderRadius: '4px',
            boxShadow:
              '0px 11px 15px -7px rgba(0, 0, 0, 0.20), 0px 24px 38px 3px rgba(0, 0, 0, 0.14), 0px 9px 46px 8px rgba(0, 0, 0, 0.12)',
            width: '100%',
            maxWidth: '900px',
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '16px 24px 24px',
          }}
        >
          <Typography
            id="modal-modal-title"
            variant="body1"
            component="h3"
            sx={{ fontWeight: 'bold' }}
          >
            このユーザーのメールアドレスを変更しますか？
          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: '8px' }}
            variant="caption"
            component="p"
          >
            ※ 対象者に下記アカウント情報を連絡してください
          </Typography>
          <TableContainer
            component={Paper}
            sx={{ mt: '32px', borderRadius: 0, boxShadow: 'none' }}
          >
            <Table sx={{}} aria-label="user mailaddress edit">
              <TableHead sx={{ backgroundColor: 'rgba(0, 0, 0, 0.04)' }}>
                <TableRow>
                  <TableCell sx={{ p: '6px 16px' }}>ID</TableCell>
                  <TableCell sx={{ p: '6px 16px' }}>メールアドレス</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell component="th" scope="row">
                    {id || ''}
                  </TableCell>
                  <TableCell>{mailaddress || ''}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'end',
              gap: '16px',
              mt: '24px',
            }}
          >
            <Button
              variant="outlined"
              color="tertiary"
              onClick={handleCloseMailAddressDialog}
            >
              キャンセル
            </Button>
            <Button
              variant="contained"
              onClick={handleClickUserMailAddressUpdate}
            >
              保存
            </Button>
          </Box>
        </Box>
      </Modal>
      {/* パスワード編集 */}
      <Modal
        open={openPasswordDialog}
        onClose={handleClosePasswordDialog}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            bgcolor: '#fff',
            borderRadius: '4px',
            boxShadow:
              '0px 11px 15px -7px rgba(0, 0, 0, 0.20), 0px 24px 38px 3px rgba(0, 0, 0, 0.14), 0px 9px 46px 8px rgba(0, 0, 0, 0.12)',
            width: '100%',
            maxWidth: '900px',
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '16px 24px 24px',
          }}
        >
          <Typography
            id="modal-modal-title"
            variant="body1"
            component="h3"
            sx={{ fontWeight: 'bold' }}
          >
            このユーザーのパスワードを変更しますか？
          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: '8px' }}
            variant="caption"
            component="p"
          >
            ※ 対象者に下記アカウント情報を連絡してください
          </Typography>
          <TableContainer
            component={Paper}
            sx={{ mt: '32px', borderRadius: 0, boxShadow: 'none' }}
          >
            <Table sx={{}} aria-label="user password edit">
              <TableHead sx={{ backgroundColor: 'rgba(0, 0, 0, 0.04)' }}>
                <TableRow>
                  <TableCell sx={{ p: '6px 16px' }}>ID</TableCell>
                  <TableCell sx={{ p: '6px 16px' }}>パスワード</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell component="th" scope="row">
                    {id || ''}
                  </TableCell>
                  <TableCell>{password || ''}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'end',
              gap: '16px',
              mt: '24px',
            }}
          >
            <Button
              variant="outlined"
              color="tertiary"
              onClick={handleClosePasswordDialog}
            >
              キャンセル
            </Button>
            <Button variant="contained" onClick={handleClickUserPasswordUpdate}>
              保存
            </Button>
          </Box>
        </Box>
      </Modal>
      {/* メモ編集 */}
      <Modal
        open={openUserMemoDialog}
        onClose={handleCloseUserMemoDialog}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            bgcolor: '#fff',
            borderRadius: '4px',
            boxShadow:
              '0px 11px 15px -7px rgba(0, 0, 0, 0.20), 0px 24px 38px 3px rgba(0, 0, 0, 0.14), 0px 9px 46px 8px rgba(0, 0, 0, 0.12)',
            width: '100%',
            maxWidth: '900px',
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '16px 24px 24px',
          }}
        >
          <Typography
            id="modal-modal-title"
            variant="body1"
            component="h3"
            sx={{ fontWeight: 'bold' }}
          >
            このユーザーのメモを変更しますか？
          </Typography>
          <TableContainer
            component={Paper}
            sx={{ mt: '32px', borderRadius: 0, boxShadow: 'none' }}
          >
            <Table sx={{}} aria-label="user memo edit">
              <TableHead sx={{ backgroundColor: 'rgba(0, 0, 0, 0.04)' }}>
                <TableRow>
                  <TableCell sx={{ p: '6px 16px' }}>ID</TableCell>
                  <TableCell sx={{ p: '6px 16px' }}>メモ</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell component="th" scope="row">
                    {id || ''}
                  </TableCell>
                  <TableCell>{userMemo || '登録されていません'}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'end',
              gap: '16px',
              mt: '24px',
            }}
          >
            <Button
              variant="outlined"
              color="tertiary"
              onClick={handleCloseUserMemoDialog}
            >
              キャンセル
            </Button>
            <Button variant="contained" onClick={handleClickUserMemoUpdate}>
              保存
            </Button>
          </Box>
        </Box>
      </Modal>
      {/* このユーザーを削除しますか？ */}
      <Modal
        open={open}
        onClose={handleCloseDeleteModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            bgcolor: '#fff',
            borderRadius: '4px',
            boxShadow:
              '0px 11px 15px -7px rgba(0, 0, 0, 0.20), 0px 24px 38px 3px rgba(0, 0, 0, 0.14), 0px 9px 46px 8px rgba(0, 0, 0, 0.12)',
            width: '100%',
            maxWidth: '900px',
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '16px 24px 24px',
          }}
        >
          <Typography
            id="modal-modal-title"
            variant="body1"
            component="h3"
            sx={{ fontWeight: 'bold' }}
          >
            このユーザーを削除しますか？
          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: '8px' }}
            variant="caption"
            component="p"
          >
            ※ 一度削除したユーザー情報は復元できません
          </Typography>
          <TableContainer
            component={Paper}
            sx={{ mt: '32px', borderRadius: 0, boxShadow: 'none' }}
          >
            <Table sx={{}} aria-label="user remove edit">
              <TableHead sx={{ backgroundColor: 'rgba(0, 0, 0, 0.04)' }}>
                <TableRow>
                  <TableCell sx={{ p: '6px 16px' }}>ID</TableCell>
                  <TableCell sx={{ p: '6px 16px' }}>メールアドレス</TableCell>
                  <TableCell sx={{ p: '6px 16px' }}>新しいパスワード</TableCell>
                  <TableCell sx={{ p: '6px 16px' }}>ユーザーメモ</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell component="th" scope="row">
                    {id || ''}
                  </TableCell>
                  <TableCell>{user?.mailaddress || ''}</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell>{user?.memo || '登録されていません'}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'end',
              gap: '16px',
              mt: '24px',
            }}
          >
            <Button
              variant="outlined"
              color="tertiary"
              onClick={handleCloseDeleteModal}
            >
              キャンセル
            </Button>
            <Button
              color="warning"
              variant="contained"
              onClick={handleClickUserDelete}
            >
              削除
            </Button>
          </Box>
        </Box>
      </Modal>
      {/* このユーザー情報に変更しますか？ */}
      <Modal
        open={openSaveModal}
        onClose={handleCloseSaveModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            bgcolor: '#fff',
            borderRadius: '4px',
            boxShadow:
              '0px 11px 15px -7px rgba(0, 0, 0, 0.20), 0px 24px 38px 3px rgba(0, 0, 0, 0.14), 0px 9px 46px 8px rgba(0, 0, 0, 0.12)',
            width: '100%',
            maxWidth: '900px',
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '16px 24px 24px',
          }}
        >
          <Typography
            id="modal-modal-title"
            variant="body1"
            component="h3"
            sx={{ fontWeight: 'bold' }}
          >
            このユーザー情報に変更しますか？
          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: '8px' }}
            variant="caption"
            component="p"
          >
            ※ 対象者に下記アカウント情報を連絡してください
          </Typography>
          <TableContainer
            component={Paper}
            sx={{ mt: '32px', borderRadius: 0, boxShadow: 'none' }}
          >
            <Table sx={{}} aria-label="user data edit">
              <TableHead sx={{ backgroundColor: 'rgba(0, 0, 0, 0.04)' }}>
                <TableRow>
                  <TableCell sx={{ p: '6px 16px' }}>ID</TableCell>
                  <TableCell sx={{ p: '6px 16px' }}>メールアドレス</TableCell>
                  <TableCell sx={{ p: '6px 16px' }}>パスワード</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell component="th" scope="row">
                    xxxx
                  </TableCell>
                  <TableCell>{mailaddress}</TableCell>
                  <TableCell>
                    <Input
                      type="password"
                      readOnly={true}
                      disableUnderline={true}
                      value={password}
                    />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'end',
              gap: '16px',
              mt: '24px',
            }}
          >
            <Button
              variant="outlined"
              color="tertiary"
              onClick={handleCloseSaveModal}
            >
              キャンセル
            </Button>
            <Button variant="contained" onClick={handleClickUserUpdate}>
              保存
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  )
}
