import { specialize } from '@/constants/landing'
import { Box, Chip, Container, Grid2, Stack, styled, Typography } from '@mui/material'
import SpecializeCard from './card'

const SpecializeServiceBox = styled(Box)(({ theme }) => ({
  padding: '100px 200px',
  [theme.breakpoints.down('lg')]: {
    padding: '50px 20px'
  }
}))

export default function SpecializeService() {
  return (
    <Container>
      <SpecializeServiceBox>
        <Stack gap='50px'>
          <Stack gap='12px'>
            <Chip label='New Feature' color='secondary' />
            <Typography variant='h1'>Specialized Grading Services</Typography>
            <Typography variant='h6' color='textDisabled' maxWidth='650px'>
              Hobby love is won with each closing auction and final offer. Enlist free real-time pricing data to time
              the market and curate in-the-moment.
            </Typography>
          </Stack>

          <Grid2 container spacing={4} component='ul'>
            {specialize.map((item, index) => (
              <Grid2 component='li' key={`index-${index}`} size={{ md: 6, xs: 12 }}>
                <SpecializeCard {...item} />
              </Grid2>
            ))}
          </Grid2>
        </Stack>
      </SpecializeServiceBox>
    </Container>
  )
}
