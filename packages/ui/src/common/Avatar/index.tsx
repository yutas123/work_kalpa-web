import { Person } from '@mui/icons-material'
import { Avatar as MUIAvatar } from '@mui/material'

export interface AvatarProps {
  imageUrl?: string | null
  width?: number
  height?: number
}

const Avatar: React.FC<AvatarProps> = ({ imageUrl, width, height }) => {
  const personWidth = (48 / 80) * (width || 80)
  const personHeight = (48 / 80) * (height || 80)
  if (imageUrl) {
    return (
      <MUIAvatar
        alt="avatar"
        src={`${imageUrl}`}
        sx={{
          width: `${width}px`,
          height: `${height}px`,
        }}
      />
    )
  } else {
    return (
      <MUIAvatar
        alt="Avatar"
        variant="circular"
        sx={{
          width: `${width}px`,
          height: `${height}px`,
        }}
      >
        <Person
          sx={{
            width: `${personWidth}px`,
            height: `${personHeight}px`,
          }}
        />
      </MUIAvatar>
    )
  }
}

export default Avatar
