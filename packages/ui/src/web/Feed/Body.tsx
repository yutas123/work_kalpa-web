import { CardContent, Typography } from '@mui/material'

export interface FeedBodyProps {
  feed: Schemas['Feed']
}

const FeedBody: React.FC<FeedBodyProps> = ({ feed }) => {
  return (
    <CardContent
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '16px',
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {feed.body}
      </Typography>
    </CardContent>
  )
}

export default FeedBody
