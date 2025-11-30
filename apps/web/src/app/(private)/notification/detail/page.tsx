'use client'

import useInformationDetail from '@kalpa-web/core/hooks/service/useInformationDetail'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import { ArrowBackIosNew } from '@mui/icons-material'
import { Box, Container, Link, Typography } from '@mui/material'
import dayjs from 'dayjs'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useEffect } from 'react'

function NotificationDetailContent() {
  const router = useRouter()
  const auth = useAuth()
  // パラメータ取得
  const id: string = useSearchParams().get('id') || ''
  if (!id) {
    router.push('/notification')
  }
  // データ取得
  const information = useInformationDetail(Number(id)).information
  // ログイン判定
  useEffect(() => {
    if (!auth.isLoading && !auth.isLogin) {
      router.push('/')
    }
  }, [auth.isLoading, auth.isLogin, router])

  return (
    <>
      {information ? (
        <>
          <Typography
            variant="h5"
            component="h1"
            sx={{
              fontWeight: '700',
              textAlign: { sm: 'left', md: 'center' },
            }}
          >
            {information.title}
          </Typography>
          <Box
            maxWidth="md"
            sx={{
              width: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '32px',
              margin: '0 auto',
              mt: { xs: '30px', sm: '40px' },
              '& + .MuiBox-root': {
                mt: '16px',
              },
            }}
          >
            <Box
              sx={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '20px',
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  width: 1,
                  fontWeight: '400',
                  textAlign: 'right',
                }}
              >
                {dayjs(information.startDate).format('YYYY/MM/DD')}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  width: '100%',
                  fontWeight: '400',
                }}
              >
                {information.body}
              </Typography>
            </Box>
          </Box>
        </>
      ) : (
        <>
          <Typography
            variant="h5"
            component="h1"
            sx={{
              fontWeight: '700',
              textAlign: 'center',
            }}
          >
            Error!!
          </Typography>
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              mt: { xs: '30px', sm: '40px' },
            }}
          >
            <Typography variant="body2">
              該当のお知らせは登録されていません。
            </Typography>
          </Box>
        </>
      )}
    </>
  )
}

export default function NotificationDetailPage() {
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
        href="/notification"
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

      {/* usePraramsを使うコンポーネントはSuspenseでコンテンツをラップ必須 */}
      <Suspense fallback={<Typography>Loading...</Typography>}>
        <NotificationDetailContent />
      </Suspense>
    </Container>
  )
}
