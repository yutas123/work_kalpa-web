import { Button } from '@mui/material'

export interface HeaderMenuProps {
  isLogin: boolean
  onLogout: () => void
}

const HeaderMenu = ({ isLogin, onLogout }: HeaderMenuProps) => {
  return (
    isLogin && (
      <Button
        variant="text"
        color="primary"
        size="medium"
        sx={{ color: '#0000008F' }}
        onClick={onLogout}
      >
        ログアウト
      </Button>
    )
  )
}

export default HeaderMenu
