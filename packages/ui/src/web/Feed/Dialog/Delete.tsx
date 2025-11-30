import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material'

export interface DeleteDialogProps {
  openDialog: boolean
  handleDialogClose: () => void
  handleDelete: () => void
}

const DeleteDialog: React.FC<DeleteDialogProps> = ({
  openDialog,
  handleDialogClose,
  handleDelete,
}) => {
  const title = '投稿を削除'
  const description = '本当にこの投稿を削除してよろしいですか？'
  return (
    <Dialog
      open={openDialog}
      onClose={handleDialogClose}
      aria-labelledby="dialogTitle"
      aria-describedby="dialogDescription"
    >
      <DialogTitle
        id="dialogTitle"
        sx={{
          fontWeight: 'bold',
        }}
      >
        {title}
      </DialogTitle>
      <DialogContent>
        <DialogContentText
          id="dialogDescription"
          sx={{
            color: '#333333',
          }}
        >
          {description}
        </DialogContentText>
      </DialogContent>
      <DialogActions
        sx={{
          justifyContent: { sm: 'center', md: 'end' },
        }}
      >
        <Button
          sx={{
            color: '#333333',
          }}
          onClick={handleDialogClose}
        >
          キャンセル
        </Button>
        <Button onClick={handleDelete}>削除</Button>
      </DialogActions>
    </Dialog>
  )
}

export default DeleteDialog
