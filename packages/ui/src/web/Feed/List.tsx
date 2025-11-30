'use client'
import useFeedList, {
  type FeedListType,
} from '@kalpa-web/core/hooks/service/useFeedList'
import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'
import { useDebounceValue } from '@kalpa-web/core/hooks/useDebounceValue'
import { useIntersectionObserver } from '@kalpa-web/core/hooks/useIntersectionObserver'
import Feed from '@kalpa-web/ui/web/Feed'
import DeleteDialog from '@kalpa-web/ui/web/Feed/Dialog/Delete'
import type { PostDialogProps } from '@kalpa-web/ui/web/Feed/Dialog/Feed'
import FeedDialog from '@kalpa-web/ui/web/Feed/Dialog/Feed'
import Loader from '@kalpa-web/ui/web/Feed/Loader'
import Toolbar from '@kalpa-web/ui/web/Feed/Toolbar'
import { Box, Typography } from '@mui/material'
import React, { useEffect, useMemo, useState } from 'react'

export interface FeedProps {
  type: FeedListType
  cognitoUserName?: string
}

const FeedList: React.FC<FeedProps> = ({ type, cognitoUserName }) => {
  const { $api } = useApiClient()
  const { isIntersecting, ref: loadingContainer } = useIntersectionObserver({
    threshold: 0.5,
  })
  const [page, setPage] = useDebounceValue(0, 500)
  const {
    feedList,
    isFeedLastPage,
    isLoading: isLoadingFeed,
  } = useFeedList(
    type,
    {
      pagerNumCurrent: page,
    },
    cognitoUserName
  )
  const [allFeedList, setAllFeedList] = useState<Schemas['Feed'][]>([])
  // 投稿削除処理
  const { mutateAsync: deleteFeed } = $api.useMutation(
    'delete',
    '/api/service/v1/me/feeds/{feedId}'
  )
  const [popUpAnchor, setPopUpAnchor] = useState<null | HTMLElement>(null)
  const [popUpId, setPopUpId] = useState<number | null>(null)

  const handleTogglePopup = (
    event: React.MouseEvent<HTMLElement>,
    id: number
  ) => {
    const isSamePopup = id === popUpId
    setPopUpAnchor(
      isSamePopup
        ? popUpAnchor
          ? null
          : event.currentTarget
        : event.currentTarget
    )
    setPopUpId(isSamePopup ? (popUpAnchor ? null : id) : id)
  }

  const open = Boolean(popUpAnchor)

  /**
   * 削除確認ダイアログの表示制御
   */
  const [openDeleteDialog, setDeleteDialogOpen] = useState(false)
  const handleDeleteDialogOpen = () => setDeleteDialogOpen(true)
  const handleDeleteDialogClose = () => {
    setDeleteDialogOpen(false)
    setPopUpAnchor(null)
    setPopUpId(null)
  }
  const handleFeedDelete = async () => {
    if (popUpId)
      deleteFeed({
        params: {
          path: { feedId: String(popUpId) },
        },
      })
    handleDeleteDialogClose()
    // todo: [2024/08/21 PIVOT Nakayama Daigo] 削除後に再度フィードを読み込む
  }
  /**
   * 編集ダイアログの表示制御
   */
  const [openEditDialog, setEditDialogOpen] = useState(false)
  const handleEditDialogOpen = () => setEditDialogOpen(true)
  const handleEditDialogClose = () => {
    setEditDialogOpen(false)
    setPopUpAnchor(null)
    setPopUpId(null)
  }
  /**
   * 編集する投稿のデータ
   */
  const popUpMediaList: PostDialogProps['currentMediaList'] = useMemo(() => {
    if (popUpId) {
      const feed = allFeedList.find((feed) => feed.id === popUpId)
      if (feed && feed.imageUrl && feed.imageUrl.length > 0) {
        return feed.imageUrl.map((url, index) => ({
          id: index,
          type: 'image',
          src: url,
          name: `image-${index}`,
          file: null,
        }))
      }
    }
    return []
  }, [popUpId, allFeedList])

  const popUpBody: string = useMemo(() => {
    if (popUpId) {
      const feed = allFeedList.find((feed) => feed.id === popUpId)
      return feed?.body || ''
    }
    return ''
  }, [popUpId, allFeedList])

  // フィードリストの取得のページング処理
  useEffect(() => {
    if (isIntersecting && !isFeedLastPage && !isLoadingFeed) {
      setPage(page + 1)
    }
  }, [isIntersecting, isFeedLastPage, isLoadingFeed])

  // フィードリストが取得できたら、全フィードリストに追加
  useEffect(() => {
    if (feedList.length) {
      setAllFeedList((prev) => [...prev, ...feedList])
    }
  }, [feedList])

  return (
    <Box
      maxWidth="md"
      sx={{
        width: {
          sm: '327px',
          md: '533px',
        },
      }}
    >
      <Toolbar
        open={open}
        popUpId={popUpId}
        popUpAnchor={popUpAnchor}
        handleDeleteDialogOpen={handleDeleteDialogOpen}
        handleEditDialogOpen={handleEditDialogOpen}
      />
      <DeleteDialog
        openDialog={openDeleteDialog}
        handleDialogClose={handleDeleteDialogClose}
        handleDelete={handleFeedDelete}
      />
      <FeedDialog
        open={openEditDialog}
        onClose={handleEditDialogClose}
        currentMediaList={popUpMediaList}
        currentBody={popUpBody}
        isEdit={true}
        feedId={popUpId}
      />
      {allFeedList.length ? (
        <Feed allFeedList={allFeedList} handleTogglePopup={handleTogglePopup} />
      ) : (
        <Typography
          variant="body2"
          sx={{
            width: '100%',
            fontWeight: '400',
            textAlign: 'center',
            my: '16px',
          }}
        >
          投稿はまだありません
        </Typography>
      )}
      <Loader ref={loadingContainer} show={!isFeedLastPage && !isLoadingFeed} />
    </Box>
  )
}

export default FeedList
