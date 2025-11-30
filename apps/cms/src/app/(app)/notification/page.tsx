'use client'

import useInformationList from '@kalpa-web/core/hooks/admin/useInformationList'
import PageHeading from '@kalpa-web/ui/cms/PageHeading'
import { useSnackbar } from '@kalpa-web/ui/cms/Provider/Snackbar'
import SectionHeading from '@kalpa-web/ui/cms/SectionHeading'
import CloseIcon from '@mui/icons-material/Close'
import EditIcon from '@mui/icons-material/Edit'
import FileDownloadIcon from '@mui/icons-material/FileDownload'
import Search from '@mui/icons-material/Search'
import {
  Button,
  Card,
  CardContent,
  FormControl,
  IconButton,
  InputAdornment,
  OutlinedInput,
  Pagination,
  Typography,
} from '@mui/material'
import Box from '@mui/material/Box'
import NativeSelect from '@mui/material/NativeSelect'
import {
  DataGrid,
  GridColDef,
  gridPageCountSelector,
  gridPageSelector,
  GridRowsProp,
  useGridApiContext,
  useGridApiRef,
  useGridSelector,
} from '@mui/x-data-grid'
import dayjs from 'dayjs'
import { useRouter } from 'next/navigation'
import React, { ChangeEvent, useRef, useState } from 'react'

// 1ページに表示する項目数
const MAX_PAGE_SIZE = 10

