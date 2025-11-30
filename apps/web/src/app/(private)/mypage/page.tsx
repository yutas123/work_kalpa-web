'use client'

import { Unstable_Popup as BasePopup } from '@mui/base/Unstable_Popup'
import { Create, Settings } from '@mui/icons-material'
import {
  Box,
  Button,
  Container,
  Divider,
  Link,
  MenuItem,
  MenuList,
  Typography,
} from '@mui/material'
import React, { useEffect, useMemo } from 'react'
// TODO: @mui/base has been deprecated and has been replaced by Base UI. We strongly recommend using the Base UI Popover component instead.
// import { Popover as BasePopup } from "@base-ui-components/react/popover"
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import Avatar from '@kalpa-web/ui/Avatar'
import FeedList from '@kalpa-web/ui/web/Feed/List'
import { useRouter } from 'next/navigation'

export default function Mypage() {
  const router = useRouter()
  const auth = useAuth()
  const userName = useMemo(() => auth.profile.nickName, [auth.profile.nickName])
  const loginUserImageUrl = useMemo(
    () => auth.profile.imageUrl || '',
    [auth.profile.imageUrl]
  )

  const [popupAnchor, setAnchor] = React.useState<null | HTMLElement>(null)
  const popupClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchor(popupAnchor ? null : event.currentTarget)
  }
  const popupOpen = Boolean(popupAnchor)
  const popupId = popupOpen ? 'simple-popper' : undefined

  useEffect(() => {
    if (!auth.isLoading && !auth.isLogin) {
      router.push('/')
    }
  }, [auth.isLoading, auth.isLogin, router])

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
          gap: '20px',
          mt: { xs: '30px', sm: '40px' },
        }}
      >
        <Avatar imageUrl={loginUserImageUrl} />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'cneter',
            alignItems: 'center',
          }}
        >
          <Typography
            variant="body1"
            sx={{
              width: 1,
              fontWeight: '400',
            }}
          >
            {userName}
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            gap: '6px',
            justifyContent: 'cneter',
            alignItems: 'center',
            width: { sm: '100%', md: 'auto' },
          }}
        >
          <Button
            href="/mypage/profile"
            variant="outlined"
            size="large"
            sx={{
              width: '100%',
            }}
            startIcon={<Create />}
          >
            プロフィール編集
          </Button>
          <Button
            aria-describedby={popupId}
            sx={{
              minWidth: 'auto',
              transition: 'all 150ms ease',
              cursor: 'pointer',
              p: '0',
              background: '#FFF',
              border: 'none',
              position: { sm: 'absolute', md: 'relative' },
              right: { sm: '24px', md: '0px' },
              top: { sm: '210px', md: '0px' },
              '&:hover': {
                background: '#FFF',
              },
            }}
            onClick={popupClick}
          >
            <Settings
              sx={{
                color: 'rgba(0, 0, 0, .56)',
              }}
            />
          </Button>
          <BasePopup
            id={popupId}
            open={popupOpen}
            anchor={popupAnchor}
            placement={'right-start'}
          >
            <MenuList
              sx={{
                width: 'max-content',
                m: '8px',
                borderRadius: '8px',
                backgroundColor: '#fff',
                boxShadow: '0px 4px 8px rgb(0, 0, 0, 0.1)',
                'z-index': '1',
              }}
            >
              <MenuItem>
                <Link
                  href="/mypage/mailaddress"
                  color="text.primary"
                  underline="none"
                >
                  メールアドレス変更
                </Link>
              </MenuItem>
              <Divider />
              <MenuItem>
                <Link
                  href="/mypage/password"
                  color="text.primary"
                  underline="none"
                >
                  パスワード変更
                </Link>
              </MenuItem>
            </MenuList>
          </BasePopup>
        </Box>
        {userName && <FeedList type="my-feeds" cognitoUserName={userName} />}
      </Box>
    </Container>
  )
}
