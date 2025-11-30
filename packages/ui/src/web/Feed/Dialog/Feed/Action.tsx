import { Button, DialogActions, Typography } from '@mui/material'

export interface DialogActionProps {
  onSubmit: () => void
  onClose: () => void
  isPostingFeed?: boolean
  isDisabled?: boolean
}
const DialogAction: React.FC<DialogActionProps> = ({
  onSubmit,
  onClose,
  isPostingFeed,
  isDisabled,
}) => {
  return (
    <DialogActions
      sx={{
        justifyContent: 'flex-end',
        px: 3,
        pb: 3,
        gap: 2,
      }}
    >
      <Button
        type="button"
        color="secondary"
        variant="outlined"
        size="large"
        sx={{
          borderRadius: 30,
          padding: '8px 22px',
          // TODO: Check the design and adjust the style
          // borderColor: (theme) => theme.palette.secondary.outlineBorder,
        }}
        onClick={onClose}
      >
        <Typography variant="buttonLarge">キャンセル</Typography>
      </Button>
      <Button
        type="submit"
        variant="contained"
        size="large"
        sx={{
          borderRadius: 30,
          padding: '8px 22px',
        }}
        onClick={onSubmit}
        loading={isPostingFeed}
        disabled={isDisabled}
      >
        <Typography variant="buttonLarge">送信</Typography>
      </Button>
    </DialogActions>
  )
}

export default DialogAction
