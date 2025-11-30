import Avatar from '@kalpa-web/ui/Avatar'
import { MoreVert } from '@mui/icons-material'
import { CardHeader, IconButton } from '@mui/material'

export interface FeedHeaderProps {
  feed: Schemas['Feed']
  handleTogglePopup: (event: React.MouseEvent<HTMLElement>, id: number) => void
}

const FeedHeader: React.FC<FeedHeaderProps> = ({ feed, handleTogglePopup }) => {
  return (
    <CardHeader
      avatar={
        <Avatar imageUrl={feed.userInfo.imageUrl} width={40} height={40} />
      }
      action={
        feed.byMe ? (
          <IconButton
            aria-label="settings"
            onClick={(event) => handleTogglePopup(event, feed.id)}
          >
            <MoreVert />
          </IconButton>
        ) : null
      }
      title={feed.userInfo.nickName}
      subheader={feed.updatedAt ?? feed.createdAt}
    />
  )
}

export default FeedHeader
