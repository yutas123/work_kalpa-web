// TODO: @mui/base has been deprecated and has been replaced by Base UI. We strongly recommend using the Base UI Popover component instead.
// import { Popover as BasePopup } from "@base-ui-components/react/popover"
import { Unstable_Popup as BasePopup } from '@mui/base/Unstable_Popup'
import { Delete, Edit } from '@mui/icons-material'
import {
  Divider,
  ListItemIcon,
  ListItemText,
  MenuItem,
  MenuList,
} from '@mui/material'

export interface ToolbarProps {
  open: boolean
  popUpId: number | null
  popUpAnchor: HTMLElement | null
  handleDeleteDialogOpen: () => void
  handleEditDialogOpen: () => void
}

const Toolbar: React.FC<ToolbarProps> = ({
  open,
  popUpId,
  popUpAnchor,
  handleDeleteDialogOpen,
  handleEditDialogOpen,
}) => {
  return (
    <BasePopup
      id={String(popUpId)}
      open={open}
      anchor={popUpAnchor}
      placement={'right-start'}
    >
      <MenuList
        sx={{
          width: '220px',
          backgroundColor: '#fff',
          boxShadow: '0px 4px 8px rgb(0, 0, 0, 0.1)',
          'z-index': '1',
        }}
      >
        <MenuItem onClick={handleDeleteDialogOpen}>
          <ListItemIcon>
            <Delete fontSize="small" />
          </ListItemIcon>
          <ListItemText>削除</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleEditDialogOpen}>
          <ListItemIcon>
            <Edit fontSize="small" />
          </ListItemIcon>
          <ListItemText>編集</ListItemText>
        </MenuItem>
      </MenuList>
    </BasePopup>
  )
}

export default Toolbar
