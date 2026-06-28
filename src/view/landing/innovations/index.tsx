import { Box, Container, Grid2, Stack, styled, Typography } from '@mui/material'

import { innovations } from '@/constants/landing'
import { type IconName } from '@/core/appicon'

import InnovationCard from './card'

const InnovationBox = styled(Box)(({ theme }) => ({
  padding: '100px 200px',
  [theme.breakpoints.down('lg')]: {
    padding: '40px 20px'
  }
}))

export default function Innovations() {
  return (
    <Container>
      <InnovationBox>
        <Stack gap='50px' alignItems='center'>
          <Typography variant='h1' textAlign='center' maxWidth='800px'>
            Innovations in Grading Technology
          </Typography>
          <Grid2 container component='ul' spacing={5}>
            {innovations.map((item, index) => (
              <Grid2 size={{ md: 6, xs: 12 }} component='li' key={`index-${index}`}>
                <InnovationCard img={item.icon as IconName} description={item.description} title={item.title} />
              </Grid2>
            ))}
          </Grid2>
        </Stack>
      </InnovationBox>
    </Container>
  )
}
