import { Box, Container, Grid2, Stack, styled, Typography } from '@mui/material'

import { authentication } from '@/constants/landing'

import AuthenticationCard from './card'
import { useDeviceType } from '@/hooks/useDeviceType'

const InnovationBox = styled(Box)(({ theme }) => ({
  padding: '100px 200px',
  [theme.breakpoints.down('lg')]: {
    padding: '40px 20px'
  }
}))

export default function AuthenticationServices() {
  const { isMobile } = useDeviceType()

  return (
    <Container>
      <InnovationBox>
        <Stack gap='50px' alignItems='center'>
          <Stack gap='12px'>
            <Typography
              variant='h1'
              textAlign='center'
              maxWidth='900px'
              lineHeight={isMobile ? '56px' : '96px'}
              letterSpacing='-1.44px'
            >
              Authentication & Grading Services
            </Typography>
            <Typography
              variant='h6'
              color='textDisabled'
              textAlign='center'
              maxWidth='800px'
              lineHeight='32px'
              fontWeight='600'
            >
              GSA is the industry standard for authentication and grading. Find us wherever collectibles are admired and
              acquired, and submit yours today.
            </Typography>
          </Stack>
          <Grid2 container component='ul' spacing={5}>
            {authentication.map((item, index) => (
              <Grid2 size={{ lg: 4, md: 6, xs: 12 }} component='li' key={`index-${index}`}>
                <AuthenticationCard img={item.img} title={item.title} btnTitle={item.btnTitle} />
              </Grid2>
            ))}
          </Grid2>
        </Stack>
      </InnovationBox>
    </Container>
  )
}
