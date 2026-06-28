import { Dispatch } from 'react'
import Slider from 'react-slick'
import { Box, Paper as MuiPaper, styled } from '@mui/material'

import { banner } from '@/constants/landing'

import './style.css'
import { useDeviceType } from '@/hooks/useDeviceType'

const Paper = styled(MuiPaper)(({ theme }) => ({
  width: '500px',
  height: '600px',
  zIndex: 100,
  overflow: 'hidden',
  ...theme.applyStyles('light', {
    backgroundColor: theme.palette.background.paper
  }),
  [theme.breakpoints.down('md')]: {
    width: '335px',
    height: '402px'
  }
}))

interface BannerSliderProps {
  setCurSlide: Dispatch<React.SetStateAction<number>>
  curSlide: number
}

export default function BannerSlider({ setCurSlide, curSlide }: BannerSliderProps) {
  const { isMobile } = useDeviceType()

  const sliderSettings = {
    centerMode: true,
    centerPadding: '20%',
    infinite: true,
    className: 'center',
    slidesToShow: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: 'linear',
    afterChange: () => setCurSlide((curSlide + 1) % banner.length)
  }

  return (
    <Paper>
      <Slider {...sliderSettings}>
        {banner.map((item, index) => (
          <Box
            component='img'
            src={item.img}
            key={`index-${index}`}
            width={isMobile ? '215px' : '322px'}
            height={isMobile ? '300px' : '450px'}
            borderRadius='12px'
            boxShadow='10px 4px 32px 10px rgba(12, 12, 13, 0.06)'
          />
        ))}
      </Slider>
    </Paper>
  )
}
