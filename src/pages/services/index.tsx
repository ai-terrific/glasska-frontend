import ServicesBody from '@/view/services/body'
import ServicesFooter from '@/view/services/footer'
import ServicesHeader from '@/view/services/header'
import { Box, Container, Stack, styled } from '@mui/material'

const ServicesBox = styled(Box)(({ theme }) => ({
  padding: '50px 200px',
  [theme.breakpoints.down('lg')]: {
    padding: '24px 20px'
  }
}))

export default function Services() {
  return (
    <Container
      sx={{
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <ServicesBox>
        <Stack gap={4} justifyContent='center'>
          <ServicesHeader />
          <ServicesBody />
          <ServicesFooter />
        </Stack>
      </ServicesBox>
    </Container>
  )
}
