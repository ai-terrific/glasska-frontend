import { news } from '@/constants/landing'
import { Box, Button, Container, Grid2, Stack, styled, Typography, useColorScheme } from '@mui/material'
import NewsCard from './card'

const NewsBox = styled(Box)(({ theme }) => ({
  padding: '100px 200px',
  [theme.breakpoints.down('lg')]: {
    padding: '50px 20px'
  }
}))

export default function News() {
  const { mode } = useColorScheme()

  return (
    <Container>
      <NewsBox>
        <Stack gap='50px'>
          <Stack direction='row' justifyContent='space-between' alignItems='flex-end'>
            <Stack gap={1}>
              <Typography variant='h1'>News</Typography>
              <Typography variant='h6' color={mode === 'light' ? 'textDisabled' : '#ECECEC'}>
                Updates from Southentic HQ and select partners.
              </Typography>
            </Stack>
            <Button>View All</Button>
          </Stack>

          <Grid2 container component='ul' spacing={3}>
            {news.map((item, index) => (
              <Grid2 size={{ md: 6, xs: 12 }} component='li' key={`index-${index}`}>
                <NewsCard date={item.date} img={item.img} header={item.title} />
              </Grid2>
            ))}
          </Grid2>
        </Stack>
      </NewsBox>
    </Container>
  )
}
