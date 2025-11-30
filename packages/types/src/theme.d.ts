import '@mui/material/styles'

declare module '@mui/material/styles' {
  interface PaletteOptions {
    kalpa?: PaletteOptions['primary']
    tertiary?: PaletteOptions['primary']
  }
  interface Palette {
    kalpa: Palette['primary']
    tertiary: Palette['primary']
  }
  interface PaletteColor {
    outlineBorder?: string
  }
  interface PaletteColorOptions {
    outlineBorder?: string
  }
  interface SimplePaletteColorOptions {
    outlineBorder?: string
  }

  interface TypeText {
    textLink: string
  }

  interface TypographyVariants {
    buttonLarge: React.CSSProperties
  }
  interface TypographyVariantsOptions {
    buttonLarge?: React.CSSProperties
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    kalpa: true
    tertiary: true
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    buttonLarge?: true
  }
}

declare module '@mui/icons-material/ChevronRight' {
  interface ChevronRightPropsColorOverrides {
    kalpa: true
  }
}
