'use client'

import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import HeaderMenu from '@kalpa-web/ui/cms/HeaderMenu'
import { useSnackbar } from '@kalpa-web/ui/cms/Provider/Snackbar'
import { AccountCircle } from '@mui/icons-material'
import { AppBar, Box, Divider, IconButton, Toolbar } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function Header() {
  const router = useRouter()
  const auth = useAuth()
  const { openSnackbar } = useSnackbar()
  const [isPendingLogout, setisPendingLogout] = useState(false)

  const handleClickLogout = async () => {
    const result = await auth.signOut()

    if (result.isSuccess) {
      setisPendingLogout(true)
    } else {
      openSnackbar('ERROR Sign Out: ' + result.message, 'error')
    }

    setisPendingLogout(false)
  }

  useEffect(() => {
    if (!auth.isLoading && !auth.isLogin && isPendingLogout) {
      router.push('/login')
    }
  }, [router, auth, isPendingLogout])

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: 'calc(100% - 256px)',
        ml: '256px',
        background: '#fff',
        color: '#0000008f',
      }}
    >
      <Toolbar>
        <Box sx={{ ml: 'auto' }}>
          <IconButton
            size="large"
            aria-label="account of current user"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            color="inherit"
          >
            <AccountCircle />
          </IconButton>
          <HeaderMenu isLogin={auth.isLogin} onLogout={handleClickLogout} />
        </Box>
      </Toolbar>
      <Divider />
    </AppBar>
  )
}
