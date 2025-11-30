import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/cms'
import type { UserDetail } from '@kalpa-web/core/hooks/admin/useUserDetail'
import DeleteAccountButton from '@kalpa-web/ui/cms/Button/DeleteAccount'
import PageHeading from '@kalpa-web/ui/cms/PageHeading'
import PasswordInputField from '@kalpa-web/ui/cms/PasswordInputField'
import SectionHeading from '@kalpa-web/ui/cms/SectionHeading'
import ChevronLeft from '@mui/icons-material/ChevronLeft'
import {
  Box,
  Button,
  Card,
  Modal,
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
import Link from 'next/link'
import React, { useEffect, useMemo } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

interface AdminAccountType {
  heading: string
  dialogMessage: string
  isEdit: boolean
  backUrl: string
  onSave: () => void
  onSet: SubmitHandler<{
    adminName: string
    adminEmail: string
    adminPassword: string
  }>
  openSaveModal: boolean
  closeSaveModal: (event: React.MouseEvent<HTMLButtonElement>) => void
  //id?: string | null;
  name: string | null
  email: string | null
  user?: UserDetail | null
  onDelete?: () => void
}

export const createadminInputSchema = (isEdit: boolean) => {
  return z.object({
    adminName: fields.name.validate,
    adminEmail: fields.email.validate,
    adminPassword: isEdit
      ? fields.editpassword.validate
      : fields.newpassword.validate,
  })
}

export default function AdminAccount({
  heading,
  dialogMessage,
  isEdit,
  backUrl,
  onSave,
  onSet,
  openSaveModal,
  closeSaveModal,
  name,
  email,
  user = null,
  onDelete = () => {},
}: AdminAccountType) {
  //ZodのSchema設定（true: 編集, false: 新規）
  const adminInputSchema = useMemo(
    () => createadminInputSchema(isEdit),
    [isEdit]
  )

  type AdminInputSchemaType = z.infer<typeof adminInputSchema>

  const {
    register,
    reset,
    control: control,
    formState: { errors, isDirty },
    handleSubmit,
  } = useForm<AdminInputSchemaType>({
    resolver: zodResolver(adminInputSchema),
    // TODO: ユーザ情報変更
    defaultValues: useMemo(() => {
      if (isEdit) {
        return {
          adminName: 'なまえ',
          adminEmail: user?.mailaddress || '',
          adminPassword: '',
        }
      } else {
        return {
          adminName: '',
          adminEmail: '',
          adminPassword: '',
        }
      }
    }, [isEdit, user]),
  })

  // TODO: データの名前追加
  useEffect(() => {
    if (isEdit && user?.mailaddress) {
      reset({
        adminName: 'なまえ',
        adminEmail: user.mailaddress,
      })
    }
  }, [user, isEdit, reset])

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <PageHeading>管理アカウント</PageHeading>
      <Button
        variant="text"
        size="small"
        startIcon={<ChevronLeft />}
        href="/adminuser"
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
        <SectionHeading>管理アカウント・{heading}</SectionHeading>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            padding: '16px 32px',
            gap: '24px',
          }}
        >
          {isEdit ? (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'start',
                gap: '32px',
                height: '56px',
              }}
            >
              <Box sx={{}}>
                <Typography
                  variant="body1"
                  component="p"
                  sx={{
                    textAlign: 'right',
                    width: '130px',
                  }}
                >
                  Id
                </Typography>
              </Box>
              <Typography
                variant="body1"
                component="p"
                sx={{
                  padding: '16px',
                }}
              >
                xxxx
              </Typography>
            </Box>
          ) : (
            ''
          )}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'start',
              justifyContent: 'start',
              gap: '32px',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                height: '56px',
              }}
            >
              <Typography
                variant="body1"
                component="p"
                sx={{
                  textAlign: 'right',
                  width: '130px',
                }}
              >
                名前*
              </Typography>
            </Box>
            <TextField
              sx={{
                width: '335px',
              }}
              id="name"
              label=""
              type="text"
              variant="outlined"
              placeholder="入力してください"
              autoComplete="name"
              error={!!errors.adminName}
              helperText={errors.adminName?.message}
              {...register('adminName')}
            />
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'start',
              justifyContent: 'start',
              gap: '32px',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                height: '56px',
              }}
            >
              <Typography
                variant="body1"
                component="p"
                sx={{
                  textAlign: 'right',
                  width: '130px',
                }}
              >
                メールアドレス*
              </Typography>
            </Box>
            <TextField
              sx={{
                width: '335px',
              }}
              id="email"
              label=""
              type="email"
              variant="outlined"
              placeholder="入力してください"
              autoComplete="email"
              error={!!errors.adminEmail}
              helperText={errors.adminEmail?.message}
              {...register('adminEmail')}
            />
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'start',
              gap: '32px',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                height: '56px',
              }}
            >
              <Typography
                variant="body1"
                component="p"
                sx={{
                  textAlign: 'right',
                  width: '130px',
                }}
              >
                {isEdit ? 'パスワード' : 'パスワード*'}
              </Typography>
            </Box>
            <PasswordInputField
              formStyle={{ width: '335px' }}
              fullWidth={false}
              control={control}
              errors={errors}
              name="adminPassword"
              id="password"
              label=""
              rules={{ required: !isEdit }}
              placeholder="*****"
              defaultHelpertext="8〜24文字で、半角大文字・小文字、数字、特殊文字をそれぞれ1つ以上含めてください。"
            ></PasswordInputField>
          </Box>

          <Box
            sx={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              margin: '16px 0 72px',
            }}
          >
            <Button
              variant="outlined"
              color="tertiary"
              component={Link}
              href={backUrl}
            >
              キャンセル
            </Button>
            <Button
              variant="contained"
              onClick={handleSubmit(onSet)}
              disabled={!isDirty}
            >
              設定する
            </Button>
          </Box>
          {/* {deleteButton} */}
          {isEdit ? (
            <DeleteAccountButton
              data={{
                ID: 'xxxx',
                名前: 'なまえ',
                メールアドレス: user?.mailaddress || '',
                パスワード: '*****',
              }}
              onDelete={onDelete}
            />
          ) : (
            ''
          )}
        </Box>
      </Card>
      <Modal
        open={openSaveModal}
        onClose={closeSaveModal}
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
            {dialogMessage}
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
                  {isEdit ? (
                    <TableCell sx={{ p: '6px 16px' }}>ID</TableCell>
                  ) : (
                    ''
                  )}
                  <TableCell sx={{ p: '6px 16px' }}>名前</TableCell>
                  <TableCell sx={{ p: '6px 16px' }}>メールアドレス</TableCell>
                  <TableCell sx={{ p: '6px 16px' }}>パスワード</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  {isEdit ? (
                    <TableCell component="th" scope="row">
                      {/* TODO:IDへ変更 */}
                      xxxx
                    </TableCell>
                  ) : (
                    ''
                  )}
                  <TableCell component="td" scope="row">
                    {name}
                  </TableCell>
                  <TableCell component="td" scope="row">
                    {email}
                  </TableCell>
                  <TableCell component="td" scope="row">
                    *****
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
              onClick={closeSaveModal}
            >
              キャンセル
            </Button>
            <Button variant="contained" onClick={onSave}>
              保存
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  )
}
