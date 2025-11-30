import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'
import { useThrottleCallback } from '@kalpa-web/core/hooks/useThrottleCallback'
import { Favorite } from '@mui/icons-material'
import { CardActions, IconButton } from '@mui/material'
import { useEffect, useMemo, useState } from 'react'

export interface FeedFooterProps {
  feed: Schemas['Feed']
}

const FeedFooter: React.FC<FeedFooterProps> = ({ feed }) => {
  const { $api } = useApiClient()
  const { mutateAsync: setFeedLiked, isPending: isSettingFeedLiked } =
    $api.useMutation('post', '/api/service/v1/me/feeds/{feedId}/like')
  const { mutateAsync: setFeedUnliked, isPending: isSettingFeedUnliked } =
    $api.useMutation('post', '/api/service/v1/me/feeds/{feedId}/unlike')
  const isLoading = useMemo(
    () => isSettingFeedLiked || isSettingFeedUnliked,
    [isSettingFeedLiked, isSettingFeedUnliked]
  )
  const [liked, setLiked] = useState(feed.meLiked)
  const [count, setCount] = useState(feed.likeCount)
  useEffect(() => {
    setCount(feed.likeCount)
    setLiked(feed.meLiked)
  }, [feed.likeCount, feed.meLiked])

  const handleOnLike = useThrottleCallback(() => {
    const feedId = String(feed.id)
    try {
      if (liked) {
        setFeedUnliked({
          params: {
            path: {
              feedId,
            },
          },
        }).then(() => {
          setCount(count - 1)
          setLiked(false)
        })
      } else {
        setFeedLiked({
          params: {
            path: {
              feedId,
            },
          },
        }).then(() => {
          setCount(count + 1)
          setLiked(true)
        })
      }
    } catch (e) {
      console.error(e)
    }
  }, 10000)

  return (
    <CardActions disableSpacing>
      <IconButton
        aria-label="favorite"
        sx={{ color: liked ? '#db0032' : 'inherit' }}
        onClick={handleOnLike}
        disabled={isLoading}
      >
        <Favorite />
      </IconButton>
      {count}
    </CardActions>
  )
}

export default FeedFooter
