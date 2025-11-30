'use client'

import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import Logo from '@kalpa-web/ui/Logo'
import Hamburger from '@kalpa-web/ui/web/Hamburger'
import HeaderMenu from '@kalpa-web/ui/web/HeaderMenu'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
import { Box, Theme, useMediaQuery } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const menu = [
  {
    name: 'Services',
    link: '/',
  },
  {
    name: 'Work',
    link: '/',
  },
  {
    name: 'News',
    link: '/notification',
  },
  {
    name: 'Feed',
    link: '/feed',
  },
]

export interface HeaderProps {
  isShowMenu?: boolean
}

const Header = ({ isShowMenu = true }: HeaderProps) => {
  const theme = useTheme<Theme>()
  const matches = useMediaQuery((theme: Theme) => theme.breakpoints.up('md'))
  const router = useRouter()
  const auth = useAuth()
  const { openSnackbar } = useSnackbar()

  const [isPendingLogout, setisPendingLogout] = useState(false)

  const handleClickLogin = () => {
    router.push('/login')
  }
  const handleClickLogout = async () => {
    const result = await auth.signOut()
    if (result.isSuccess) {
      setisPendingLogout(true)
    } else {
      openSnackbar('error sign-out : ' + result.message, 'error')
    }
    setisPendingLogout(false)
  }

  useEffect(() => {
    if (!auth.isLoading && !auth.isLogin && isPendingLogout) {
      router.push('/login')
    }
  }, [router, auth, isPendingLogout])

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: ['0', '0', '20px', '40px'],
        alignItems: 'center',
        width: '100%',
        height: '84px',
        position: 'fixed',
        top: 0,
        left: 0,
        pl: ['16px', '16px', '32px'],
        pr: ['16px', '16px', '24px'],
        backgroundColor: '#fff',
        boxShadow:
          '0px 2px 16px 0px rgba(0, 0, 0, 0.03), 0px 2px 1px 0px rgba(0, 0, 0, 0.03)',
        zIndex: '100',
      }}
    >
      <Box
        sx={{
          width: ['78px', '78px', '110px'],
          flexShrink: 0,
        }}
      >
        <Logo color={theme.palette.primary.main} />
      </Box>
      {isShowMenu &&
        (matches ? (
          <HeaderMenu
            menu={menu}
            isLogin={auth.isLogin}
            onLogin={handleClickLogin}
            onLogout={handleClickLogout}
          />
        ) : (
          <Hamburger
            menu={menu}
            isLogin={auth.isLogin}
            onLogin={handleClickLogin}
            onLogout={handleClickLogout}
          />
        ))}
    </Box>
  )
}

export default Header
