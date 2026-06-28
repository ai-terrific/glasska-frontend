import { Stack, Typography, useColorScheme } from '@mui/material'

export default function TrackingTip({
  title,
  header,
  color,
  direction = 'row'
}: {
  title: string
  header: string
  color?: string
  direction?: 'row' | 'column'
}) {
  const { mode } = useColorScheme()

  return (
    <Stack
      direction={direction}
      justifyContent='space-between'
      bgcolor={mode === 'light' ? 'background.paper' : 'warning.main'}
      p={direction === 'row' ? '4px 16px' : '24px 16px'}
      borderRadius={direction === 'row' ? '1000px' : '16px'}
      alignItems='center'
      gap={1}
    >
      <Typography variant={direction === 'row' ? 'h6' : 'h3'} color={color ?? color} fontWeight={500}>
        {title}
      </Typography>
      <Typography variant='body1' color='textDisabled'>
        {header}
      </Typography>
    </Stack>
  )
}
