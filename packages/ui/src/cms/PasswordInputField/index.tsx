import React from 'react'
import {
  IconButton,
  FormControl,
  FormHelperText,
  InputAdornment,
  OutlinedInput,
} from '@mui/material'
import { VisibilityOff, Visibility } from '@mui/icons-material'
import { Controller } from 'react-hook-form'

interface AdminAccountType {
  formStyle?: React.CSSProperties
  fullWidth?: boolean
  control: any
  errors: any
  name: string
  id: string
  label: string
  rules?: Record<any, any>
  placeholder: string
  defaultHelpertext?: string
}

export default function PasswordInputField({
  formStyle = {},
  fullWidth = true,
  control,
  errors,
  name,
  id,
  label,
  rules = {},
  placeholder,
  defaultHelpertext = '',
}: AdminAccountType) {
  const [showPassword, setShowPassword] = React.useState(false)
  const handleClickShowPassword = () => setShowPassword((show) => !show)
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
  }

  return (
    <FormControl variant="outlined" fullWidth={fullWidth} sx={formStyle}>
      <Controller
        control={control}
        name="adminPassword"
        rules={rules}
        render={({ field }) => (
          <>
            <OutlinedInput
              {...field}
              id={id}
              label={label}
              type={showPassword ? 'text' : 'password'}
              placeholder={placeholder}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              error={!!errors.adminPassword}
            />
            <FormHelperText error={!!errors?.[name]}>
              {errors[name]?.message || defaultHelpertext}
            </FormHelperText>
          </>
        )}
      />
    </FormControl>
  )
}
