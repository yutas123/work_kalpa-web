'use client'

import { Box, CardContent, CardMedia, SxProps } from '@mui/material'

export interface FeedMediaProps {
  feed: Schemas['Feed']
}

export interface ImageProps {
  url?: string
  sx?: SxProps
}

const ImageCard: React.FC<ImageProps> = ({ url = '', sx }) => {
  if (!url) return null

  return <CardMedia component="img" image={url} alt="CardMedia" sx={sx} />
}

const getGridTemplateColumns = (listLength: number) => {
  switch (listLength) {
    case 1:
      return '1fr'
    default:
      return 'repeat(2, 1fr)'
  }
}

const getItemHeight = (listLength: number, index: number) => {
  if (listLength === 3 && index !== 0) {
    return 119
  }

  return 240
}

const FeedMedia: React.FC<FeedMediaProps> = ({ feed }) => {
  const itemList = feed.imageUrl
  const listLength = itemList.length

  return (
    <CardContent
      sx={{
        p: 0,
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: getGridTemplateColumns(listLength),
          gap: '2px',
        }}
      >
        {itemList.map((url, index) => (
          <ImageCard
            key={`${feed.id}-${index}`}
            url={url}
            sx={{
              height: getItemHeight(listLength, index),
              objectFit: 'cover',
              gridRow: index === 0 && listLength == 3 ? 'span 2' : undefined,
            }}
          />
        ))}
      </Box>
    </CardContent>
  )
}

export default FeedMedia
