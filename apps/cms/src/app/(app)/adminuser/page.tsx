'use client'

import useUserList from '@kalpa-web/core/hooks/admin/useUserList'
import PageHeading from '@kalpa-web/ui/cms/PageHeading'
import { useSnackbar } from '@kalpa-web/ui/cms/Provider/Snackbar'
import SectionHeading from '@kalpa-web/ui/cms/SectionHeading'
import AddIcon from '@mui/icons-material/Add'
import CloseIcon from '@mui/icons-material/Close'
import EditIcon from '@mui/icons-material/Edit'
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
import { useRouter } from 'next/navigation'
import React, { useRef, useState } from 'react'

// 1ページに表示する項目数
const MAX_PAGE_SIZE = 10

export default function AdminPage() {
  const router = useRouter()
  const { userList } = useUserList()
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
  const filterKeywordInputRef = useRef<HTMLInputElement>(null)
  const apiRef = useGridApiRef()
  const rows: GridRowsProp<User> = userList
  const columns: GridColDef[] = [
    {
      field: 'userid',
      headerName: 'ID',
      width: 120, //256
      renderCell: (params) => 'xxxx',
    },
    {
      field: 'name',
      headerName: '名前',
      width: 248,
      renderCell: (params) => 'xxxx',
    },
    {
      field: 'mailaddress',
      headerName: 'メールアドレス',
      minWidth: 256,
      flex: 1,
    },
    // 編集ボタン
    {
      field: 'editBtn',
      headerName: '',
      sortable: false,
      width: 90,
      disableExport: true,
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

  const handleNew = () => {
    router.push('/adminuser/new')
  }

  const handleClickEdit = (event: React.MouseEvent, row: User) => {
    console.log(row)
    const id = row.userid
    // FIXME: useSearchParamsを使う
    // TODO: クエリパラメタはuseridで良いのか再検討
    router.push(`/adminuser/edit?id=${id}`)
  }

  const confirmSearchFilterKeyword = () => {
    const input = filterKeywordInputRef.current?.value || ''
    const keywords = input.split(' ')
    setFilterKeywords(keywords)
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
          該当するユーザー情報がありません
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
      <PageHeading>管理アカウント</PageHeading>
      <Card
        sx={{
          m: '24px',
          flexGrow: 1,
          background: '#fff',
          boxShadow: 'none',
        }}
      >
        <SectionHeading>管理アカウント一覧</SectionHeading>
        <Box>
          {rows.length ? (
            <>
              <CardContent
                sx={{ py: 0, display: 'flex', justifyContent: 'space-between' }}
              >
                <Box>
                  <FormControl sx={{ width: '326px' }} variant="outlined">
                    <OutlinedInput
                      id="searchInput"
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
                      placeholder="ID又はメールアドレスを入力して下さい"
                      inputRef={filterKeywordInputRef}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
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
                </Box>
                <Box>
                  <Button
                    color="tertiary"
                    size="medium"
                    variant="outlined"
                    startIcon={<AddIcon />}
                    sx={{ ml: '8px', mr: '10px' }}
                    onClick={handleNew}
                  >
                    管理アカウント新規追加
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
                  rows={rows}
                  columns={columns}
                  filterModel={{
                    items: [],
                    quickFilterValues: filterKeywords,
                  }}
                  disableRowSelectionOnClick={true}
                  columnHeaderHeight={36}
                  paginationModel={paginationModel}
                  onPaginationModelChange={setPaginationModel}
                  disableColumnMenu={true}
                  sx={{
                    height: 'auto',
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
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                borderBottom: '1px solid rgba(224, 224, 224, 1)',
              }}
            >
              <Typography component="p" variant="body2">
                ユーザー情報がありません
              </Typography>
              <Button
                size="medium"
                variant="contained"
                endIcon={<AddIcon />}
                sx={{ mt: '40px' }}
                onClick={handleNew}
              >
                管理アカウント新規追加
              </Button>
            </Box>
          )}
        </Box>
      </Card>
    </Box>
  )
}
