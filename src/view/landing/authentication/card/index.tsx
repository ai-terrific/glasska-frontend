import { Box, Button, Paper as MuiPaper, Stack, styled, Typography } from '@mui/material'

const Paper = styled(MuiPaper)({
  position: 'relative',
  height: '460px'
})

interface AuthenticationCardProps {
  img: string
  title: string
  btnTitle: string
}

export default function AuthenticationCard(props: AuthenticationCardProps) {
  const { img, title, btnTitle } = props

  return (
    <Paper>
      <Stack gap={3} alignItems='center' justifyContent='flex-end' padding='32px 16px'>
        <Typography variant='h3' textAlign='center' lineHeight='40px' letterSpacing='3px'>
          {title}
        </Typography>
        <Button size='large' color='secondary'>
          {btnTitle}
        </Button>
      </Stack>
      <Stack alignItems='center' width='100%' position='absolute' bottom='0'>
        <Box component='img' src={img} />
      </Stack>
    </Paper>
  )
}
