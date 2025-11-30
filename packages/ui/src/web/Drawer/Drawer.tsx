'use client'

import ReadmeIcon from '@mui/icons-material/AutoStories'
import BugReportIcon from '@mui/icons-material/BugReport'
import ChecklistIcon from '@mui/icons-material/Checklist'
import HomeIcon from '@mui/icons-material/Home'
import LogoutIcon from '@mui/icons-material/Logout'
import SettingsIcon from '@mui/icons-material/Settings'
import StarIcon from '@mui/icons-material/Star'
import SupportIcon from '@mui/icons-material/Support'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import { styled } from '@mui/material/styles'
import Link from 'next/link'
// import ErrorIcon from "@mui/icons-material/Error"

const LINKS = [
  { text: 'Home', href: '/', icon: HomeIcon },
  { text: 'Starred', href: '/starred', icon: StarIcon },
  { text: 'Tasks', href: '/tasks', icon: ChecklistIcon },
  { text: 'Readme', href: '/readme', icon: ReadmeIcon },
  // { text: "Error", href: "/error", icon: ErrorIcon },
  { text: 'Test', href: '/test', icon: BugReportIcon },
]

const PLACEHOLDER_LINKS = [
  { text: 'Settings', icon: SettingsIcon },
  { text: 'Support', icon: SupportIcon },
  { text: 'Logout', icon: LogoutIcon },
]

export interface KalpaDrawerProps {
  drawerwidth: number
}

export default function KalpaDrawer({ drawerwidth }: KalpaDrawerProps) {
  return (
    <StyledDrawer
      variant="permanent"
      anchor="left"
      drawerwidth={drawerwidth}
      sx={{
        // "width": DRAWER_WIDTH,
        // "flexShrink": 0,
        '& .MuiDrawer-paper': {
          // width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          top: ['48px', '56px', '64px'],
          height: 'auto',
          bottom: 0,
        },
      }}
    >
      <Divider />
      <List>
        {LINKS.map(({ text, href, icon: Icon }) => (
          <ListItem key={href} disablePadding>
            <ListItemButton component={Link} href={href}>
              <ListItemIcon>
                <Icon />
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider sx={{ mt: 'auto' }} />
      <List>
        {PLACEHOLDER_LINKS.map(({ text, icon: Icon }) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <Icon />
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </StyledDrawer>
  )
}

const StyledDrawer = styled(Drawer)<KalpaDrawerProps>`
  width: ${({ drawerwidth }) => `${drawerwidth}px`};
  flex-shrink: 0;
  & .MuiDrawer-paper {
    width: ${({ drawerwidth }) => `${drawerwidth}px`};
    top: ${({ theme }) => theme.spacing(8)};
    /* box-sizing: border-box;
    height: auto;
    bottom: 0; */
  }
`
