'use client'

import HTTPError from '@kalpa-web/ui/web/Error/Http'
import Footer from '@kalpa-web/ui/web/Footer'
import Header from '@kalpa-web/ui/web/Header'
import Main from '@kalpa-web/ui/web/Main'

const NotFoundPage = () => {
  return (
    <>
      <Header />
      <Main>
        <HTTPError status="404" />
      </Main>
      <Footer />
    </>
  )
}

export default NotFoundPage
