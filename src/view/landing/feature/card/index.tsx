import { Button, Paper as MuiPaper, Stack, styled, Typography } from '@mui/material'

import { AppIcon, type IconName } from '@/core/appicon'

const Paper = styled(MuiPaper)(() => ({
  padding: '60px 40px',
  position: 'relative',
  height: '100%'
}))

export default function FeatureCard({
  icon,
  header,
  description
}: {
  icon: string
  header: string
  description: string
}) {
  return (
    <Paper>
      <Button color='secondary' size='small' sx={{ position: 'absolute', top: '-40px' }}>
        <AppIcon name={icon as IconName} width={40} height={43} />
      </Button>
      <Stack gap={4}>
        <Typography variant='h4' letterSpacing='0.5px'>
          {header}
        </Typography>
        <Typography variant='subtitle1' color='textDisabled' fontWeight={500} lineHeight='28px'>
          {description}
        </Typography>
      </Stack>
    </Paper>
  )
}
