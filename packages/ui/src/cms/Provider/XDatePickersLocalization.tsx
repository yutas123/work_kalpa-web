'use client'

import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { jaJP } from '@mui/x-date-pickers/locales'
import dayjs from 'dayjs'
import 'dayjs/locale/ja'
import React from 'react'

dayjs.locale('ja')

const XDatePickersLocalizationProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  return (
    <LocalizationProvider
      dateAdapter={AdapterDayjs}
      adapterLocale="ja"
      localeText={
        jaJP.components.MuiLocalizationProvider.defaultProps.localeText
      }
    >
      {children}
    </LocalizationProvider>
  )
}

export default XDatePickersLocalizationProvider
