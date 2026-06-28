import { useDeviceType } from '@/hooks/useDeviceType'
import { Box, Paper as MuiPaper, Stack, styled, Typography } from '@mui/material'

const Paper = styled(MuiPaper)({
  padding: '32px'
})

interface TrackingCardProps {
  header: string
  detail: string
  description: string
  children?: React.ReactNode
  img: string
}

export default function TrackingCard(props: TrackingCardProps) {
  const { header, detail, description, children, img } = props

  const { isMobile } = useDeviceType()

  return (
    <Paper>
      <Stack direction='row' gap={3}>
        <Stack justifyContent='space-between' gap={2} width={'100%'}>
          <Stack gap={3}>
            <Typography variant='h5' fontWeight='400'>
              {description}
            </Typography>
            <Stack gap={1}>{children}</Stack>
          </Stack>

          <Stack gap={2} direction='row' justifyContent='space-between'>
            <Stack gap={1}>
              <Typography variant='h3'>{header}</Typography>
              <Typography variant='h6' fontWeight={400} letterSpacing='0.231px' color='textDisabled'>
                {detail}
              </Typography>
            </Stack>
            {isMobile && (
              <Box component='img' src={img} width={isMobile ? '105px' : ''} height={isMobile ? '175px' : ''} />
            )}
          </Stack>
        </Stack>
        {!isMobile && <Box component='img' src={img} />}
      </Stack>
    </Paper>
  )
}
