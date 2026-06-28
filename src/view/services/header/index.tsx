import { Stack, Typography } from '@mui/material'

export default function ServicesHeader() {
  return (
    <Stack gap={2}>
      <Typography variant='h3' textAlign='center' letterSpacing='0.5px'>
        Grading Service Program
      </Typography>
      <Typography variant='body1' textAlign='center' color='textDisabled'>
        Select the service you want to take
      </Typography>
    </Stack>
  )
}
