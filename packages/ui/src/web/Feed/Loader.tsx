import { Box, CircularProgress } from '@mui/material'

export interface FeedLoaderProps {
  ref: (node?: Element | null) => void
  show: boolean
}

const FeedLoader: React.FC<FeedLoaderProps> = ({ ref, show }) => {
  if (!show) {
    return null
  }
  return (
    <Box
      ref={ref}
      sx={{
        display: 'flex',
        justifyContent: 'center',
        width: '100%',
        mt: '16px',
      }}
    >
      <CircularProgress
        sx={{
          color: '#000000',
        }}
      />
    </Box>
  )
}

export default FeedLoader
