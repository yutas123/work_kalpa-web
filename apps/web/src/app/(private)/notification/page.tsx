'use client'

import useInformationList from '@kalpa-web/core/hooks/service/useInformationList'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { Box, Container, Link, List, ListItem, Typography } from '@mui/material'
import Pagination from '@mui/material/Pagination'
import dayjs from 'dayjs'
import { useRouter } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'

export default function NotificationPage() {
  const router = useRouter()
  const auth = useAuth()
  // startDateをDate型に変換してsortする
  const { informationList } = useInformationList()
  const getData = informationList.sort(
    (a, b) => Date.parse(b.startDate) - Date.parse(a.startDate)
  )
  // 1ページに表示する項目数
  const MAX_PAGE_SIZE = 10
  // ページ番号
  const [page, setPage] = useState(1)
  // ページ数
  const pageCount = Math.ceil(getData.length / MAX_PAGE_SIZE)
  // 表示データ
  const displayedItems = getData.slice(
    (page - 1) * MAX_PAGE_SIZE,
    page * MAX_PAGE_SIZE
  )
  // スクロール位置セット
  const targetRef = useRef<HTMLDivElement | null>(null)
  // ページネーションクリック
  const handleChange = (
    event: React.ChangeEvent<unknown>,
    index: number
  ): void => {
    setPage(index)
    if (!targetRef.current) return
    targetRef.current.scrollIntoView({ behavior: 'instant' })
  }
  // ログイン判定
  useEffect(() => {
    if (!auth.isLoading && !auth.isLogin) {
      router.push('/')
    }
  }, [auth.isLoading, auth.isLogin, router])
  return (
    <Container
      ref={targetRef}
      sx={{
        m: '0 auto',
        pt: { xs: '36px', sm: '56px' },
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
        お知らせ
      </Typography>
      <Box
        maxWidth="md"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '32px',
          m: '0 auto',
          '& + .MuiBox-root': {
            mt: '16px',
          },
        }}
      >
        {getData.length ? (
          <>
            <List
              sx={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <ListItem
                sx={{
                  display: { sm: 'none', md: 'flex' },
                  flexDirection: 'row',
                  justifyContent: 'left',
                  gap: '16px',
                  padding: '1rem .5rem',
                  borderBottom: 'solid',
                  borderColor: 'grey.300',
                }}
              >
                <Typography
                  variant="body1"
                  component="span"
                  sx={{
                    width: '8rem',
                  }}
                >
                  日付
                </Typography>
                <Typography
                  variant="body1"
                  component="span"
                  sx={{
                    flex: '1 1 0%',
                  }}
                >
                  内容
                </Typography>
              </ListItem>
              {displayedItems.map((val) => {
                return (
                  <ListItem
                    key={val.id}
                    sx={{
                      display: 'flex',
                      flexDirection: { sm: 'column', md: 'row' },
                      gap: { sm: '6px', md: '16px' },
                      alignItems: 'baseline',
                      justifyContent: 'left',
                      padding: '1rem .5rem',
                      borderBottom: 'solid',
                      borderColor: 'grey.300',
                    }}
                  >
                    <Box
                      sx={{
                        width: '8rem',
                      }}
                    >
                      <Typography
                        variant="body1"
                        component="span"
                        sx={{
                          display: 'block',
                        }}
                      >
                        {' '}
                        {dayjs(val.startDate).format('YYYY/MM/DD')}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        flex: '1 1 0%',
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        <Link
                          href={'./detail/?id=' + val.id}
                          color="inherit"
                          underline="hover"
                        >
                          {val.title}
                        </Link>
                      </Typography>
                      <Typography>
                        {val.body.length > 30 ? (
                          <>{val.body.slice(0, 30)}...</>
                        ) : (
                          <>{val.body}</>
                        )}
                      </Typography>
                    </Box>
                  </ListItem>
                )
              })}
            </List>
            <Pagination
              count={pageCount}
              page={page}
              showFirstButton
              showLastButton
              onChange={handleChange}
              color="primary"
              size="large"
              variant="outlined"
            />
          </>
        ) : (
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              mt: { xs: '30px', sm: '40px' },
            }}
          >
            <Typography variant="body2">お知らせはまだありません。</Typography>
          </Box>
        )}
      </Box>
    </Container>
  )
}
