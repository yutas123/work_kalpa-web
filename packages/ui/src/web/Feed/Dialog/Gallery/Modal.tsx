import { type MediaItem } from '@kalpa-web/ui/web/Feed/Dialog/Feed/Content'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import CloseIcon from '@mui/icons-material/Close'
import Box from '@mui/material/Box'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import { useTheme } from '@mui/material/styles'
import { useEffect, useRef, useState } from 'react'

export interface ModalProps {
  open: boolean
  onClose: () => void
  mediaList: MediaItem[]
  initialIndex: number
}

const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  mediaList,
  initialIndex = 0,
}) => {
  const theme = useTheme()
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [videoDuration, setVideoDuration] = useState('')
  const videoRef = useRef<HTMLVideoElement>(null)

  // zIndexの値を定数として定義
  const MODAL_CONTROLS_Z_INDEX = 10

  const currentMedia =
    mediaList.length > 0 ? mediaList[currentIndex] : undefined
  const isVideo = currentMedia && currentMedia.type === 'video'

  // 前の画像/動画に移動
  const handlePrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? mediaList.length - 1 : prevIndex - 1
    )
  }

  // 次の画像/動画に移動
  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === mediaList.length - 1 ? 0 : prevIndex + 1
    )
  }

  // 動画のメタデータロード完了時
  const handleVideoMetadata = (
    e: React.SyntheticEvent<HTMLVideoElement, Event>
  ) => {
    const video = e.currentTarget
    if (video.duration) {
      // 動画の長さをフォーマット（分:秒）
      const minutes = Math.floor(video.duration / 60)
      const seconds = Math.floor(video.duration % 60)
      setVideoDuration(
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      )
    }
  }

  // モーダルが開いたときに状態をリセット
  useEffect(() => {
    if (open) {
      setCurrentIndex(initialIndex)
    }
  }, [open, initialIndex])

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      PaperComponent={({ children }) => (
        <Paper
          sx={{
            backgroundColor: 'black',
            width: '100%',
            height: '100%',
            position: 'relative',
            display: 'flex',
          }}
        >
          {children}
        </Paper>
      )}
    >
      <IconButton
        onClick={onClose}
        sx={{
          position: 'absolute',
          top: ['16px', '16px', '24px'],
          right: ['16px', '16px', '24px'],
          color: 'white',
          zIndex: MODAL_CONTROLS_Z_INDEX,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 1)',
          },
        }}
      >
        <CloseIcon />
      </IconButton>

      <DialogContent
        sx={{
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* メディア表示エリア */}
        <Box
          sx={{
            width: '100%',
            height: 'auto',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            backgroundColor: 'black',
            overflow: 'hidden',
          }}
        >
          {currentMedia && (
            <Box
              sx={{
                width: '100%',
                paddingTop: '16px',
                paddingBottom: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
              }}
            >
              {isVideo ? (
                <>
                  <Box
                    component="video"
                    ref={videoRef}
                    src={currentMedia.src}
                    controls
                    onLoadedMetadata={handleVideoMetadata}
                    playsInline
                    sx={{
                      objectFit: 'contain',
                      backgroundColor: 'white',
                      outline: 'none',
                      width: '100%',
                    }}
                  />
                  {/* 動画情報表示 */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      width: '100%',
                      marginTop: '8px',
                      paddingLeft: '16px',
                      paddingRight: '16px',
                    }}
                  >
                    <Typography variant="caption" color="white">
                      {currentMedia.name || '動画'}
                    </Typography>
                    <Typography variant="caption" color="white">
                      {videoDuration || currentMedia.duration || '00:00'}
                    </Typography>
                  </Box>
                </>
              ) : (
                <Box
                  component="img"
                  src={currentMedia.src}
                  alt=""
                  sx={{
                    objectFit: 'contain',
                    backgroundColor: 'white',
                  }}
                />
              )}
            </Box>
          )}

          {/* 左矢印ボタン */}
          {mediaList.length > 1 && (
            <IconButton
              onClick={handlePrevious}
              aria-label="前の画像"
              disabled={currentIndex === 0}
              sx={{
                position: 'absolute',
                width: ['32px', '32px', '40px'],
                height: ['32px', '32px', '40px'],
                left: ['12px', '12px', '24px'],
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'white',
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 1)',
                },
                '&.Mui-disabled': {
                  color: 'rgba(255, 255, 255, 0.3)',
                },
                zIndex: MODAL_CONTROLS_Z_INDEX,
              }}
            >
              <ChevronLeftIcon />
            </IconButton>
          )}

          {/* 右矢印ボタン */}
          {mediaList.length > 1 && (
            <IconButton
              onClick={handleNext}
              aria-label="次の画像"
              disabled={currentIndex === mediaList.length - 1}
              sx={{
                position: 'absolute',
                width: ['32px', '32px', '40px'],
                height: ['32px', '32px', '40px'],
                right: ['12px', '12px', '24px'],
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'white',
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 1)',
                },
                '&.Mui-disabled': {
                  color: 'rgba(255, 255, 255, 0.3)',
                },
                zIndex: MODAL_CONTROLS_Z_INDEX,
              }}
            >
              <ChevronRightIcon />
            </IconButton>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  )
}

export default Modal
