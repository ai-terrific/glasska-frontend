import { Stack, Typography } from '@mui/material'

export default function MembershipHeader() {
  return (
    <Stack gap={2}>
      <Typography variant='h3' textAlign='center' letterSpacing='0.5px'>
        Membership & Points Program
      </Typography>
      <Typography variant='body1' textAlign='center' color='textDisabled'>
        Get more benefits by joining membership & points program
      </Typography>
    </Stack>
  )
}
