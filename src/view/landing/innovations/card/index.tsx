import { IconButton, Paper as MuiPaper, Stack, styled, Typography } from '@mui/material'

import { AppIcon, type IconName } from '@/core/appicon'
import { useDeviceType } from '@/hooks/useDeviceType'

const Paper = styled(MuiPaper)({
  padding: '40px',
  height: '100%'
})

interface InnovationCardProps {
  img: IconName
  title: string
  description: string
}

export default function InnovationCard(props: InnovationCardProps) {
  const { img, title, description } = props
  const { isMobile } = useDeviceType()

  return (
    <Paper>
      <Stack gap={4}>
        <Stack gap={2} direction={isMobile ? 'column' : 'row'} alignItems='center' minHeight='72px'>
          <IconButton color='secondary' size='small'>
            <AppIcon name={img} size={36} />
          </IconButton>
          <Typography variant='h4' textAlign={isMobile ? 'center' : 'left'}>
            {title}
          </Typography>
        </Stack>
        <Typography variant='subtitle1' color='textDisabled'>
          {description}
        </Typography>
      </Stack>
    </Paper>
  )
}
