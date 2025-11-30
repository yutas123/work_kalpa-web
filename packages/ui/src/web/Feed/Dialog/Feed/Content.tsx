import {
  fields,
  type FeedInputSchemaType,
} from '@kalpa-web/core/consts/fields/web'
import {
  useMediaFileHandler,
  type MediaItem as MediaItemType,
  type MediaItemTypes as Types,
} from '@kalpa-web/core/hooks/service/useMediaFileHandler'
import VisuallyHiddenInput from '@kalpa-web/ui/Styled/VisuallyHiddenInput'
import { formatDuration } from '@kalpa-web/ui/utils/format'
import Modal from '@kalpa-web/ui/web/Feed/Dialog/Gallery/Modal'
import { useSnackbar } from '@kalpa-web/ui/web/Provider/Snackbar'
import { VideoFileOutlined } from '@mui/icons-material'
import Add from '@mui/icons-material/Add'
import ClearIcon from '@mui/icons-material/Clear'
import {
  Box,
  Button,
  CardActions,
  CardContent,
  CardMedia,
  IconButton,
  DialogContent as MUIDialogContent,
  TextField,
  Typography,
} from '@mui/material'
import { styled } from '@mui/system'
import { useEffect, useState } from 'react'
import {
  type FieldErrors,
  type UseFormRegister,
  type UseFormSetValue,
  type UseFormTrigger,
} from 'react-hook-form'

export type MediaItem = MediaItemType

export type MediaItemTypes = Types

export interface DialogContentProp {
  mediaList: MediaItem[]
  setMediaList: React.Dispatch<React.SetStateAction<MediaItem[]>>
  register: UseFormRegister<FeedInputSchemaType>
  errors: FieldErrors<FeedInputSchemaType>
  trigger: UseFormTrigger<FeedInputSchemaType>
  setFormValue: UseFormSetValue<FeedInputSchemaType>
}

const DialogContent: React.FC<DialogContentProp> = ({
  mediaList,
  setMediaList,
  register,
  errors,
  trigger,
  setFormValue,
}) => {
  const MAX_MEDIA_COUNT = 4
  const { openSnackbar } = useSnackbar()
  const [duration, setDuration] = useState<string>('')
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  const { handleMediaFileChange, handleRemoveMedia, isVideo } =
    useMediaFileHandler(mediaList, setMediaList, setFormValue, trigger, {
      maxImages: 3,
      maxVideos: 1,
      openSnackbar,
    })

  const handleLoadedMetadata = (
    e: React.SyntheticEvent<HTMLVideoElement, Event>
  ) => {
    const element = e.currentTarget
    if (element instanceof HTMLVideoElement) {
      setDuration(formatDuration(element.duration))
    }
  }

  // ファイルエラーがある場合はスナックバーを表示
  useEffect(() => {
    if (errors.file) {
      openSnackbar(String(errors.file.message), 'error')
    }
  }, [errors.file])

  return (
    <MUIDialogContent
      sx={{
        display: 'flex',
        py: 0,
        px: 3,
        flexDirection: 'column',
        alignItems: 'flex-start',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: { xs: 'center', sm: 'flex-start' },
          gap: 0.5,
          alignSelf: 'stretch',
          flexDirection: 'row',
          flexWrap: { xs: 'wrap', sm: 'nowrap' },
        }}
        overflow={'auto'}
      >
        {Array.from({ length: MAX_MEDIA_COUNT }).map((_, index) => {
          const media = mediaList[index]
          return (
            <Box
              key={index}
              sx={{
                position: 'relative',
                backgroundColor: '#E0E0E0',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: { xs: 'calc(50% - 2px)', sm: 'calc(25% - 3px)' },
                height: { xs: 119, sm: 240 },
                bgcolor: media ? 'action.active' : 'secondary.light',
                objectFit: 'cover',
              }}
            >
              <CardMedia
                component={media ? (isVideo(media) ? 'video' : 'img') : 'div'}
                src={media?.src}
                onLoadedMetadata={handleLoadedMetadata}
                sx={{
                  position: 'absolute',
                  objectFit: 'cover',
                  height: '100%',
                  cursor: media ? 'pointer' : 'default',
                }}
                controls={false}
                onClick={() => {
                  if (media) {
                    setSelectedImageIndex(index)
                    setGalleryOpen(true)
                  }
                }}
              ></CardMedia>
              {media?.type === 'video' && (
                <>
                  <VideoFileOutlined
                    sx={{
                      position: 'absolute',
                      fontSize: 48,
                      color: 'common.white',
                      top: 0,
                      left: 0,
                    }}
                  />
                  <VideoLabel>{duration}</VideoLabel>
                </>
              )}
              {media && (
                <IconButton
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    bgcolor: 'rgba(0,0,0,0.5)',
                    color: '#fff',
                  }}
                  onClick={() => handleRemoveMedia(index)}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          )
        })}
      </Box>
      <CardContent
        sx={{
          display: 'flex',
          padding: '16px 0px',
          flexDirection: 'column',
          alignItems: 'flex-start',
          alignSelf: 'stretch',
        }}
      >
        <TextField
          id="post-message"
          label={fields.feedMessage.label}
          placeholder={fields.feedMessage.placeholder}
          multiline
          rows={6}
          autoFocus
          fullWidth
          {...register('message')}
          error={!!errors.message}
          helperText={errors.message?.message}
        />
      </CardContent>
      <CardActions
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          p: 0,
          alignSelf: 'stretch',
        }}
      >
        <Button
          variant="text"
          size="large"
          startIcon={<Add />}
          component="label"
          role={undefined}
          tabIndex={-1}
        >
          <Typography variant="buttonLarge">メディアを追加</Typography>
          <VisuallyHiddenInput
            type="file"
            accept={fields.feedFile.type.toString()}
            {...register('file')}
            onChange={handleMediaFileChange}
            multiple
          />
        </Button>
      </CardActions>

      {/* ギャラリーモーダル */}
      <Modal
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        mediaList={mediaList}
        initialIndex={selectedImageIndex}
      />
    </MUIDialogContent>
  )
}

export default DialogContent

const VideoLabel = styled('div')({
  position: 'absolute',
  bottom: 8,
  left: 8,
  backgroundColor: 'rgba(0, 0, 0, 0.6)',
  color: '#fff',
  borderRadius: 4,
  padding: '2px 6px',
  fontSize: '0.75rem',
})
