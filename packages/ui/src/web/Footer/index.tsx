'use client'

import { ArrowLink } from '@kalpa-web/ui/Svg/ArrowLink'
import Button from '@mui/material/Button'
import { StyledCopy, StyledFooter, StyledLinks } from './styled'

const Footer = () => {
  const links = [
    {
      name: '会社情報',
      url: '#',
    },
    {
      name: '利用規約',
      url: '/terms',
    },
    {
      name: 'お問い合わせ',
      url: '/contact',
    },
    {
      name: 'プライバシーポリシー',
      url: '/privacypolicy',
    },
    {
      name: 'Cookieポリシー',
      url: '/cookiepolicy',
    },
    {
      name: '特定商取引法に基づく通販の表記',
      url: '#',
    },
  ]
  return (
    <StyledFooter>
      <StyledLinks>
        {links.map((link, index) => (
          <Button
            key={index}
            variant="text"
            size="medium"
            href={link.url}
            startIcon={<ArrowLink />}
            sx={{
              color: 'text.primary',
              width: ['100%', '100%', 'auto'],
              display: 'flex',
              justifyContent: 'flex-start',
              '&:hover': {
                backgroundColor: 'transparent',
                opacity: 0.8,
              },
              textTransform: 'none',
            }}
          >
            {link.name}
          </Button>
        ))}
      </StyledLinks>
      <StyledCopy>
        <p>XXXXXXX @ Copyright</p>
      </StyledCopy>
    </StyledFooter>
  )
}

export default Footer
