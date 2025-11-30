'use client'

import useCookie from '@kalpa-web/core/hooks/useCookie'
import { Box } from '@mui/material'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  StyledActionsAccept,
  StyledActionsDecline,
  StyledActionsLink,
  StyledCookieDialog,
  StyledCookieDialogActions,
  StyledCookieDialogContent,
  StyledCookieDialogTitle,
} from './styled'

interface CookieDialogProps {
  constants: {
    COOKIE_CONSENT_ACCEPTED: string
    COOKIE_CONSENT_DECLINED: string
    COOKIE_CONSENT_AUTH: string
    COOKIE_CONSENT_NONE: string
    AUTH_PATHS: string[]
    HOME_PATH: string
  }
}

const CookieDialog = ({ constants }: CookieDialogProps) => {
  const [cookieConsent, setCookieConsent] = useCookie(
    'cookies_accepting_flag',
    constants.COOKIE_CONSENT_NONE
  )
  const [openDialog, setOpenDialog] = useState<boolean>()
  const [declinedSubmit, setDeclinedSubmit] = useState<boolean>(true)
  const router = useRouter()
  const pathname = usePathname()

  const handleAcceptCookie = () => {
    setCookieConsent(constants.COOKIE_CONSENT_ACCEPTED)
  }

  const handleDeclineCookie = () => {
    setCookieConsent(constants.COOKIE_CONSENT_DECLINED)
    setDeclinedSubmit(true)
    router.push(constants.HOME_PATH)
  }

  useEffect(() => {
    const isAuthPage = constants.AUTH_PATHS.some((path) =>
      pathname.includes(path)
    )
    const isHomePage = pathname === constants.HOME_PATH

    if (isAuthPage) {
      setOpenDialog(false)
      setCookieConsent(constants.COOKIE_CONSENT_AUTH)
    } else if (isHomePage) {
      if (
        cookieConsent === constants.COOKIE_CONSENT_ACCEPTED ||
        cookieConsent === constants.COOKIE_CONSENT_DECLINED
      ) {
        setOpenDialog(false)
      } else {
        setOpenDialog(true)
      }
    } else {
      if (cookieConsent === constants.COOKIE_CONSENT_ACCEPTED) {
        setOpenDialog(false)
      } else {
        setOpenDialog(true)
      }
    }
  }, [pathname, cookieConsent, setOpenDialog, setCookieConsent, declinedSubmit])

  return openDialog ? (
    <StyledCookieDialog>
      <StyledCookieDialogTitle>クッキー利用 同意確認</StyledCookieDialogTitle>
      <StyledCookieDialogContent>
        お客様は、「同意する」ボタンをクリックしてクッキーの使用に同意することで、当社ウェブサイトのすべての機能をご利用頂くことができます。
        クッキーについての詳細をご希望の場合、またはクッキーの設定変更をご希望の場合は、当社の
        <StyledActionsLink href="/cookiepolicy">
          クッキーポリシー
        </StyledActionsLink>
        をご覧ください。
      </StyledCookieDialogContent>
      <StyledCookieDialogActions>
        <StyledActionsDecline onClick={handleDeclineCookie}>
          同意しない
        </StyledActionsDecline>
        <StyledActionsAccept onClick={handleAcceptCookie}>
          同意する
        </StyledActionsAccept>
      </StyledCookieDialogActions>
    </StyledCookieDialog>
  ) : (
    <Box></Box>
  )
}

export default CookieDialog