export default function NotificationPage() {
  const router = useRouter()
  const { informationList } = useInformationList()
  const { openSnackbar } = useSnackbar()
  const [paginationModel, setPaginationModel] = React.useState({
    pageSize: MAX_PAGE_SIZE,
    page: 0,
  })
  const [
    isShowFilterKeywordInputResetButton,
    setisShowFilterKeywordInputResetButton,
  ] = useState(false)
  const [filterKeywords, setFilterKeywords] = useState<string[]>([])
  const filterKeywordInputRef = useRef<HTMLInputElement | null>(null)
  const [filterStatus, setStatus] = useState<string>()
  const apiRef = useGridApiRef()
  const rows: GridRowsProp<Information> = informationList
  const columns: GridColDef[] = [
    {
      field: 'startDate',
      headerName: '配信日',
      width: 100,
      valueGetter: (params: { value: string }) =>
        params.value ? dayjs(params.value).format('YYYY-MM-DD') : '',
    },
    {
      field: 'title',
      headerName: 'タイトル',
      // minWidth: 179,
      flex: 1,
    },
    {
      field: 'body',
      headerName: '内容',
      // minWidth: 415,
      flex: 415 / 179,
    },
    {
      field: 'publishStatus',
      headerName: 'ステータス',
      width: 100,
      valueGetter: (params: { value: number }) => {
        // FIXME: 型定義
        switch (params.value) {
          case 1:
            return '公開中'
          case 2:
            return '非公開'
          case 3:
            return '公開待ち'
          case 4:
            return '公開期間終了'
          default:
            return ''
        }
      },
    },
    // 編集ボタン
    {
      field: 'editBtn',
      headerName: '',
      sortable: false,
      width: 90,
      disableExport: true,
      // renderCell: (params) => <Button variant="contained" color="primary">詳細</Button>
      renderCell: (params) => (
        <Button
          onClick={(e) => handleClickEdit(e, params.row)}
          variant="outlined"
          size="small"
          startIcon={<EditIcon />}
        >
          編集
        </Button>
      ),
    },
  ]

  const handleEnterSearchTextConfirm = (event: React.KeyboardEvent) => {
    confirmSearchFilterKeyword()
  }

  const handleChangeSearchText = () => {
    const input = filterKeywordInputRef.current?.value || ''
    setisShowFilterKeywordInputResetButton(input.length > 0)
  }

  const handleClickClearSearchTextButton = () => {
    if (filterKeywordInputRef.current?.value) {
      filterKeywordInputRef.current.value = ''
      setisShowFilterKeywordInputResetButton(false)
      confirmSearchFilterKeyword()
    }
  }

  const handleClickSearch = () => {
    confirmSearchFilterKeyword()
  }

  const handleClickCSVDownload = () => {
    apiRef.current.exportDataAsCsv()
    openSnackbar('CSV出力が完了しました', 'success')
  }

  const handleClickEdit = (event: React.MouseEvent, row: Information) => {
    console.log(row)
    const id = row.id
    // FIXME: useSearchParamsを使う
    // TODO: クエリパラメタはidで良いのか再検討
    router.push(`/notification/edit?id=${id}`)
  }

  const confirmSearchFilterKeyword = () => {
    const input = filterKeywordInputRef.current?.value || ''
    const keywords = input.split(' ')
    setFilterKeywords(keywords)
  }

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const select = event.target.value || ''
    setStatus(select)
  }

  const PaginationFooter = () => {
    const apiContext = useGridApiContext()
    const page = useGridSelector(apiContext, gridPageSelector)
    const pageCount = useGridSelector(apiContext, gridPageCountSelector)
    return (
      pageCount > 1 && (
        <Box sx={{ pt: '16px', display: 'flex', justifyContent: 'center' }}>
          <Pagination
            count={pageCount}
            showFirstButton
            showLastButton
            shape="rounded"
            color="primary"
            page={page + 1}
            onChange={(event, value) => {
              apiContext.current.setPage(value - 1)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </Box>
      )
    )
  }

  const NoResultsOverLay = () => {
    return (
      <Box
        sx={{
          width: '100%',
          py: '24px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderBottom: '1px solid rgba(224, 224, 224, 1)',
        }}
      >
        <Typography component="p" variant="body2">
          該当する情報がありません
        </Typography>
      </Box>
    )
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <PageHeading>お知らせ配信管理</PageHeading>
      <Card
        sx={{
          m: '24px',
          flexGrow: 1,
          background: '#fff',
          boxShadow: 'none',
        }}
      >
        <SectionHeading>通知一覧</SectionHeading>
        <Box>
          {rows.length ? (
            <>
              <CardContent
                sx={{ py: 0, display: 'flex', justifyContent: 'space-between' }}
              >
                <Box>
                  <FormControl sx={{ width: '326px' }} variant="outlined">
                    <OutlinedInput
                      endAdornment={
                        isShowFilterKeywordInputResetButton && (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={handleClickClearSearchTextButton}
                              edge="end"
                            >
                              <CloseIcon />
                            </IconButton>
                          </InputAdornment>
                        )
                      }
                      sx={{ width: '326px' }}
                      size="small"
                      placeholder="検索キーワードを入力して下さい"
                      inputRef={filterKeywordInputRef}
                      onKeyDown={(e) => {
                        if (e.keyCode === 13) {
                          // エンターキー押下時の処理
                          handleEnterSearchTextConfirm(e)
                        }
                      }}
                      onChange={handleChangeSearchText}
                    />
                  </FormControl>
                  <Button
                    color="tertiary"
                    size="large"
                    startIcon={<Search />}
                    sx={{ ml: '8px' }}
                    onClick={handleClickSearch}
                  >
                    検索
                  </Button>
                  <FormControl
                    variant="standard"
                    sx={{
                      m: '1',
                      ml: '8px',
                      minWidth: '120px',
                      '& .MuiSelect-root': {
                        marginTop: '0',
                      },
                    }}
                  >
                    <NativeSelect
                      defaultValue=""
                      inputProps={{
                        name: 'age',
                      }}
                      onChange={handleChange}
                    >
                      <option value="">全て表示</option>
                      <option value={'公開中'}>公開中</option>
                      <option value={'非公開'}>非公開</option>
                      <option value={'公開待ち'}>公開待ち</option>
                      <option value={'公開期間終了'}>公開期間終了</option>
                    </NativeSelect>
                  </FormControl>
                </Box>
                <Box>
                  <Button
                    color="tertiary"
                    size="medium"
                    variant="outlined"
                    startIcon={<FileDownloadIcon />}
                    sx={{ ml: '8px', mr: '10px' }}
                    onClick={handleClickCSVDownload}
                  >
                    CSVダウンロード
                  </Button>
                </Box>
              </CardContent>
              <Box
                sx={{
                  px: '16px',
                  pb: '16px',
                  width: '100%',
                  minHeight: '600px',
                }}
              >
                <DataGrid
                  autoHeight={true}
                  rows={rows}
                  columns={columns}
                  filterModel={{
                    items: [
                      {
                        field: 'publishStatus',
                        operator: 'equals',
                        value: filterStatus,
                      },
                    ],
                    quickFilterValues: filterKeywords,
                  }}
                  disableRowSelectionOnClick={true}
                  columnHeaderHeight={36}
                  paginationModel={paginationModel}
                  onPaginationModelChange={setPaginationModel}
                  disableColumnMenu={true}
                  sx={{
                    border: 'none',
                    mt: '16px',
                    borderRadius: 0,
                    boxShadow: 'none',
                    '& .MuiDataGrid-columnHeaders': {
                      backgroundColor: 'rgba(0, 0, 0, 0.04)',
                    },
                    '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within, & .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within':
                      {
                        outline: 'none',
                      },
                    '& .MuiDataGrid-columnHeader:hover': {
                      backgroundColor: '#00000014',
                    },
                    '& .MuiDataGrid-row:hover, & .MuiDataGrid-row.Mui-hovered':
                      {
                        backgroundColor: 'inherit',
                      },
                    '& .MuiDataGrid-iconButtonContainer': {
                      display: 'none',
                    },
                  }}
                  apiRef={apiRef}
                  slots={{
                    footer: PaginationFooter,
                    noResultsOverlay: NoResultsOverLay,
                  }}
                />
              </Box>
            </>
          ) : (
            <Box
              sx={{
                width: '100%',
                height: '600px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderBottom: '1px solid rgba(224, 224, 224, 1)',
              }}
            >
              <Typography component="p" variant="body2">
                該当する情報がありません
              </Typography>
            </Box>
          )}
        </Box>
      </Card>
    </Box>
  )
}
