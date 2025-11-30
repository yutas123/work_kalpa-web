'use client'

import { grey, lightBlue, orange } from '@mui/material/colors'
import { alpha, createTheme } from '@mui/material/styles'
import { Roboto } from 'next/font/google'

// import fs from "fs"

// const FIGMA_TOKEN: string = process.env.NEXT_PUBLIC_FIGMA_TOKEN ? process.env.NEXT_PUBLIC_FIGMA_TOKEN : ""
// const FIGMA_FILE_ID: string = process.env.NEXT_PUBLIC_FIGMA_FILE_ID ? process.env.NEXT_PUBLIC_FIGMA_FILE_ID : ""

// console.log("FIGMA_TOKEN", FIGMA_TOKEN)
// console.log("FIGMA_FILE_ID", FIGMA_FILE_ID)

// fetch(`https://api.figma.com/v1/files/${FIGMA_FILE_ID}`, {
//   headers: {
//     "X-Figma-Token": FIGMA_TOKEN
//   }
// })
//     .then((res) => res.json())
//     .then((data) => {
//       console.log(data)
//     })

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
})

const tertiaryBase = '#000'
const tertiaryMain = alpha(tertiaryBase, 0.87)

const primary = {
  main: '#DB0032',
  light: '#F83E66',
  dark: '#AA0000',
}

const secondary = {
  main: grey['600'],
  light: grey['300'],
  dark: grey['700'],
}

const error = {
  main: orange['700'],
  light: orange['500'],
  dark: orange['900'],
}

const textLink = lightBlue['A700']

const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: primary,
    secondary: secondary,
    common: {
      white: '#fff',
    },
    error: error,
    tertiary: {
      main: tertiaryMain,
      light: alpha(tertiaryBase, 0.56),
      dark: alpha(tertiaryBase, 0.9),
    },
    text: {
      textLink: textLink,
    },
  },
  typography: {
    fontFamily: roboto.style.fontFamily,
    buttonLarge: {
      fontSize: '15px',
      fontWeight: 700,
      lineHeight: '26px',
      letterSpacing: '0.46px',
    },
  },
  components: {
    MuiAlert: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          ...(ownerState.severity === 'info' && {
            backgroundColor: '#60a5fa',
          }),
        }),
      },
    },
    MuiLink: {
      defaultProps: {
        color: 'text.textLink',
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontWeight: '700',
          borderRadius: '24px',
        },
      },
    },
    MuiPagination: {
      styleOverrides: {
        ul: ({ ownerState }) => ({
          ...(ownerState.color === 'primary' &&
            ownerState.variant === 'outlined' && {
              '& .MuiPaginationItem-firstLast': {
                border: 'none !important',
              },
              '& .MuiPaginationItem-previousNext': {
                border: 'none !important',
              },
            }),
        }),
      },
    },
  },
  breakpoints: {
    values: {
      xs: 444,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
})

export default theme
