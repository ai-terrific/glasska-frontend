import { banner } from '@/constants/landing'
import { Stack } from '@mui/material'

export default function Carousel({ curSlide }: { curSlide: number }) {
  return (
    <Stack component='ul' direction='row' gap='5px'>
      {banner.map((_, index) => (
        <Stack
          component='li'
          key={`index-${index}`}
          sx={{
            width: curSlide === index ? '48px' : '8px',
            height: '8px',
            borderRadius: '2px',
            backgroundColor: curSlide === index ? 'secondary.main' : 'background.paper'
          }}
        />
      ))}
    </Stack>
  )
}
