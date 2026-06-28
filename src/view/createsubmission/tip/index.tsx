import { Stack, Typography } from '@mui/material'

export default function SummaryTip({ title, value }: { title: string; value: string | number }) {
  return (
    <Stack justifyContent='space-between' direction='row'>
      <Typography color='textDisabled' variant='body1' textTransform='capitalize' fontWeight={600}>
        {title}
      </Typography>
      <Typography variant='body1' textTransform='capitalize' fontWeight={600}>
        {value}
      </Typography>
    </Stack>
  )
}
