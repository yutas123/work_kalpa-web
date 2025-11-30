import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material'

export interface NicknameProps {
  openDialog: boolean
  handleDialogClose: () => void
}
const Nickname: React.FC<NicknameProps> = ({
  openDialog,
  handleDialogClose,
}) => {
  const title = 'ニックネームを登録してください'
  const description =
    '投稿するには、プロフィール設定でニックネームを登録する必要があります'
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
        <Button href="/mypage/profile/">プロフィール設定へ</Button>
      </DialogActions>
    </Dialog>
  )
}

export default Nickname
