'use client'

import Body from '@kalpa-web/ui/web/Feed/Body'
import Footer from '@kalpa-web/ui/web/Feed/Footer'
import Header from '@kalpa-web/ui/web/Feed/Header'
import Media from '@kalpa-web/ui/web/Feed/Media'
import { Card } from '@mui/material'

export interface FeedProps {
  allFeedList: Schemas['Feed'][]
  handleTogglePopup: (event: React.MouseEvent<HTMLElement>, id: number) => void
}

const Feed: React.FC<FeedProps> = ({ allFeedList, handleTogglePopup }) => {
  return (
    <>
      {allFeedList.map((feed, key) => (
        <Card
          key={key}
          sx={{
            mb: '16px',
          }}
        >
          <Media feed={feed} />
          <Header feed={feed} handleTogglePopup={handleTogglePopup} />
          <Body feed={feed} />
          <Footer feed={feed} />
        </Card>
      ))}
    </>
  )
}

export default Feed
