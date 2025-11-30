'use client'
import React, { createContext, useContext, ReactNode, useState } from 'react'
import Snackbar from '@mui/material/Snackbar'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'
import Slide from '@mui/material/Slide'
import Alert from '@mui/material/Alert'

interface SnackbarContextProps {
  openSnackbar: (
    message: string,
    severity?: 'error' | 'warning' | 'info' | 'success'
  ) => void
  closeSnackbar: () => void
}

function SlideTransition(props: any) {
  return <Slide {...props} direction="down" />
}
const SnackbarContext = createContext<SnackbarContextProps | undefined>(
  undefined
)

interface SnackbarProviderProps {
  children: ReactNode
}

export function SnackbarProvider({ children }: SnackbarProviderProps) {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [severity, setSeverity] = useState<
    'error' | 'warning' | 'info' | 'success' | undefined
  >(undefined)

  const openSnackbar = (
    newMessage: string,
    severityType?: 'error' | 'warning' | 'info' | 'success'
  ) => {
    setSeverity(severityType)
    if (open) {
      setOpen(false)
      setTimeout(() => {
        setMessage(newMessage)
        setOpen(true)
      }, 0)
    } else {
      setMessage(newMessage)
      setOpen(true)
    }
  }

  const closeSnackbar = () => {
    setOpen(false)
  }

  return (
    <SnackbarContext.Provider value={{ openSnackbar, closeSnackbar }}>
      {children}
      {severity ? (
        <Snackbar
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'center',
          }}
          open={open}
          onClose={closeSnackbar}
          action={
            <IconButton
              size="small"
              aria-label="close"
              color="inherit"
              onClick={closeSnackbar}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          }
          TransitionComponent={SlideTransition}
        >
          <Alert onClose={closeSnackbar} severity={severity} variant="standard">
            {message}
          </Alert>
        </Snackbar>
      ) : (
        <Snackbar
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'center',
          }}
          open={open}
          onClose={closeSnackbar}
          message={message}
          action={
            <IconButton
              size="small"
              aria-label="close"
              color="inherit"
              onClick={closeSnackbar}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          }
          TransitionComponent={SlideTransition}
        />
      )}
    </SnackbarContext.Provider>
  )
}

export function useSnackbar() {
  const context = useContext(SnackbarContext)
  if (!context) {
    throw new Error('useSnackbar must be used within a SnackbarProvider')
  }
  return context
}
