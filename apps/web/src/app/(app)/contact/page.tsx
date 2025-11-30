'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { fields } from '@kalpa-web/core/consts/fields/web'
import { useAuth } from '@kalpa-web/core/hooks/useAuth'
import {
  Box,
  Button,
  Container,
  Link,
  TextField,
  Typography,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

const contactInputSchema = z.object({
  contactTitle: fields.contactTitle.validate,
  contactName: fields.contactName.validate,
  contactMailaddress: fields.contactMailaddress.validate,
  contactBody: fields.contactBody.validate,
})

type contactInputSchemaType = z.infer<typeof contactInputSchema>

export default function ContactInput() {
  const router = useRouter()
  const auth = useAuth()
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<contactInputSchemaType>({
    resolver: zodResolver(contactInputSchema),
    defaultValues: {
      contactTitle: auth.contactInput.contactTitle || '',
      contactName: auth.contactInput.contactName || '',
      contactMailaddress: auth.contactInput.contactMailaddress || '',
      contactBody: auth.contactInput.contactBody || '',
    },
  })

  const handleClickContactInput: SubmitHandler<contactInputSchemaType> = (
    data
  ) => {
    contactInput(data)
  }

  const contactInput = (data: contactInputSchemaType) => {
    auth.checkContactInput(data)
    router.push('/contact/confirm')
  }

  return (
    <Container
      sx={{
        m: '0 auto',
        pt: { xs: '36px', sm: '56px' },
        pb: '71px',
      }}
    >
      <Typography
        variant="h5"
        component="h1"
        sx={{
          fontWeight: '700',
          textAlign: 'center',
        }}
      >
        お問い合わせ
      </Typography>
      <Box
        component="form"
        noValidate
        autoComplete="on"
        maxWidth="md"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '32px',
          m: '0 auto',
          '& + .MuiBox-root': {
            mt: '16px',
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            mt: { xs: '30px', sm: '40px' },
            gap: '20px',
          }}
        >
          <Typography
            variant="body1"
            sx={{
              width: 1,
              fontWeight: '400',
              textAlign: { sm: 'left', md: 'center' },
            }}
          >
            ご要望や質問は以下のお問い合わせフォームから受け付けています。
          </Typography>
        </Box>
        <TextField
          id="title"
          label={fields.contactTitle.label}
          fullWidth
          variant="outlined"
          placeholder="例）ログインができない"
          error={errors.contactTitle ? true : false}
          helperText={errors.contactTitle?.message}
          {...register('contactTitle')}
        />
        <TextField
          id="name"
          label={fields.contactName.label}
          fullWidth
          variant="outlined"
          placeholder="例）山田太郎"
          error={errors.contactName ? true : false}
          helperText={errors.contactName?.message}
          {...register('contactName')}
        />
        <TextField
          id="mailaddress"
          label={fields.contactMailaddress.label}
          fullWidth
          variant="outlined"
          placeholder="例）xxxxx@xxx.xx"
          error={errors.contactMailaddress ? true : false}
          helperText={errors.contactMailaddress?.message}
          {...register('contactMailaddress')}
        />
        <TextField
          id="body"
          multiline
          rows={4}
          label={fields.contactBody.label}
          fullWidth
          variant="outlined"
          placeholder="入力してください"
          error={errors.contactBody ? true : false}
          helperText={errors.contactBody?.message}
          {...register('contactBody')}
        />
        <Typography
          variant="body1"
          sx={{
            width: 1,
            fontWeight: '400',
            textAlign: { sm: 'left', md: 'center' },
          }}
        >
          「次へ」ボタンをクリックすることで、
          <Link href="/privacy">プライバシーポリシー</Link>
          に同意したことになります。
        </Typography>
        <Box
          sx={{
            width: { sm: '100%', md: '50%' },
          }}
        >
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSubmit(handleClickContactInput)}
          >
            次へ
          </Button>
        </Box>
      </Box>
    </Container>
  )
}
