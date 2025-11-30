import HTTPError from '@kalpa-web/ui/cms/Error/Http'
import Footer from '@kalpa-web/ui/cms/Footer'
import Header from '@kalpa-web/ui/cms/Header'
import Main from '@kalpa-web/ui/cms/Main'
import KalpaDrawer from '@kalpa-web/ui/cms/Navigation'
import { Box } from '@mui/material'

const NotFoundPage = () => {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        minWidth: '960px',
      }}
    >
      <Header />
      <KalpaDrawer drawerwidth={256} />
      <Main>
        <HTTPError status="404" />
      </Main>
      <Footer />
    </Box>
  )
}

export default NotFoundPage
