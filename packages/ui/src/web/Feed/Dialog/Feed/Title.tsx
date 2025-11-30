import { DialogTitle as MUIDialogTitle } from '@mui/material'

const DialogTitle = () => {
  return (
    <MUIDialogTitle
      id="post-dialog-title"
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontWeight: 'bold',
        fontSize: 24,
      }}
      color="text.primary"
    >
      投稿
    </MUIDialogTitle>
  )
}

export default DialogTitle
