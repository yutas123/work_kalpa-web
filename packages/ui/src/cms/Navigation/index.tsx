'use client'

import Logo from '@kalpa-web/ui/Logo'
import { ExpandLess, ExpandMore } from '@mui/icons-material'
import MailIcon from '@mui/icons-material/MailOutline'
import PeopleIcon from '@mui/icons-material/People'
import { Box, Collapse } from '@mui/material'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import { styled, useTheme, type Theme } from '@mui/material/styles'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

// TODO: メニュー項目をJSON管理する
// const menu = [
//   {
//     name: "ユーザー",
//     icon: PeopleIcon,
//     items: [
//       {
//         name: "ユーザー管理",
//         link: "/"
//       },
//       {
//         name: "管理者アカウント",
//         link: "/"
//       }
//     ]
//   },
//   {
//     name: "お知らせ配信設定",
//     icon: MailIcon,
//     items: [
//       {
//         name: "お知らせ一覧",
//         link: "/"
//       },
//       {
//         name: "新規配信作成",
//         link: "/"
//       }
//     ]
//   }
// ]

interface NavigationListProps {
  children: React.ReactNode
}
interface NavigationListCollapseProps {
  children: React.ReactNode
  title: string
  icon: React.ReactNode
}
interface NavigationListItemProps {
  title: string
  link: string
}

interface NavigationProps {
  drawerwidth: number
}

export default function Navigation({ drawerwidth }: NavigationProps) {
  const theme = useTheme<Theme>()
  const NavigationList: React.FC<NavigationListProps> = ({ children }) => {
    return (
      <List
        component="nav"
        subheader={
          <Box sx={{ mt: '24px', ml: '16px', mb: '26px' }}>
            <Logo width={96} height={31} color={theme.palette.common.white} />
          </Box>
        }
      >
        {children}
      </List>
    )
  }

  const NavigationListCollapse: React.FC<NavigationListCollapseProps> = ({
    children,
    title,
    icon,
  }) => {
    const [openMenu, setOpenMenu] = useState(true)
    const handleClickMenu = () => {
      setOpenMenu(!openMenu)
    }
    return (
      <>
        <ListItemButton
          onClick={handleClickMenu}
          divider={true}
          sx={{
            borderColor: 'rgba(255, 255, 255, 0.15)',
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: '36px',
              color: theme.palette.common.white,
            }}
          >
            {icon}
          </ListItemIcon>
          <ListItemText primary={title} />
          {openMenu ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={openMenu} timeout="auto" unmountOnExit>
          <List
            disablePadding
            sx={{
              backgroundColor: '#B6012A',
            }}
          >
            {children}
          </List>
        </Collapse>
      </>
    )
  }

  const NavigationListItem: React.FC<NavigationListItemProps> = ({
    title,
    link,
  }) => {
    const pathname = usePathname()

    return (
      <ListItemButton
        sx={{
          pl: '52px',
          '&.is-current': {
            backgroundColor: '#fff',
            color: '#B6012A',
            '&::before': {
              content: '""',
              width: '4px',
              height: '30px',
              left: '12px',
              display: 'block',
              position: 'absolute',
              background: '#B6012A',
              borderRadius: '1px',
            },
          },
        }}
        href={link}
        className={
          pathname.replace(/\/$/, '') === link.replace(/\/$/, '')
            ? 'is-current'
            : ''
        }
      >
        <ListItemText primary={title} />
      </ListItemButton>
    )
  }

  return (
    <StyledDrawer
      variant="permanent"
      anchor="left"
      drawerwidth={drawerwidth}
      PaperProps={{
        sx: {
          color: theme.palette.common.white,
          backgroundColor: '#C9002E',
          borderRight: 'none',
        },
        elevation: 4,
      }}
    >
      <NavigationList>
        <NavigationListCollapse title="ユーザー" icon={<PeopleIcon />}>
          <NavigationListItem title="ユーザー管理" link="/user" />
          <NavigationListItem title="管理者アカウント" link="/adminuser" />
        </NavigationListCollapse>
        <NavigationListCollapse title="お知らせ配信設定" icon={<MailIcon />}>
          <NavigationListItem title="お知らせ一覧" link="/notification" />
          <NavigationListItem title="新規配信作成" link="/notification/edit" />
        </NavigationListCollapse>
      </NavigationList>
    </StyledDrawer>
  )
}

export interface KalpaDrawerProps {
  drawerwidth: number
}

const StyledDrawer = styled(Drawer)<KalpaDrawerProps>`
  width: ${({ drawerwidth }) => `${drawerwidth}px`};
  flex-shrink: 0;
  & .MuiDrawer-paper {
    width: ${({ drawerwidth }) => `${drawerwidth}px`};
    box-sizing: 'border-box';
    height: 'auto';
    bottom: 0;
  }
`
