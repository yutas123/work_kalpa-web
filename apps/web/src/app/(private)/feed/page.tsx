'use client'

import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import AddFeedButton from '@kalpa-web/ui/web/Button/AddFeed'
import FeedDialog from '@kalpa-web/ui/web/Feed/Dialog/Feed'
import Nickname from '@kalpa-web/ui/web/Feed/Dialog/Nickname'
import FeedList from '@kalpa-web/ui/web/Feed/List'
import { Box, Container, Tab, Tabs, Typography } from '@mui/material'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useRouter } from 'next/navigation'
import React, { useCallback, useEffect, useMemo, useState } from 'react'

export default function PostFeed() {
  const router = useRouter()
  const auth = useAuth()
  const currentNickName = useMemo(
    () => auth.profile.nickName,
    [auth.profile.nickName]
  )
  const isMobile = useMediaQuery('(max-width:768px)')
  const [activeTabId, setTabId] = React.useState(0)
  const tabId = Object.freeze({
    ALL: 0,
    LIKE: 1,
  })

  //  ニックネーム登録誘導ダイアログ設定
  const [openNicknameDialog, setNicknameDialogOpen] = useState(false)
  const handleNicknameDialogOpen = () => {
    setNicknameDialogOpen(true)
  }
  const handleNicknameDialogClose = () => {
    setNicknameDialogOpen(false)
  }

  //  投稿ダイアログフォーム設定
  const [openFormDialog, setFormDialogOpen] = useState(false)
  const handleFormDialogOpen = () => {
    setFormDialogOpen(true)
  }

  const handleFeedPost = useCallback(() => {
    if (currentNickName) {
      handleFormDialogOpen()
    } else {
      handleNicknameDialogOpen()
    }
  }, [currentNickName])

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
      <Nickname
        openDialog={openNicknameDialog}
        handleDialogClose={handleNicknameDialogClose}
      />
      <FeedDialog
        open={openFormDialog}
        onClose={() => setFormDialogOpen(false)}
      />
      <Typography
        variant="h5"
        component="h1"
        sx={{
          fontWeight: '700',
          textAlign: 'center',
        }}
      >
        投稿フィード
      </Typography>
      <Box
        maxWidth="md"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          m: '0 auto',
          gap: '24px',
          mt: { xs: '30px', sm: '40px' },
          position: 'relative !important',
          width: { md: '533px' },
        }}
      >
        <Tabs
          value={activeTabId}
          onChange={(e, value) => setTabId(value)}
          sx={{
            width: {
              sm: '100vw',
              md: '100%',
            },
            '& .MuiTabs-indicator': {
              backgroundColor: '#DB0032',
            },
            '& .Mui-selected': {
              color: '#DB0032 !important',
            },
          }}
          variant="fullWidth"
          centered
        >
          <Tab label="すべて" />
          <Tab label="いいね" />
        </Tabs>

        {tabId.ALL === activeTabId ? (
          <FeedList key="all" type="all" />
        ) : (
          <FeedList key="likes" type="liked-feeds" />
        )}
        <AddFeedButton onClick={handleFeedPost} isMobile={isMobile} />
      </Box>
    </Container>
  )
}
