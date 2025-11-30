'use client'

import type { HeaderMenuProps } from '@kalpa-web/ui/web/HeaderMenu'
import { Notifications } from '@mui/icons-material'
import CloseIcon from '@mui/icons-material/Close'
import MenuIcon from '@mui/icons-material/Menu'
import {
  Box,
  Divider,
  Drawer,
  IconButton,
  Link,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material'
import React, { useState } from 'react'

const Hamburger = ({ menu, isLogin, onLogin, onLogout }: HeaderMenuProps) => {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const toggleDrawer =
    (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event.type === 'keydown' &&
        ((event as React.KeyboardEvent).key === 'Tab' ||
          (event as React.KeyboardEvent).key === 'Shift')
      ) {
        return
      }
      setDrawerOpen(open)
    }

  return (
    <>
      <Box>
        <IconButton
          aria-label="notification"
          color="primary"
          sx={{ color: '#0000008F' }}
        >
          <Notifications />
        </IconButton>
        <IconButton
          color="inherit"
          aria-label="menu"
          onClick={toggleDrawer(!drawerOpen)}
        >
          {drawerOpen ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </Box>
      <Drawer
        anchor="top"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        hideBackdrop={true}
        elevation={0}
        transitionDuration={0}
        sx={{
          top: '84px',
          '.MuiPaper-root': {
            width: 1,
            height: 'calc(100vh - 84px)',
            top: '84px',
          },
        }}
      >
        <Divider />
        <List>
          {menu.map((item, index) => (
            <ListItem key={item.name} disablePadding>
              <Link
                href={item.link}
                sx={{ width: '100%' }}
                underline="none"
                color="textPrimary"
              >
                <ListItemButton>
                  <ListItemText
                    primary={item.name}
                    sx={{ textAlign: 'center' }}
                    primaryTypographyProps={{ fontWeight: 'bold' }}
                  />
                </ListItemButton>
              </Link>
            </ListItem>
          ))}
          {isLogin && (
            <ListItem key="mypage" disablePadding>
              <Link
                href="/mypage"
                sx={{ width: '100%' }}
                underline="none"
                color="textPrimary"
              >
                <ListItemButton>
                  <ListItemText
                    sx={{ textAlign: 'center' }}
                    primaryTypographyProps={{ fontWeight: 'bold' }}
                  >
                    マイページ
                  </ListItemText>
                </ListItemButton>
              </Link>
            </ListItem>
          )}
          {isLogin ? (
            <ListItem key="login" disablePadding>
              <ListItemButton onClick={onLogin}>
                <ListItemText
                  sx={{ textAlign: 'center' }}
                  primaryTypographyProps={{ fontWeight: 'bold' }}
                >
                  ログアウト
                </ListItemText>
              </ListItemButton>
            </ListItem>
          ) : (
            <ListItem key="login" disablePadding>
              <ListItemButton onClick={onLogin}>
                <ListItemText
                  sx={{ textAlign: 'center' }}
                  primaryTypographyProps={{ fontWeight: 'bold' }}
                >
                  ログイン
                </ListItemText>
              </ListItemButton>
            </ListItem>
          )}
        </List>
      </Drawer>
    </>
  )
}

export default Hamburger
