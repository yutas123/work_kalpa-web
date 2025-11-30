import AddIcon from '@mui/icons-material/Add'
import { Fab } from '@mui/material'
interface AddFeedButtonProps {
  onClick: () => void
  isMobile: boolean
}

const AddFeedButton: React.FC<AddFeedButtonProps> = ({ onClick, isMobile }) => {
  const handleOnClick = () => onClick()
  return isMobile ? (
    <Fab
      size="medium"
      sx={{
        position: 'fixed',
        bottom: '40px',
        display: 'flex',
        gap: '8px',
        right: '16px',
        backgroundColor: '#DB0032',
        color: '#ffffff',
        '&:hover': {
          backgroundColor: '#DB0032',
        },
      }}
      onClick={handleOnClick}
    >
      <AddIcon />
    </Fab>
  ) : (
    <Fab
      variant="extended"
      size="medium"
      sx={{
        position: 'sticky',
        bottom: '124px',
        display: 'flex',
        gap: '8px',
        inset: '0px',
        top: '82%',
        left: '43%',
        margin: 'auto',
        width: '93px',
        backgroundColor: '#DB0032',
        color: '#ffffff',
        transform: 'translate3D(270px, -62px, 0)',
        '&:hover': {
          backgroundColor: '#DB0032',
        },
      }}
      onClick={handleOnClick}
    >
      投稿
      <AddIcon />
    </Fab>
  )
}

export default AddFeedButton
