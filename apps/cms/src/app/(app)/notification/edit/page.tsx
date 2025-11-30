'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/cms'
import useInformationDetail from '@kalpa-web/core/hooks/admin/useInformationDetail'
import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'
import PageHeading from '@kalpa-web/ui/cms/PageHeading'
import { useSnackbar } from '@kalpa-web/ui/cms/Provider/Snackbar'
import SectionHeading from '@kalpa-web/ui/cms/SectionHeading'
import ChevronLeft from '@mui/icons-material/ChevronLeft'
import DeleteIcon from '@mui/icons-material/Delete'
import {
  Box,
  Button,
  Card,
  FormControlLabel,
  Modal,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from '@mui/material'
import { MobileDateTimePicker } from '@mui/x-date-pickers/MobileDateTimePicker'
import dayjs from 'dayjs'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { useEffect } from 'react'
import { Controller, SubmitHandler, useForm, useWatch } from 'react-hook-form'
import { z } from 'zod'

const informationInputSchema = z.object({
  title: fields.informationTitle.validate,
  start: fields.informationStart.validate,
  startDate: fields.informationStartDate.validate,
  end: fields.informationEnd.validate,
  endDate: fields.informationEndDate.validate,
  body: fields.informationBody.validate,
  publishStatus: fields.informationPublishStatus.validate,
})

type InformationInputSchemaType = z.infer<typeof informationInputSchema>

export default function NotificationEditPage() {
  const router = useRouter()
  const { $api } = useApiClient()
  const searchParams = useSearchParams()
  const [isNewEdit, setIsNewEdit] = React.useState(true)
  const id = searchParams.get('id') || ''
  const { information } = useInformationDetail(Number(id))
  const { openSnackbar } = useSnackbar()
  const [openDeleteModal, setOpenDeleteModal] = React.useState(false)
  const [isUpdatingInformation, setIsUpdatingInformation] =
    React.useState(false)
  const { mutateAsync: updateInformation } = $api.useMutation(
    'post',
    '/api/admin/v1/informationupdate'
  )
  const { mutateAsync: deleteInformation } = $api.useMutation(
    'post',
    '/api/admin/v1/informationdelete'
  )

  const [openSaveModal, setOpenSaveModal] = React.useState(false)
  const {
    register,
    reset,
    control,
    getValues,
    formState: { errors, isDirty },
    handleSubmit,
  } = useForm<InformationInputSchemaType>({
    resolver: zodResolver(informationInputSchema),
    defaultValues: {
      title: '',
      start: 'instantly',
      startDate: undefined,
      end: 'noset',
      endDate: undefined,
      body: '',
      publishStatus: 1,
    },
  })

  useEffect(() => {
    if (id !== '') {
      setIsNewEdit(false)
    }
  }, [])

  useEffect(() => {
    if (!information) {
      return
    }
    reset({
      ...information,
      start: 'specify',
      startDate: information?.startDate
        ? dayjs(information.startDate)
        : undefined,
      endDate: information?.endDate ? dayjs(information.endDate) : undefined,
      end: information?.endDate ? 'specify' : 'noset',
    })
  }, [reset, information])

  const watchTitleValue = useWatch({ control, name: 'title' })
  const watchBodyValue = useWatch({ control, name: 'body' })
  const watchStartValue = useWatch({ control, name: 'start' })
  const watchEndValue = useWatch({ control, name: 'end' })

  const getPublishStatus = (status?: number): string => {
    switch (status) {
      case 1:
        return '公開'
      case 2:
        return '非公開'
      case 3:
        return '公開待ち'
      case 4:
        return '公開期間終了'
      default:
        return ''
    }
  }

  const sendInformationUpdate = async () => {
    if (isUpdatingInformation) return
    const informationId = information?.informationId || undefined
    const { title, start, startDate, end, endDate, body, publishStatus } =
      getValues()

    if (!informationId) return
    const param = {
      informationId,
      title,
      startDate:
        start === 'instantly'
          ? dayjs().format('YYYY-MM-DD HH:mm:ss')
          : startDate?.format('YYYY-MM-DD HH:mm:ss') || '',
      endDate:
        end === 'noset' ? '' : endDate?.format('YYYY-MM-DD HH:mm:ss') || '',
      body,
      publishStatus,
    }
    setIsUpdatingInformation(true)
    try {
      await updateInformation({
        body: param,
      })
      router.push('/notification')
      openSnackbar('お知らせの編集保存が完了しました', 'success')
    } catch (e) {
      // TODO: エラー表示
      // API失敗時のみ画面遷移しないため、ここでローディングステータスをOFFにする
      setIsUpdatingInformation(false)
    }
  }

  //FIXME: エラー解消
  const handleClickInformationUpdate = () => {
    console.log('handleClickInformationUpdate')
    sendInformationUpdate()
  }

  const handleClickInformationEdit: SubmitHandler<
    InformationInputSchemaType
  > = (data) => {
    console.log(errors)
    console.log(data)
    handleOpenSaveModal()
  }

  const handleClickInformationDelete = () => {
    sendInformationDelete()
  }

  const sendInformationDelete = async () => {
    if (!information) {
      return
    }
    const param = {
      informationId: information.informationId,
    }
    try {
      // TODO: 削除されなかった
      await deleteInformation({
        body: param,
      })
      router.push('/notification')
      openSnackbar('お知らせの削除が完了しました', 'success')
    } catch (e) {
      // NOP
      // TODO: エラー表示
    }
  }

  const handleOpenDeleteModal = () => setOpenDeleteModal(true)
  const handleCloseDeleteModal = () => setOpenDeleteModal(false)
  const handleOpenSaveModal = () => setOpenSaveModal(true)
  const handleCloseSaveModal = () => setOpenSaveModal(false)

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <PageHeading>お知らせ配信管理</PageHeading>
      {!isNewEdit && (
        <Button
          variant="text"
          size="small"
          startIcon={<ChevronLeft />}
          href="/notification"
          color="tertiary"
          sx={{
            alignSelf: 'flex-start',
            pl: '24px',
          }}
        >
          戻る
        </Button>
      )}
      <Card
        sx={{
          mx: '24px',
          mb: '24px',
          flexGrow: 1,
          background: '#fff',
          boxShadow: 'none',
        }}
      >
        <SectionHeading>通知編集・新規追加</SectionHeading>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '32px',
            padding: '16px 32px',
          }}
        >
          <Box
            sx={{
              height: '56px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Typography
              variant="body1"
              component="p"
              sx={{ textAlign: ['right'], width: '130px' }}
            >
              タイトル*
            </Typography>
          </Box>
          <Box
            sx={{
              flex: '1',
            }}
          >
            <TextField
              fullWidth
              id="userid"
              label=""
              type="text"
              variant="outlined"
              placeholder="例) 〇〇〇〇〇のお知らせ"
              error={errors.title ? true : false}
              helperText={
                <Box
                  component="span"
                  sx={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  <span>{errors.title?.message}</span>
                  <span>{`${watchTitleValue.length}/${fields.informationTitle.validate.maxLength}`}</span>
                </Box>
              }
              {...register('title')}
            />
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '32px',
            padding: '16px 32px',
          }}
        >
          <Box
            sx={{
              height: '56px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Typography
              variant="body1"
              component="p"
              sx={{
                textAlign: ['right'],
                width: '130px',
              }}
            >
              配信日時*
            </Typography>
          </Box>
          <Box
            sx={{
              width: '335px',
            }}
          >
            <Controller
              control={control}
              name="start"
              render={({ field }) => (
                <RadioGroup
                  row
                  aria-labelledby="delivery-date-and-time"
                  sx={{
                    height: '56px',
                    mb: '8px',
                    px: '8px',
                  }}
                  {...field}
                >
                  <FormControlLabel
                    value="instantly"
                    control={<Radio />}
                    label="即時公開"
                    sx={{
                      flex: 1,
                    }}
                  />
                  <FormControlLabel
                    value="specify"
                    control={<Radio />}
                    label="日時を指定"
                    sx={{
                      flex: 1,
                    }}
                  />
                </RadioGroup>
              )}
            />

            <Controller
              control={control}
              name={'startDate'}
              render={({ field }) => (
                <MobileDateTimePicker
                  {...field}
                  format="YYYY/MM/DD HH:mm"
                  sx={{
                    width: '100%',
                  }}
                  disabled={watchStartValue === 'instantly'}
                  value={field.value ? dayjs(field.value) : null}
                />
              )}
            />
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '32px',
            padding: '16px 32px',
          }}
        >
          <Box
            sx={{
              height: '56px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Typography
              variant="body1"
              component="p"
              sx={{
                textAlign: ['right'],
                width: '130px',
              }}
            >
              終了日時*
            </Typography>
          </Box>
          <Box
            sx={{
              width: '335px',
            }}
          >
            <Controller
              control={control}
              name="end"
              render={({ field }) => (
                <RadioGroup
                  row
                  aria-labelledby="delivery-end-date-and-time"
                  sx={{
                    height: '56px',
                    mb: '8px',
                    px: '8px',
                  }}
                  {...field}
                >
                  <FormControlLabel
                    value="noset"
                    control={<Radio />}
                    label="なし"
                    sx={{
                      flex: 1,
                    }}
                  />
                  <FormControlLabel
                    value="specify"
                    control={<Radio />}
                    label="日時を指定"
                    sx={{
                      flex: 1,
                    }}
                  />
                </RadioGroup>
              )}
            />
            <Controller
              control={control}
              name={'endDate'}
              render={({ field }) => (
                <MobileDateTimePicker
                  {...field}
                  format="YYYY/MM/DD HH:mm"
                  sx={{
                    width: '100%',
                  }}
                  disabled={watchEndValue === 'noset'}
                  value={field.value ? dayjs(field.value) : null}
                />
              )}
            />
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '32px',
            padding: '16px 32px',
          }}
        >
          <Box
            sx={{
              height: '56px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Typography
              variant="body1"
              component="p"
              sx={{ textAlign: ['right'], width: '130px' }}
            >
              本文*
            </Typography>
          </Box>
          <Box
            sx={{
              flex: '1',
            }}
          >
            <TextField
              fullWidth
              id="userid"
              label=""
              type="text"
              multiline
              rows={4}
              variant="outlined"
              placeholder="入力してください"
              error={errors.title ? true : false}
              helperText={
                <Box
                  component="span"
                  sx={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  <span>{errors.body?.message}</span>
                  <span>{`${watchBodyValue.length}/${fields.informationBody.validate.maxLength}`}</span>
                </Box>
              }
              {...register('body')}
            />
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '32px',
            padding: '16px 32px',
          }}
        >
          <Box
            sx={{
              height: '56px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Typography
              variant="body1"
              component="p"
              sx={{
                textAlign: ['right'],
                width: '130px',
              }}
            >
              ステータス*
            </Typography>
          </Box>
          <Box
            sx={{
              width: '335px',
            }}
          >
            <Controller
              control={control}
              name="publishStatus"
              render={({ field }) => (
                <RadioGroup
                  row
                  aria-labelledby="delivery-date-and-time"
                  sx={{
                    height: '56px',
                    mb: '8px',
                    px: '8px',
                  }}
                  {...field}
                  onChange={(e, value) => field.onChange(parseInt(value, 10))}
                >
                  <FormControlLabel
                    value="1"
                    control={<Radio />}
                    label="公開"
                    sx={{
                      flex: 1,
                    }}
                  />
                  <FormControlLabel
                    value="2"
                    control={<Radio />}
                    label="非公開"
                    sx={{
                      flex: 1,
                    }}
                  />
                </RadioGroup>
              )}
            />
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            padding: '16px 32px',
          }}
        >
          <Button variant="outlined" color="tertiary" href="/notification">
            キャンセル
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit(handleClickInformationEdit)}
            disabled={!isDirty}
          >
            設定する
          </Button>
        </Box>
        {!isNewEdit && (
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
              color="warning"
              variant="text"
              startIcon={<DeleteIcon />}
              sx={{
                alignSelf: 'flex-start',
                marginTop: '72px',
              }}
              onClick={handleOpenDeleteModal}
            >
              削除
            </Button>
          </Box>
        )}
      </Card>
      {/* この情報を削除しますか？ */}
      <Modal
        open={openDeleteModal}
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
            maxWidth: '650px',
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '16px 24px 24px',
            gap: '8px',
          }}
        >
          <Typography
            id="modal-modal-title"
            variant="body1"
            component="h3"
            sx={{
              fontWeight: 'bold',
              mb: '8px',
              mt: '16px',
            }}
          >
            この情報を削除しますか？
          </Typography>
          <Box
            sx={{
              mt: '40px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                my: '8px',
              }}
            >
              <Typography
                variant="body1"
                textAlign={'right'}
                sx={{
                  width: '162px',
                  paddingRight: '16px',
                }}
              >
                タイトル
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: 600,
                  flex: 1,
                }}
              >
                {information?.title}
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                my: '8px',
              }}
            >
              <Typography
                variant="body1"
                textAlign={'right'}
                sx={{
                  width: '162px',
                  paddingRight: '16px',
                }}
              >
                配信日時
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: 600,
                  flex: 1,
                }}
              >
                {dayjs(information?.startDate).format('YYYY-MM-DD')}
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                my: '8px',
              }}
            >
              <Typography
                variant="body1"
                textAlign={'right'}
                sx={{
                  width: '162px',
                  paddingRight: '16px',
                }}
              >
                本文
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: 600,
                  flex: 1,
                }}
              >
                {information?.body}
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                my: '8px',
              }}
            >
              <Typography
                variant="body1"
                textAlign={'right'}
                sx={{
                  width: '162px',
                  paddingRight: '16px',
                }}
              >
                ステータス
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: 600,
                  flex: 1,
                }}
              >
                {getPublishStatus(information?.publishStatus)}
              </Typography>
            </Box>
          </Box>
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
              onClick={handleClickInformationDelete}
            >
              削除
            </Button>
          </Box>
        </Box>
      </Modal>
      {/* この情報で配信変更しますか？ */}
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
            maxWidth: '650px',
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '16px 24px 24px',
            gap: '8px',
          }}
        >
          <Typography
            id="modal-modal-title"
            variant="body1"
            component="h3"
            sx={{
              fontWeight: 'bold',
              mb: '8px',
              mt: '16px',
            }}
          >
            {isNewEdit
              ? 'この情報で配信設定しますか？'
              : 'この情報で配信変更しますか？'}
          </Typography>
          <Box
            sx={{
              mt: '40px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                my: '8px',
              }}
            >
              <Typography
                variant="body1"
                textAlign={'right'}
                sx={{
                  width: '162px',
                  paddingRight: '16px',
                }}
              >
                タイトル
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: 600,
                  flex: 1,
                }}
              >
                {getValues('title')}
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                my: '8px',
              }}
            >
              <Typography
                variant="body1"
                textAlign={'right'}
                sx={{
                  width: '162px',
                  paddingRight: '16px',
                }}
              >
                配信日時
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: 600,
                  flex: 1,
                }}
              >
                {getValues('start') === 'instantly'
                  ? '即時公開'
                  : dayjs(getValues('startDate')).format('YYYY-MM-DD')}
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                my: '8px',
              }}
            >
              <Typography
                variant="body1"
                textAlign={'right'}
                sx={{
                  width: '162px',
                  paddingRight: '16px',
                }}
              >
                本文
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: 600,
                  flex: 1,
                }}
              >
                {getValues('body')}
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                my: '8px',
              }}
            >
              <Typography
                variant="body1"
                textAlign={'right'}
                sx={{
                  width: '162px',
                  paddingRight: '16px',
                }}
              >
                ステータス
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: 600,
                  flex: 1,
                }}
              >
                {getValues('publishStatus')
                  ? getPublishStatus(getValues('publishStatus'))
                  : ''}
              </Typography>
            </Box>
          </Box>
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
            <Button
              variant="contained"
              onClick={handleClickInformationUpdate}
              disabled={isUpdatingInformation}
            >
              保存
            </Button>
          </Box>
        </Box>
      </Modal>
      {/* このユーザー情報に変更しますか？ */}
      {/* <Modal
        open={openSaveModal}
        onClose={handleCloseSaveModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"

      >
        <Box
          sx={{
            bgcolor: "#fff",
            borderRadius: "4px",
            boxShadow: "0px 11px 15px -7px rgba(0, 0, 0, 0.20), 0px 24px 38px 3px rgba(0, 0, 0, 0.14), 0px 9px 46px 8px rgba(0, 0, 0, 0.12)",
            width: "100%",
            maxWidth: "650px",
            position: "absolute" as "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            padding: "16px 24px 24px"
          }}>
          <Typography id="modal-modal-title" variant="body1" component="h3" sx={{ fontWeight: "bold" }} >
          このユーザー情報に変更しますか？
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: "8px" }} variant="caption" component="p">
          ※ 対象者に下記アカウント情報を連絡してください
          </Typography>
          <TableContainer component={Paper} sx={{ mt: "32px", borderRadius: 0, boxShadow: "none" }}>
            <Table sx={{ }} aria-label="simple table">
              <TableHead sx={{ backgroundColor: "rgba(0, 0, 0, 0.04)" }}>
                <TableRow>
                  <TableCell sx={{ p: "6px 16px" }}>ID</TableCell>
                  <TableCell sx={{ p: "6px 16px" }}>メールアドレス</TableCell>
                  <TableCell sx={{ p: "6px 16px" }}>パスワード</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell component="th" scope="row">xxxx</TableCell>
                  <TableCell>{mailaddress}</TableCell>
                  <TableCell><Input type="password" readOnly={true} disableUnderline={true} value={password} /></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "end",
              gap: "16px",
              mt: "24px"
            }}
          >
            <Button
              variant="outlined"
              color="tertiary"
              onClick={handleCloseSaveModal}
            >
              キャンセル
            </Button>
            <Button
              variant="contained"
              onClick={handleClickUserUpdate}
            >
            保存
            </Button>
          </Box>
        </Box>
      </Modal> */}
    </Box>
  )
}
