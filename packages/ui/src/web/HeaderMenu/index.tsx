import { Notifications, Person } from '@mui/icons-material'
import { Button, IconButton, Link, Typography } from '@mui/material'
import { Box } from '@mui/system'

export interface MenuItem {
  name: string
  link: string
}
export interface HeaderMenuProps {
  menu: MenuItem[]
  isLogin: boolean
  onLogin: () => void
  onLogout: () => void
}

const HeaderMenu = ({ menu, isLogin, onLogin, onLogout }: HeaderMenuProps) => {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          p: '0px',
          m: '0px',
          height: '100%',
          gap: '32px',
        }}
      >
        {menu.map((item, index) => (
          <Typography key={'menu-item-' + index} component={'li'}>
            <Link href={item.link} underline="none">
              <Typography
                color="textPrimary"
                sx={{
                  p: '10px',
                  fontSize: '20px',
                  lineHeight: '1.235',
                  letterSpacing: '0.25px',
                  fontWeight: 'bold',
                }}
              >
                {item.name}
              </Typography>
            </Link>
          </Typography>
        ))}
      </Box>
      <Box
        sx={{
          display: 'flex',
          gap: '6px',
          flexShrink: '0',
        }}
      >
        <IconButton
          aria-label="notification"
          color="primary"
          sx={{ color: '#0000008F' }}
        >
          <Notifications />
        </IconButton>
        {isLogin && (
          <IconButton
            aria-label="person"
            href="/mypage"
            color="primary"
            sx={{ color: '#0000008F' }}
          >
            <Person />
          </IconButton>
        )}
        {isLogin ? (
          <Button
            variant="text"
            color="primary"
            size="medium"
            sx={{ color: '#0000008F' }}
            onClick={onLogout}
          >
            ログアウト
          </Button>
        ) : (
          <Button
            variant="text"
            color="primary"
            size="medium"
            sx={{ color: '#0000008F' }}
            onClick={onLogin}
          >
            ログイン
          </Button>
        )}
      </Box>
    </Box>
  )
}

export default HeaderMenu
