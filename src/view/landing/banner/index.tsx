import { banner } from '@/constants/landing'
import { Box, Button, Container, Stack, styled, Typography, useTheme } from '@mui/material'
import { useState } from 'react'
import BannerSlider from './slider'
import Carousel from './carousel'
import { AppIcon } from '@/core/appicon'
import { useDeviceType } from '@/hooks/useDeviceType'

const BannerBox = styled(Box)(({ theme }) => ({
  padding: '100px 150px',
  [theme.breakpoints.down('lg')]: {
    padding: '24px 20px'
  }
}))

export default function Banner() {
  const [curSlide, setCurSlide] = useState<number>(0)

  const theme = useTheme()

  const { isDesktop } = useDeviceType()

  return (
    <Container>
      <BannerBox className='banner'>
        <Stack gap='100px' direction={isDesktop ? 'row' : 'column-reverse'}>
          <Stack justifyContent='space-between'>
            <Stack gap={10}>
              <Stack gap={isDesktop ? 4 : 3}>
                <Stack gap='12px' maxWidth={isDesktop ? '540px' : '100%'}>
                  <Typography variant='h6' color='secondary'>
                    🔥 Collectors Crossovers
                  </Typography>
                  <Typography variant='h2'>{banner[curSlide].header}</Typography>
                  <Typography variant='h6' color='textDisabled'>
                    {banner[curSlide].description}
                  </Typography>
                </Stack>

                <Button
                  size='large'
                  endIcon={<AppIcon name='right' size={24} />}
                  color='secondary'
                  sx={{
                    width: 'fit-content !important'
                  }}
                >
                  See Detail
                </Button>
              </Stack>

              {isDesktop && <Carousel curSlide={curSlide} />}
            </Stack>

            {isDesktop && (
              <Stack direction='row' gap={1} alignItems='center'>
                <AppIcon name='down-circle' colors={theme.palette.text.disabled} size={16} />
                <Typography variant='body1' color='textDisabled'>
                  Scroll down
                </Typography>
              </Stack>
            )}
          </Stack>
          <Stack alignItems='center' gap={2}>
            <BannerSlider setCurSlide={setCurSlide} curSlide={curSlide} />
            {!isDesktop && <Carousel curSlide={curSlide} />}
          </Stack>
        </Stack>
      </BannerBox>
    </Container>
  )
}
